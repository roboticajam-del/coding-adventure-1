import React, { useState } from 'react';
import { Compass, X, CheckCircle2, Sparkles } from 'lucide-react';
import { StartingCheckResult, StudentProfile } from '../types';
import { COURSE_SESSIONS, STARTING_CHECK_QUESTIONS, recommendStartSession } from '../data/curriculum';

interface StartingCheckModalProps {
  student: StudentProfile;
  onClose: () => void;
  onApplyResult: (result: StartingCheckResult) => void;
}

export const StartingCheckModal: React.FC<StartingCheckModalProps> = ({
  student,
  onClose,
  onApplyResult,
}) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<StartingCheckResult | null>(null);
  const [chosenStart, setChosenStart] = useState<number>(1);

  const handleFinish = () => {
    const mastery: Record<string, boolean> = {};
    let score = 0;
    STARTING_CHECK_QUESTIONS.forEach((q) => {
      const ok = answers[q.id] === q.correctIndex;
      mastery[q.topic] = ok;
      if (ok) score++;
    });
    const rec = recommendStartSession(mastery);
    const res: StartingCheckResult = {
      completedAt: new Date().toISOString(),
      score,
      total: STARTING_CHECK_QUESTIONS.length,
      recommendedSession: rec,
      chosenStartSession: rec,
      topicMastery: mastery,
    };
    setResult(res);
    setChosenStart(rec);
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Compass size={22} color="#2563eb" />
            <div>
              <h2 style={{ margin: 0, fontSize: 19 }}>Quick Starting Check — {student.name}</h2>
              <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                {STARTING_CHECK_QUESTIONS.length} quick questions to see what {student.name} already knows and suggest the best starting session.
              </div>
            </div>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {!result ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {STARTING_CHECK_QUESTIONS.map((q, idx) => (
              <div key={q.id} className="card-subtle">
                <div style={{ fontSize: 11.5, fontWeight: 700, color: '#2563eb', textTransform: 'uppercase' }}>
                  Topic {idx + 1}: {q.topic}
                </div>
                <div style={{ fontWeight: 700, fontSize: 14.5, margin: '4px 0 8px' }}>{q.question}</div>
                {q.code && (
                  <pre
                    style={{
                      background: '#0f172a',
                      color: '#f8fafc',
                      padding: '8px 12px',
                      borderRadius: 8,
                      fontSize: 12.5,
                      margin: '0 0 8px',
                    }}
                  >
                    {q.code}
                  </pre>
                )}
                <div className="grid-2" style={{ gap: 8 }}>
                  {q.options.map((opt, optIdx) => {
                    const selected = answers[q.id] === optIdx;
                    return (
                      <button
                        key={optIdx}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        style={{
                          padding: '8px 10px',
                          borderRadius: 8,
                          border: `1.5px solid ${selected ? '#2563eb' : 'var(--border)'}`,
                          background: selected ? '#eff6ff' : 'var(--surface)',
                          textAlign: 'left',
                          cursor: 'pointer',
                          fontSize: 13,
                          fontWeight: selected ? 700 : 500,
                        }}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 6 }}>
              <button className="btn btn-outline" onClick={onClose}>Cancel</button>
              <button
                className="btn btn-primary"
                disabled={Object.keys(answers).length < STARTING_CHECK_QUESTIONS.length}
                onClick={handleFinish}
              >
                See Suggested Starting Point
              </button>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="card-subtle" style={{ background: '#eff6ff', borderColor: '#bfdbfe' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#1d4ed8', fontWeight: 800, fontSize: 16 }}>
                <Sparkles size={18} /> Score: {result.score} / {result.total}
              </div>
              <p style={{ margin: '6px 0 0', fontSize: 14 }}>
                Suggested starting session:{' '}
                <strong>
                  Session {result.recommendedSession}:{' '}
                  {COURSE_SESSIONS.find((s) => s.id === result.recommendedSession)?.title}
                </strong>
              </p>
            </div>

            <div className="grid-2" style={{ gap: 8 }}>
              {Object.entries(result.topicMastery).map(([topic, ok]) => (
                <div
                  key={topic}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '8px 12px',
                    borderRadius: 8,
                    border: '1px solid var(--border)',
                    fontSize: 13,
                  }}
                >
                  <span>{topic}</span>
                  <span className={`pill ${ok ? 'pill-green' : 'pill-amber'}`}>
                    {ok ? 'Familiar' : 'Let\'s Learn'}
                  </span>
                </div>
              ))}
            </div>

            <div className="card-subtle">
              <label style={{ display: 'block', fontWeight: 700, fontSize: 13.5, marginBottom: 6 }}>
                Tutor Override: Choose Starting Session
              </label>
              <select
                className="input"
                value={chosenStart}
                onChange={(e) => setChosenStart(Number(e.target.value))}
              >
                {COURSE_SESSIONS.map((s) => (
                  <option key={s.id} value={s.id}>
                    Session {s.id}: {s.title} {s.id === result.recommendedSession ? '(Suggested)' : ''}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button className="btn btn-outline" onClick={onClose}>Close</button>
              <button
                className="btn btn-success"
                onClick={() => onApplyResult({ ...result, chosenStartSession: chosenStart })}
              >
                <CheckCircle2 size={16} /> Start at Session {chosenStart}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
