import React, { useState } from 'react';
import {
  GraduationCap,
  CheckCircle2,
  AlertCircle,
  FileText,
  ExternalLink,
  Play,
  Compass,
  NotebookPen,
} from 'lucide-react';
import { SessionProgress, StudentProfile } from '../types';
import { COURSE_SESSIONS } from '../data/curriculum';
import { pythonRunner } from '../services/pythonRunner';
import { HighlightedCodeBlock } from '../utils/syntaxHighlight';

interface TutorHubViewProps {
  student: StudentProfile;
  onUpdateSessionProgress: (sessionId: number, updater: (prev: SessionProgress) => SessionProgress) => void;
  onSetCurrentSession: (sessionId: number) => void;
  onOpenSession: (sessionId: number) => void;
}

export const TutorHubView: React.FC<TutorHubViewProps> = ({
  student,
  onUpdateSessionProgress,
  onSetCurrentSession,
  onOpenSession,
}) => {
  const [filter, setFilter] = useState<'pending' | 'submitted_any' | 'all'>('pending');
  const [selectedSessionId, setSelectedSessionId] = useState<number>(() => {
    const firstPending = COURSE_SESSIONS.find(
      (s) => student.sessions[s.id]?.homework.status === 'submitted'
    );
    return firstPending?.id || student.currentSessionId || 1;
  });
  const [testOutput, setTestOutput] = useState<string | null>(null);
  const [runningCode, setRunningCode] = useState(false);

  const visibleSessions = COURSE_SESSIONS.filter((s) => {
    const st = student.sessions[s.id]?.homework.status;
    if (filter === 'pending') return st === 'submitted' || st === 'needs_revision';
    if (filter === 'submitted_any') return st !== 'not_started';
    return true;
  });

  const activeSession = COURSE_SESSIONS.find((s) => s.id === selectedSessionId) || COURSE_SESSIONS[0];
  const activeProgress = student.sessions[activeSession.id];

  const handleRunHomeworkCode = async () => {
    setRunningCode(true);
    const codeToRun =
      activeProgress.homework.code?.trim() ||
      activeProgress.homework.attachedFile?.previewText ||
      '';
    const res = await pythonRunner.run(codeToRun);
    setRunningCode(false);
    if (res.ok) {
      setTestOutput(res.stdout || '(Ran cleanly with no output)');
    } else {
      setTestOutput(`${res.errorType}: ${res.errorMessage}`);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Tutor Header + Path Control */}
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
        <div>
          <h1 style={{ margin: '0 0 4px', fontSize: 21, display: 'flex', alignItems: 'center', gap: 8 }}>
            <GraduationCap size={22} color="#2563eb" /> Tutor Review Hub — {student.name}
          </h1>
          <div style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>
            Review homework submissions, test student code, leave comments, award Homework Hero stars, and manage session notes.
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--surface-alt)', padding: '8px 12px', borderRadius: 10, border: '1px solid var(--border)' }}>
          <Compass size={16} color="#2563eb" />
          <span style={{ fontSize: 13, fontWeight: 600 }}>Active Session Path:</span>
          <select
            className="input"
            style={{ width: 'auto', padding: '5px 8px', fontSize: 13 }}
            value={student.currentSessionId}
            onChange={(e) => onSetCurrentSession(Number(e.target.value))}
          >
            {COURSE_SESSIONS.map((s) => (
              <option key={s.id} value={s.id}>
                Session {s.id}: {s.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Split View */}
      <div style={{ display: 'grid', gridTemplateColumns: '320px minmax(0, 1fr)', gap: 16, alignItems: 'start' }}>
        {/* Left: Submission Queue */}
        <div className="card" style={{ padding: 14 }}>
          <div style={{ display: 'flex', gap: 6, marginBottom: 12, flexWrap: 'wrap' }}>
            <button
              className={`btn btn-sm ${filter === 'pending' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setFilter('pending')}
            >
              Needs Review
            </button>
            <button
              className={`btn btn-sm ${filter === 'submitted_any' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setFilter('submitted_any')}
            >
              Active
            </button>
            <button
              className={`btn btn-sm ${filter === 'all' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setFilter('all')}
            >
              All {COURSE_SESSIONS.length}
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 540, overflowY: 'auto' }}>
            {visibleSessions.length === 0 ? (
              <div style={{ padding: 18, textAlign: 'center', fontSize: 13, color: 'var(--text-muted)' }}>
                No homework items in this filter. Switch to "All {COURSE_SESSIONS.length}" to inspect any session!
              </div>
            ) : (
              visibleSessions.map((s) => {
                const hw = student.sessions[s.id].homework;
                const isSelected = s.id === selectedSessionId;
                return (
                  <button
                    key={s.id}
                    onClick={() => {
                      setSelectedSessionId(s.id);
                      setTestOutput(null);
                    }}
                    style={{
                      padding: '10px 12px',
                      borderRadius: 9,
                      border: `1.5px solid ${isSelected ? '#2563eb' : 'var(--border)'}`,
                      background: isSelected ? '#eff6ff' : 'var(--surface)',
                      textAlign: 'left',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 }}>
                      <strong style={{ fontSize: 13 }}>Session {s.id}</strong>
                      <span
                        className={`pill ${
                          hw.status === 'completed'
                            ? 'pill-green'
                            : hw.status === 'submitted'
                            ? 'pill-blue'
                            : hw.status === 'needs_revision'
                            ? 'pill-amber'
                            : 'pill-slate'
                        }`}
                        style={{ fontSize: 10.5 }}
                      >
                        {hw.status.replace('_', ' ')}
                      </span>
                    </div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{s.title}</div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right: Detailed Review Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 10 }}>
              <div>
                <h2 style={{ margin: 0, fontSize: 18 }}>
                  Session {activeSession.id}: {activeSession.homework.title}
                </h2>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>
                  Quiz best: {activeProgress.quiz.attempts > 0 ? `${activeProgress.quiz.bestScore}%` : 'Not taken'} · Exercises: {activeProgress.completedExercises.length}/{activeSession.exercises.length}
                </div>
              </div>
              <button className="btn btn-outline btn-sm" onClick={() => onOpenSession(activeSession.id)}>
                Open Full Session
              </button>
            </div>

            <div style={{ fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 12 }}>
              <strong>Assignment:</strong> {activeSession.homework.prompt}
            </div>

            {/* Attached File */}
            {activeProgress.homework.attachedFile && (
              <div
                className="card-subtle"
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <FileText size={16} color="#2563eb" />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 13.5 }}>
                      Attached File: {activeProgress.homework.attachedFile.fileName}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-light)' }}>
                      Uploaded {new Date(activeProgress.homework.attachedFile.uploadedAt).toLocaleString()}
                    </div>
                  </div>
                </div>
                {activeProgress.homework.attachedFile.storedPath && window.codingAdventureAPI?.openHomeworkFile && (
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() =>
                      window.codingAdventureAPI?.openHomeworkFile(
                        activeProgress.homework.attachedFile!.storedPath!
                      )
                    }
                  >
                    <ExternalLink size={13} /> Open File
                  </button>
                )}
              </div>
            )}

            {/* Submitted Code Preview + Run */}
            <div style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <strong style={{ fontSize: 13 }}>Student Submitted Code</strong>
                <button className="btn btn-success btn-sm" onClick={handleRunHomeworkCode} disabled={runningCode}>
                  <Play size={13} /> {runningCode ? 'Running...' : 'Run Student Code'}
                </button>
              </div>
              <HighlightedCodeBlock
                code={activeProgress.homework.code || activeProgress.homework.attachedFile?.previewText || '# (No code written yet)'}
                title={`session_${activeSession.id}_homework.py`}
                maxHeight={240}
              />
              {testOutput !== null && (
                <pre
                  style={{
                    background: '#020617',
                    color: '#a7f3d0',
                    padding: 10,
                    borderRadius: 8,
                    fontSize: 12.5,
                    marginTop: 6,
                    whiteSpace: 'pre-wrap',
                  }}
                >
                  {testOutput}
                </pre>
              )}
            </div>

            {/* Tutor Comment & Grade Actions */}
            <div style={{ marginBottom: 12 }}>
              <label style={{ display: 'block', fontWeight: 700, fontSize: 13.5, marginBottom: 6 }}>
                Tutor Comment for {student.name}
              </label>
              <textarea
                className="textarea"
                placeholder="Write encouraging feedback, praise what worked well, or suggest one thing to improve..."
                value={activeProgress.homework.tutorComment}
                onChange={(e) =>
                  onUpdateSessionProgress(activeSession.id, (prev) => ({
                    ...prev,
                    homework: { ...prev.homework, tutorComment: e.target.value },
                  }))
                }
              />
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                className="btn btn-success"
                onClick={() =>
                  onUpdateSessionProgress(activeSession.id, (prev) => ({
                    ...prev,
                    homework: {
                      ...prev.homework,
                      status: 'completed',
                      reviewedAt: new Date().toISOString(),
                    },
                  }))
                }
              >
                <CheckCircle2 size={16} /> Mark Complete & Award Star
              </button>
              <button
                className="btn btn-warning"
                onClick={() =>
                  onUpdateSessionProgress(activeSession.id, (prev) => ({
                    ...prev,
                    homework: {
                      ...prev.homework,
                      status: 'needs_revision',
                      reviewedAt: new Date().toISOString(),
                    },
                  }))
                }
              >
                <AlertCircle size={16} /> Request Revision
              </button>
            </div>
          </div>

          {/* Quick Tutor Notes Editor for this session */}
          <div className="card">
            <h3 style={{ margin: '0 0 10px', fontSize: 15.5, display: 'flex', alignItems: 'center', gap: 8 }}>
              <NotebookPen size={17} color="#2563eb" /> Session {activeSession.id} Tutor Notes
            </h3>
            <div className="grid-3">
              <div>
                <label style={{ fontSize: 12.5, fontWeight: 700, color: '#065f46' }}>What went well</label>
                <textarea
                  className="textarea"
                  style={{ marginTop: 4, minHeight: 74 }}
                  value={activeProgress.tutorNotes.wentWell}
                  onChange={(e) =>
                    onUpdateSessionProgress(activeSession.id, (prev) => ({
                      ...prev,
                      tutorNotes: { ...prev.tutorNotes, wentWell: e.target.value, updatedAt: new Date().toISOString() },
                    }))
                  }
                />
              </div>
              <div>
                <label style={{ fontSize: 12.5, fontWeight: 700, color: '#b45309' }}>What needs practice</label>
                <textarea
                  className="textarea"
                  style={{ marginTop: 4, minHeight: 74 }}
                  value={activeProgress.tutorNotes.needsPractice}
                  onChange={(e) =>
                    onUpdateSessionProgress(activeSession.id, (prev) => ({
                      ...prev,
                      tutorNotes: { ...prev.tutorNotes, needsPractice: e.target.value, updatedAt: new Date().toISOString() },
                    }))
                  }
                />
              </div>
              <div>
                <label style={{ fontSize: 12.5, fontWeight: 700, color: '#1d4ed8' }}>Revisit next time</label>
                <textarea
                  className="textarea"
                  style={{ marginTop: 4, minHeight: 74 }}
                  value={activeProgress.tutorNotes.revisitNextTime}
                  onChange={(e) =>
                    onUpdateSessionProgress(activeSession.id, (prev) => ({
                      ...prev,
                      tutorNotes: { ...prev.tutorNotes, revisitNextTime: e.target.value, updatedAt: new Date().toISOString() },
                    }))
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
