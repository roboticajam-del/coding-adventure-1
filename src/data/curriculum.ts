import { SessionContent } from '../types';
import { SESSIONS_PART_1 } from './sessionsPart1';
import { SESSIONS_PART_2 } from './sessionsPart2';
import { SESSIONS_PART_3 } from './sessionsPart3';
import { SESSIONS_PART_4 } from './sessionsPart4';
import { SESSIONS_PART_5 } from './sessionsPart5';
import { SESSIONS_PART_6 } from './sessionsPart6';

export const COURSE_SESSIONS: SessionContent[] = [
  ...SESSIONS_PART_1,
  ...SESSIONS_PART_2,
  ...SESSIONS_PART_3,
  ...SESSIONS_PART_4,
  ...SESSIONS_PART_5,
  ...SESSIONS_PART_6,
].sort((a, b) => a.id - b.id);

export const TOTAL_SESSIONS = COURSE_SESSIONS.length;

export const WORLDS = [
  { name: 'World 1: Base Camp', color: '#3b82f6', range: [1, 6] as [number, number], summary: 'Basics, Math, Repeat Loops, Variables, Strings & Lists' },
  { name: 'World 2: Logic Forest', color: '#10b981', range: [7, 14] as [number, number], summary: 'For Loops, Functions, Comparisons, Conditionals & While Loops' },
  { name: 'World 3: Data Peaks', color: '#8b5cf6', range: [15, 19] as [number, number], summary: 'Sets, Dicts, Return Values, Events, Modulo & Datetime' },
  { name: 'World 4: Builder\'s Citadel', color: '#f59e0b', range: [20, 22] as [number, number], summary: 'Classes, Objects & SQLite Databases' },
  { name: 'World 5: Python Mastery', color: '#0ea5e9', range: [23, 28] as [number, number], summary: 'Tuples, *args/Lambda, map/filter, Recursion, Exceptions & Files/JSON/CSV' },
  { name: 'World 6: Advanced Builders', color: '#6366f1', range: [29, 34] as [number, number], summary: 'OOP Inheritance, @property, Generators, Decorators, Regex & Standard Library' },
  { name: 'World 7: Summit Finale', color: '#ec4899', range: [35, 36] as [number, number], summary: 'Course Review, Final Capstone Project & 15-Question Final Exam' },
];

export interface StartingCheckQuestion {
  id: string;
  topic: string;
  mapsToSession: number;
  question: string;
  code?: string;
  options: string[];
  correctIndex: number;
}

export const STARTING_CHECK_QUESTIONS: StartingCheckQuestion[] = [
  {
    id: 'sc-1',
    topic: 'Basics & Math',
    mapsToSession: 1,
    question: 'What is the output of print(2 + 3 * 4)?',
    options: ['20', '14', '24', '9'],
    correctIndex: 1,
  },
  {
    id: 'sc-2',
    topic: 'Variables & Casting',
    mapsToSession: 4,
    question: 'What does print(int("12") + 8) display?',
    options: ['128', '20', 'TypeError', '12 8'],
    correctIndex: 1,
  },
  {
    id: 'sc-3',
    topic: 'Strings & Slicing',
    mapsToSession: 5,
    question: 'If s = "Python", what is s[1:4]?',
    options: ['"Pyt"', '"yth"', '"ytho"', '"hon"'],
    correctIndex: 1,
  },
  {
    id: 'sc-4',
    topic: 'Lists & Loops',
    mapsToSession: 7,
    question: 'What does this loop print?',
    code: 'total = 0\nfor n in [2, 4, 6]:\n    total += n\nprint(total)',
    options: ['6', '12', '246', '0'],
    correctIndex: 1,
  },
  {
    id: 'sc-5',
    topic: 'Functions & Parameters',
    mapsToSession: 9,
    question: 'What does this code print?',
    code: 'def mult(a, b=3):\n    return a * b\nprint(mult(5))',
    options: ['5', '8', '15', 'None'],
    correctIndex: 2,
  },
  {
    id: 'sc-6',
    topic: 'Conditionals & Ordering',
    mapsToSession: 12,
    question: 'What prints when score = 82?',
    code: 'if score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelse:\n    print("C")',
    options: ['A', 'B', 'C', 'A and B'],
    correctIndex: 1,
  },
  {
    id: 'sc-7',
    topic: 'While Loops & Logic',
    mapsToSession: 14,
    question: 'How many times does this while loop run?',
    code: 'x = 1\nwhile x < 8:\n    x *= 2',
    options: ['2', '3', '4', 'Infinite'],
    correctIndex: 1,
  },
  {
    id: 'sc-8',
    topic: 'Sets & Dictionaries',
    mapsToSession: 15,
    question: 'What does d.get("stars", 0) return if d = {"name": "Sam"}?',
    options: ['KeyError', 'None', '0', '"Sam"'],
    correctIndex: 2,
  },
  {
    id: 'sc-9',
    topic: 'Classes & Objects',
    mapsToSession: 20,
    question: 'Which special method initializes attributes when a Python object is created?',
    options: ['__start__', '__init__', '__build__', '__new_obj__'],
    correctIndex: 1,
  },
  {
    id: 'sc-10',
    topic: 'SQLite Databases',
    mapsToSession: 21,
    question: 'Which SQL clause filters rows matching a condition?',
    options: ['FILTER', 'WHERE', 'ORDER BY', 'GROUP BY'],
    correctIndex: 1,
  },
  {
    id: 'sc-11',
    topic: 'Exceptions & Files',
    mapsToSession: 27,
    question: 'Which block in try/except/finally ALWAYS executes even if an error occurred?',
    options: ['except', 'else', 'finally', 'raise'],
    correctIndex: 2,
  },
  {
    id: 'sc-12',
    topic: 'Generators & OOP',
    mapsToSession: 29,
    question: 'Which keyword pauses a function and produces one value at a time as a generator?',
    options: ['return', 'yield', 'pause', 'emit'],
    correctIndex: 1,
  },
];

export function recommendStartSession(topicMastery: Record<string, boolean>): number {
  const ordered: { topic: string; nextSession: number }[] = [
    { topic: 'Basics & Math', nextSession: 1 },
    { topic: 'Variables & Casting', nextSession: 4 },
    { topic: 'Strings & Slicing', nextSession: 5 },
    { topic: 'Lists & Loops', nextSession: 7 },
    { topic: 'Functions & Parameters', nextSession: 9 },
    { topic: 'Conditionals & Ordering', nextSession: 12 },
    { topic: 'While Loops & Logic', nextSession: 14 },
    { topic: 'Sets & Dictionaries', nextSession: 15 },
    { topic: 'Classes & Objects', nextSession: 20 },
    { topic: 'SQLite Databases', nextSession: 21 },
    { topic: 'Exceptions & Files', nextSession: 27 },
    { topic: 'Generators & OOP', nextSession: 29 },
  ];

  for (const step of ordered) {
    if (!topicMastery[step.topic]) {
      return step.nextSession;
    }
  }
  return 35; // Ready for Review & Final Capstone!
}
