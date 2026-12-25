/* =========================================================================
   HOUSE RULES — the project's standing instructions, as code
   -------------------------------------------------------------------------
   Three rules the platform must keep, on every lesson, forever:

   1. A lesson is built like GRADE 8 LESSON 1 — never a copy of the book.
      Opening board, speaking, listening with its script, reading with its
      own tasks, the book's charts as reference tables, grammar as boards,
      pronunciation as sound boards, writing with two model answers, and a
      ten-question test.

   2. Every vocabulary word has a recording, and the recordings are in
      AMERICAN English (en-US). British spellings in the text are fine; the
      voice a student hears is American. When a lesson requests a voice gender,
      the ledger records it and the rule checks it (Grade 3 Lessons 1–11,
      Grade 4 Lessons 4–10, Grade 5 Lessons 5–10 and Grade 8 Lesson 6 request
      a feminine voice).

   3. The Vocabulary and Grammar section always contains a teacher-written,
      expanded Grammar explanation. The book's short rule is only a starting
      point, never the complete explanation. This applies to existing lessons
      as well as every future addition. Every lesson needs at least two detailed
      grammar points, each with a full explanation and at least two examples.

   `npm run check:lessons` runs these in CI, next to the content rules of
   `lessonChecks.ts`. A build that breaks either rule cannot reach main.
   ========================================================================= */

import type { Block, Lesson } from "./curriculum";
import { isError, type LessonIssue } from "./lessonChecks";
import { VOICE_FILES } from "./voiceManifest";
import { VOICE_LEDGER } from "./voiceLedger";
import { voiceKey } from "../utils/voiceKey";

/** American English is the voice of the vocabulary. */
export const VOICE_ACCENT = "en-US" as const;

/** These lessons explicitly request a feminine speaker as well as en-US
 *  (Grade 3 Lessons 1–11, Grade 4 Lessons 4–10, Grade 5 Lessons 5–10 and
 *  Grade 8 Lesson 6). */
const FEMALE_VOICE_LESSONS = new Set([
  "g3-l1",
  "g3-l2",
  "g3-l3",
  "g3-l4",
  "g3-l5",
  "g3-l6",
  "g3-l7",
  "g3-l8",
  "g3-l9",
  "g3-l10",
  "g3-l11",
  "g4-l4",
  "g4-l5",
  "g4-l6",
  "g4-l7",
  "g4-l8",
  "g4-l9",
  "g4-l10",
  "g5-l5",
  "g5-l6",
  "g5-l7",
  "g5-l8",
  "g5-l9",
  "g5-l10",
  "g8-l6",
]);

/** The block kinds that make a lesson follow the Grade 8 Lesson 1 design. */
const DESIGN_TABS = [
  "Opening",
  "Speaking",
  "Reading",
  "Vocabulary",
  "Grammar",
  "Writing",
] as const;

/** The skill a block belongs to — the same mapping the lesson tabs use
 *  (`blockTabLabel` in LessonSheet): a block's title prefix names the skill,
 *  and three kinds name it by themselves. */
function skillOf(block: Block): string {
  if (block.kind === "quoteBoard") return "opening";
  /* a unit may open with its title board instead of a quote board — both are
     the unit opener of the Grade 8 Lesson 1 design */
  if (block.kind === "heading" && /^unit\s+\d+/i.test(block.text)) return "opening,title";
  if (block.kind === "grammarOverview") return "grammar";
  if (block.kind === "writingTask") return "writing";
  if (block.kind === "sceneGrid") return "speaking";
  if (block.kind === "glossary") return "vocabulary";

  const title = (block as { title?: string }).title ?? "";
  /* "Grammar A · Match …" and "Grammar · The second conditional" are both
     grammar; the letter is just a part number of the book's page. */
  if (/^grammar\b/i.test(title)) return "grammar";

  const [head] = title.split(" · ");
  return head && head !== title ? head.trim().toLowerCase() : "";
}

/** The design rule: the Student's / Pupil's Book section of a lesson must
 *  carry the same shape as Grade 8 Lesson 1. */
export function checkDesign(lesson: Lesson): LessonIssue[] {
  const issues: LessonIssue[] = [];
  const book = lesson.sections?.find((s) => s.key === "book");
  if (!book) {
    return [
      {
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        section: "Pupil's / Student's Book",
        block: "—",
        message:
          "has no book section — every lesson needs the four sections of the Grade 8 Lesson 1 design",
      },
    ];
  }

  const blocks = book.blocks ?? [];
  const skills = new Set(blocks.flatMap((b) => skillOf(b).split(",")));
  const missing = DESIGN_TABS.filter((skill) => !skills.has(skill.toLowerCase()));

  /* Vocabulary may live in the Vocabulary and Grammar section instead of the
     book section, so only require it there if the book has none. */
  const rest = missing.filter((skill) => {
    if (skill !== "Vocabulary") return true;
    return !(lesson.sections?.some((s) => (s.vocabulary ?? []).length > 0) ?? false);
  });

  if (rest.length > 0) {
    issues.push({
      lessonId: lesson.id,
      lessonTitle: lesson.title,
      section: book.title,
      block: "lesson design",
      message: `is missing the part(s) of the Grade 8 Lesson 1 design: ${rest.join(", ")} — a lesson is built, never copied from the book`,
    });
  }

  /* The test must be there, with the ten questions of the content rule. */
  if (!lesson.sections?.some((s) => s.key === "test")) {
    issues.push({
      lessonId: lesson.id,
      lessonTitle: lesson.title,
      section: "Lesson Test",
      block: "—",
      message: "has no Lesson Test section",
    });
  }

  /* Pictures are allowed, but never a scan of a printed page: the design is
   * the platform's own. A scan would come with a caption like "page 12". */
  for (const section of lesson.sections ?? []) {
    for (const block of section.blocks ?? []) {
      if (block.kind !== "image") continue;
      const caption = (block.caption ?? "").toLowerCase();
      if (/page\s*\d+/.test(caption)) {
        issues.push({
          lessonId: lesson.id,
          lessonTitle: lesson.title,
          section: section.title,
          block: block.caption ?? "picture",
          message:
            "looks like a scan of a printed page — lessons are rebuilt in the platform's design, not photocopied",
        });
      }
    }
  }

  return issues;
}

