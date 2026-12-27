import React from 'react';
import {
  Star,
  Play,
  Compass,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  MessageSquare,
  Sparkles,
  Flag,
} from 'lucide-react';
import { AppRole, StudentProfile } from '../types';
import { COURSE_SESSIONS, WORLDS } from '../data/curriculum';
import { calculateSessionStars, getCourseSummary, isSessionCompleted } from '../utils/progress';

interface DashboardViewProps {
  role: AppRole;
  student: StudentProfile;
  onOpenSession: (sessionId: number) => void;
  onOpenStartingCheck: () => void;
  onOpenMistakes: () => void;
  onOpenTutorHub: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  role,
  student,
  onOpenSession,
  onOpenStartingCheck,
  onOpenMistakes,
  onOpenTutorHub,
}) => {
  const summary = getCourseSummary(student);
  const currentSession = COURSE_SESSIONS.find((s) => s.id === student.currentSessionId) || COURSE_SESSIONS[0];

  const recentFeedback = COURSE_SESSIONS.map((s) => ({
    session: s,
    hw: student.sessions[s.id]?.homework,
  }))
    .filter((item) => item.hw?.tutorComment?.trim())
    .slice(-3)
    .reverse();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Hero Banner */}
      <div
        className="card"
        style={{
          background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 55%, #7c3aed 100%)',
          color: '#ffffff',
          border: 'none',
          padding: '24px 26px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 18,
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <span style={{ fontSize: 30 }}>{student.avatarEmoji}</span>
              <div>
                <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800 }}>
                  Welcome back, {student.name}!
                </h1>
                <div style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.85)', marginTop: 2 }}>
                  Coding Adventure 1 · 36-Session One-to-One Python Course
                </div>
              </div>
            </div>
            <div style={{ marginTop: 14, maxWidth: 460 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 12.5,
                  marginBottom: 6,
                  color: 'rgba(255,255,255,0.9)',
                }}
              >
                <span>Overall Course Progress</span>
                <strong>
                  {summary.totalStars} / {summary.maxStars} Stars ({summary.progressPercent}%)
                </strong>
              </div>
              <div className="progress-track" style={{ background: 'rgba(255,255,255,0.22)' }}>
                <div
                  className="progress-fill"
                  style={{
                    width: `${summary.progressPercent}%`,
                    background: 'linear-gradient(90deg, #fbbf24, #34d399)',
                  }}
                />
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
            <button
              className="btn"
              style={{
                background: '#ffffff',
                color: '#1d4ed8',
                padding: '11px 18px',
                fontSize: 14.5,
                fontWeight: 700,
              }}
              onClick={() => onOpenSession(currentSession.id)}
            >
              <Play size={16} /> Continue Session {currentSession.id}: {currentSession.title}
            </button>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                className="btn btn-sm"
                style={{
                  background: 'rgba(255,255,255,0.18)',
                  color: '#ffffff',
                  borderColor: 'rgba(255,255,255,0.3)',
                }}
                onClick={onOpenStartingCheck}
              >
                <Compass size={14} />{' '}
                {student.startingCheck ? 'Retake Starting Check' : 'Take Quick Starting Check'}
              </button>
              {role === 'tutor' && summary.pendingReviews > 0 && (
                <button
                  className="btn btn-sm"
                  style={{ background: '#f59e0b', color: '#0f172a', fontWeight: 700 }}
                  onClick={onOpenTutorHub}
                >
                  {summary.pendingReviews} Homework to Review
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid-4">
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 12.5, color: 'var(--text-light)', fontWeight: 700 }}>STARS EARNED</span>
            <Star size={18} className="star-on" />
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, marginTop: 6 }}>
            {summary.totalStars} <span style={{ fontSize: 14, color: 'var(--text-light)' }}>/ {summary.maxStars}</span>
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
            4 stars per session: Lesson, Exercises, Quiz, Homework
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 12.5, color: 'var(--text-light)', fontWeight: 700 }}>SESSIONS COMPLETED</span>
            <CheckCircle2 size={18} color="#059669" />
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, marginTop: 6 }}>
            {summary.completedSessions} <span style={{ fontSize: 14, color: 'var(--text-light)' }}>/ {summary.totalSessions}</span>
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
            Currently on Session {student.currentSessionId}
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 12.5, color: 'var(--text-light)', fontWeight: 700 }}>QUIZ AVERAGE</span>
            <Award size={18} color="#7c3aed" />
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, marginTop: 6 }}>
            {summary.avgQuiz > 0 ? `${summary.avgQuiz}%` : '—'}
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
            Retries always allowed to improve!
          </div>
        </div>

        <div className="card" style={{ cursor: 'pointer' }} onClick={onOpenMistakes}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 12.5, color: 'var(--text-light)', fontWeight: 700 }}>MISTAKE NOTEBOOK</span>
            <BookOpen size={18} color="#d97706" />
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, marginTop: 6 }}>
            {student.mistakes.length}
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
            {summary.unmasteredMistakes} ready for practice fix →
          </div>
        </div>
      </div>

      {/* Starting check banner if not yet completed */}
      {!student.startingCheck && (
        <div
          className="card"
          style={{
            background: '#fffbeb',
            borderColor: '#fde68a',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Sparkles size={22} color="#d97706" />
            <div>
              <div style={{ fontWeight: 700, fontSize: 14.5, color: '#92400e' }}>
                New student? Try the 2-minute Quick Starting Check!
              </div>
              <div style={{ fontSize: 13, color: '#a16207' }}>
                See what {student.name} already knows and get a suggested starting session (tutors can adjust anytime).
              </div>
            </div>
          </div>
          <button className="btn btn-warning btn-sm" onClick={onOpenStartingCheck}>
            Start Quick Check
          </button>
        </div>
      )}

      {/* Recent Tutor Feedback */}
      {recentFeedback.length > 0 && (
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <MessageSquare size={17} color="#2563eb" />
            <h3 style={{ margin: 0, fontSize: 15 }}>Recent Tutor Feedback</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {recentFeedback.map(({ session, hw }) => (
              <div
                key={session.id}
                className="card-subtle"
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}
              >
                <div>
                  <strong style={{ fontSize: 13.5 }}>
                    Session {session.id}: {session.title}
                  </strong>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>
                    “{hw?.tutorComment}”
                  </div>
                </div>
                <button className="btn btn-outline btn-sm" onClick={() => onOpenSession(session.id)}>
                  Open
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 24-Session Adventure Map */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <h2 style={{ margin: 0, fontSize: 19 }}>36-Session Course Map</h2>
          <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            Click any session to learn, code, trace, or review with your tutor
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {WORLDS.map((world) => {
            const worldSessions = COURSE_SESSIONS.filter(
              (s) => s.id >= world.range[0] && s.id <= world.range[1]
            );
            const worldStars = worldSessions.reduce(
              (acc, s) => acc + calculateSessionStars(student.sessions[s.id], s).total,
              0
            );
            const worldMax = worldSessions.length * 4;

            return (
              <div key={world.name} className="card" style={{ padding: '16px 18px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: 8,
                    marginBottom: 14,
                    paddingBottom: 10,
                    borderBottom: '1px solid var(--border)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span
                      style={{
                        width: 12,
                        height: 12,
                        borderRadius: '50%',
                        background: world.color,
                        display: 'inline-block',
                      }}
                    />
                    <div>
                      <div style={{ fontWeight: 800, fontSize: 15.5 }}>{world.name}</div>
                      <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{world.summary}</div>
                    </div>
                  </div>
                  <span className="pill pill-amber">
                    <Star size={12} className="star-on" /> {worldStars} / {worldMax} Stars
                  </span>
                </div>

                <div className="grid-3">
                  {worldSessions.map((session) => {
                    const prog = student.sessions[session.id];
                    const stars = calculateSessionStars(prog, session);
                    const done = isSessionCompleted(prog, session);
                    const isCurrent = student.currentSessionId === session.id;

                    return (
                      <button
                        key={session.id}
                        className={`session-card ${isCurrent ? 'current' : ''}`}
                        onClick={() => onOpenSession(session.id)}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                          <span
                            className="pill"
                            style={{
                              background: isCurrent ? '#2563eb' : '#f1f5f9',
                              color: isCurrent ? '#ffffff' : '#334155',
                            }}
                          >
                            Session {session.id}
                          </span>
                          <div style={{ display: 'flex', gap: 2 }}>
                            {[stars.lesson, stars.exercises, stars.quiz, stars.homework].map((earned, idx) => (
                              <Star
                                key={idx}
                                size={14}
                                className={earned ? 'star-on' : 'star-off'}
                              />
                            ))}
                          </div>
                        </div>

                        <div style={{ fontWeight: 700, fontSize: 14.5, color: 'var(--text)' }}>
                          {session.title}
                        </div>
                        <div style={{ fontSize: 12.5, color: 'var(--text-muted)', lineHeight: 1.4 }}>
                          {session.subtitle}
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginTop: 'auto', paddingTop: 4 }}>
                          {session.sectionProjectBadge && (
                            <span className="pill pill-purple" style={{ fontSize: 11 }}>
                              <Flag size={11} /> {session.sectionProjectBadge}
                            </span>
                          )}
                          {done && (
                            <span className="pill pill-green" style={{ fontSize: 11 }}>
                              <CheckCircle2 size={11} /> Completed
                            </span>
                          )}
                          {prog?.homework.status === 'submitted' && (
                            <span className="pill pill-blue" style={{ fontSize: 11 }}>
                              HW Submitted
                            </span>
                          )}
                          {prog?.homework.status === 'needs_revision' && (
                            <span className="pill pill-amber" style={{ fontSize: 11 }}>
                              Revise HW
                            </span>
                          )}
                          <span
                            style={{
                              marginLeft: 'auto',
                              fontSize: 11.5,
                              color: 'var(--text-light)',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 3,
                            }}
                          >
                            <Clock size={11} /> {session.estimatedMinutes}m
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
