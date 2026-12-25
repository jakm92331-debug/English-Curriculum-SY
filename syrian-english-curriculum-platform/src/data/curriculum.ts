import { GRADE_8_LESSON_1 } from "./grade8Lesson1";
import { GRADE_8_LESSON_2 } from "./grade8Lesson2";
import { GRADE_8_LESSON_3 } from "./grade8Lesson3";
import { GRADE_8_LESSON_4 } from "./grade8Lesson4";
import { GRADE_8_LESSON_5 } from "./grade8Lesson5";
import { GRADE_8_LESSON_6 } from "./grade8Lesson6";
import { GRADE_4_LESSON_1 } from "./grade4Lesson1";
import { GRADE_4_LESSON_2 } from "./grade4Lesson2";
import { GRADE_4_LESSON_3 } from "./grade4Lesson3";
import { GRADE_4_LESSON_4 } from "./grade4Lesson4";
import { GRADE_4_LESSON_5 } from "./grade4Lesson5";
import { GRADE_4_LESSON_6 } from "./grade4Lesson6";
import { GRADE_4_LESSON_7 } from "./grade4Lesson7";
import { GRADE_4_LESSON_8 } from "./grade4Lesson8";
import { GRADE_4_LESSON_9 } from "./grade4Lesson9";
import { GRADE_4_LESSON_10 } from "./grade4Lesson10";
import { GRADE_5_LESSON_1 } from "./grade5Lesson1";
import { GRADE_5_LESSON_2 } from "./grade5Lesson2";
import { GRADE_5_LESSON_3 } from "./grade5Lesson3";
import { GRADE_5_LESSON_4 } from "./grade5Lesson4";
import { GRADE_5_LESSON_5 } from "./grade5Lesson5";
import { GRADE_5_LESSON_6 } from "./grade5Lesson6";
import { GRADE_5_LESSON_7 } from "./grade5Lesson7";
import { GRADE_5_LESSON_8 } from "./grade5Lesson8";
import { GRADE_5_LESSON_9 } from "./grade5Lesson9";
import { GRADE_5_LESSON_10 } from "./grade5Lesson10";
import { GRADE_3_LESSON_1 } from "./grade3Lesson1";
import { GRADE_3_LESSON_2 } from "./grade3Lesson2";
import { GRADE_3_LESSON_3 } from "./grade3Lesson3";
import { GRADE_3_LESSON_4 } from "./grade3Lesson4";
import { GRADE_3_LESSON_5 } from "./grade3Lesson5";
import { GRADE_3_LESSON_6 } from "./grade3Lesson6";
import { GRADE_3_LESSON_7 } from "./grade3Lesson7";
import { GRADE_3_LESSON_8 } from "./grade3Lesson8";
import { GRADE_3_LESSON_9 } from "./grade3Lesson9";
import { GRADE_3_LESSON_10 } from "./grade3Lesson10";
import { GRADE_3_LESSON_11 } from "./grade3Lesson11";

/* =========================================================================
   CURRICULUM — GRADES 1 TO 9
   -------------------------------------------------------------------------
   Lesson content may use simple text blocks or richer interactive lesson blocks.

   Two house rules are enforced by `lessonChecks.ts` (dev console + `npm run
   check:lessons`, which also runs in CI):

   1. The platform never invents textbook pages: Student's Book / Workbook
      content is supplied and entered here. Whenever a task tells the student
      to look at a picture, that picture must be on the page — the lessons
      are meant to replace the printed book, not to send the student back to it.

   2. Every Lesson Test is written by the platform (the book does not supply
      one): exactly 10 multiple-choice questions taken from the lesson.

   3. Every Writing task has at least two model answers, and each model answer
      is at least 85 words. A writing frame or planning checklist may support
      the task, but it is not counted as a model answer.
   ========================================================================= */

export type VocabItem = { en: string; ar: string };

export type GrammarPoint = {
  title: string;
  explanation: string;
  examples?: { en: string; ar?: string }[];
};

export type AnswerItem = {
  label?: string;
  prompt: string;
  options?: string[];
  answer: string | string[];
  answerLabel?: string;
};

export type QuoteItem = { text: string; author: string };
export type GlossaryItem = { term: string; meaning: string };

/** A picture shown with a task. `alt` is required: it describes what the
 *  student is asked to look at, for anyone who cannot see the image. */
export type LessonImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type QuizQuestion = {
  prompt: string;
  /** Shown with an automatic a / b / c … letter, so do not add the letter. */
  options: string[];
  /** Must be exactly one of `options`. */
  answer: string;
  /** Shown after the student checks the test. */
  explanation?: string;
};

