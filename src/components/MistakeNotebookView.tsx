import React, { useState } from 'react';
import { BookMarked, CheckCircle2, Bug, Sparkles, Play } from 'lucide-react';
import { MistakeEntry, StudentProfile } from '../types';
import { pythonRunner } from '../services/pythonRunner';

interface MistakeNotebookViewProps {
  student: StudentProfile;
  onMarkMastered: (mistakeId: string) => void;
  onOpenSession: (sessionId: number) => void;
}

export const MistakeNotebookView: React.FC<MistakeNotebookViewProps> = ({
  student,
  onMarkMastered,
  onOpenSession,
}) => {
  const [practiceCodeMap, setPracticeCodeMap] = useState<Record<string, string>>({});
  const [practiceStatus, setPracticeStatus] = useState<Record<string, { ok: boolean; msg: string }>>({});
  const [filter, setFilter] = useState<'all' | 'practice' | 'mastered'>('all');

  const filtered = student.mistakes.filter((m) => {
    if (filter === 'practice') return !m.mastered;
    if (filter === 'mastered') return m.mastered;
    return true;
  });

  const runPracticeFix = async (entry: MistakeEntry) => {
    const code = practiceCodeMap[entry.id] ?? entry.practiceStarterCode;
    const res = await pythonRunner.run(code);
    if (res.ok && res.stdout.toLowerCase().includes(entry.practiceExpectedContains.toLowerCase())) {
      setPracticeStatus((prev) => ({
        ...prev,
        [entry.id]: { ok: true, msg: `Awesome fix! Output: ${res.stdout.trim()}` },
      }));
      onMarkMastered(entry.id);
    } else if (!res.ok) {
      setPracticeStatus((prev) => ({
        ...prev,
        [entry.id]: { ok: false, msg: `Still has ${res.errorType}: ${res.errorMessage}. Try again!` },
      }));
    } else {
      setPracticeStatus((prev) => ({
        ...prev,
        [entry.id]: {
          ok: false,
          msg: `Ran cleanly, but output should contain "${entry.practiceExpectedContains}".`,
        },
      }));
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ margin: '0 0 4px', fontSize: 21, display: 'flex', alignItems: 'center', gap: 8 }}>
            <BookMarked size={22} color="#d97706" /> Mistake Notebook
          </h1>
          <div style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>
            Every bug is a clue! Errors encountered while coding are saved here with beginner explanations and a mini-fix challenge.
          </div>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {(['all', 'practice', 'mastered'] as const).map((f) => (
            <button
              key={f}
              className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? `All (${student.mistakes.length})` : f === 'practice' ? 'Needs Practice' : 'Mastered'}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 36 }}>
          <Sparkles size={32} color="#10b981" style={{ marginBottom: 8 }} />
          <h3 style={{ margin: '0 0 6px' }}>
            {student.mistakes.length === 0 ? 'No Mistakes Recorded Yet!' : 'No entries in this filter'}
          </h3>
          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: 14 }}>
            Whenever you hit a Python error while practicing, it will automatically appear here with a friendly explanation and a mini practice fix.
          </p>
        </div>
      ) : (
        filtered.map((entry) => {
          const code = practiceCodeMap[entry.id] ?? entry.practiceStarterCode;
          const status = practiceStatus[entry.id];
          return (
            <div key={entry.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Bug size={18} color={entry.mastered ? '#059669' : '#dc2626'} />
                  <strong style={{ fontSize: 15.5 }}>{entry.friendlyTitle}</strong>
                  <span className="pill pill-slate">Session {entry.sessionId}</span>
                  {entry.mastered ? (
                    <span className="pill pill-green">
                      <CheckCircle2 size={12} /> Mastered
                    </span>
                  ) : (
                    <span className="pill pill-amber">Practice Ready</span>
                  )}
                </div>
                <button className="btn btn-ghost btn-sm" onClick={() => onOpenSession(entry.sessionId)}>
                  Go to Session {entry.sessionId}
                </button>
              </div>

              <div className="grid-2">
                <div className="card-subtle">
                  <div style={{ fontSize: 13.5, marginBottom: 6 }}>
                    <strong>Simple explanation:</strong> {entry.friendlyExplanation}
                  </div>
                  <div style={{ fontSize: 13.5, color: '#065f46', marginBottom: 8 }}>
                    <strong>How to fix it:</strong> {entry.howToFix}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-light)' }}>Code that triggered it:</div>
                  <pre
                    style={{
                      background: '#0f172a',
                      color: '#f8fafc',
                      padding: 10,
                      borderRadius: 8,
                      fontSize: 12,
                      overflowX: 'auto',
                      margin: '4px 0 0',
                    }}
                  >
                    {entry.codeSnippet}
                  </pre>
                </div>

                <div className="card-subtle" style={{ background: '#fffbeb', borderColor: '#fde68a' }}>
                  <div style={{ fontWeight: 700, fontSize: 13.5, color: '#92400e', marginBottom: 6 }}>
                    Related Mini-Practice:
                  </div>
                  <div style={{ fontSize: 13, marginBottom: 8 }}>{entry.practicePrompt}</div>
                  <textarea
                    className="textarea"
                    style={{
                      fontFamily: 'Cascadia Code, Consolas, monospace',
                      fontSize: 12.5,
                      background: '#0f172a',
                      color: '#f8fafc',
                      minHeight: 84,
                    }}
                    value={code}
                    onChange={(e) =>
                      setPracticeCodeMap((prev) => ({ ...prev, [entry.id]: e.target.value }))
                    }
                  />
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8 }}>
                    <button className="btn btn-success btn-sm" onClick={() => runPracticeFix(entry)}>
                      <Play size={13} /> Test Fix
                    </button>
                    {status && (
                      <span
                        style={{
                          fontSize: 12.5,
                          fontWeight: 600,
                          color: status.ok ? '#059669' : '#b91c1c',
                        }}
                      >
                        {status.msg}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};
