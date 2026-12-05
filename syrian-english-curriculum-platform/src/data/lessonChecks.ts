import type { Block, Grade, Lesson } from "./curriculum";
import { VOICE_FILES } from "./voiceManifest";
import { voiceKey } from "../utils/voiceKey";

/** Pass the slugs that have a recording; by default the site's own manifest
 *  is used, which is exactly what a student hears in the browser. */
type VoiceLookup = (slug: string) => boolean;

const hasRecording: VoiceLookup = (slug) => Boolean(VOICE_FILES[slug]);

/* =========================================================================
   LESSON CHECKS — the three house rules, enforced automatically
   -------------------------------------------------------------------------
   1. A task that says "Look at the picture / photo / image" must have that
      picture on the page. The lessons are meant to replace the printed book.
   2. A Lesson Test must be an interactive quiz of exactly 10 multiple-choice
      questions, each with a valid answer key.
   3. A Writing task must include at least two model answers, and every model
      answer must be at least 85 words. A writing frame or planning checklist
      is a scaffold, not a model answer, and is not counted.

   The same function runs in three places, so a slip cannot reach the site:
     • the dev server  — warnings in the browser console
     • `npm run check:lessons` — exits non-zero (also a CI step)
   ========================================================================= */

/** "Look at the picture", "look at the photo", "Look at the photograph" … */
const LOOK_AT_PICTURE = /\blook\s+at\s+the\s+(picture|photo|photograph|image)\b/i;

/** Every Lesson Test has exactly this many questions. */
export const LESSON_TEST_QUESTIONS = 10;

/** Every Writing task has at least this many model answers … */
export const WRITING_MODEL_ANSWERS = 2;

/** … and each model answer is at least this many words long. */
export const WRITING_MODEL_MIN_WORDS = 85;

/** Count the words of a model answer; hyphenated words count as one. */
export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export type IssueLevel = "error" | "warning";

export type LessonIssue = {
  lessonId: string;
  lessonTitle: string;
  section: string;
  /** `error` blocks the build; `warning` is reported and allowed through. */
  level?: IssueLevel;
  block: string;
  message: string;
};

/* The instruction lines of a block: the words a student is told to act on. */
function instructionLines(block: Block): string[] {
  switch (block.kind) {
    case "exerciseGroup":
      return [block.title, block.intro ?? "", block.note ?? "", ...block.items.map((i) => i.prompt)];
    case "sceneGrid":
      return [block.title, block.intro ?? "", ...block.exercises.map((i) => i.prompt)];
    case "wordBankExercise":
      return [block.title, block.intro ?? "", ...block.items.map((i) => i.prompt)];
    case "matchingExercise":
      return [block.title, block.intro ?? "", ...block.pairs.map((p) => p.left)];
    case "grammarOverview":
      return [
        block.title,
        block.intro ?? "",
        ...block.exercises.map((e) => e.prompt),
      ];
    case "writingTask":
      return [block.title, block.intro ?? "", ...(block.items ?? []).map((i) => i.prompt)];
    case "readingPassage":
      return [
        block.title,
        block.intro ?? "",
        ...(block.tasks ?? []).map((i) => i.prompt),
      ];
    case "glossary":
      return [block.title];
    case "quoteBoard":
      return [block.title, block.subtitle ?? ""];
    case "quiz":
      return [block.title, block.intro ?? "", ...block.questions.map((q) => q.prompt)];
    case "referenceBoard":
      return [block.title, block.intro ?? "", block.note ?? ""];
    case "sortBoard":
      return [block.title, block.intro ?? "", block.note ?? "", ...block.items.map((i) => i.prompt)];
    case "choiceBoard":
      return [
        block.title,
        block.intro ?? "",
        block.note ?? "",
        ...block.items.map((i) => [i.prompt ?? "", ...i.choices.map((c) => c.text)].join(" ")),
      ];
    case "soundBoard":
      return [block.title, block.intro ?? "", ...(block.items ?? []).map((i) => i.prompt)];
    default:
      return [];
  }
}

function blockTitle(block: Block): string {
  const title = (block as { title?: string }).title;
  if (title) return title;
  if (block.kind === "heading") return block.text;
  if (block.kind === "image") return block.caption ?? "Picture";
  return block.kind;
}

/** A block "has a picture" when it carries one itself, or when a stand-alone
 *  picture block sits directly before or after it in the same section. */
function hasPicture(block: Block, blocks: Block[], index: number): boolean {
  if (block.kind === "exerciseGroup" && block.image?.src) return true;
  const before = blocks[index - 1];
  const after = blocks[index + 1];
  return before?.kind === "image" || after?.kind === "image";
}