export type SceneCard = {
  number: number;
  title: string;
  period: "Past" | "Present" | "Future";
  description: string;
};

export type MatchPair = {
  left: string;
  answer: string;
};

export type TensePanel = {
  title: string;
  use: string[];
  clues?: string[];
  examples?: { label: string; lines: string[] }[];
  notes?: string[];
};

/** A column of a `referenceBoard` (the book's "Let's learn" box) or of a
 *  `sortBoard` (a sorting task). */
export type ReferenceColumn = {
  heading: string;
  /** The rule as a formula: "I / we / you / they + have to". */
  formula?: string;
  lines?: string[];
  examples?: { en: string; ar?: string }[];
};

export type SortColumn = {
  label: string;
  /** Small note under the column title. */
  hint?: string;
  tone?: "ink" | "vermilion" | "ochre" | "teal";
};

export type SoundGroup = {
  /** The sound as shown to the student: /aʊ/, "silent h", "short i" … */
  label: string;
  hint?: string;
  words: string[];
};

export type Block =
  | { kind: "heading"; text: string }
  | { kind: "paragraph"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "image"; src: string; alt: string; caption?: string }
  | {
      kind: "quoteBoard";
      title: string;
      subtitle?: string;
      quotes: QuoteItem[];
      sideNotes?: string[];
    }
  | {
      kind: "sceneGrid";
      title: string;
      intro?: string;
      scenes: SceneCard[];
      exercises: AnswerItem[];
    }
  | {
      kind: "readingPassage";
      title: string;
      intro?: string;
      paragraphs: string[];
      bullets?: string[];
      keyWords?: string[];
      /** The book's own tasks for this text, printed under it. */
      tasks?: AnswerItem[];
      taskVariant?: "qa" | "tf" | "open" | "fill";
    }
  | {
      kind: "glossary";
      title: string;
      items: GlossaryItem[];
    }
  | {
      kind: "exerciseGroup";
      title: string;
      intro?: string;
      /** Required whenever the task says "Look at the picture / photo". */
      image?: LessonImage;
      variant?: "open" | "qa" | "mcq" | "tf" | "fill";
      items: AnswerItem[];
      /** A closing remark under the answers: a hint, a note from the book. */
      note?: string;
    }
  | {
      kind: "wordBankExercise";
      title: string;
      intro?: string;
      bank: string[];
      items: AnswerItem[];
      note?: string;
    }
  | {
      kind: "matchingExercise";
      title: string;
      intro?: string;
      rightPool: string[];
      pairs: MatchPair[];
    }
  | {
      kind: "grammarOverview";
      title: string;
      intro?: string;
      panels: TensePanel[];
      exerciseTitle?: string;
      exercises: AnswerItem[];
      notes?: string[];
    }
  | {
      kind: "writingTask";
      title: string;
      intro?: string;
      bank?: string[];
      items?: AnswerItem[];
      /** Optional scaffold shown before the answers: a writing frame or a
       *  planning checklist. It is not a model answer. */
      modelTitle?: string;
      model?: string[];
      /** House rule 3: at least two model answers, each at least 85 words. */
      models?: { title: string; content: string[] }[];
    }
  | {
      /** A table lifted from the book, filled in and explained — school
       *  stages, family relationships, a comparison chart … */
      kind: "referenceBoard";
      title: string;
      intro?: string;
      /** Optional label row above the table, e.g. "School · Grade". */
      head?: string[];
      rows?: { label: string; cells: string[]; tone?: "ink" | "ochre" | "teal" | "vermilion" }[];
      columns?: ReferenceColumn[];
      /** Optional illustration attached to a reference table. */
      image?: LessonImage;
      note?: string;
    }
  | {
      /** A sorting task: family words into male / female / plural, or words
       *  into the sound they share. The students drag nothing — they say the
       *  word, then reveal the column it belongs to. */
      kind: "sortBoard";
      title: string;
      intro?: string;
      bank?: string[];
      columns: SortColumn[];
      items: AnswerItem[];
      note?: string;
    }
  | {
      /** A "choose a or b" picture task: two pictures per item, one answer. */
      kind: "choiceBoard";
      title: string;
      intro?: string;
      items: {
        label?: string;
        prompt?: string;
        choices: { label: string; text: string }[];
        answer: string;
      }[];
      note?: string;
    }
  | {
      /** Pronunciation: words grouped by the sound they share. */
      kind: "soundBoard";
      title: string;
      intro?: string;
      groups: SoundGroup[];
      /** Words to sort into the groups above. */
      items?: AnswerItem[];
    }
  | {
      /** The interactive Lesson Test: exactly 10 questions, marked on the page. */
      kind: "quiz";
      title: string;
      intro?: string;
      questions: QuizQuestion[];
    };

