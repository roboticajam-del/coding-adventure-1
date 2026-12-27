import {
  GuidedExercise,
  PythonRunResult,
  SessionContent,
  SessionProgress,
  SessionStars,
  StudentProfile,
} from '../types';
import { COURSE_SESSIONS } from '../data/curriculum';

export function calculateSessionStars(
  progress: SessionProgress | undefined,
  session: SessionContent
): SessionStars {
  if (!progress) {
    return { lesson: false, exercises: false, quiz: false, homework: false, total: 0 };
  }
  const lesson = progress.lessonCompleted && progress.exampleRunOrTraced;
  const exercises =
    session.exercises.length > 0 &&
    session.exercises.every((ex) => progress.completedExercises.includes(ex.id));
  const quiz = progress.quiz.passed;
  const homework = progress.homework.status === 'completed';
  const total = [lesson, exercises, quiz, homework].filter(Boolean).length;
  return { lesson, exercises, quiz, homework, total };
}

export function isSessionCompleted(progress: SessionProgress | undefined, session: SessionContent): boolean {
  const stars = calculateSessionStars(progress, session);
  // Session counts as completed once lesson + exercises + quiz are earned (3+ stars, or all 4)
  return stars.lesson && stars.exercises && stars.quiz;
}

export function getCourseSummary(student: StudentProfile) {
  let totalStars = 0;
  const maxStars = COURSE_SESSIONS.length * 4;
  let completedSessions = 0;
  let submittedHomeworks = 0;
  let completedHomeworks = 0;
  let pendingReviews = 0;
  let quizScores: number[] = [];
  const topicsNeedingPractice: { sessionId: number; title: string; reason: string }[] = [];

  for (const session of COURSE_SESSIONS) {
    const prog = student.sessions[session.id];
    const stars = calculateSessionStars(prog, session);
    totalStars += stars.total;
    if (isSessionCompleted(prog, session)) completedSessions++;
    if (prog?.homework.status === 'submitted') {
      submittedHomeworks++;
      pendingReviews++;
    }
    if (prog?.homework.status === 'completed') {
      submittedHomeworks++;
      completedHomeworks++;
    }
    if (prog?.quiz.attempts > 0) {
      quizScores.push(prog.quiz.bestScore);
      if (prog.quiz.bestScore < 80) {
        topicsNeedingPractice.push({
          sessionId: session.id,
          title: session.title,
          reason: `Quiz best score ${prog.quiz.bestScore}%`,
        });
      }
    }
    if (prog?.homework.status === 'needs_revision') {
      topicsNeedingPractice.push({
        sessionId: session.id,
        title: session.title,
        reason: 'Homework marked Needs Revision',
      });
    }
    if (prog?.tutorNotes.needsPractice?.trim()) {
      topicsNeedingPractice.push({
        sessionId: session.id,
        title: session.title,
        reason: `Tutor note: ${prog.tutorNotes.needsPractice.trim()}`,
      });
    }
  }

  const avgQuiz =
    quizScores.length > 0
      ? Math.round(quizScores.reduce((a, b) => a + b, 0) / quizScores.length)
      : 0;

  const unmasteredMistakes = student.mistakes.filter((m) => !m.mastered).length;

  return {
    totalStars,
    maxStars,
    completedSessions,
    totalSessions: COURSE_SESSIONS.length,
    progressPercent: Math.round((totalStars / maxStars) * 100),
    submittedHomeworks,
    completedHomeworks,
    pendingReviews,
    avgQuiz,
    unmasteredMistakes,
    topicsNeedingPractice,
  };
}

export function evaluateExercise(
  exercise: GuidedExercise,
  code: string,
  result: PythonRunResult
): { passed: boolean; feedback: string } {
  if (!result.ok) {
    return {
      passed: false,
      feedback: 'Fix the Python error first, then run again to earn credit!',
    };
  }
  const stdout = result.stdout || '';
  const outputLines = stdout
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (exercise.check.minOutputLines && outputLines.length < exercise.check.minOutputLines) {
    return {
      passed: false,
      feedback: `Expected at least ${exercise.check.minOutputLines} line(s) of output, but got ${outputLines.length}.`,
    };
  }

  if (exercise.check.codeIncludes) {
    for (const token of exercise.check.codeIncludes) {
      if (!code.includes(token)) {
        return {
          passed: false,
          feedback: `Your code ran, but make sure you use "${token}" as asked in the exercise!`,
        };
      }
    }
  }

  if (exercise.check.outputIncludes) {
    for (const expected of exercise.check.outputIncludes) {
      if (!stdout.toLowerCase().includes(expected.toLowerCase())) {
        return {
          passed: false,
          feedback: `Almost there! Your output should include "${expected}". Try checking your print statements!`,
        };
      }
    }
  }

  if (exercise.check.outputRegex) {
    const re = new RegExp(exercise.check.outputRegex, 'i');
    if (!re.test(stdout)) {
      return {
        passed: false,
        feedback: `Output did not match expected format: ${exercise.check.description}`,
      };
    }
  }

  return {
    passed: true,
    feedback: 'Awesome work! Exercise completed!',
  };
}