function checkPictures(lesson: Lesson, issues: LessonIssue[]) {
  for (const section of lesson.sections ?? []) {
    const blocks = section.blocks ?? [];
    blocks.forEach((block, index) => {
      const where = {
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        section: section.title,
        block: blockTitle(block),
      };

      if (block.kind !== "image" && !hasPicture(block, blocks, index)) {
        const asks = instructionLines(block).some((line) => LOOK_AT_PICTURE.test(line));
        if (asks) {
          issues.push({
            ...where,
            message:
              "asks the student to look at a picture, but no picture is attached — add `image` to this block",
          });
        }
      }

      /* every picture needs words for students who cannot see it */
      if (block.kind === "image" && !block.alt.trim()) {
        issues.push({ ...where, message: "picture has no alt text" });
      }
      if (block.kind === "exerciseGroup" && block.image && !block.image.alt.trim()) {
        issues.push({ ...where, message: "picture has no alt text" });
      }
    });
  }
}

function checkTest(lesson: Lesson, issues: LessonIssue[]) {
  const test = lesson.sections?.find((s) => s.key === "test");
  if (!test) return;

  const where = {
    lessonId: lesson.id,
    lessonTitle: lesson.title,
    section: test.title,
  };
  const quizzes = (test.blocks ?? []).filter((b) => b.kind === "quiz");

  if (quizzes.length === 0) {
    issues.push({
      ...where,
      block: "Lesson Test",
      message: `has no quiz — add one "quiz" block with ${LESSON_TEST_QUESTIONS} questions`,
    });
    return;
  }
  if (quizzes.length > 1) {
    issues.push({
      ...where,
      block: "Lesson Test",
      message: `has ${quizzes.length} quizzes — keep a single one`,
    });
  }

  for (const quiz of quizzes) {
    if (quiz.kind !== "quiz") continue;
    const at = { ...where, block: quiz.title };

    if (quiz.questions.length !== LESSON_TEST_QUESTIONS) {
      issues.push({
        ...at,
        message: `has ${quiz.questions.length} questions — a lesson test must have exactly ${LESSON_TEST_QUESTIONS}`,
      });
    }

    quiz.questions.forEach((q, i) => {
      const n = `question ${i + 1}`;
      if (!q.prompt.trim()) issues.push({ ...at, message: `${n} has no prompt` });
      if (q.options.length < 2) {
        issues.push({ ...at, message: `${n} needs at least two options` });
      }
      if (new Set(q.options).size !== q.options.length) {
        issues.push({ ...at, message: `${n} repeats an option` });
      }
      if (!q.options.includes(q.answer)) {
        issues.push({ ...at, message: `${n}: the answer is not one of the options` });
      }
    });
  }
}

/* The interactive boards of the newer lesson design carry their own answer
   key inside the data, so a typo can silently make a task unanswerable. */
function checkBoards(lesson: Lesson, issues: LessonIssue[]) {
  for (const section of lesson.sections ?? []) {
    for (const block of section.blocks ?? []) {
      const at = {
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        section: section.title,
        block: blockTitle(block),
      };

      if (block.kind === "choiceBoard") {
        block.items.forEach((item, i) => {
          const n = `item ${i + 1}`;
          if (item.choices.length < 2) {
            issues.push({ ...at, message: `${n} needs at least two choices` });
          }
          const shown = item.choices.map(
            (choice, j) => `${choice.label || String.fromCharCode(97 + j)}. ${choice.text}`,
          );
          if (!shown.includes(item.answer)) {
            issues.push({
              ...at,
              message: `${n}: the answer “${item.answer}” is not one of its choices (${shown.join(" / ")})`,
            });
          }
        });
      }

      if (block.kind === "sortBoard") {
        if (block.columns.length < 2) {
          issues.push({ ...at, message: "a sorting board needs at least two columns" });
        }
        if (block.items.length === 0) {
          issues.push({ ...at, message: "a sorting board needs at least one answer key" });
        }
      }

      if (block.kind === "soundBoard") {
        block.groups.forEach((group, i) => {
          if (group.words.length === 0) {
            issues.push({ ...at, message: `sound group ${i + 1} has no words` });
          }
        });
      }

      if (block.kind === "referenceBoard") {
        const width = block.head?.length ?? 0;
        block.rows?.forEach((row, i) => {
          if (width > 1 && row.cells.length !== width - 1) {
            issues.push({
              ...at,
              message: `row ${i + 1} has ${row.cells.length} cells — the head has ${width} column(s), so it needs ${width - 1}`,
            });
          }
        });
      }
    }
  }
}

/** A matching task whose right-hand pool has an item nobody uses, or an
 *  answer that is not in the pool, cannot be marked. A listening task whose
 *  answers come from a recording that the page does not carry cannot be
 *  checked by the student at home. Both are "the page does not say what the
 *  task asks" — the same failure as a missing picture. */
function checkMatching(lesson: Lesson, issues: LessonIssue[]) {
  for (const section of lesson.sections ?? []) {
    for (const block of section.blocks ?? []) {
      if (block.kind !== "matchingExercise") continue;

      const at = {
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        section: section.title,
        block: block.title,
      };

      const pool = new Set(block.rightPool);
      block.pairs.forEach((pair, i) => {
        if (!pool.has(pair.answer)) {
          issues.push({
            ...at,
            message: `pair ${i + 1}: the answer “${pair.answer}” is not in the right-hand list`,
          });
        }
      });

      /* A pool may deliberately hold distractors (several tasks in the book
       * do), so this is a note, not an error — but the intro should say so. */
      const used = new Set(block.pairs.map((p) => p.answer));
      const unused = block.rightPool.filter((item) => !used.has(item));
      if (unused.length > 0 && !/distractor|extra|unused/i.test(block.intro ?? "")) {
        issues.push({
          ...at,
          level: "warning",
          message: `${unused.length} item(s) of the right-hand list are never used: ${unused.join(" · ")} — say so in the intro if they are deliberate distractors`,
        });
      }
    }
  }
}

