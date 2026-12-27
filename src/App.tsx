import React, { useEffect, useRef, useState } from 'react';
import {
  Map as MapIcon,
  BookOpen,
  BookMarked,
  GraduationCap,
  BarChart3,
  Compass,
  Terminal,
  Star,
  Sparkles,
  KeyRound,
  RefreshCw,
  LogOut,
  Copy,
  Check,
  Link2,
} from 'lucide-react';
import {
  AppState,
  LicenseInfo,
  MistakeEntry,
  OnlineSessionSnapshot,
  RoleConfig,
  SessionProgress,
  StartingCheckResult,
  StudentProfile,
} from './types';
import { COURSE_SESSIONS } from './data/curriculum';
import { createDefaultAppState, createStudentProfile, loadAppState, saveAppState } from './services/storage';
import { pythonRunner } from './services/pythonRunner';
import { getCourseSummary } from './utils/progress';
import { DashboardView } from './components/DashboardView';
import { SessionView } from './components/SessionView';
import { MistakeNotebookView } from './components/MistakeNotebookView';
import { TutorHubView } from './components/TutorHubView';
import { ProgressReportView } from './components/ProgressReportView';
import { StartingCheckModal } from './components/StartingCheckModal';
import { CodeEditorPanel } from './components/CodeEditorPanel';
import { RoleStartView } from './components/RoleStartView';
import {
  ConnectionAndTimerBar,
  SessionWarningBanner,
  WorkspaceLockOverlay,
} from './components/SessionGuardOverlays';

type NavView = 'dashboard' | 'session' | 'sandbox' | 'mistakes' | 'tutor' | 'report';

