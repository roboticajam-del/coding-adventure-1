import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Code2,
  ClipboardCheck,
  FileUp,
  HelpCircle,
  NotebookPen,
  Star,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Lightbulb,
  Upload,
  FileText,
  Sparkles,
  RefreshCw,
  AlertCircle,
} from 'lucide-react';
import {
  AppRole,
  MistakeEntry,
  PythonRunResult,
  SessionContent,
  SessionProgress,
  StudentProfile,
} from '../types';
import { COURSE_SESSIONS } from '../data/curriculum';
import { calculateSessionStars, evaluateExercise } from '../utils/progress';
import { HighlightedCodeBlock } from '../utils/syntaxHighlight';
import { CodeEditorPanel } from './CodeEditorPanel';
import { ConceptVideoPlayer } from './ConceptVideoPlayer';

interface SessionViewProps {
  role: AppRole;
  student: StudentProfile;
  session: SessionContent;
  onSelectSession: (sessionId: number) => void;
  onUpdateSessionProgress: (sessionId: number, updater: (prev: SessionProgress) => SessionProgress) => void;
  onRecordMistake: (entry: MistakeEntry) => void;
}

type SessionTab = 'lesson' | 'example' | 'exercises' | 'homework' | 'quiz' | 'notes';

export const SessionView: React.FC<SessionViewProps> = ({
  role,
  student,
  session,
  onSelectSession,
  onUpdateSessionProgress,
  onRecordMistake,
}) => {
  const [activeTab, setActiveTab] = useState<SessionTab>('lesson');
  const [selectedExIndex, setSelectedExIndex] = useState(0);
  const [exampleCode, setExampleCode] = useState(session.tutorExample.code);
  const [reviewCode, setReviewCode] = useState(session.reviewActivity?.starterCode || '');
  const [reviewPassed, setReviewPassed] = useState(false);
  const [revealedHints, setRevealedHints] = useState<Record<string, number>>({});
  const [exerciseFeedback, setExerciseFeedback] = useState<Record<string, { passed: boolean; msg: string }>>({});
  const [protectedSolutions, setProtectedSolutions] = useState<
    Record<string, { loading?: boolean; code?: string; explanation?: string; error?: string }>
  >({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizHintsShown, setQuizHintsShown] = useState<Record<string, boolean>>({});
  const [hwSubmitToast, setHwSubmitToast] = useState(false);

  const progress = student.sessions[session.id];
  const prevProgress = session.id > 1 ? student.sessions[session.id - 1] : undefined;
  const stars = calculateSessionStars(progress, session);

  useEffect(() => {
    setActiveTab('lesson');
    setSelectedExIndex(0);
    setExampleCode(session.tutorExample.code);
    setReviewCode(session.reviewActivity?.starterCode || '');
    setReviewPassed(progress.reviewCompleted);
    setRevealedHints({});
    setExerciseFeedback({});
    setQuizAnswers(progress.quiz.lastAnswers || {});
    setQuizSubmitted(false);
    setQuizHintsShown({});
  }, [session.id]);

  const currentExercise = session.exercises[selectedExIndex] || session.exercises[0];
  const currentExCode =
    (currentExercise && progress.exerciseCode[currentExercise.id]) ??
    currentExercise?.starterCode ??
    '';

  const handleExerciseRun = (res: PythonRunResult) => {
    if (!currentExercise) return;
    const evaluation = evaluateExercise(currentExercise, currentExCode, res);
    setExerciseFeedback((prev) => ({
      ...prev,
      [currentExercise.id]: { passed: evaluation.passed, msg: evaluation.feedback },
    }));
    if (evaluation.passed && !progress.completedExercises.includes(currentExercise.id)) {
      onUpdateSessionProgress(session.id, (prev) => ({
        ...prev,
        completedExercises: [...prev.completedExercises, currentExercise.id],
      }));
    }
  };

  const handleReviewRun = (res: PythonRunResult) => {
    if (!session.reviewActivity || !res.ok) return;
    const expected = session.reviewActivity.expectedOutputContains || [];
    const ok = expected.every((txt) => res.stdout.toLowerCase().includes(txt.toLowerCase()));
    if (ok) {
      setReviewPassed(true);
      onUpdateSessionProgress(session.id, (prev) => ({ ...prev, reviewCompleted: true }));
    }
  };

  const handlePickHomeworkFile = async () => {
    if (window.codingAdventureAPI?.pickHomeworkFile) {
      const picked = await window.codingAdventureAPI.pickHomeworkFile();
      if (!picked) return;
      onUpdateSessionProgress(session.id, (prev) => ({
        ...prev,
        homework: {
          ...prev.homework,
          attachedFile: {
            fileName: picked.fileName,
            storedPath: picked.storedPath,
            sizeBytes: picked.sizeBytes,
            previewText: picked.previewText,
            uploadedAt: new Date().toISOString(),
          },
        },
      }));
      return;
    }
    // Browser fallback file picker
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.py,.txt,.md,.json,.csv,.pdf,.zip';
    input.onchange = () => {
      const file = input.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        onUpdateSessionProgress(session.id, (prev) => ({
          ...prev,
          homework: {
            ...prev.homework,
            attachedFile: {
              fileName: file.name,
              sizeBytes: file.size,
              previewText: typeof reader.result === 'string' ? reader.result.slice(0, 50000) : '',
              uploadedAt: new Date().toISOString(),
            },
          },
        }));
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const handleSubmitHomework = () => {
    onUpdateSessionProgress(session.id, (prev) => ({
      ...prev,
      homework: {
        ...prev.homework,
        status: 'submitted',
        submittedAt: new Date().toISOString(),
      },
    }));
    setHwSubmitToast(true);
    window.setTimeout(() => setHwSubmitToast(false), 3500);
  };

  const handleGradeQuiz = () => {
    const total = session.quiz.length;
    let correct = 0;
    session.quiz.forEach((q) => {
      if (quizAnswers[q.id] === q.correctIndex) correct++;
    });
    const pct = Math.round((correct / total) * 100);
    const passed = pct >= 70;
    setQuizSubmitted(true);
    onUpdateSessionProgress(session.id, (prev) => ({
      ...prev,
      quiz: {
        bestScore: Math.max(prev.quiz.bestScore, pct),
        attempts: prev.quiz.attempts + 1,
        passed: prev.quiz.passed || passed,
        lastAnswers: { ...quizAnswers },
        completedAt: new Date().toISOString(),
      },
    }));
  };

  const prevNotesText =
    prevProgress?.tutorNotes.revisitNextTime?.trim() ||
    prevProgress?.tutorNotes.needsPractice?.trim();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Session Header */}
      <div className="card" style={{ padding: '16px 20px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <span
                className="pill"
                style={{ background: `${session.worldColor}20`, color: session.worldColor }}
              >
                {session.world}
              </span>
              <span className="pill pill-slate">Session {session.id} of {COURSE_SESSIONS.length}</span>
              {session.sectionProjectBadge && (
                <span className="pill pill-purple">{session.sectionProjectBadge}</span>
              )}
            </div>
            <h1 style={{ margin: '4px 0 2px', fontSize: 22 }}>{session.title}</h1>
            <div style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>{session.subtitle}</div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              className="btn btn-outline btn-sm"
              disabled={session.id <= 1}
              onClick={() => onSelectSession(session.id - 1)}
            >
              <ChevronLeft size={15} /> Prev
            </button>
            <button
              className="btn btn-outline btn-sm"
              disabled={session.id >= COURSE_SESSIONS.length}
              onClick={() => onSelectSession(session.id + 1)}
            >
              Next <ChevronRight size={15} />
            </button>
          </div>
        </div>

        {/* 4-Star Goal Checklist */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: 10,
            marginTop: 14,
            paddingTop: 12,
            borderTop: '1px solid var(--border)',
          }}
        >
          {[
            {
              label: 'Lesson Explorer',
              desc: 'Read lesson & run/trace example',
              earned: stars.lesson,
              tab: 'lesson' as SessionTab,
            },
            {
              label: 'Code Builder',
              desc: `Complete ${session.exercises.length} guided exercises`,
              earned: stars.exercises,
              tab: 'exercises' as SessionTab,
            },
            {
              label: 'Quiz Whiz',
              desc: 'Score 70%+ on session quiz',
              earned: stars.quiz,
              tab: 'quiz' as SessionTab,
            },
            {
              label: 'Homework Hero',
              desc: 'Submit HW & tutor marks complete',
              earned: stars.homework,
              tab: 'homework' as SessionTab,
            },
          ].map((goal) => (
            <button
              key={goal.label}
              onClick={() => setActiveTab(goal.tab)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '8px 10px',
                borderRadius: 9,
                border: `1px solid ${goal.earned ? '#fcd34d' : 'var(--border)'}`,
                background: goal.earned ? '#fffbeb' : 'var(--surface-alt)',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <Star size={18} className={goal.earned ? 'star-on' : 'star-off'} style={{ flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text)' }}>{goal.label}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{goal.desc}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Previous Session Notes Banner (Tutor View only) */}
      {role === 'tutor' && prevNotesText && (
        <div
          className="card"
          style={{
            background: '#eff6ff',
            borderColor: '#bfdbfe',
            padding: '12px 16px',
            display: 'flex',
            alignItems: 'flex-start',
            gap: 10,
          }}
        >
          <NotebookPen size={18} color="#2563eb" style={{ marginTop: 2, flexShrink: 0 }} />
          <div style={{ fontSize: 13 }}>
            <strong style={{ color: '#1e40af' }}>
              Prep from Session {session.id - 1} Tutor Notes:
            </strong>{' '}
            {prevProgress?.tutorNotes.revisitNextTime && (
              <span>Revisit: {prevProgress.tutorNotes.revisitNextTime} </span>
            )}
            {prevProgress?.tutorNotes.needsPractice && (
              <span>· Needs practice: {prevProgress.tutorNotes.needsPractice}</span>
            )}
          </div>
        </div>
      )}

      {/* Session Tabs (Tutor Notes shown only in Tutor View) */}
      <div className="tabs">
        <button className={`tab-btn ${activeTab === 'lesson' ? 'active' : ''}`} onClick={() => setActiveTab('lesson')}>
          <BookOpen size={15} /> 1. Lesson & Warm-Up
        </button>
        <button className={`tab-btn ${activeTab === 'example' ? 'active' : ''}`} onClick={() => setActiveTab('example')}>
          <Sparkles size={15} /> 2. Tutor Example
        </button>
        <button className={`tab-btn ${activeTab === 'exercises' ? 'active' : ''}`} onClick={() => setActiveTab('exercises')}>
          <Code2 size={15} /> 3. Guided Exercises ({progress.completedExercises.length}/{session.exercises.length})
        </button>
        <button className={`tab-btn ${activeTab === 'homework' ? 'active' : ''}`} onClick={() => setActiveTab('homework')}>
          <FileUp size={15} /> 4. Homework
        </button>
        <button className={`tab-btn ${activeTab === 'quiz' ? 'active' : ''}`} onClick={() => setActiveTab('quiz')}>
          <ClipboardCheck size={15} /> 5. {session.id === COURSE_SESSIONS.length ? 'Final Exam' : 'Session Quiz'}
        </button>
        {role === 'tutor' && (
          <button className={`tab-btn ${activeTab === 'notes' ? 'active' : ''}`} onClick={() => setActiveTab('notes')}>
            <NotebookPen size={15} /> 6. Tutor Notes
          </button>
        )}
      </div>

      {/* TAB 1: LESSON & GOALS */}
      {activeTab === 'lesson' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <ConceptVideoPlayer sessionId={session.id} isAdmin={role === 'tutor'} />

          <div className="card">
            <h3 style={{ marginTop: 0, marginBottom: 10 }}>Learning Goals</h3>
            <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.7, fontSize: 14.5 }}>
              {session.learningGoals.map((goal, idx) => (
                <li key={idx}>{goal}</li>
              ))}
            </ul>
          </div>

          <div className="grid-2">
            {session.explanation.map((block, idx) => (
              <div key={idx} className="card">
                <h3 style={{ marginTop: 0, marginBottom: 8, color: '#1d4ed8', fontSize: 16 }}>
                  {block.heading}
                </h3>
                <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.65, color: 'var(--text-muted)' }}>
                  {block.body}
                </p>
                {block.tip && (
                  <div
                    style={{
                      marginTop: 12,
                      padding: '10px 12px',
                      borderRadius: 8,
                      background: '#fffbeb',
                      border: '1px solid #fde68a',
                      fontSize: 13,
                      color: '#92400e',
                      display: 'flex',
                      gap: 8,
                    }}
                  >
                    <Lightbulb size={16} style={{ flexShrink: 0, marginTop: 1 }} />
                    <span>
                      <strong>Tip:</strong> {block.tip}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Spiral Review Activity (Sessions 2-24) */}
          {session.reviewActivity && (
            <div className="card" style={{ borderColor: '#c4b5fd', background: '#faf5ff' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <RefreshCw size={17} color="#7c3aed" />
                  <h3 style={{ margin: 0, fontSize: 15.5, color: '#5b21b6' }}>
                    Spiral Review Warm-Up (From Session {session.reviewActivity.fromSession})
                  </h3>
                </div>
                {reviewPassed && <span className="pill pill-green">Warm-Up Complete!</span>}
              </div>
              <p style={{ marginTop: 0, fontSize: 14 }}>{session.reviewActivity.prompt}</p>
              <CodeEditorPanel
                code={reviewCode}
                onChange={setReviewCode}
                starterCode={session.reviewActivity.starterCode}
                sessionId={session.id}
                title="Warm-Up Sandbox"
                onRunComplete={handleReviewRun}
                onRecordMistake={onRecordMistake}
              />
            </div>
          )}

          <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14.5 }}>
                {progress.lessonCompleted ? 'Lesson marked as read!' : 'Finished reading the lesson together?'}
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                Mark lesson read AND run/trace the Tutor Example to earn the Lesson Explorer star.
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                className={`btn ${progress.lessonCompleted ? 'btn-success' : 'btn-primary'}`}
                onClick={() =>
                  onUpdateSessionProgress(session.id, (prev) => ({
                    ...prev,
                    lessonCompleted: true,
                  }))
                }
              >
                <CheckCircle2 size={16} /> {progress.lessonCompleted ? 'Lesson Read ✓' : 'Mark Lesson Read'}
              </button>
              <button className="btn btn-outline" onClick={() => setActiveTab('example')}>
                Go to Tutor Example →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: TUTOR EXAMPLE */}
      {activeTab === 'example' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <div>
                <h3 style={{ margin: '0 0 4px' }}>{session.tutorExample.title}</h3>
                <div style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>{session.tutorExample.description}</div>
              </div>
              {progress.exampleRunOrTraced && (
                <span className="pill pill-green">
                  <CheckCircle2 size={13} /> Example Practiced!
                </span>
              )}
            </div>
          </div>

          <CodeEditorPanel
            code={exampleCode}
            onChange={setExampleCode}
            starterCode={session.tutorExample.code}
            sessionId={session.id}
            title={`Tutor Example — ${session.tutorExample.title}`}
            sampleInputs={session.tutorExample.sampleInputs}
            onRunComplete={() =>
              onUpdateSessionProgress(session.id, (prev) => ({ ...prev, exampleRunOrTraced: true }))
            }
            onTraceComplete={() =>
              onUpdateSessionProgress(session.id, (prev) => ({ ...prev, exampleRunOrTraced: true }))
            }
            onRecordMistake={onRecordMistake}
          />

          {role === 'tutor' && (
            <div className="card" style={{ background: '#f8fafc' }}>
              <h4 style={{ margin: '0 0 8px', fontSize: 14, color: '#1e40af' }}>
                Tutor Discussion Prompts (1-on-1 Guide)
              </h4>
              <ul style={{ margin: 0, paddingLeft: 20, fontSize: 13.5, lineHeight: 1.65 }}>
                {session.tutorExample.talkingPoints.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: GUIDED EXERCISES */}
      {activeTab === 'exercises' && currentExercise && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {session.exercises.map((ex, idx) => {
              const isDone = progress.completedExercises.includes(ex.id);
              return (
                <button
                  key={ex.id}
                  className={`btn ${selectedExIndex === idx ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => setSelectedExIndex(idx)}
                >
                  {isDone ? <CheckCircle2 size={15} /> : <Code2 size={15} />}
                  Exercise {idx + 1}: {ex.title}
                </button>
              );
            })}
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
              <h3 style={{ margin: 0 }}>{currentExercise.title}</h3>
              {progress.completedExercises.includes(currentExercise.id) && (
                <span className="pill pill-green">
                  <CheckCircle2 size={13} /> Completed!
                </span>
              )}
            </div>
            <p style={{ fontSize: 14.5, lineHeight: 1.6, margin: '8px 0 10px' }}>{currentExercise.prompt}</p>
            <div style={{ fontSize: 12.5, color: 'var(--text-light)' }}>
              <strong>Goal Check:</strong> {currentExercise.check.description}
            </div>

            {/* Progressive Hints */}
            <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <button
                  className="btn btn-outline btn-sm"
                  disabled={(revealedHints[currentExercise.id] || 0) >= currentExercise.hints.length}
                  onClick={() =>
                    setRevealedHints((prev) => ({
                      ...prev,
                      [currentExercise.id]: Math.min(
                        (prev[currentExercise.id] || 0) + 1,
                        currentExercise.hints.length
                      ),
                    }))
                  }
                >
                  <Lightbulb size={14} color="#d97706" />
                  {(revealedHints[currentExercise.id] || 0) === 0
                    ? 'Show Hint 1'
                    : (revealedHints[currentExercise.id] || 0) < currentExercise.hints.length
                    ? `Show Hint ${(revealedHints[currentExercise.id] || 0) + 1}`
                    : 'All Hints Shown'}
                </button>
                <span style={{ fontSize: 12, color: 'var(--text-light)' }}>
                  Hints nudge you in the right direction without spoiling the challenge!
                </span>
                {window.codingAdventureAPI?.getProtectedSolution && (
                  <button
                    className="btn btn-outline btn-sm"
                    style={{ marginLeft: 'auto' }}
                    disabled={protectedSolutions[currentExercise.id]?.loading}
                    onClick={async () => {
                      const exId = currentExercise.id;
                      setProtectedSolutions((p) => ({ ...p, [exId]: { loading: true } }));
                      const res = await window.codingAdventureAPI!.getProtectedSolution!(session.id, exId);
                      if (res.ok && res.solution) {
                        setProtectedSolutions((p) => ({
                          ...p,
                          [exId]: { code: res.solution!.solutionCode, explanation: res.solution!.explanation },
                        }));
                      } else {
                        setProtectedSolutions((p) => ({
                          ...p,
                          [exId]: { error: res.error || 'Online license required for protected solutions.' },
                        }));
                      }
                    }}
                  >
                    {protectedSolutions[currentExercise.id]?.loading
                      ? 'Verifying with Server...'
                      : 'View Official Solution (Licensed)'}
                  </button>
                )}
              </div>
              {protectedSolutions[currentExercise.id]?.error && (
                <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#b91c1c', borderRadius: 8, padding: '8px 12px', fontSize: 13 }}>
                  {protectedSolutions[currentExercise.id].error}
                </div>
              )}
              {protectedSolutions[currentExercise.id]?.code && (
                <div style={{ marginTop: 6 }}>
                  <HighlightedCodeBlock
                    code={protectedSolutions[currentExercise.id].code!}
                    title={`official_solution_${currentExercise.id}.py`}
                    maxHeight={220}
                  />
                  {protectedSolutions[currentExercise.id].explanation && (
                    <div style={{ fontSize: 12.5, color: '#065f46', marginTop: 6 }}>
                      <strong>Explanation:</strong> {protectedSolutions[currentExercise.id].explanation}
                    </div>
                  )}
                </div>
              )}
              {currentExercise.hints.slice(0, revealedHints[currentExercise.id] || 0).map((h, i) => (
                <div
                  key={i}
                  style={{
                    background: '#fffbeb',
                    border: '1px solid #fde68a',
                    borderRadius: 8,
                    padding: '8px 12px',
                    fontSize: 13,
                    color: '#92400e',
                  }}
                >
                  <strong>Hint {i + 1}:</strong> {h}
                </div>
              ))}
            </div>
          </div>

          <CodeEditorPanel
            code={currentExCode}
            onChange={(val) =>
              onUpdateSessionProgress(session.id, (prev) => ({
                ...prev,
                exerciseCode: { ...prev.exerciseCode, [currentExercise.id]: val },
              }))
            }
            starterCode={currentExercise.starterCode}
            sessionId={session.id}
            title={`Exercise: ${currentExercise.title}`}
            sampleInputs={currentExercise.sampleInputs}
            onRunComplete={handleExerciseRun}
            onRecordMistake={onRecordMistake}
          />

          {exerciseFeedback[currentExercise.id] && (
            <div
              className="card"
              style={{
                background: exerciseFeedback[currentExercise.id].passed ? '#ecfdf5' : '#fffbeb',
                borderColor: exerciseFeedback[currentExercise.id].passed ? '#a7f3d0' : '#fde68a',
                color: exerciseFeedback[currentExercise.id].passed ? '#065f46' : '#92400e',
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              {exerciseFeedback[currentExercise.id].msg}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: HOMEWORK */}
      {activeTab === 'homework' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <div>
                <h3 style={{ margin: '0 0 4px' }}>{session.homework.title}</h3>
                {session.homework.isFinalProject && <span className="pill pill-purple">Final Capstone Project</span>}
                {session.homework.isSectionProject && <span className="pill pill-purple">Section Mini-Project</span>}
              </div>
              <span
                className={`pill ${
                  progress.homework.status === 'completed'
                    ? 'pill-green'
                    : progress.homework.status === 'submitted'
                    ? 'pill-blue'
                    : progress.homework.status === 'needs_revision'
                    ? 'pill-amber'
                    : 'pill-slate'
                }`}
              >
                Status: {progress.homework.status.replace('_', ' ').toUpperCase()}
              </span>
            </div>
            <p style={{ fontSize: 14.5, lineHeight: 1.6, margin: '10px 0' }}>{session.homework.prompt}</p>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              <strong>Checklist:</strong>
              <ul style={{ margin: '6px 0 0', paddingLeft: 20 }}>
                {session.homework.checklist.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {progress.homework.tutorComment && (
            <div className="card" style={{ background: '#eff6ff', borderColor: '#bfdbfe' }}>
              <strong style={{ color: '#1e40af', fontSize: 13.5 }}>Tutor Feedback:</strong>
              <p style={{ margin: '6px 0 0', fontSize: 14 }}>{progress.homework.tutorComment}</p>
            </div>
          )}

          <CodeEditorPanel
            code={progress.homework.code}
            onChange={(val) =>
              onUpdateSessionProgress(session.id, (prev) => ({
                ...prev,
                homework: { ...prev.homework, code: val },
              }))
            }
            starterCode={session.homework.starterCode}
            sessionId={session.id}
            title="Homework Code Submission"
            onRecordMistake={onRecordMistake}
          />

          <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <button className="btn btn-outline" onClick={handlePickHomeworkFile}>
                <Upload size={15} /> Attach File (.py, .txt, .pdf, .zip)
              </button>
              {progress.homework.attachedFile && (
                <span className="pill pill-blue">
                  <FileText size={13} /> {progress.homework.attachedFile.fileName} (
                  {Math.max(1, Math.round(progress.homework.attachedFile.sizeBytes / 1024))} KB)
                </span>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              {hwSubmitToast && <span className="pill pill-green">Submitted for Tutor Review!</span>}
              <button className="btn btn-primary" onClick={handleSubmitHomework}>
                <FileUp size={15} />{' '}
                {progress.homework.status === 'not_started' ? 'Submit Homework' : 'Resubmit Homework'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: SESSION QUIZ / FINAL EXAM */}
      {activeTab === 'quiz' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <h3 style={{ margin: '0 0 4px' }}>
                {session.id === COURSE_SESSIONS.length ? 'Coding Adventure 1 — Final Exam' : `Session ${session.id} Check-In Quiz`}
              </h3>
              <div style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>
                Score 70% or higher to earn the Quiz Whiz star. Use hints anytime—retries are always welcome!
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              {progress.quiz.attempts > 0 && (
                <span className={`pill ${progress.quiz.passed ? 'pill-green' : 'pill-amber'}`}>
                  Best: {progress.quiz.bestScore}% ({progress.quiz.attempts} {progress.quiz.attempts === 1 ? 'try' : 'tries'})
                </span>
              )}
            </div>
          </div>

          {session.quiz.map((q, qIdx) => {
            const chosen = quizAnswers[q.id];
            const isCorrect = chosen === q.correctIndex;
            return (
              <div key={q.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>
                    {qIdx + 1}. {q.question}
                  </div>
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() =>
                      setQuizHintsShown((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                    }
                  >
                    <HelpCircle size={14} /> {quizHintsShown[q.id] ? 'Hide Hint' : 'Hint'}
                  </button>
                </div>

                {q.codeSnippet && (
                  <div style={{ margin: '10px 0' }}>
                    <HighlightedCodeBlock code={q.codeSnippet} title={`quiz_q${qIdx + 1}.py`} maxHeight={180} />
                  </div>
                )}

                {quizHintsShown[q.id] && (
                  <div
                    style={{
                      background: '#fffbeb',
                      border: '1px solid #fde68a',
                      borderRadius: 8,
                      padding: '8px 12px',
                      fontSize: 13,
                      color: '#92400e',
                      margin: '8px 0',
                    }}
                  >
                    <strong>Hint:</strong> {q.hint}
                  </div>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 10 }}>
                  {q.options.map((opt, optIdx) => {
                    const selected = chosen === optIdx;
                    let borderColor = selected ? '#2563eb' : 'var(--border)';
                    let bg = selected ? '#eff6ff' : 'var(--surface)';
                    if (quizSubmitted) {
                      if (optIdx === q.correctIndex) {
                        borderColor = '#10b981';
                        bg = '#ecfdf5';
                      } else if (selected && !isCorrect) {
                        borderColor = '#ef4444';
                        bg = '#fef2f2';
                      }
                    }
                    return (
                      <button
                        key={optIdx}
                        onClick={() => {
                          if (!quizSubmitted) {
                            setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                          }
                        }}
                        style={{
                          padding: '10px 14px',
                          borderRadius: 9,
                          border: `1.5px solid ${borderColor}`,
                          background: bg,
                          textAlign: 'left',
                          cursor: quizSubmitted ? 'default' : 'pointer',
                          fontSize: 14,
                          fontWeight: selected ? 700 : 500,
                        }}
                      >
                        {String.fromCharCode(65 + optIdx)}. {opt}
                      </button>
                    );
                  })}
                </div>

                {quizSubmitted && (
                  <div
                    style={{
                      marginTop: 10,
                      padding: '10px 12px',
                      borderRadius: 8,
                      background: isCorrect ? '#ecfdf5' : '#fef2f2',
                      color: isCorrect ? '#065f46' : '#991b1b',
                      fontSize: 13.5,
                    }}
                  >
                    <strong>{isCorrect ? 'Correct!' : 'Good try!'}</strong> {q.explanation}
                  </div>
                )}
              </div>
            );
          })}

          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            {!quizSubmitted ? (
              <button
                className="btn btn-primary"
                disabled={Object.keys(quizAnswers).length < session.quiz.length}
                onClick={handleGradeQuiz}
              >
                <ClipboardCheck size={16} /> Submit Answers
              </button>
            ) : (
              <button
                className="btn btn-outline"
                onClick={() => {
                  setQuizSubmitted(false);
                  setQuizAnswers({});
                }}
              >
                <RefreshCw size={15} /> Retry Quiz to Improve Score
              </button>
            )}
            {!quizSubmitted && Object.keys(quizAnswers).length < session.quiz.length && (
              <span style={{ fontSize: 13, color: 'var(--text-light)' }}>
                Answer all {session.quiz.length} questions to submit.
              </span>
            )}
          </div>
        </div>
      )}

      {/* TAB 6: TUTOR NOTES */}
      {activeTab === 'notes' && (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{ margin: '0 0 4px' }}>Tutor Session Notes — Session {session.id}</h3>
              <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                Saved automatically! Notes from "What to revisit next time" will appear automatically when you open Session {Math.min(COURSE_SESSIONS.length, session.id + 1)}.
              </div>
            </div>
            {progress.tutorNotes.updatedAt && (
              <span style={{ fontSize: 12, color: 'var(--text-light)' }}>
                Last saved: {new Date(progress.tutorNotes.updatedAt).toLocaleString()}
              </span>
            )}
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 700, fontSize: 13.5, marginBottom: 6, color: '#065f46' }}>
              What went well
            </label>
            <textarea
              className="textarea"
              placeholder="e.g. Understood for-loops quickly and traced variables accurately..."
              value={progress.tutorNotes.wentWell}
              onChange={(e) =>
                onUpdateSessionProgress(session.id, (prev) => ({
                  ...prev,
                  tutorNotes: {
                    ...prev.tutorNotes,
                    wentWell: e.target.value,
                    updatedAt: new Date().toISOString(),
                  },
                }))
              }
            />
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 700, fontSize: 13.5, marginBottom: 6, color: '#b45309' }}>
              What needs practice
            </label>
            <textarea
              className="textarea"
              placeholder="e.g. Remembering the colon : at the end of if/for lines..."
              value={progress.tutorNotes.needsPractice}
              onChange={(e) =>
                onUpdateSessionProgress(session.id, (prev) => ({
                  ...prev,
                  tutorNotes: {
                    ...prev.tutorNotes,
                    needsPractice: e.target.value,
                    updatedAt: new Date().toISOString(),
                  },
                }))
              }
            />
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 700, fontSize: 13.5, marginBottom: 6, color: '#1d4ed8' }}>
              What to revisit next time
            </label>
            <textarea
              className="textarea"
              placeholder="e.g. Start next session with a 2-minute warm-up on indentation and tracing..."
              value={progress.tutorNotes.revisitNextTime}
              onChange={(e) =>
                onUpdateSessionProgress(session.id, (prev) => ({
                  ...prev,
                  tutorNotes: {
                    ...prev.tutorNotes,
                    revisitNextTime: e.target.value,
                    updatedAt: new Date().toISOString(),
                  },
                }))
              }
            />
          </div>
        </div>
      )}
    </div>
  );
};