/** A listening task must carry the words that are "heard", because the site
 *  does not ship the book's audio. The script can be printed in the task
 *  itself, in an intro, or in a "Listening transcript · …" block next to it
 *  (that is the pattern Grade 8 lessons 4–5 use).
 *
 *  This is reported as a *warning*: it is real debt in the lessons that came
 *  before the rule (Grade 8 lessons 1–3), and a task cannot be checked at home
 *  until its transcript is written — but it should not stop a build. */
function checkListening(lesson: Lesson, issues: LessonIssue[]) {
  for (const section of lesson.sections ?? []) {
    const blocks = section.blocks ?? [];
    const transcript = blocks.some(
      (b) =>
        /transcript/i.test((b as { title?: string }).title ?? "") ||
        (b.kind === "readingPassage" && /transcript/i.test(b.title)),
    );

    blocks.forEach((block, index) => {
      const title = (block as { title?: string }).title ?? "";

      /* Only a task whose own title says Listening is affected: a
       * pronunciation block may mention "listen" in passing. */
      if (!/^listening\b/i.test(title)) return;
      if ((block as { items?: unknown[] }).items === undefined) return;

      const own = instructionLines(block).join(" ");
      const hasOwnScript = /script|“|transcript|teacher reads|your teacher reads/i.test(own);
      const nextIsTranscript =
        /transcript/i.test((blocks[index + 1] as { title?: string } | undefined)?.title ?? "");
      if (hasOwnScript || transcript || nextIsTranscript) return;

      issues.push({
        level: "warning",
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        section: section.title,
        block: blockTitle(block),
        message:
          "is a listening task and the words that are heard are nowhere on the page — print the script so the task can be checked without the audio",
      });
    });
  }
}

function checkWriting(lesson: Lesson, issues: LessonIssue[]) {
  for (const section of lesson.sections ?? []) {
    for (const block of section.blocks ?? []) {
      if (block.kind !== "writingTask") continue;

      const at = {
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        section: section.title,
        block: block.title,
      };
      const models = block.models ?? [];

      if (models.length < WRITING_MODEL_ANSWERS) {
        issues.push({
          ...at,
          message: `has ${models.length} model answer(s) — a writing task needs at least ${WRITING_MODEL_ANSWERS}`,
        });
      }

      models.forEach((model, i) => {
        const words = countWords(model.content.join(" "));
        if (words < WRITING_MODEL_MIN_WORDS) {
          issues.push({
            ...at,
            message: `${model.title || `model answer ${i + 1}`} is ${words} words — every model answer needs at least ${WRITING_MODEL_MIN_WORDS}`,
          });
        }
      });
    }
  }
}

function checkVocabulary(lesson: Lesson, issues: LessonIssue[], has: VoiceLookup) {
  for (const section of lesson.sections ?? []) {
    const words = section.vocabulary ?? [];
    if (words.length === 0) continue;

    const where = {
      lessonId: lesson.id,
      lessonTitle: lesson.title,
      section: section.title,
      block: "Vocabulary",
    };

    const missing = words.filter((w) => !has(voiceKey(w.en))).map((w) => w.en);
    if (missing.length > 0) {
      issues.push({
        ...where,
        level: "warning",
        message: `${missing.length} word(s) have no spoken recording yet: ${missing.join(", ")} — run the voice build for them`,
      });
    }

    const arabic = words.filter((w) => !w.ar.trim()).map((w) => w.en);
    if (arabic.length > 0) {
      issues.push({
        ...where,
        message: `${arabic.length} word(s) have no Arabic meaning: ${arabic.join(", ")}`,
      });
    }
  }
}

export function findLessonIssues(
  lesson: Lesson,
  has: VoiceLookup = hasRecording,
): LessonIssue[] {
  const issues: LessonIssue[] = [];
  checkPictures(lesson, issues);
  checkBoards(lesson, issues);
  checkMatching(lesson, issues);
  checkListening(lesson, issues);
  checkTest(lesson, issues);
  checkWriting(lesson, issues);
  checkVocabulary(lesson, issues, has);
  return issues;
}

export function findCurriculumIssues(
  grades: Grade[],
  has: VoiceLookup = hasRecording,
): LessonIssue[] {
  return grades.flatMap((grade) =>
    grade.lessons.flatMap((lesson) => findLessonIssues(lesson, has)),
  );
}

export function describeIssue(issue: LessonIssue): string {
  return `[${issue.lessonId}] ${issue.section} › ${issue.block} — ${issue.message}`;
}

export const isError = (issue: LessonIssue) => (issue.level ?? "error") === "error";
