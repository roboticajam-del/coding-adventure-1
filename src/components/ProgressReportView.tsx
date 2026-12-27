import React, { useState } from 'react';
import { BarChart3, Download, Printer, Star, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { StudentProfile } from '../types';
import { COURSE_SESSIONS } from '../data/curriculum';
import { calculateSessionStars, generateHtmlProgressReport, getCourseSummary } from '../utils/progress';

interface ProgressReportViewProps {
  student: StudentProfile;
  onOpenSession: (sessionId: number) => void;
}

export const ProgressReportView: React.FC<ProgressReportViewProps> = ({
  student,
  onOpenSession,
}) => {
  const [exportMsg, setExportMsg] = useState<string | null>(null);
  const summary = getCourseSummary(student);

  const handleExportHtml = async () => {
    const html = generateHtmlProgressReport(student);
    const defaultName = `CodingAdventure1_Report_${student.name.replace(/\s+/g, '_')}.html`;
    if (window.codingAdventureAPI?.exportReport) {
      const res = await window.codingAdventureAPI.exportReport({
        defaultName,
        content: html,
        extension: 'html',
      });
      if (res.ok) {
        setExportMsg(`Report saved to ${res.filePath}`);
        window.setTimeout(() => setExportMsg(null), 4000);
      }
      return;
    }
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = defaultName;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ margin: '0 0 4px', fontSize: 21, display: 'flex', alignItems: 'center', gap: 8 }}>
            <BarChart3 size={22} color="#2563eb" /> Progress Report — {student.name}
          </h1>
          <div style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>
            Complete overview of stars earned, completed sessions, quiz scores, homework feedback, and topics to practice.
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-primary btn-sm" onClick={handleExportHtml}>
            <Download size={14} /> Export HTML Report
          </button>
          <button className="btn btn-outline btn-sm" onClick={() => window.print()}>
            <Printer size={14} /> Print
          </button>
        </div>
      </div>

      {exportMsg && (
        <div className="card" style={{ background: '#ecfdf5', borderColor: '#a7f3d0', color: '#065f46', fontSize: 13.5 }}>
          <CheckCircle2 size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />
          {exportMsg}
        </div>
      )}

      {/* KPI Row */}
      <div className="grid-4">
        <div className="card">
          <div style={{ fontSize: 12, color: 'var(--text-light)', fontWeight: 700 }}>TOTAL STARS</div>
          <div style={{ fontSize: 26, fontWeight: 800, marginTop: 4 }}>
            {summary.totalStars} / {summary.maxStars}
          </div>
        </div>
        <div className="card">
          <div style={{ fontSize: 12, color: 'var(--text-light)', fontWeight: 700 }}>SESSIONS COMPLETED</div>
          <div style={{ fontSize: 26, fontWeight: 800, marginTop: 4 }}>
            {summary.completedSessions} / {summary.totalSessions}
          </div>
        </div>
        <div className="card">
          <div style={{ fontSize: 12, color: 'var(--text-light)', fontWeight: 700 }}>QUIZ AVERAGE</div>
          <div style={{ fontSize: 26, fontWeight: 800, marginTop: 4 }}>
            {summary.avgQuiz > 0 ? `${summary.avgQuiz}%` : '—'}
          </div>
        </div>
        <div className="card">
          <div style={{ fontSize: 12, color: 'var(--text-light)', fontWeight: 700 }}>HOMEWORK APPROVED</div>
          <div style={{ fontSize: 26, fontWeight: 800, marginTop: 4 }}>
            {summary.completedHomeworks} / {summary.totalSessions}
          </div>
        </div>
      </div>

      {/* Topics needing more practice */}
      <div className="card">
        <h3 style={{ margin: '0 0 10px', fontSize: 15.5, display: 'flex', alignItems: 'center', gap: 8 }}>
          <AlertTriangle size={17} color="#d97706" /> Topics That May Need More Practice
        </h3>
        {summary.topicsNeedingPractice.length === 0 ? (
          <div style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>
            No practice flags right now—everything completed so far is on track!
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {summary.topicsNeedingPractice.map((item, idx) => (
              <div
                key={idx}
                className="card-subtle"
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}
              >
                <div style={{ fontSize: 13.5 }}>
                  <strong>Session {item.sessionId}: {item.title}</strong> — {item.reason}
                </div>
                <button className="btn btn-outline btn-sm" onClick={() => onOpenSession(item.sessionId)}>
                  Revisit
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 24-Session Detailed Table */}
      <div className="card" style={{ overflowX: 'auto' }}>
        <h3 style={{ margin: '0 0 12px', fontSize: 15.5 }}>36-Session Breakdown</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ background: '#f8fafc', borderBottom: '2px solid var(--border)' }}>
              <th style={{ textAlign: 'left', padding: '9px 10px' }}>Session</th>
              <th style={{ textAlign: 'left', padding: '9px 10px' }}>Stars</th>
              <th style={{ textAlign: 'left', padding: '9px 10px' }}>Quiz</th>
              <th style={{ textAlign: 'left', padding: '9px 10px' }}>Homework</th>
              <th style={{ textAlign: 'left', padding: '9px 10px' }}>Tutor Feedback</th>
              <th style={{ textAlign: 'left', padding: '9px 10px' }}>Session Notes</th>
            </tr>
          </thead>
          <tbody>
            {COURSE_SESSIONS.map((s) => {
              const prog = student.sessions[s.id];
              const stars = calculateSessionStars(prog, s);
              return (
                <tr key={s.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '9px 10px', fontWeight: 600 }}>
                    <button
                      onClick={() => onOpenSession(s.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#2563eb',
                        fontWeight: 700,
                        cursor: 'pointer',
                        padding: 0,
                        textAlign: 'left',
                      }}
                    >
                      #{s.id} {s.title}
                    </button>
                  </td>
                  <td style={{ padding: '9px 10px', whiteSpace: 'nowrap' }}>
                    {[stars.lesson, stars.exercises, stars.quiz, stars.homework].map((on, i) => (
                      <Star key={i} size={13} className={on ? 'star-on' : 'star-off'} />
                    ))}
                  </td>
                  <td style={{ padding: '9px 10px' }}>
                    {prog.quiz.attempts > 0 ? `${prog.quiz.bestScore}% (${prog.quiz.attempts})` : '—'}
                  </td>
                  <td style={{ padding: '9px 10px' }}>
                    <span
                      className={`pill ${
                        prog.homework.status === 'completed'
                          ? 'pill-green'
                          : prog.homework.status === 'submitted'
                          ? 'pill-blue'
                          : prog.homework.status === 'needs_revision'
                          ? 'pill-amber'
                          : 'pill-slate'
                      }`}
                      style={{ fontSize: 11 }}
                    >
                      {prog.homework.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td style={{ padding: '9px 10px', color: 'var(--text-muted)', maxWidth: 220 }}>
                    {prog.homework.tutorComment || '—'}
                  </td>
                  <td style={{ padding: '9px 10px', color: 'var(--text-muted)', maxWidth: 220 }}>
                    {prog.tutorNotes.wentWell || prog.tutorNotes.needsPractice || '—'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