export const App: React.FC = () => {
  const [state, setState] = useState<AppState | null>(null);
  const [roleConfig, setRoleConfig] = useState<RoleConfig | null>(null);
  const [roleLoaded, setRoleLoaded] = useState(false);
  const [view, setView] = useState<NavView>('dashboard');
  const [selectedSessionId, setSelectedSessionId] = useState<number>(1);
  const [showStartingCheck, setShowStartingCheck] = useState(false);
  const [engineStatus, setEngineStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [engineMsg, setEngineMsg] = useState('Python engine standing by');
  const [licenseInfo, setLicenseInfo] = useState<LicenseInfo | null>(null);
  const [onlineSnap, setOnlineSnap] = useState<OnlineSessionSnapshot | null>(null);
  const [startingOnlineSession, setStartingOnlineSession] = useState(false);
  const [syncBadge, setSyncBadge] = useState<string>('');
  const [copiedTutorId, setCopiedTutorId] = useState(false);
  const [sandboxCode, setSandboxCode] = useState(
    '# Free Python Sandbox — Run or Trace anything together!\nname = "Explorer"\nfor i in range(1, 4):\n    print(f"Step {i}: Ready, {name}!")\n'
  );
  const saveTimerRef = useRef<number | null>(null);
  const syncTimerRef = useRef<number | null>(null);

  // Merge an incoming synced student into AppState cleanly
  const upsertSyncedStudent = (incoming: StudentProfile) => {
    setState((prev) => {
      if (!prev) return prev;
      const exists = prev.students.some((s) => s.id === incoming.id);
      const students = exists
        ? prev.students.map((s) => (s.id === incoming.id ? incoming : s))
        : [...prev.students, incoming];
      return {
        ...prev,
        students,
      };
    });
  };

  useEffect(() => {
    Promise.all([
      loadAppState(),
      window.codingAdventureAPI?.getRoleConfig
        ? window.codingAdventureAPI.getRoleConfig()
        : Promise.resolve(null),
    ]).then(async ([loadedState, loadedRole]) => {
      let nextState = loadedState;
      if (loadedRole) {
        if (loadedRole.role === 'tutor' && window.codingAdventureAPI?.getTutorProfile) {
          const tInfo = await window.codingAdventureAPI.getTutorProfile(loadedRole.tutorName);
          const refreshedRole: RoleConfig = {
            ...loadedRole,
            tutorId: tInfo.tutorId,
            lanIp: tInfo.lanIp,
            port: tInfo.port,
          };
          setRoleConfig(refreshedRole);
          setView('tutor');
          const synced = await window.codingAdventureAPI.loadSyncedStudents(tInfo.tutorId);
          if (synced.length > 0) {
            const byId = new Map<string, StudentProfile>();
            nextState.students.forEach((s) => byId.set(s.id, s));
            synced.forEach((s) => byId.set(s.id, s));
            const mergedList = Array.from(byId.values());
            nextState = {
              ...nextState,
              students: mergedList,
              activeStudentId: synced[0].id,
            };
          }
        } else {
          setRoleConfig(loadedRole);
          setView('dashboard');
          if (loadedRole.studentId && nextState.students.some((s) => s.id === loadedRole.studentId)) {
            nextState = { ...nextState, activeStudentId: loadedRole.studentId };
          }
        }
      }

      setState(nextState);
      const active =
        nextState.students.find((s) => s.id === nextState.activeStudentId) || nextState.students[0];
      if (active) setSelectedSessionId(active.currentSessionId || 1);
      setRoleLoaded(true);
    });

    if (window.codingAdventureAPI?.getLicenseStatus) {
      window.codingAdventureAPI.getLicenseStatus().then(setLicenseInfo).catch(() => {});
    }

    let unsubOnline: (() => void) | undefined;
    if (window.codingAdventureAPI?.getOnlineStatus) {
      window.codingAdventureAPI.getOnlineStatus().then(setOnlineSnap).catch(() => {});
    }
    if (window.codingAdventureAPI?.onOnlineStatusChanged) {
      unsubOnline = window.codingAdventureAPI.onOnlineStatusChanged((snap) => {
        setOnlineSnap(snap);
      });
    }

    let unsubSync: (() => void) | undefined;
    if (window.codingAdventureAPI?.onStudentSynced) {
      unsubSync = window.codingAdventureAPI.onStudentSynced((updatedStudent) => {
        upsertSyncedStudent(updatedStudent);
        setSyncBadge(`Synced ${updatedStudent.name} just now`);
        window.setTimeout(() => setSyncBadge(''), 4000);
      });
    }

    const unsub = pythonRunner.onStatus((status, msg) => {
      setEngineStatus(status);
      setEngineMsg(msg);
    });
    pythonRunner.warmup();
    return () => {
      unsub();
      if (unsubSync) unsubSync();
      if (unsubOnline) unsubOnline();
    };
  }, []);

  // Immediately flush & save all student code/progress whenever a session expires, terminates, or disconnects
  useEffect(() => {
    if (!state || !onlineSnap) return;
    if (!onlineSnap.sessionActive || onlineSnap.connectionStatus !== 'connected') {
      void saveAppState(state);
    }
  }, [onlineSnap?.sessionActive, onlineSnap?.connectionStatus, state]);

  // Auto-save local state
  useEffect(() => {
    if (!state) return;
    if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    saveTimerRef.current = window.setTimeout(() => {
      saveAppState(state);
    }, 250);
    return () => {
      if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    };
  }, [state]);

  // Auto-sync Student progress -> Tutor whenever state updates in Student mode
  const activeStudent =
    state?.students.find((s) => s.id === state.activeStudentId) ||
    state?.students[0] ||
    createDefaultAppState().students[0];

  const syncNowAsStudent = async (studentOverride?: StudentProfile, cfgOverride?: RoleConfig) => {
    const cfg = cfgOverride || roleConfig;
    const st = studentOverride || activeStudent;
    if (!cfg || cfg.role !== 'student' || !cfg.tutorId || !window.codingAdventureAPI?.syncStudentToTutor) {
      return;
    }
    const res = await window.codingAdventureAPI.syncStudentToTutor({
      tutorId: cfg.tutorId,
      tutorHost: cfg.tutorHost || '127.0.0.1',
      student: { ...st, connectedTutorId: cfg.tutorId },
    });
    if (res.ok && res.student) {
      const syncedStudent = res.student;
      setSyncBadge(res.mode === 'live' ? 'Synced live to Tutor ✓' : 'Synced to Tutor ID ✓');
      // Apply tutor feedback/approved stars back to student if present
      setState((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          students: prev.students.map((item) => {
            if (item.id !== st.id) return item;
            const mergedSessions = { ...item.sessions };
            for (let i = 1; i <= COURSE_SESSIONS.length; i++) {
              const incomingS = syncedStudent.sessions?.[i];
              if (!incomingS) continue;
              const curRev = mergedSessions[i].homework.reviewedAt || '';
              const incRev = incomingS.homework.reviewedAt || '';
              mergedSessions[i] = {
                ...mergedSessions[i],
                homework: {
                  ...mergedSessions[i].homework,
                  status: incRev && (!curRev || incRev >= curRev)
                    ? incomingS.homework.status
                    : mergedSessions[i].homework.status,
                  tutorComment: incomingS.homework.tutorComment || mergedSessions[i].homework.tutorComment,
                  reviewedAt: incRev || curRev || undefined,
                },
                tutorNotes: incomingS.tutorNotes || mergedSessions[i].tutorNotes,
              };
            }
            return {
              ...item,
              currentSessionId: syncedStudent.tutorAssignedSessionId || item.currentSessionId,
              sessions: mergedSessions,
              lastSyncedAt: syncedStudent.lastSyncedAt,
            };
          }),
        };
      });
    }
  };

  useEffect(() => {
    if (!roleConfig || roleConfig.role !== 'student' || !state) return;
    if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    syncTimerRef.current = window.setTimeout(() => {
      syncNowAsStudent();
    }, 900);
    return () => {
      if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    };
  }, [state, roleConfig]);

  // Role selection handlers
  const handleSelectStudentRole = async ({
    studentName,
    avatarEmoji,
    tutorId,
    tutorHost,
  }: {
    studentName: string;
    avatarEmoji: string;
    tutorId: string;
    tutorHost: string;
  }): Promise<string | null> => {
    if (!state) return 'App still loading.';
    // Single-user license: always bind strictly to the single student profile on this machine
    const baseStudent = state.students[0] || createStudentProfile(studentName, avatarEmoji);
    let studentObj: StudentProfile = {
      ...baseStudent,
      name: studentName,
      avatarEmoji,
      connectedTutorId: tutorId,
    };
    let nextStudents: StudentProfile[] = [studentObj];

    const newRole: RoleConfig = {
      role: 'student',
      tutorId,
      tutorHost,
      studentId: studentObj.id,
      studentName: studentObj.name,
    };

    if (window.codingAdventureAPI?.syncStudentToTutor) {
      const syncRes = await window.codingAdventureAPI.syncStudentToTutor({
        tutorId,
        tutorHost,
        student: studentObj,
      });
      if (!syncRes.ok) {
        return syncRes.error || 'Could not connect to that Tutor ID.';
      }
      if (syncRes.student) {
        studentObj = syncRes.student;
        nextStudents = nextStudents.map((s) => (s.id === studentObj!.id ? studentObj! : s));
      }
    }

    if (window.codingAdventureAPI?.setRoleConfig) {
      await window.codingAdventureAPI.setRoleConfig(newRole);
    }

    setState({
      ...state,
      activeStudentId: studentObj.id,
      students: nextStudents,
    });
    setSelectedSessionId(studentObj.currentSessionId || 1);
    setRoleConfig(newRole);
    setView('dashboard');
    setSyncBadge('Connected & Synced ✓');
    return null;
  };

  const handleSelectTutorRole = async ({ tutorName }: { tutorName: string }): Promise<RoleConfig> => {
    let tutorId = 'TUTOR-LOCAL';
    let lanIp = '127.0.0.1';
    let port = 47821;
    if (window.codingAdventureAPI?.getTutorProfile) {
      const info = await window.codingAdventureAPI.getTutorProfile(tutorName);
      tutorId = info.tutorId;
      lanIp = info.lanIp;
      port = info.port;
    }
    const newRole: RoleConfig = {
      role: 'tutor',
      tutorId,
      tutorName,
      lanIp,
      port,
    };
    if (window.codingAdventureAPI?.setRoleConfig) {
      await window.codingAdventureAPI.setRoleConfig(newRole);
    }
    if (window.codingAdventureAPI?.loadSyncedStudents) {
      const synced = await window.codingAdventureAPI.loadSyncedStudents(tutorId);
      if (synced.length > 0 && state) {
        const byId = new Map<string, StudentProfile>();
        state.students.forEach((s) => byId.set(s.id, s));
        synced.forEach((s) => byId.set(s.id, s));
        setState({
          ...state,
          students: Array.from(byId.values()),
          activeStudentId: synced[0].id,
        });
      }
    }
    setRoleConfig(newRole);
    setView('tutor');
    return newRole;
  };

  const handleRefreshTutorStudents = async () => {
    if (!roleConfig || roleConfig.role !== 'tutor' || !window.codingAdventureAPI?.loadSyncedStudents) return;
    const synced = await window.codingAdventureAPI.loadSyncedStudents(roleConfig.tutorId);
    setState((prev) => {
      if (!prev) return prev;
      const byId = new Map<string, StudentProfile>();
      prev.students.forEach((s) => byId.set(s.id, s));
      synced.forEach((s) => byId.set(s.id, s));
      return { ...prev, students: Array.from(byId.values()) };
    });
    setSyncBadge(`Loaded ${synced.length} synced student(s)`);
    window.setTimeout(() => setSyncBadge(''), 3000);
  };

  const handleSwitchRole = async () => {
    if (window.codingAdventureAPI?.setRoleConfig) {
      await window.codingAdventureAPI.setRoleConfig(null);
    }
    setRoleConfig(null);
  };

  if (!state || !roleLoaded) {
    return (
      <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>
        Loading Coding Adventure 1...
      </div>
    );
  }

  // Start Window: Ask if Student or Tutor + Tutor ID connection
  if (!roleConfig) {
    return (
      <RoleStartView
        existingStudentName={activeStudent.name}
        existingTutorId={activeStudent.connectedTutorId || ''}
        onSelectStudent={handleSelectStudentRole}
        onSelectTutor={handleSelectTutorRole}
      />
    );
  }

  const isTutor = roleConfig.role === 'tutor';
  const summary = getCourseSummary(activeStudent);
  const currentSessionObj =
    COURSE_SESSIONS.find((s) => s.id === selectedSessionId) || COURSE_SESSIONS[0];

  const updateActiveStudent = (updater: (st: StudentProfile) => StudentProfile) => {
    setState((prev) => {
      if (!prev) return prev;
      let updatedStudent: StudentProfile | null = null;
      const nextStudents = prev.students.map((s) => {
        if (s.id === activeStudent.id) {
          updatedStudent = updater(s);
          return updatedStudent;
        }
        return s;
      });
      if (isTutor && updatedStudent && window.codingAdventureAPI?.saveTutorFeedback) {
        window.codingAdventureAPI.saveTutorFeedback({
          tutorId: roleConfig.tutorId,
          student: updatedStudent,
        });
      }
      return {
        ...prev,
        students: nextStudents,
      };
    });
  };

  const handleOpenSession = (sessionId: number) => {
    setSelectedSessionId(sessionId);
    setView('session');
    if (!isTutor) {
      updateActiveStudent((st) => ({ ...st, currentSessionId: sessionId }));
    }
  };

  const handleUpdateSessionProgress = (
    sessionId: number,
    updater: (prev: SessionProgress) => SessionProgress
  ) => {
    updateActiveStudent((st) => ({
      ...st,
      sessions: {
        ...st.sessions,
        [sessionId]: updater(st.sessions[sessionId]),
      },
    }));
  };

  const handleRecordMistake = (entry: MistakeEntry) => {
    updateActiveStudent((st) => {
      const recentSame = st.mistakes.find(
        (m) => m.sessionId === entry.sessionId && m.errorType === entry.errorType && !m.mastered
      );
      if (recentSame) return st;
      return {
        ...st,
        mistakes: [entry, ...st.mistakes].slice(0, 60),
      };
    });
  };

  const handleMarkMistakeMastered = (mistakeId: string) => {
    updateActiveStudent((st) => ({
      ...st,
      mistakes: st.mistakes.map((m) => (m.id === mistakeId ? { ...m, mastered: true } : m)),
    }));
  };

  const handleApplyStartingCheck = (res: StartingCheckResult) => {
    updateActiveStudent((st) => ({
      ...st,
      startingCheck: res,
      currentSessionId: res.chosenStartSession,
      tutorAssignedSessionId: isTutor ? res.chosenStartSession : st.tutorAssignedSessionId,
    }));
    setSelectedSessionId(res.chosenStartSession);
    setShowStartingCheck(false);
    setView(isTutor ? 'tutor' : 'session');
  };

  return (
    <div className="app-shell">
      {/* Sidebar — Tailored strictly to Student or Tutor */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-title">
            <Sparkles size={20} color="#fbbf24" />
            <span>Coding Adventure 1</span>
          </div>
          <div className="brand-sub">
            {isTutor ? `Tutor Studio · ${roleConfig.tutorName || 'Tutor'}` : 'Student Adventure Workspace'}
          </div>
        </div>

        {/* Role-specific Identity / Connection Box */}
        {isTutor ? (
          <div className="student-switcher">
            <div
              style={{
                background: 'rgba(124, 58, 237, 0.22)',
                border: '1px solid rgba(167, 139, 250, 0.35)',
                borderRadius: 9,
                padding: '8px 10px',
                marginBottom: 10,
              }}
            >
              <div style={{ fontSize: 10.5, color: '#c4b5fd', fontWeight: 700, textTransform: 'uppercase' }}>
                Your Tutor ID (Share with Students)
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 }}>
                <code style={{ fontSize: 13.5, fontWeight: 800, color: '#ffffff' }}>{roleConfig.tutorId}</code>
                <button
                  className="btn btn-sm"
                  style={{ background: '#4c1d95', color: '#ffffff', padding: '4px 7px' }}
                  title="Copy Tutor ID"
                  onClick={() => {
                    navigator.clipboard?.writeText(roleConfig.tutorId);
                    setCopiedTutorId(true);
                    window.setTimeout(() => setCopiedTutorId(false), 1800);
                  }}
                >
                  {copiedTutorId ? <Check size={12} /> : <Copy size={12} />}
                </button>
              </div>
              {roleConfig.lanIp && (
                <div style={{ fontSize: 10.5, color: '#cbd5e1', marginTop: 4 }}>
                  Wi-Fi Host: <strong>{roleConfig.lanIp}</strong>
                </div>
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <span style={{ fontSize: 11, color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase' }}>
                Connected Student
              </span>
              <button
                onClick={handleRefreshTutorStudents}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#60a5fa',
                  fontSize: 11,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  padding: 0,
                }}
                title="Refresh connected students"
              >
                <RefreshCw size={11} /> Sync
              </button>
            </div>
            <div className="student-select-row">
              <select
                className="student-select"
                value={activeStudent.id}
                onChange={(e) => {
                  const nextId = e.target.value;
                  const nextSt = state.students.find((s) => s.id === nextId);
                  setState((prev) => (prev ? { ...prev, activeStudentId: nextId } : prev));
                  if (nextSt) setSelectedSessionId(nextSt.currentSessionId || 1);
                }}
              >
                {state.students.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.avatarEmoji} {st.name}
                  </option>
                ))}
              </select>
            </div>
            <div style={{ fontSize: 10.5, color: '#64748b', marginTop: 4 }}>
              1-User License · Synced via Tutor ID
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 12, color: '#cbd5e1' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <Star size={13} className="star-on" /> {summary.totalStars}/{summary.maxStars} stars
              </span>
              <span>{summary.completedSessions}/{summary.totalSessions} done</span>
            </div>
          </div>
        ) : (
          <div className="student-switcher">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 26 }}>{activeStudent.avatarEmoji}</span>
              <div>
                <div style={{ fontWeight: 800, fontSize: 15, color: '#ffffff' }}>{activeStudent.name}</div>
                <div style={{ fontSize: 11.5, color: '#94a3b8' }}>
                  <Star size={11} className="star-on" style={{ verticalAlign: 'middle' }} /> {summary.totalStars}/{summary.maxStars} stars · {summary.completedSessions}/{summary.totalSessions} done
                </div>
              </div>
            </div>
            <div
              style={{
                marginTop: 10,
                padding: '6px 9px',
                borderRadius: 8,
                background: 'rgba(37, 99, 235, 0.2)',
                border: '1px solid rgba(96, 165, 250, 0.35)',
                fontSize: 11.5,
                color: '#bfdbfe',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 6,
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                <Link2 size={12} /> {roleConfig.tutorId}
              </span>
              <button
                onClick={() => syncNowAsStudent()}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#ffffff',
                  fontSize: 11,
                  cursor: 'pointer',
                  textDecoration: 'underline',
                  padding: 0,
                }}
              >
                Sync
              </button>
            </div>
          </div>
        )}

        {/* Navigation — Strictly Separated */}
        <nav className="sidebar-nav">
          {isTutor ? (
            <>
              <button
                className={`nav-item ${view === 'tutor' ? 'active' : ''}`}
                onClick={() => setView('tutor')}
              >
                <GraduationCap size={17} /> Tutor Review Hub
                {summary.pendingReviews > 0 && (
                  <span className="nav-badge warn">{summary.pendingReviews}</span>
                )}
              </button>
              <button
                className={`nav-item ${view === 'report' ? 'active' : ''}`}
                onClick={() => setView('report')}
              >
                <BarChart3 size={17} /> Student Progress Report
              </button>
              <button className="nav-item" onClick={() => setShowStartingCheck(true)}>
                <Compass size={17} /> Starting Check
              </button>
              <div style={{ height: 1, background: '#1e293b', margin: '8px 6px' }} />
              <div style={{ fontSize: 11, color: '#64748b', fontWeight: 700, padding: '4px 12px', textTransform: 'uppercase' }}>
                Curriculum & Notes
              </div>
              <button
                className={`nav-item ${view === 'dashboard' ? 'active' : ''}`}
                onClick={() => setView('dashboard')}
              >
                <MapIcon size={17} /> 36-Session Map
              </button>
              <button
                className={`nav-item ${view === 'session' ? 'active' : ''}`}
                onClick={() => setView('session')}
              >
                <BookOpen size={17} /> Session {selectedSessionId} (Tutor)
              </button>
              <button
                className={`nav-item ${view === 'mistakes' ? 'active' : ''}`}
                onClick={() => setView('mistakes')}
              >
                <BookMarked size={17} /> Student Mistakes
                {summary.unmasteredMistakes > 0 && (
                  <span className="nav-badge warn">{summary.unmasteredMistakes}</span>
                )}
              </button>
              <button
                className={`nav-item ${view === 'sandbox' ? 'active' : ''}`}
                onClick={() => setView('sandbox')}
              >
                <Terminal size={17} /> Live Demo Sandbox
              </button>
            </>
          ) : (
            <>
              <button
                className={`nav-item ${view === 'dashboard' ? 'active' : ''}`}
                onClick={() => setView('dashboard')}
              >
                <MapIcon size={17} /> Course Dashboard
              </button>
              <button
                className={`nav-item ${view === 'session' ? 'active' : ''}`}
                onClick={() => setView('session')}
              >
                <BookOpen size={17} /> Session {selectedSessionId}
                <span className="nav-badge">Active</span>
              </button>
              <button
                className={`nav-item ${view === 'sandbox' ? 'active' : ''}`}
                onClick={() => setView('sandbox')}
              >
                <Terminal size={17} /> Code & Trace Sandbox
              </button>
              <button
                className={`nav-item ${view === 'mistakes' ? 'active' : ''}`}
                onClick={() => setView('mistakes')}
              >
                <BookMarked size={17} /> Mistake Notebook
                {summary.unmasteredMistakes > 0 && (
                  <span className="nav-badge warn">{summary.unmasteredMistakes}</span>
                )}
              </button>
              <button
                className={`nav-item ${view === 'report' ? 'active' : ''}`}
                onClick={() => setView('report')}
              >
                <BarChart3 size={17} /> My Progress Report
              </button>
              <button className="nav-item" onClick={() => setShowStartingCheck(true)}>
                <Compass size={17} /> Quick Starting Check
              </button>
            </>
          )}
        </nav>

        <div className="sidebar-footer" style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          <div className="engine-pill">
            <span className={`status-dot ${engineStatus}`} />
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {engineMsg}
            </span>
          </div>

          <button
            className="btn btn-sm"
            style={{
              background: '#1e293b',
              color: '#e2e8f0',
              borderColor: '#334155',
              width: '100%',
              justifyContent: 'center',
            }}
            onClick={handleSwitchRole}
          >
            <LogOut size={13} /> Switch Student / Tutor Role
          </button>

          {licenseInfo?.activated && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 6,
                padding: '6px 9px',
                borderRadius: 8,
                background: 'rgba(16, 185, 129, 0.12)',
                border: '1px solid rgba(16, 185, 129, 0.28)',
                fontSize: 11.5,
                color: '#a7f3d0',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                <KeyRound size={12} /> {licenseInfo.edition || 'Licensed'}
              </span>
              <button
                onClick={() => {
                  if (window.confirm('Deactivate license on this computer and return to the License Activation window?')) {
                    if (window.codingAdventureAPI?.clearOnlineAuth) {
                      window.codingAdventureAPI.clearOnlineAuth();
                    } else {
                      window.codingAdventureAPI?.deactivateLicense();
                    }
                  }
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#cbd5e1',
                  fontSize: 11,
                  cursor: 'pointer',
                  textDecoration: 'underline',
                  padding: 0,
                }}
              >
                Switch
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <div className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <span className={`pill ${isTutor ? 'pill-purple' : 'pill-blue'}`}>
              {isTutor ? 'Tutor View' : 'Student View'}
            </span>
            <strong style={{ fontSize: 15 }}>
              {view === 'dashboard' && '36-Session Adventure Map'}
              {view === 'session' && `Session ${currentSessionObj.id}: ${currentSessionObj.title}`}
              {view === 'sandbox' && 'Python Code & Tracing Sandbox'}
              {view === 'mistakes' && 'Student Mistake Notebook'}
              {view === 'tutor' && `Tutor Homework Review & Notes — ${activeStudent.name}`}
              {view === 'report' && `Progress Report — ${activeStudent.name}`}
            </strong>
          </div>
          <div className="topbar-right">
            <ConnectionAndTimerBar snapshot={onlineSnap} />
            {syncBadge && <span className="pill pill-green">{syncBadge}</span>}
            <span className="pill pill-amber">
              <Star size={13} className="star-on" /> {summary.totalStars} Stars
            </span>
            {isTutor && view !== 'tutor' && (
              <button className="btn btn-purple btn-sm" onClick={() => setView('tutor')}>
                <GraduationCap size={14} /> Tutor Hub
              </button>
            )}
            {!isTutor && view !== 'dashboard' && (
              <button className="btn btn-primary btn-sm" onClick={() => setView('dashboard')}>
                <MapIcon size={14} /> All 36 Sessions
              </button>
            )}
          </div>
        </header>

        <SessionWarningBanner snapshot={onlineSnap} />

        <main className="content-scroll">
          {view === 'dashboard' && (
            <DashboardView
              role={roleConfig.role}
              student={activeStudent}
              onOpenSession={handleOpenSession}
              onOpenStartingCheck={() => setShowStartingCheck(true)}
              onOpenMistakes={() => setView('mistakes')}
              onOpenTutorHub={() => setView('tutor')}
            />
          )}

          {view === 'session' && (
            <SessionView
              role={roleConfig.role}
              student={activeStudent}
              session={currentSessionObj}
              onSelectSession={handleOpenSession}
              onUpdateSessionProgress={handleUpdateSessionProgress}
              onRecordMistake={handleRecordMistake}
            />
          )}

          {view === 'sandbox' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="card">
                <h2 style={{ margin: '0 0 4px', fontSize: 19 }}>Python Code & Tracing Sandbox</h2>
                <div style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>
                  Experiment freely! Try running Python, testing SQLite or datetime, or clicking <strong>Trace Code</strong> to step through variables line by line.
                </div>
              </div>
              <CodeEditorPanel
                code={sandboxCode}
                onChange={setSandboxCode}
                sessionId={selectedSessionId}
                title="Free Sandbox"
                onRecordMistake={handleRecordMistake}
              />
            </div>
          )}

          {view === 'mistakes' && (
            <MistakeNotebookView
              student={activeStudent}
              onMarkMastered={handleMarkMistakeMastered}
              onOpenSession={handleOpenSession}
            />
          )}

          {isTutor && view === 'tutor' && (
            <TutorHubView
              student={activeStudent}
              onUpdateSessionProgress={handleUpdateSessionProgress}
              onSetCurrentSession={(id) => {
                setSelectedSessionId(id);
                updateActiveStudent((st) => ({
                  ...st,
                  currentSessionId: id,
                  tutorAssignedSessionId: id,
                }));
              }}
              onOpenSession={handleOpenSession}
            />
          )}

          {view === 'report' && (
            <ProgressReportView
              student={activeStudent}
              onOpenSession={handleOpenSession}
            />
          )}
        </main>
      </div>

      {showStartingCheck && (
        <StartingCheckModal
          student={activeStudent}
          onClose={() => setShowStartingCheck(false)}
          onApplyResult={handleApplyStartingCheck}
        />
      )}

      {/* Mandatory Online, Revocation & 10-Minute Session Lock Overlay (Desktop Mode) */}
      {window.codingAdventureAPI?.isDesktop && (
        <WorkspaceLockOverlay
          snapshot={onlineSnap}
          startingSession={startingOnlineSession}
          onStartSession={async () => {
            if (!window.codingAdventureAPI?.startOnlineSession) return;
            setStartingOnlineSession(true);
            const res = await window.codingAdventureAPI.startOnlineSession();
            if (res.snapshot) setOnlineSnap(res.snapshot);
            setStartingOnlineSession(false);
          }}
          onRetryConnection={async () => {
            if (!window.codingAdventureAPI?.verifyOnlineNow) return;
            const snap = await window.codingAdventureAPI.verifyOnlineNow();
            setOnlineSnap(snap);
          }}
          onSwitchLicense={() => {
            window.codingAdventureAPI?.clearOnlineAuth?.();
          }}
        />
      )}
    </div>
  );
};

export default App;