export type SectionKey = "book" | "workbook" | "vocabGrammar" | "test";

export type Section = {
  key: SectionKey;
  title: string;
  blocks?: Block[];
  /** Vocabulary and Grammar only — every word of the lesson, with Arabic. */
  vocabulary?: VocabItem[];
  /** Vocabulary and Grammar only — the detailed grammar explanation. */
  grammar?: GrammarPoint[];
};

export type Lesson = {
  id: string;
  number: number;
  title: string;
  sections?: Section[];
};

export type Grade = {
  grade: number;
  word: string;
  /** Grades 1–6 use the Pupil's Book, grades 7–9 the Student's Book. */
  bookTitle: "Pupil's Book" | "Student's Book";
  lessons: Lesson[];
};

/* ----------------------------- helpers --------------------------------- */

export const ENGINEER = "Eng. Somer Shaheen";
export const PHONE = "0930215022";
export const WA_HREF =
  "https://wa.me/963930215022?text=" +
  encodeURIComponent(
    "Hello Eng. Somer Shaheen, I would like to ask about the English curriculum (grades 1–9).",
  );

export const GRADE_WORDS = [
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
] as const;

export const COVER_COLORS = [
  "#c4342b",
  "#1b3a6b",
  "#5b6e3a",
  "#1f6f6b",
  "#b5651d",
  "#6e3b5c",
  "#14213a",
  "#8c2f39",
  "#35566b",
] as const;

export const coverColor = (grade: number) => COVER_COLORS[(grade - 1) % COVER_COLORS.length];
export const gradeWord = (grade: number) => GRADE_WORDS[(grade - 1) % GRADE_WORDS.length];

export const isFoundation = (grade: number) => grade <= 6;

export function sectionTitlesFor(grade: number): { key: SectionKey; title: string }[] {
  const book: { key: SectionKey; title: string } = {
    key: "book",
    title: isFoundation(grade) ? "Pupil's Book" : "Student's Book",
  };
  return [
    book,
    { key: "workbook", title: "Workbook" },
    { key: "vocabGrammar", title: "Vocabulary and Grammar" },
    { key: "test", title: "Lesson Test" },
  ];
}

/* ------------------------------ grades ---------------------------------- */

export const CURRICULUM: Grade[] = [
  { grade: 1, word: "One", bookTitle: "Pupil's Book", lessons: [] },
  { grade: 2, word: "Two", bookTitle: "Pupil's Book", lessons: [] },
  {
    grade: 3,
    word: "Three",
    bookTitle: "Pupil's Book",
    lessons: [GRADE_3_LESSON_1, GRADE_3_LESSON_2, GRADE_3_LESSON_3, GRADE_3_LESSON_4, GRADE_3_LESSON_5, GRADE_3_LESSON_6, GRADE_3_LESSON_7, GRADE_3_LESSON_8, GRADE_3_LESSON_9, GRADE_3_LESSON_10, GRADE_3_LESSON_11],
  },
  {
    grade: 4,
    word: "Four",
    bookTitle: "Pupil's Book",
    lessons: [
      GRADE_4_LESSON_1,
      GRADE_4_LESSON_2,
      GRADE_4_LESSON_3,
      GRADE_4_LESSON_4,
      GRADE_4_LESSON_5,
      GRADE_4_LESSON_6,
      GRADE_4_LESSON_7,
      GRADE_4_LESSON_8,
      GRADE_4_LESSON_9,
      GRADE_4_LESSON_10,
    ],
  },
  {
    grade: 5,
    word: "Five",
    bookTitle: "Pupil's Book",
    lessons: [GRADE_5_LESSON_1, GRADE_5_LESSON_2, GRADE_5_LESSON_3, GRADE_5_LESSON_4, GRADE_5_LESSON_5, GRADE_5_LESSON_6, GRADE_5_LESSON_7, GRADE_5_LESSON_8, GRADE_5_LESSON_9, GRADE_5_LESSON_10],
  },
  { grade: 6, word: "Six", bookTitle: "Pupil's Book", lessons: [] },
  { grade: 7, word: "Seven", bookTitle: "Student's Book", lessons: [] },
  {
    grade: 8,
    word: "Eight",
    bookTitle: "Student's Book",
    lessons: [
      GRADE_8_LESSON_1,
      GRADE_8_LESSON_2,
      GRADE_8_LESSON_3,
      GRADE_8_LESSON_4,
      GRADE_8_LESSON_5,
      GRADE_8_LESSON_6,
    ],
  },
  { grade: 9, word: "Nine", bookTitle: "Student's Book", lessons: [] },
];

export const getGrade = (n: number) => CURRICULUM.find((g) => g.grade === n);