export function generateHtmlProgressReport(student: StudentProfile): string {
  const summary = getCourseSummary(student);
  const dateStr = new Date().toLocaleDateString();

  const rows = COURSE_SESSIONS.map((s) => {
    const prog = student.sessions[s.id];
    const stars = calculateSessionStars(prog, s);
    const starText = '★'.repeat(stars.total) + '☆'.repeat(4 - stars.total);
    const quizText = prog.quiz.attempts > 0 ? `${prog.quiz.bestScore}% (${prog.quiz.attempts} tries)` : '—';
    const hwStatus = prog.homework.status.replace('_', ' ');
    const feedback = prog.homework.tutorComment || '—';
    const notes = prog.tutorNotes.wentWell || prog.tutorNotes.needsPractice || '—';
    return `<tr>
      <td><strong>#${s.id}</strong> ${s.title}</td>
      <td style="color:#d97706;font-size:15px;">${starText} (${stars.total}/4)</td>
      <td>${quizText}</td>
      <td>${hwStatus}</td>
      <td>${escapeHtml(feedback)}</td>
      <td>${escapeHtml(notes)}</td>
    </tr>`;
  }).join('');

  const practiceList =
    summary.topicsNeedingPractice.length > 0
      ? summary.topicsNeedingPractice
          .map((t) => `<li><strong>Session ${t.sessionId} (${escapeHtml(t.title)}):</strong> ${escapeHtml(t.reason)}</li>`)
          .join('')
      : '<li>No flagged practice areas right now — keep up the great momentum!</li>';

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Coding Adventure 1 — Progress Report (${escapeHtml(student.name)})</title>
<style>
  body { font-family: Segoe UI, Arial, sans-serif; color: #1e293b; max-width: 1000px; margin: 32px auto; padding: 0 20px; }
  h1 { color: #1d4ed8; margin-bottom: 4px; }
  .meta { color: #64748b; margin-bottom: 24px; }
  .cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 24px; }
  .card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 14px; }
  .card .val { font-size: 24px; font-weight: 700; color: #0f172a; }
  .card .lbl { font-size: 12px; color: #64748b; text-transform: uppercase; }
  table { width: 100%; border-collapse: collapse; margin-top: 16px; font-size: 13px; }
  th, td { border: 1px solid #e2e8f0; padding: 8px 10px; text-align: left; vertical-align: top; }
  th { background: #f1f5f9; }
</style>
</head>
<body>
  <h1>Coding Adventure 1 — Student Progress Report</h1>
  <div class="meta">Student: <strong>${escapeHtml(student.name)}</strong> ${student.age ? `(Age ${escapeHtml(student.age)})` : ''} · Generated: ${dateStr}</div>
  <div class="cards">
    <div class="card"><div class="val">${summary.totalStars} / ${summary.maxStars}</div><div class="lbl">Stars Earned</div></div>
    <div class="card"><div class="val">${summary.completedSessions} / ${summary.totalSessions}</div><div class="lbl">Sessions Completed</div></div>
    <div class="card"><div class="val">${summary.avgQuiz}%</div><div class="lbl">Average Quiz Score</div></div>
    <div class="card"><div class="val">${summary.completedHomeworks} / ${summary.totalSessions}</div><div class="lbl">Homework Approved</div></div>
  </div>
  <h2>Topics to Revisit or Practice</h2>
  <ul>${practiceList}</ul>
  <h2>36-Session Detailed Breakdown</h2>
  <table>
    <thead><tr><th>Session</th><th>Stars</th><th>Quiz</th><th>Homework</th><th>Tutor Feedback</th><th>Session Notes</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
</body>
</html>`;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
