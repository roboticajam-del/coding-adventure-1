export interface ReviewActivity {
  fromSession: number;
  prompt: string;
  starterCode: string;
  expectedOutputContains?: string[];
  hint: string;
}

export interface GuidedExercise {
  id: string;
  title: string;
  prompt: string;
  starterCode: string;
  hints: string[];
  sampleInputs?: string[];
  /** Validation rules checked against stdout and/or code */
  check: {
    outputIncludes?: string[];
    outputRegex?: string;
    codeIncludes?: string[];
    minOutputLines?: number;
    description: string;
  };
  solutionPreview?: string;
}

export interface HomeworkSpec {
  title: string;
  prompt: string;
  starterCode: string;
  checklist: string[];
  isSectionProject?: boolean;
  isFinalProject?: boolean;
}

export interface QuizQuestion {
  id: string;
  question: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  hint: string;
  explanation: string;
}

export interface SessionContent {
  id: number; // 1..24
  world: string;
  worldColor: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  learningGoals: string[];
  explanation: {
    heading: string;
    body: string;
    tip?: string;
  }[];
  reviewActivity?: ReviewActivity;
  tutorExample: {
    title: string;
    description: string;
    code: string;
    sampleInputs?: string[];
    talkingPoints: string[];
  };
  exercises: GuidedExercise[];
  homework: HomeworkSpec;
  quiz: QuizQuestion[];
  sectionProjectBadge?: string;
}

export interface AttachedFile {
  fileName: string;
  storedPath?: string;
  sizeBytes: number;
  previewText?: string;
  uploadedAt: string;
}

export type HomeworkStatus = 'not_started' | 'submitted' | 'needs_revision' | 'completed';

export interface HomeworkSubmission {
  status: HomeworkStatus;
  code: string;
  attachedFile?: AttachedFile;
  submittedAt?: string;
  tutorComment: string;
  reviewedAt?: string;
}

export interface QuizAttempt {
  bestScore: number; // 0..100
  attempts: number;
  passed: boolean; // >= 70
  lastAnswers: Record<string, number>;
  completedAt?: string;
}

export interface TutorSessionNotes {
  wentWell: string;
  needsPractice: string;
  revisitNextTime: string;
  updatedAt?: string;
}

export interface SessionProgress {
  lessonCompleted: boolean;
  exampleRunOrTraced: boolean;
  reviewCompleted: boolean;
  completedExercises: string[]; // exercise IDs
  exerciseCode: Record<string, string>;
  homework: HomeworkSubmission;
  quiz: QuizAttempt;
  tutorNotes: TutorSessionNotes;
}

export interface MistakeEntry {
  id: string;
  sessionId: number;
  errorType: string;
  rawMessage: string;
  friendlyTitle: string;
  friendlyExplanation: string;
  howToFix: string;
  codeSnippet: string;
  practicePrompt: string;
  practiceStarterCode: string;
  practiceExpectedContains: string;
  mastered: boolean;
  createdAt: string;
}

export interface StartingCheckResult {
  completedAt: string;
  score: number;
  total: number;
  recommendedSession: number;
  chosenStartSession: number;
  topicMastery: Record<string, boolean>;
}

export interface StudentProfile {
  id: string;
  name: string;
  age?: string;
  avatarEmoji: string;
  createdAt: string;
  currentSessionId: number;
  tutorAssignedSessionId?: number;
  connectedTutorId?: string;
  lastSyncedAt?: string;
  startingCheck?: StartingCheckResult;
  sessions: Record<number, SessionProgress>;
  mistakes: MistakeEntry[];
}

export type AppRole = 'student' | 'tutor';

export interface RoleConfig {
  role: AppRole;
  tutorId: string;
  tutorName?: string;
  tutorHost?: string;
  studentId?: string;
  studentName?: string;
  lanIp?: string;
  port?: number;
}

export interface AppState {
  version: number;
  activeStudentId: string;
  students: StudentProfile[];
}

export interface TraceStep {
  step: number;
  line: number;
  code: string;
  event: 'line' | 'call' | 'return';
  funcName: string;
  locals: Record<string, string>;
  changedVars: string[];
  note: string;
  stdout: string;
}

export interface PythonRunResult {
  ok: boolean;
  stdout: string;
  stderr: string;
  errorType?: string;
  errorMessage?: string;
  errorLine?: number;
  durationMs: number;
}

export interface PythonTraceResult {
  ok: boolean;
  steps: TraceStep[];
  truncated: boolean;
  stdout: string;
  errorType?: string;
  errorMessage?: string;
  errorLine?: number;
}