/** The expanded-grammar rule: every lesson teaches more than the book's box. */
export const GRAMMAR_MIN_POINTS = 2;
export const GRAMMAR_MIN_EXPLANATION_CHARS = 120;
export const GRAMMAR_MIN_EXAMPLES = 2;

export function checkExpandedGrammar(lesson: Lesson): LessonIssue[] {
  const issues: LessonIssue[] = [];
  const section = lesson.sections?.find((s) => s.key === "vocabGrammar");
  const where = {
    lessonId: lesson.id,
    lessonTitle: lesson.title,
    section: section?.title ?? "Vocabulary and Grammar",
    block: "Grammar",
  };

  if (!section) {
    return [
      {
        ...where,
        message:
          "has no Vocabulary and Grammar section — the expanded Grammar explanation is a standing rule",
      },
    ];
  }

  const grammar = section.grammar ?? [];
  if (grammar.length < GRAMMAR_MIN_POINTS) {
    issues.push({
      ...where,
      message: `has ${grammar.length} grammar point(s) — add at least ${GRAMMAR_MIN_POINTS} detailed points, not only the book's short rule`,
    });
  }

  grammar.forEach((point, index) => {
    const at = { ...where, block: point.title || `grammar point ${index + 1}` };
    if (point.explanation.trim().length < GRAMMAR_MIN_EXPLANATION_CHARS) {
      issues.push({
        ...at,
        message: `explanation is only ${point.explanation.trim().length} characters — expand it beyond the textbook box (at least ${GRAMMAR_MIN_EXPLANATION_CHARS})`,
      });
    }
    if ((point.examples?.length ?? 0) < GRAMMAR_MIN_EXAMPLES) {
      issues.push({
        ...at,
        message: `has ${point.examples?.length ?? 0} example(s) — an expanded grammar point needs at least ${GRAMMAR_MIN_EXAMPLES}`,
      });
    }
  });

  return issues;
}

/** The voice rule: every vocabulary word is recorded, in American English. */
export function checkVoice(lesson: Lesson): LessonIssue[] {
  const issues: LessonIssue[] = [];

  for (const section of lesson.sections ?? []) {
    for (const word of section.vocabulary ?? []) {
      const slug = voiceKey(word.en);
      const at = {
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        section: section.title,
        block: word.en,
      };

      if (!VOICE_FILES[slug]) {
        issues.push({
          ...at,
          message: `has no recording — add src/assets/audio/${slug}.mp3 (house rule: every vocabulary word is spoken)`,
        });
        continue;
      }

      const entry = VOICE_LEDGER[slug];
      if (!entry) {
        issues.push({
          ...at,
          message: `has a recording but no entry in src/data/voiceLedger.ts — the accent of every clip must be on the record (house rule: ${VOICE_ACCENT})`,
        });
        continue;
      }

      if (entry.accent !== VOICE_ACCENT) {
        issues.push({
          ...at,
          message: `is recorded in ${entry.accent}, but the vocabulary is ${VOICE_ACCENT} — re-record it in American English`,
        });
      }

      if (FEMALE_VOICE_LESSONS.has(lesson.id) && entry.gender !== "feminine") {
        issues.push({
          ...at,
          message: "needs a feminine speaker for this lesson — record the voice gender in the voice batch and ledger",
        });
      }
    }
  }

  return issues;
}

export type HouseRuleReport = {
  design: LessonIssue[];
  grammar: LessonIssue[];
  voice: LessonIssue[];
  content: LessonIssue[];
};

/** Run every house rule over the curriculum, in one place. */
export function checkHouseRules(
  grades: { lessons: Lesson[] }[],
  contentIssues: LessonIssue[],
): HouseRuleReport {
  const lessons = grades.flatMap((g) => g.lessons);
  return {
    design: lessons.flatMap(checkDesign),
    grammar: lessons.flatMap(checkExpandedGrammar),
    voice: lessons.flatMap(checkVoice),
    content: contentIssues,
  };
}

export const ruleErrors = (issues: LessonIssue[]) => issues.filter(isError);
export const ruleWarnings = (issues: LessonIssue[]) => issues.filter((i) => !isError(i));
