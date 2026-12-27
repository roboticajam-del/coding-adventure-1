import { AppState, SessionProgress, StudentProfile } from '../types';
import { COURSE_SESSIONS } from '../data/curriculum';

const LOCAL_STORAGE_KEY = 'coding_adventure_1_state_v1';

export function createEmptySessionProgress(sessionId: number): SessionProgress {
  const session = COURSE_SESSIONS.find((s) => s.id === sessionId);
  const exerciseCode: Record<string, string> = {};
  if (session) {
    session.exercises.forEach((ex) => {
      exerciseCode[ex.id] = ex.starterCode;
    });
  }
  return {
    lessonCompleted: false,
    exampleRunOrTraced: false,
    reviewCompleted: false,
    completedExercises: [],
    exerciseCode,
    homework: {
      status: 'not_started',
      code: session?.homework.starterCode || '',
      tutorComment: '',
    },
    quiz: {
      bestScore: 0,
      attempts: 0,
      passed: false,
      lastAnswers: {},
    },
    tutorNotes: {
      wentWell: '',
      needsPractice: '',
      revisitNextTime: '',
    },
  };
}

export function createStudentProfile(name: string, avatarEmoji = '🦊', age = ''): StudentProfile {
  const sessions: Record<number, SessionProgress> = {};
  for (let i = 1; i <= COURSE_SESSIONS.length; i++) {
    sessions[i] = createEmptySessionProgress(i);
  }
  return {
    id: `student_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name: name.trim() || 'Explorer',
    age: age.trim() || undefined,
    avatarEmoji,
    createdAt: new Date().toISOString(),
    currentSessionId: 1,
    sessions,
    mistakes: [],
  };
}

export function createDefaultAppState(): AppState {
  const starterStudent = createStudentProfile('Alex', '🦊', '11');
  return {
    version: 1,
    activeStudentId: starterStudent.id,
    students: [starterStudent],
  };
}

function hydrateState(raw: AppState | null): AppState {
  if (!raw || !Array.isArray(raw.students) || raw.students.length === 0) {
    return createDefaultAppState();
  }
  const hydratedStudents = raw.students.map((st) => {
    const sessions: Record<number, SessionProgress> = { ...(st.sessions || {}) };
    for (let i = 1; i <= COURSE_SESSIONS.length; i++) {
      if (!sessions[i]) {
        sessions[i] = createEmptySessionProgress(i);
      } else {
        const def = createEmptySessionProgress(i);
        sessions[i] = {
          ...def,
          ...sessions[i],
          homework: { ...def.homework, ...(sessions[i].homework || {}) },
          quiz: { ...def.quiz, ...(sessions[i].quiz || {}) },
          tutorNotes: { ...def.tutorNotes, ...(sessions[i].tutorNotes || {}) },
          exerciseCode: { ...def.exerciseCode, ...(sessions[i].exerciseCode || {}) },
        };
      }
    }
    return {
      ...st,
      sessions,
      mistakes: Array.isArray(st.mistakes) ? st.mistakes : [],
    };
  });

  const activeExists = hydratedStudents.some((s) => s.id === raw.activeStudentId);
  return {
    version: 1,
    activeStudentId: activeExists ? raw.activeStudentId : hydratedStudents[0].id,
    students: hydratedStudents,
  };
}

export async function loadAppState(): Promise<AppState> {
  try {
    if (window.codingAdventureAPI?.loadState) {
      const diskState = await window.codingAdventureAPI.loadState();
      if (diskState) return hydrateState(diskState);
    }
  } catch (err) {
    console.warn('Disk load failed, falling back to localStorage:', err);
  }
  try {
    const ls = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (ls) return hydrateState(JSON.parse(ls));
  } catch {
    // ignore
  }
  return createDefaultAppState();
}

export async function saveAppState(state: AppState): Promise<void> {
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota issues
  }
  try {
    if (window.codingAdventureAPI?.saveState) {
      await window.codingAdventureAPI.saveState(state);
    }
  } catch (err) {
    console.error('Disk save failed:', err);
  }
}