export interface SessionStars {
  lesson: boolean;
  exercises: boolean;
  quiz: boolean;
  homework: boolean;
  total: number; // 0..4
}

export interface LicenseInfo {
  activated: boolean;
  key?: string;
  holderName?: string;
  edition?: string;
  machineId?: string;
  singleUserOnly?: boolean;
  activatedAt?: string;
}

export interface OnlineSessionSnapshot {
  serverUrl: string;
  deviceId: string;
  deviceName: string;
  appVersion: string;
  connectionStatus: 'connected' | 'reconnecting' | 'disconnected';
  connectionError: string | null;
  authorized: boolean;
  authErrorCode: string | null;
  authErrorMessage: string | null;
  student: { student_id: string; student_name: string } | null;
  license: {
    license_id: string;
    license_key_masked: string;
    status: string;
    expires_at: string | null;
  } | null;
  sessionActive: boolean;
  sessionStatus: 'none' | 'active' | 'expired' | 'terminated' | 'ended' | 'disconnected';
  session: {
    session_id: string;
    started_at: string;
    expires_at: string;
    max_duration_seconds: number;
  } | null;
  remainingSeconds: number;
  settings: {
    session_duration_minutes: number;
    heartbeat_interval_seconds: number;
    offline_threshold_seconds: number;
  };
}

declare global {
  interface Window {
    codingAdventureAPI?: {
      isDesktop: boolean;
      getMachineId?: () => Promise<string>;
      getLicenseStatus: () => Promise<LicenseInfo>;
      activateLicense: (payload: { key: string; holderName?: string }) => Promise<{
        ok: boolean;
        error?: string;
        license?: LicenseInfo;
      }>;
      deactivateLicense: () => Promise<{ ok: boolean }>;
      getOnlineStatus?: () => Promise<OnlineSessionSnapshot>;
      verifyOnlineNow?: () => Promise<OnlineSessionSnapshot>;
      setBackendServerUrl?: (url: string) => Promise<{ ok: boolean; serverUrl?: string; error?: string }>;
      activateOnlineLicense?: (payload: { key: string }) => Promise<{
        ok: boolean;
        code?: string;
        error?: string;
        snapshot?: OnlineSessionSnapshot;
      }>;
      startOnlineSession?: () => Promise<{
        ok: boolean;
        code?: string;
        error?: string;
        snapshot?: OnlineSessionSnapshot;
      }>;
      endOnlineSession?: (reason?: string) => Promise<{ ok: boolean }>;
      clearOnlineAuth?: () => Promise<{ ok: boolean }>;
      getProtectedSolution?: (
        sessionId: number,
        exerciseId: string
      ) => Promise<{
        ok: boolean;
        code?: string;
        error?: string;
        solution?: { sessionId: number; title: string; solutionCode: string; explanation: string };
      }>;
      onOnlineStatusChanged?: (callback: (snap: OnlineSessionSnapshot) => void) => () => void;
      getRoleConfig: () => Promise<RoleConfig | null>;
      setRoleConfig: (config: RoleConfig | null) => Promise<RoleConfig | null>;
      getTutorProfile: (tutorName?: string) => Promise<{
        tutorId: string;
        tutorName: string;
        lanIp: string;
        port: number;
        localFolderOnly?: boolean;
      }>;
      loadSyncedStudents: (tutorId: string) => Promise<StudentProfile[]>;
      saveTutorFeedback: (payload: {
        tutorId: string;
        student: StudentProfile;
      }) => Promise<StudentProfile>;
      syncStudentToTutor: (payload: {
        tutorId: string;
        tutorHost?: string;
        student: StudentProfile;
      }) => Promise<{ ok: boolean; mode?: 'live' | 'local'; student?: StudentProfile; error?: string }>;
      onStudentSynced: (callback: (student: StudentProfile) => void) => () => void;
      loadState: () => Promise<AppState | null>;
      saveState: (state: AppState) => Promise<{ ok: boolean; path?: string; error?: string }>;
      getDataPath: () => Promise<string>;
      pickHomeworkFile: () => Promise<{
        fileName: string;
        storedPath: string;
        sizeBytes: number;
        previewText: string;
      } | null>;
      openHomeworkFile: (storedPath: string) => Promise<boolean>;
      exportReport: (payload: {
        defaultName: string;
        content: string;
        extension: 'html' | 'md';
      }) => Promise<{ ok: boolean; filePath?: string }>;
    };
  }
}
