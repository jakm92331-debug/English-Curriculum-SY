import { GRADE_8_LESSON_1 } from "./grade8Lesson1";
import { GRADE_8_LESSON_2 } from "./grade8Lesson2";

/* =========================================================================
   CURRICULUM — GRADES 1 TO 9
   -------------------------------------------------------------------------
   Lesson content may use simple text blocks or richer interactive lesson blocks.
   The platform never invents textbook pages: content is supplied and entered here.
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

export type Block =
  | { kind: "heading"; text: string }
  | { kind: "paragraph"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "image"; src: string; caption?: string }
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
      variant?: "open" | "qa" | "mcq" | "tf" | "fill";
      items: AnswerItem[];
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
      modelTitle?: string;
      model?: string[];
      models?: { title: string; content: string[] }[];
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

export const ENGINEER = "Eng. Sumer Shahin";
export const PHONE = "0930215022";
export const WA_HREF =
  "https://wa.me/963930215022?text=" +
  encodeURIComponent(
    "Hello Eng. Sumer Shahin, I would like to ask about the English curriculum (grades 1–9).",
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

export const ARABIC_NUMERALS = ["١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"] as const;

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
export const arabicNumeral = (grade: number) => ARABIC_NUMERALS[(grade - 1) % ARABIC_NUMERALS.length];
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
  { grade: 3, word: "Three", bookTitle: "Pupil's Book", lessons: [] },
  { grade: 4, word: "Four", bookTitle: "Pupil's Book", lessons: [] },
  { grade: 5, word: "Five", bookTitle: "Pupil's Book", lessons: [] },
  { grade: 6, word: "Six", bookTitle: "Pupil's Book", lessons: [] },
  { grade: 7, word: "Seven", bookTitle: "Student's Book", lessons: [] },
  {
    grade: 8,
    word: "Eight",
    bookTitle: "Student's Book",
    lessons: [GRADE_8_LESSON_1, GRADE_8_LESSON_2],
  },
  { grade: 9, word: "Nine", bookTitle: "Student's Book", lessons: [] },
];

export const getGrade = (n: number) => CURRICULUM.find((g) => g.grade === n);
