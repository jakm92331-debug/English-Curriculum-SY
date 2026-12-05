import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type {
  AnswerItem,
  Block,
  Grade,
  GrammarPoint,
  Lesson,
  LessonImage,
  SceneCard,
  Section,
  TensePanel,
  VocabItem,
} from "../data/curriculum";
import { ENGINEER, PHONE, sectionTitlesFor } from "../data/curriculum";
import { Micro, WhatsAppBadge } from "./ui";
import { SpeakButton, SpeakHint } from "./SpeakButton";

/* ─────────────────────────── sub-tab metadata ──────────────────────────── */
/* Every block is named the way the lesson plan reads — "Reading · …",
   "Grammar · …", "Writing · …". When a title carries that skill prefix, the
   prefix is the tab, whatever the block kind is, so a reading table and a
   reading text sit under the same Reading tab, like one page of a lesson. */
const SKILL_LABELS = [
  "Opening",
  "Speaking",
  "Reading",
  "Listening",
  "Vocabulary",
  "Grammar",
  "Pronunciation",
  "Writing",
  "Key Words",
  "Matching",
  "Exercises",
  "Reading task",
] as const;

function skillPrefix(title: string | undefined): string | null {
  if (!title) return null;
  const [head] = title.split(" · ");
  if (!head || head === title) return null;
  return SKILL_LABELS.find((label) => label.toLowerCase() === head.trim().toLowerCase()) ?? null;
}

export function blockTabLabel(b: Block): string {
  if (b.kind === "quoteBoard") return "Opening";
  /* an explicit skill prefix in the title wins over the kind */
  const prefixed = skillPrefix((b as { title?: string }).title);
  if (prefixed && b.kind !== "glossary" && b.kind !== "quiz") return prefixed;
  if (b.kind === "sceneGrid") return "Speaking";
  if (b.kind === "readingPassage")
    return /transcript|listening/i.test(b.title) ? "Listening" : "Reading";
  if (b.kind === "glossary") return "Key Words";
  if (b.kind === "exerciseGroup") {
    const t = b.title.toLowerCase();
    if (t.includes("listening")) return "Listening";
    if (t.includes("grammar")) return "Grammar";
    if (t.includes("vocabulary") || t.includes("vocab")) return "Vocabulary";
    if (t.includes("writing")) return "Writing";
    if (t.includes("speaking")) return "Speaking";
    if (t.includes("pronunciation")) return "Pronunciation";
    return "Exercises";
  }
  /* a matching or word-bank task printed on a Grammar page belongs with the
     other Grammar tasks, like the grammar blocks of the earlier lessons */
  if (b.kind === "wordBankExercise")
    return /grammar/i.test(b.title) ? "Grammar" : "Vocabulary";
  if (b.kind === "matchingExercise")
    return /grammar/i.test(b.title) ? "Grammar" : "Matching";
  if (b.kind === "grammarOverview") return "Grammar";
  if (b.kind === "writingTask") return "Writing";
  if (b.kind === "referenceBoard") {
    const t = b.title.toLowerCase();
    if (t.includes("pronunciation") || t.includes("sound")) return "Pronunciation";
    if (t.includes("before you read")) return "Reading";
    if (t.includes("reading") || t.includes("read ·")) return "Reading";
    if (t.includes("let's learn") || t.includes("grammar")) return "Grammar";
    return "Speaking";
  }
  if (b.kind === "choiceBoard") {
    return /pronunciation|sound/i.test(b.title) ? "Pronunciation" : "Exercises";
  }
  if (b.kind === "sortBoard") {
    if (/sound|pronunciation/i.test(b.title)) return "Pronunciation";
    if (/family|vocabulary|word|table/i.test(b.title)) return "Vocabulary";
    return "Exercises";
  }
  if (b.kind === "soundBoard") return "Pronunciation";
  if (b.kind === "quiz") return "Test";
  return "Content";
}

/* merge blocks that share the same label into the same sub-tab */
type SubTab = { label: string; blocks: Block[] };

export function buildSubTabs(blocks: Block[]): SubTab[] {
  const tabs: SubTab[] = [];
  for (const block of blocks) {
    const label = blockTabLabel(block);
    const last = tabs[tabs.length - 1];
    if (last && last.label === label) {
      last.blocks.push(block);
    } else {
      tabs.push({ label, blocks: [block] });
    }
  }
  // De-duplicate labels: if two tabs share a label, suffix them
  const seen = new Map<string, number>();
  return tabs.map((t) => {
    const count = seen.get(t.label) ?? 0;
    seen.set(t.label, count + 1);
    return { ...t, label: count === 0 ? t.label : `${t.label} ${count + 1}` };
  });
}

/* ───────────────────────────── shared atoms ────────────────────────────── */
function Pending({ what }: { what: string }) {
  return (
    <div className="border-2 border-dashed border-ink/22 bg-paper-2/55 px-6 py-10">
      <Micro className="text-vermilion">Not issued yet</Micro>
      <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-ink-2">
        {what} will appear here as soon as the material is supplied by {ENGINEER}.
      </p>
      <div className="mt-5">
        <WhatsAppBadge size="sm" />
      </div>
    </div>
  );
}

function AnswerReveal({
  answer,
  answerLabel = "Answer",
}: {
  answer: string | string[];
  answerLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  const lines = Array.isArray(answer) ? answer : [answer];
  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-[3px] border border-ink/20 bg-paper-2 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:border-vermilion hover:bg-vermilion hover:text-paper"
      >
        <span className="text-[13px]">{open ? "▲" : "▼"}</span>
        {open ? "Hide Answer" : "Show Answer"}
      </button>
      {open && (
        <div className="mt-3 border-l-2 border-vermilion bg-ink/[0.03] pl-4 pr-4 py-4">
          <Micro className="text-vermilion">{answerLabel}</Micro>
          <div className="mt-3 space-y-2 text-[15.5px] leading-[1.75] text-ink/85">
            {lines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────── picture ───────────────────────────────── */
/* Every "Look at the picture" task shows its picture on the page, so the
   student never has to open the printed book. */
function LessonPicture({ image }: { image: LessonImage }) {
  return (
    <figure className="border border-ink/14 bg-paper p-3 shadow-[6px_6px_0_rgba(20,33,58,0.07)] sm:p-4">
      <div className="mb-3 flex items-center gap-2">
        <span className="h-2 w-2 bg-vermilion" />
        <Micro className="text-vermilion">Look at the picture</Micro>
      </div>
      <img
        src={image.src}
        alt={image.alt}
        className="mx-auto block max-h-[56vh] w-auto max-w-full border border-ink/10 object-contain"
        loading="lazy"
      />
      {image.caption && (
        <figcaption className="mt-3 text-center text-[13.5px] leading-relaxed text-ink-2">
          {image.caption}
        </figcaption>
      )}
    </figure>
  );
}

/* ──────────────────────────── vocabulary table ─────────────────────────── */
/* Every word carries a speaker button playing a real recording of it, so a
   student hears the word instead of guessing how it sounds. */
function VocabularyTable({ words }: { words: VocabItem[] }) {
  return (
    <div className="overflow-hidden border border-ink/18 bg-paper shadow-[5px_5px_0_rgba(20,33,58,0.07)]">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="bg-ink text-paper">
            <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.3em] sm:px-5">
              English
            </th>
            <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.3em] sm:px-5">
              Arabic
            </th>
            <th className="w-16 px-2 py-3 text-right">
              <span className="sr-only">Listen to the word</span>
              <span className="hidden justify-end sm:flex">
                <SpeakHint />
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          {words.map((w, i) => (
            <tr
              key={i}
              className={`border-t border-ink/10 transition-colors hover:bg-ochre/10 ${
                i % 2 ? "bg-paper-2/65" : ""
              }`}
            >
              <td className="px-4 py-3 align-middle sm:px-5 sm:py-3.5">
                <span className="text-[16px] font-semibold leading-snug">
                  {w.en}
                </span>
              </td>
              <td
                dir="rtl"
                lang="ar"
                className="border-l border-dashed border-ink/18 px-4 py-3 text-right align-middle font-arabic text-[19px] leading-loose sm:px-5 sm:py-3.5 sm:text-[21px]"
              >
                {w.ar}
              </td>
              <td className="w-16 px-2 py-2 align-middle">
                <div className="flex justify-end">
                  <SpeakButton word={w.en} size="sm" />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ──────────────────────────── grammar card ─────────────────────────────── */
function GrammarCard({ point, index }: { point: GrammarPoint; index: number }) {
  return (
    <article className="relative border border-ink/14 bg-paper p-5 shadow-[5px_5px_0_rgba(20,33,58,0.07)] sm:p-6">
      <span className="absolute -top-4 left-5 bg-vermilion px-2.5 py-1 font-display text-sm font-bold tabular text-paper">
        {String(index + 1).padStart(2, "0")}
      </span>
      <h4 className="mt-2 font-display text-[1.3rem] font-bold leading-snug">
        {point.title}
      </h4>
      <div className="mt-3 space-y-3 text-[16px] leading-[1.8] text-ink/85">
        {point.explanation.split("\n").map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      {point.examples && point.examples.length > 0 && (
        <ul className="mt-5 space-y-2.5 border-t border-dashed border-ink/22 pt-4">
          {point.examples.map((ex, i) => (
            <li
              key={i}
              className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-5"
            >
              <span className="text-[15.5px] font-semibold text-ink">
                <span className="mr-2 text-vermilion">›</span>
                {ex.en}
              </span>
              {ex.ar && (
                <span dir="rtl" lang="ar" className="font-arabic text-[17px] text-ink-2">
                  {ex.ar}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

/* ──────────────────────────── exercise list ────────────────────────────── */
function ExerciseList({
  items,
  variant = "qa",
}: {
  items: AnswerItem[];
  variant?: "open" | "qa" | "mcq" | "tf" | "fill";
}) {
  return (
    <div className={`grid gap-4 ${items.length > 1 ? "xl:grid-cols-2" : ""}`}>
      {items.map((item, i) => (
        <article
          key={i}
          className="border border-ink/14 bg-paper p-4 shadow-[4px_4px_0_rgba(20,33,58,0.06)] sm:p-5"
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 shrink-0 font-display text-xl font-black leading-none tabular text-vermilion/80">
              {item.label ?? String(i + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[16px] leading-[1.75] text-ink">{item.prompt}</p>
              {item.options && item.options.length > 0 && (
                <ul className="mt-3 space-y-1.5 text-[14.5px] leading-relaxed text-ink-2">
                  {item.options.map((opt, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-ochre" />
                      <span>{opt}</span>
                    </li>
                  ))}
                </ul>
              )}
              <AnswerReveal
                answer={item.answer}
                answerLabel={
                  item.answerLabel ??
                  (variant === "open" ? "Suggested answer" : "Answer")
                }
              />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

/* ────────────────────────── individual block renderers ─────────────────── */
function RQuoteBoard({ b }: { b: Extract<Block, { kind: "quoteBoard" }> }) {
  return (
    <section className="grid gap-6 lg:grid-cols-[1.15fr_0.9fr]">
      <article className="border border-ink/14 bg-paper p-5 shadow-[6px_6px_0_rgba(20,33,58,0.06)] sm:p-6">
        <Micro className="text-vermilion">{b.subtitle ?? "Lesson opening"}</Micro>
        <h3 className="mt-3 font-display text-[1.75rem] font-black leading-tight">
          {b.title}
        </h3>
        <div className="mt-6 space-y-5">
          {b.quotes.map((q, i) => (
            <blockquote key={i} className="border-l-2 border-vermilion pl-4">
              <p className="text-[17px] leading-[1.7] text-ink/90">"{q.text}"</p>
              <footer className="mt-1.5 font-display text-[1rem] font-bold text-ink-2">
                {q.author}
              </footer>
            </blockquote>
          ))}
        </div>
      </article>
      <aside className="border border-ink/14 bg-ink p-5 text-paper shadow-[6px_6px_0_rgba(196,52,43,0.32)] sm:p-6">
        <Micro className="text-ochre">Unit plan</Micro>
        <ul className="mt-5 space-y-3">
          {b.sideNotes?.map((note, i) => (
            <li key={i} className="flex gap-3 text-[15px] leading-[1.65]">
              <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-ochre" />
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </aside>
    </section>
  );
}

function RSceneGrid({ b }: { b: Extract<Block, { kind: "sceneGrid" }> }) {
  const tones: Record<SceneCard["period"], string> = {
    Past: "from-[#7f6848] to-[#c39d63]",
    Present: "from-[#1f6f6b] to-[#71bdb6]",
    Future: "from-[#35566b] to-[#84acd0]",
  };
  return (
    <section className="space-y-6">
      {b.intro && (
        <p className="max-w-[68ch] text-[15.5px] leading-[1.75] text-ink-2">
          {b.intro}
        </p>
      )}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {b.scenes.map((scene) => (
          <article
            key={scene.number}
            className={`relative overflow-hidden border border-ink/14 bg-gradient-to-br ${tones[scene.period]} p-5 text-paper shadow-[6px_6px_0_rgba(20,33,58,0.08)]`}
          >
            <span className="absolute right-3 top-3 rounded-full border border-white/35 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/90">
              {scene.period}
            </span>
            <span className="font-display text-4xl font-black leading-none tabular text-white/35">
              {scene.number}
            </span>
            <h4 className="mt-5 font-display text-[1.15rem] font-bold leading-snug">
              {scene.title}
            </h4>
            <p className="mt-3 text-[14.5px] leading-[1.7] text-paper/88">
              {scene.description}
            </p>
          </article>
        ))}
      </div>
      <ExerciseList items={b.exercises} variant="open" />
    </section>
  );
}

function RReadingPassage({ b }: { b: Extract<Block, { kind: "readingPassage" }> }) {
  return (
    <section className="space-y-5">
      {b.intro && (
        <p className="text-[15.5px] leading-[1.75] text-ink-2">{b.intro}</p>
      )}
      <article className="overflow-hidden border border-ink/14 bg-[#f6c19c]/40 shadow-[7px_7px_0_rgba(20,33,58,0.07)]">
        <div className="border-b border-ink/10 bg-vermilion px-5 py-3 text-paper">
          <span className="font-display text-[1.3rem] font-bold">
            {b.title.replace(/^Reading · /, "")}
          </span>
        </div>
        <div className="space-y-4 px-5 py-6 sm:px-7 sm:py-7">
          {b.paragraphs.map((para, i) => (
            <p key={i} className="text-[16px] leading-[1.85] text-ink/90">
              {para}
            </p>
          ))}
          {b.bullets && b.bullets.length > 0 && (
            <div className="rounded-[3px] border border-ink/10 bg-paper/50 p-4 sm:p-5">
              <Micro className="text-vermilion">Main features</Micro>
              <ul className="mt-4 space-y-2.5 text-[15.5px] leading-relaxed text-ink/90">
                {b.bullets.map((item, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-vermilion" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </article>
      {b.keyWords && b.keyWords.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-1">
          {b.keyWords.map((word, i) => (
            <span
              key={i}
              className="rounded-full border border-ink/14 bg-paper-2 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-2"
            >
              {word}
            </span>
          ))}
        </div>
      )}
      {b.tasks && b.tasks.length > 0 && (
        <div className="pt-1">
          <ExerciseList items={b.tasks} variant={b.taskVariant ?? "qa"} />
        </div>
      )}
    </section>
  );
}

function RGlossary({ b }: { b: Extract<Block, { kind: "glossary" }> }) {
  return (
    <section className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {b.items.map((item, i) => (
          <article
            key={i}
            className="border border-ink/14 bg-paper p-4 shadow-[4px_4px_0_rgba(20,33,58,0.06)]"
          >
            <h4 className="font-display text-[1.1rem] font-bold leading-snug text-ink">
              {item.term}
            </h4>
            <p className="mt-2 text-[14.5px] leading-[1.7] text-ink-2">
              {item.meaning}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────── reference board (a table from the book) ─────────── */
const TONES: Record<"ink" | "ochre" | "teal" | "vermilion", string> = {
  ink: "bg-paper",
  ochre: "bg-[#f3d79a]/55",
  teal: "bg-[#c9e8ee]/55",
  vermilion: "bg-vermilion/[0.07]",
};

function RReferenceBoard({ b }: { b: Extract<Block, { kind: "referenceBoard" }> }) {
  const head = b.head ?? [];
  return (
    <section className="space-y-5">
      {b.intro && (
        <p className="max-w-[68ch] text-[15.5px] leading-[1.75] text-ink-2">{b.intro}</p>
      )}

      {b.rows && b.rows.length > 0 && (
        <div className="overflow-x-auto border border-ink/16 bg-paper shadow-[6px_6px_0_rgba(20,33,58,0.07)]">
          <table className="w-full min-w-[520px] border-collapse text-left">
            {head.length > 0 && (
              <thead>
                <tr className="bg-ink text-paper">
                  {head.map((cell, i) => (
                    <th
                      key={i}
                      className="border-l border-paper/20 px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.28em] last:border-l-0 first:border-l-0"
                    >
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {b.rows.map((row, i) => (
                <tr
                  key={i}
                  className={`border-t border-ink/12 ${TONES[row.tone ?? "ink"]}`}
                >
                  <th
                    scope="row"
                    className="whitespace-nowrap border-r border-ink/12 px-4 py-3.5 font-display text-[15px] font-bold text-ink"
                  >
                    {row.label}
                  </th>
                  {row.cells.map((cell, j) => (
                    <td
                      key={j}
                      className="px-4 py-3.5 text-[15.5px] leading-snug text-ink/85"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {b.image && <LessonPicture image={b.image} />}

      {b.columns && b.columns.length > 0 && (
        <div className="grid gap-4 lg:grid-cols-2">
          {b.columns.map((col, i) => (
            <article
              key={i}
              className="relative border border-ink/14 bg-paper p-5 shadow-[5px_5px_0_rgba(20,33,58,0.07)] sm:p-6"
            >
              <span className="absolute -top-3 left-5 bg-ink px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.24em] text-paper">
                {col.heading}
              </span>
              {col.formula && (
                <p className="mt-3 font-display text-[1.1rem] font-bold leading-snug text-vermilion">
                  {col.formula}
                </p>
              )}
              {col.lines && col.lines.length > 0 && (
                <ul className="mt-4 space-y-2 text-[15px] leading-[1.7] text-ink/85">
                  {col.lines.map((line, j) => (
                    <li key={j} className="flex gap-2.5">
                      <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-ochre" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              )}
              {col.examples && col.examples.length > 0 && (
                <ul className="mt-4 space-y-2 border-t border-dashed border-ink/20 pt-3.5">
                  {col.examples.map((ex, j) => (
                    <li key={j} className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-4">
                      <span className="text-[15px] font-semibold text-ink">
                        <span className="mr-2 text-vermilion">›</span>
                        {ex.en}
                      </span>
                      {ex.ar && (
                        <span dir="rtl" lang="ar" className="font-arabic text-[16.5px] text-ink-2">
                          {ex.ar}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      )}

      {b.note && (
        <p className="border-l-2 border-ochre bg-ochre/10 px-4 py-3 text-[14.5px] leading-relaxed text-ink/85">
          {b.note}
        </p>
      )}
    </section>
  );
}

/* ───────────────────────── sorting board (male / female / plural) ──────── */
const SORT_TONES: Record<"ink" | "vermilion" | "ochre" | "teal", string> = {
  ink: "border-ink/25 bg-paper",
  vermilion: "border-vermilion/40 bg-vermilion/[0.06]",
  ochre: "border-ochre/60 bg-ochre/15",
  teal: "border-[#1f6f6b]/35 bg-[#c9e8ee]/45",
};

function RSortBoard({ b }: { b: Extract<Block, { kind: "sortBoard" }> }) {
  /* The empty column is where the student "puts" the word; the answer key of
   * each column is revealed with the tasks, never written in the column
   * itself, so the page does not give the answer away on first sight. */
  const answers = b.items.map((item) => [item.label, item.answer] as const);
  return (
    <section className="space-y-5">
      {b.intro && (
        <p className="max-w-[68ch] text-[15.5px] leading-[1.75] text-ink-2">{b.intro}</p>
      )}
      {b.bank && b.bank.length > 0 && (
        <div className="border border-ink/14 bg-paper-2 p-4 shadow-[4px_4px_0_rgba(20,33,58,0.05)]">
          <Micro className="text-vermilion">Words to sort</Micro>
          <div className="mt-4 flex flex-wrap gap-2">
            {b.bank.map((word, i) => (
              <span
                key={i}
                className="rounded-full border border-ink/14 bg-paper px-3.5 py-1.5 text-[12.5px] font-semibold text-ink"
              >
                {word}
              </span>
            ))}
          </div>
        </div>
      )}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {b.columns.map((col, i) => (
          <article
            key={i}
            className={`border-2 p-4 shadow-[4px_4px_0_rgba(20,33,58,0.05)] ${SORT_TONES[col.tone ?? "ink"]}`}
          >
            <h4 className="font-display text-[1.15rem] font-bold leading-tight">
              {col.label}
            </h4>
            {col.hint && (
              <p className="mt-1.5 text-[13px] leading-snug text-ink-2">{col.hint}</p>
            )}
            <div className="mt-3 space-y-1.5 border-t border-dashed border-ink/25 pt-3">
              {[0, 1, 2].map((line) => (
                <span
                  key={line}
                  aria-hidden
                  className="block h-0 w-full border-b border-dotted border-ink/30 pb-3"
                />
              ))}
            </div>
          </article>
        ))}
      </div>
      <div className="border border-ink/14 bg-paper p-4 shadow-[4px_4px_0_rgba(20,33,58,0.05)] sm:p-5">
        <AnswerReveal
          answer={answers.map(([label, answer]) => `${label}: ${answer}`)}
          answerLabel="Answer key"
        />
      </div>
      {b.note && <p className="text-[14px] leading-relaxed text-ink-2">{b.note}</p>}
    </section>
  );
}

/* ──────────────────── choose a or b (picture choices) ──────────────────── */
function RChoiceBoard({ b }: { b: Extract<Block, { kind: "choiceBoard" }> }) {
  return (
    <section className="space-y-5">
      {b.intro && (
        <p className="max-w-[68ch] text-[15.5px] leading-[1.75] text-ink-2">{b.intro}</p>
      )}
      {b.items.map((item, i) => (
        <article
          key={i}
          className="border border-ink/14 bg-paper p-4 shadow-[5px_5px_0_rgba(20,33,58,0.06)] sm:p-5"
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink font-display text-[12px] font-bold tabular text-paper">
              {item.label ?? i + 1}
            </span>
            <div className="min-w-0 flex-1">
              {item.prompt && (
                <p className="text-[16px] leading-[1.7] text-ink">{item.prompt}</p>
              )}
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {item.choices.map((choice, j) => (
                  <div
                    key={j}
                    className="flex items-center gap-3 border border-ink/12 bg-paper-2/60 px-3 py-2.5"
                  >
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-ink/25 bg-paper font-display text-[12px] font-bold uppercase text-vermilion">
                      {choice.label || String.fromCharCode(97 + j)}
                    </span>
                    <span className="text-[15px] font-semibold leading-snug text-ink">
                      {choice.text}
                    </span>
                  </div>
                ))}
              </div>
              <AnswerReveal answer={item.answer} />
            </div>
          </div>
        </article>
      ))}
      {b.note && <p className="text-[14px] leading-relaxed text-ink-2">{b.note}</p>}
    </section>
  );
}

/* ─────────────────────────── pronunciation groups ──────────────────────── */
function RSoundBoard({ b }: { b: Extract<Block, { kind: "soundBoard" }> }) {
  return (
    <section className="space-y-5">
      {b.intro && (
        <p className="max-w-[68ch] text-[15.5px] leading-[1.75] text-ink-2">{b.intro}</p>
      )}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {b.groups.map((group, i) => (
          <article
            key={i}
            className="border border-ink/14 bg-[#c9e8ee]/45 p-5 shadow-[5px_5px_0_rgba(20,33,58,0.06)]"
          >
            <Micro className="text-vermilion">Sound</Micro>
            <h4 className="mt-2 font-display text-[1.3rem] font-bold leading-none">
              {group.label}
            </h4>
            {group.hint && (
              <p className="mt-2 text-[13px] leading-snug text-ink-2">{group.hint}</p>
            )}
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.words.map((word, j) => (
                <li
                  key={j}
                  className="inline-flex items-center gap-2 rounded-full border border-ink/14 bg-paper px-3 py-1.5"
                >
                  <span className="text-[14px] font-semibold text-ink">{word}</span>
                  <SpeakButton word={word} size="sm" />
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      {b.items && b.items.length > 0 && <ExerciseList items={b.items} variant="fill" />}
    </section>
  );
}

function RExerciseGroup({ b }: { b: Extract<Block, { kind: "exerciseGroup" }> }) {
  return (
    <section className="space-y-5">
      {b.intro && (
        <p className="max-w-[68ch] text-[15.5px] leading-[1.75] text-ink-2">
          {b.intro}
        </p>
      )}
      {b.image && <LessonPicture image={b.image} />}
      <ExerciseList items={b.items} variant={b.variant} />
      {b.note && (
        <p className="text-[14px] leading-relaxed text-ink-2">{b.note}</p>
      )}
    </section>
  );
}

function RWordBank({ b }: { b: Extract<Block, { kind: "wordBankExercise" }> }) {
  return (
    <section className="space-y-5">
      {b.intro && (
        <p className="text-[15.5px] leading-[1.75] text-ink-2">{b.intro}</p>
      )}
      <div className="border border-ink/14 bg-paper-2 p-4 shadow-[4px_4px_0_rgba(20,33,58,0.05)]">
        <Micro className="text-vermilion">Word bank</Micro>
        <div className="mt-4 flex flex-wrap gap-2">
          {b.bank.map((word, i) => (
            <span
              key={i}
              className="rounded-full border border-ink/14 bg-paper px-3.5 py-1.5 text-[12px] font-semibold text-ink"
            >
              {word}
            </span>
          ))}
        </div>
      </div>
      <ExerciseList items={b.items} variant="fill" />
      {b.note && (
        <p className="text-[14px] leading-relaxed text-ink-2">{b.note}</p>
      )}
    </section>
  );
}

function RMatching({ b }: { b: Extract<Block, { kind: "matchingExercise" }> }) {
  return (
    <section className="space-y-5">
      {b.intro && (
        <p className="text-[15.5px] leading-[1.75] text-ink-2">{b.intro}</p>
      )}
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="border border-ink/14 bg-paper-2 p-5 shadow-[4px_4px_0_rgba(20,33,58,0.05)]">
          <Micro className="text-vermilion">Column B</Micro>
          <ul className="mt-4 space-y-2.5 text-[14.5px] leading-relaxed text-ink-2">
            {b.rightPool.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </aside>
        <div className="grid gap-4">
          {b.pairs.map((pair, i) => (
            <article
              key={i}
              className="border border-ink/14 bg-paper p-4 shadow-[4px_4px_0_rgba(20,33,58,0.05)] sm:p-5"
            >
              <p className="text-[16px] font-semibold leading-relaxed text-ink">
                {pair.left}
              </p>
              <AnswerReveal answer={pair.answer} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function RGrammarOverview({ b }: { b: Extract<Block, { kind: "grammarOverview" }> }) {
  return (
    <section className="space-y-7">
      {b.intro && (
        <p className="max-w-[68ch] text-[15.5px] leading-[1.75] text-ink-2">
          {b.intro}
        </p>
      )}
      <div className="grid gap-5 xl:grid-cols-3">
        {b.panels.map((panel: TensePanel, i: number) => (
          <article
            key={i}
            className="border border-ink/14 bg-[#c9e8ee]/55 p-5 shadow-[5px_5px_0_rgba(20,33,58,0.06)]"
          >
            <h4 className="font-display text-[1.2rem] font-bold leading-snug">
              {panel.title}
            </h4>
            <div className="mt-4 space-y-4">
              <div>
                <Micro className="text-vermilion">Use</Micro>
                <ul className="mt-3 space-y-2 text-[14px] leading-[1.7] text-ink/85">
                  {panel.use.map((line, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-vermilion" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {panel.clues && panel.clues.length > 0 && (
                <div>
                  <Micro className="text-vermilion">Clues</Micro>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {panel.clues.map((clue, idx) => (
                      <span
                        key={idx}
                        className="rounded-full border border-ink/14 bg-paper px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-2"
                      >
                        {clue}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {panel.examples?.map((group, idx) => (
                <div key={idx} className="border border-ink/10 bg-paper/70 p-3.5">
                  <Micro className="text-ink-2">{group.label}</Micro>
                  <ul className="mt-3 space-y-1.5 text-[14px] leading-[1.7] text-ink/85">
                    {group.lines.map((line, lineIdx) => (
                      <li key={lineIdx}>{line}</li>
                    ))}
                  </ul>
                </div>
              ))}
              {panel.notes && panel.notes.length > 0 && (
                <div>
                  <Micro className="text-vermilion">Notes</Micro>
                  <ul className="mt-3 space-y-1.5 text-[13.5px] leading-[1.7] text-ink-2">
                    {panel.notes.map((note, idx) => (
                      <li key={idx}>{note}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
      {b.exercises.length > 0 && (
        <div>
          {b.exerciseTitle && (
            <h4 className="mb-4 font-display text-[1.2rem] font-bold">
              {b.exerciseTitle}
            </h4>
          )}
          <ExerciseList items={b.exercises} variant="fill" />
        </div>
      )}
      {b.notes && b.notes.length > 0 && (
        <div className="space-y-2 border-t border-dashed border-ink/22 pt-4 text-[14px] leading-relaxed text-ink-2">
          {b.notes.map((note, i) => (
            <p key={i}>{note}</p>
          ))}
        </div>
      )}
    </section>
  );
}

function RWritingTask({ b }: { b: Extract<Block, { kind: "writingTask" }> }) {
  /* `model` is the optional scaffold (writing frame / planning checklist);
     `models` holds the model answers, always at least two for writing. */
  const frame = b.model
    ? [{ title: b.modelTitle ?? "Writing frame", content: b.model }]
    : [];
  const models = [...frame, ...(b.models ?? [])];

  return (
    <section className="space-y-5">
      {b.intro && (
        <p className="max-w-[68ch] text-[15.5px] leading-[1.75] text-ink-2">
          {b.intro}
        </p>
      )}
      {b.bank && b.bank.length > 0 && (
        <div className="border border-ink/14 bg-[#f0bf62]/50 p-4 shadow-[4px_4px_0_rgba(20,33,58,0.05)]">
          <Micro className="text-vermilion">Phrases in the box</Micro>
          <div className="mt-4 flex flex-wrap gap-2">
            {b.bank.map((phrase, i) => (
              <span
                key={i}
                className="rounded-full border border-ink/12 bg-paper px-3.5 py-1.5 text-[12px] font-semibold text-ink"
              >
                {phrase}
              </span>
            ))}
          </div>
        </div>
      )}
      {b.items && b.items.length > 0 && (
        <ExerciseList items={b.items} variant="fill" />
      )}
      <div className="grid gap-5 lg:grid-cols-2">
        {models.map((model, i) => (
          <article
            key={i}
            className="border border-ink/14 bg-paper p-5 shadow-[5px_5px_0_rgba(20,33,58,0.06)]"
          >
            <h4 className="font-display text-[1.15rem] font-bold leading-tight">
              {model.title}
            </h4>
            <AnswerReveal answer={model.content} answerLabel={model.title} />
          </article>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────── lesson test ───────────────────────────── */
/* Ten multiple-choice questions, marked on the page. Nothing is sent anywhere:
   the answers stay in this component until the student checks them. */
function RQuiz({ b }: { b: Extract<Block, { kind: "quiz" }> }) {
  const total = b.questions.length;
  const [picked, setPicked] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);
  const questionRefs = useRef<(HTMLLIElement | null)[]>([]);
  const uid = useId();

  const answered = b.questions.reduce((n, _, i) => n + (i in picked ? 1 : 0), 0);
  const firstUnanswered = b.questions.findIndex((_, i) => !(i in picked));
  const score = b.questions.reduce(
    (n, q, i) => n + (q.options[picked[i]] === q.answer ? 1 : 0),
    0,
  );

  const choose = (question: number, option: number) => {
    if (checked) return;
    setPicked((prev) => ({ ...prev, [question]: option }));
  };

  const retry = () => {
    setPicked({});
    setChecked(false);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const verdict =
    score === total
      ? "Full mark. Excellent work!"
      : score >= total - 2
        ? "Very good. Read the explanations of the questions you missed."
        : score >= Math.ceil(total / 2)
          ? "Good effort. Read the explanations, then try again."
          : "Keep going. Go back to the lesson, then try again.";

  return (
    <section className="space-y-6">
      <header
        ref={topRef}
        className="border border-ink/14 bg-paper p-5 shadow-[6px_6px_0_rgba(20,33,58,0.06)] sm:p-6"
      >
        <Micro className="text-vermilion">Lesson test · {total} questions</Micro>
        <h3 className="mt-3 font-display text-[1.6rem] font-black leading-tight sm:text-[1.9rem]">
          {b.title}
        </h3>
        {b.intro && (
          <p className="mt-3 max-w-[68ch] text-[15.5px] leading-[1.75] text-ink-2">
            {b.intro}
          </p>
        )}
      </header>

      <ol className="grid gap-4 xl:grid-cols-2">
        {b.questions.map((q, qi) => {
          const choice = picked[qi];
          const isCorrect =
            checked && choice !== undefined && q.options[choice] === q.answer;

          return (
            <li
              key={qi}
              ref={(el) => {
                questionRefs.current[qi] = el;
              }}
              className="border border-ink/14 bg-paper p-4 shadow-[4px_4px_0_rgba(20,33,58,0.06)] sm:p-5"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 shrink-0 font-display text-xl font-black leading-none tabular text-vermilion/80">
                  {String(qi + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <p
                    id={`${uid}-q${qi}`}
                    className="text-[16px] leading-[1.75] text-ink"
                  >
                    {q.prompt}
                  </p>

                  <div
                    role="radiogroup"
                    aria-labelledby={`${uid}-q${qi}`}
                    className="mt-3 grid gap-2"
                  >
                    {q.options.map((opt, oi) => {
                      const selected = choice === oi;
                      const right = opt === q.answer;

                      let box =
                        "border-ink/18 bg-paper text-ink hover:border-ink/45 hover:bg-ochre/20";
                      let badge = "bg-paper-2 text-ink";
                      if (checked) {
                        if (right) {
                          box = "border-wa-dark bg-wa/15 text-ink";
                          badge = "bg-wa-dark text-white";
                        } else if (selected) {
                          box = "border-vermilion bg-vermilion/10 text-ink";
                          badge = "bg-vermilion text-white";
                        } else {
                          box = "border-ink/12 bg-paper text-ink-2";
                          badge = "bg-paper-2 text-ink-2";
                        }
                      } else if (selected) {
                        box = "border-ink bg-ink text-paper";
                        badge = "bg-paper text-ink";
                      }

                      return (
                        <button
                          key={oi}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          disabled={checked}
                          onClick={() => choose(qi, oi)}
                          className={`flex w-full items-start gap-3 rounded-[3px] border px-3.5 py-2.5 text-left text-[15px] leading-[1.6] transition-colors ${box}`}
                        >
                          <span
                            className={`mt-[1px] grid h-6 w-6 shrink-0 place-items-center rounded-full font-display text-[12px] font-bold uppercase ${badge}`}
                          >
                            {String.fromCharCode(97 + oi)}
                          </span>
                          <span className="min-w-0 flex-1">{opt}</span>
                          {checked && right && (
                            <span className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.14em] text-wa-dark">
                              ✓ Correct
                            </span>
                          )}
                          {checked && selected && !right && (
                            <span className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.14em] text-vermilion">
                              ✗ Your choice
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {checked && (
                    <p
                      className={`mt-3 border-l-2 pl-3 text-[14px] leading-[1.7] text-ink/85 ${
                        isCorrect ? "border-wa-dark" : "border-vermilion"
                      }`}
                    >
                      <strong className="font-semibold">
                        {isCorrect ? "Correct." : `Answer: ${q.answer}.`}
                      </strong>
                      {q.explanation ? ` ${q.explanation}` : ""}
                    </p>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {/* ── mark the test / show the score ── */}
      <div
        aria-live="polite"
        className="border-2 border-ink bg-paper p-5 shadow-[6px_6px_0_rgba(20,33,58,0.08)] sm:p-6"
      >
        {!checked ? (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <Micro className="text-ink-2">Answered</Micro>
              <p className="mt-2 font-display text-[1.5rem] font-bold leading-none tabular">
                {answered} / {total}
              </p>
              {answered < total && (
                <button
                  type="button"
                  onClick={() =>
                    questionRefs.current[firstUnanswered]?.scrollIntoView({
                      behavior: "smooth",
                      block: "center",
                    })
                  }
                  className="mt-2.5 text-[13px] font-semibold text-vermilion underline underline-offset-4"
                >
                  Go to question {firstUnanswered + 1}
                </button>
              )}
            </div>
            <button
              type="button"
              disabled={answered < total}
              onClick={() => setChecked(true)}
              className="rounded-[3px] border border-ink bg-ink px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-paper transition-colors hover:border-vermilion hover:bg-vermilion disabled:cursor-not-allowed disabled:border-ink/25 disabled:bg-ink/25 disabled:text-ink-2"
            >
              Check my answers
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <Micro className="text-vermilion">Your score</Micro>
              <p className="mt-2 font-display text-[2.4rem] font-black leading-none tabular">
                {score} / {total}
              </p>
              <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-ink-2">
                {verdict}
              </p>
            </div>
            <button
              type="button"
              onClick={retry}
              className="rounded-[3px] border border-ink/25 bg-paper-2 px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:border-vermilion hover:bg-vermilion hover:text-paper"
            >
              Try again
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function RBasic({ b }: { b: Block }) {
  if (b.kind === "heading")
    return (
      <h3 className="pt-3 font-display text-[1.5rem] font-bold leading-tight">
        <span className="mr-3 inline-block h-2.5 w-2.5 translate-y-[-3px] bg-vermilion" />
        {b.text}
      </h3>
    );
  if (b.kind === "paragraph")
    return (
      <p className="max-w-[68ch] text-[16.5px] leading-[1.8] text-ink/85">
        {b.text}
      </p>
    );
  if (b.kind === "list")
    return (
      <ul className="max-w-[68ch] space-y-2.5">
        {b.items.map((it, j) => (
          <li key={j} className="flex gap-3 text-[16px] leading-[1.7] text-ink/85">
            <span className="mt-[10px] h-1.5 w-1.5 shrink-0 bg-ochre" />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    );
  if (b.kind === "image")
    return (
      <figure>
        <img
          src={b.src}
          alt={b.alt}
          className="mx-auto block h-auto w-full max-w-[768px] border border-ink/14 object-contain"
          loading="lazy"
        />
        {b.caption && (
          <figcaption className="mt-2 text-[12px] uppercase tracking-[0.18em] text-ink-2">
            {b.caption}
          </figcaption>
        )}
      </figure>
    );
  return null;
}

function RenderBlock({ b }: { b: Block }) {
  if (b.kind === "quoteBoard") return <RQuoteBoard b={b} />;
  if (b.kind === "sceneGrid") return <RSceneGrid b={b} />;
  if (b.kind === "readingPassage") return <RReadingPassage b={b} />;
  if (b.kind === "glossary") return <RGlossary b={b} />;
  if (b.kind === "exerciseGroup") return <RExerciseGroup b={b} />;
  if (b.kind === "wordBankExercise") return <RWordBank b={b} />;
  if (b.kind === "matchingExercise") return <RMatching b={b} />;
  if (b.kind === "grammarOverview") return <RGrammarOverview b={b} />;
  if (b.kind === "writingTask") return <RWritingTask b={b} />;
  if (b.kind === "referenceBoard") return <RReferenceBoard b={b} />;
  if (b.kind === "sortBoard") return <RSortBoard b={b} />;
  if (b.kind === "choiceBoard") return <RChoiceBoard b={b} />;
  if (b.kind === "soundBoard") return <RSoundBoard b={b} />;
  if (b.kind === "quiz") return <RQuiz b={b} />;
  return <RBasic b={b} />;
}

/* ─────────────────────────── sub-tab content area ─────────────────────── */
function SubTabContent({ blocks }: { blocks: Block[] }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      key={blocks[0].kind + (blocks[0] as { title?: string }).title}
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="space-y-10"
    >
      {blocks.map((b, i) => (
        <RenderBlock key={i} b={b} />
      ))}
    </motion.div>
  );
}

/* ──────────────────────────── vocab + grammar tab ──────────────────────── */
function VocabGrammarTab({
  words,
  grammar,
}: {
  words: VocabItem[];
  grammar: GrammarPoint[];
}) {
  const [sub, setSub] = useState<"vocab" | "grammar">("vocab");
  const reduce = useReducedMotion();

  return (
    <div>
      {/* sub-tabs */}
      <div className="mb-7 flex gap-1.5">
        {(["vocab", "grammar"] as const).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setSub(key)}
            className={`rounded-[3px] px-4 py-2.5 text-[12px] font-semibold uppercase tracking-[0.16em] transition-colors ${
              sub === key
                ? "bg-ink text-paper shadow-[3px_3px_0_rgba(196,52,43,0.85)]"
                : "border border-ink/18 bg-paper-2 text-ink-2 hover:bg-ochre/30 hover:text-ink"
            }`}
          >
            {key === "vocab" ? "Vocabulary" : "Grammar"}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {sub === "vocab" ? (
          <motion.div
            key="vocab"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            {words.length ? (
              <VocabularyTable words={words} />
            ) : (
              <Pending what="The lesson's word list with Arabic translations" />
            )}
          </motion.div>
        ) : (
          <motion.div
            key="grammar"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            {grammar.length ? (
              <div className="grid gap-7">
                {grammar.map((g, i) => (
                  <GrammarCard key={i} point={g} index={i} />
                ))}
              </div>
            ) : (
              <Pending what="The detailed grammar explanation for this lesson" />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ──────────────────────────────── main modal ───────────────────────────── */
export default function LessonSheet({
  grade,
  lesson,
  onClose,
}: {
  grade: Grade;
  lesson: Lesson;
  onClose: () => void;
}) {
  const sectionTitles = sectionTitlesFor(grade.grade);
  const [sectionIdx, setSectionIdx] = useState(0);
  const [subTabIdx, setSubTabIdx] = useState(0);
  const reduce = useReducedMotion();
  const contentRef = useRef<HTMLDivElement>(null);

  /* reset on lesson change */
  useEffect(() => {
    setSectionIdx(0);
    setSubTabIdx(0);
  }, [lesson.id]);

  /* reset sub-tab on section change */
  useEffect(() => {
    setSubTabIdx(0);
    contentRef.current?.scrollTo({ top: 0, behavior: "auto" });
  }, [sectionIdx]);

  /* reset scroll on sub-tab change */
  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [subTabIdx]);

  /* ESC */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  /* the lesson is a full page: nothing behind it may scroll */
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  const activeSection = sectionTitles[sectionIdx];
  const section: Section | undefined = lesson.sections?.find(
    (s) => s.key === activeSection.key,
  );

  /* build sub-tabs for the active section */
  const isVocabGrammar = activeSection.key === "vocabGrammar";
  const subTabs: SubTab[] =
    !isVocabGrammar && section?.blocks?.length
      ? buildSubTabs(section.blocks)
      : [];

  const words = section?.vocabulary ?? [];
  const grammar = section?.grammar ?? [];

  return (
    <motion.main
      /* Full page: the lesson owns the whole screen. Only the content scrolls;
         header, tabs and contact bar stay in place. */
      className="grain fixed inset-x-0 top-0 z-50 flex h-screen w-full flex-col overflow-hidden bg-paper"
      style={{ height: "100dvh" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      aria-label={`${lesson.title} — Grade ${grade.word}`}
    >
      {/* ── lesson header ── */}
      <header className="shrink-0 border-b-2 border-ink bg-paper px-4 py-3 sm:px-6 sm:py-4 lg:px-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <button
              type="button"
              onClick={onClose}
              className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-2 transition-colors hover:text-vermilion"
            >
              <span className="transition-transform duration-200 group-hover:-translate-x-1">
                ←
              </span>
              Back to Platform
            </button>
            <Micro className="mt-3 text-vermilion">
              Grade {grade.word} · Lesson {String(lesson.number).padStart(2, "0")} · {grade.bookTitle}
            </Micro>
            <h1 className="mt-2 font-display text-[1.45rem] font-bold leading-tight sm:text-[1.85rem] lg:text-[2.1rem]">
              {lesson.title}
            </h1>
          </div>
          <div className="shrink-0">
            <WhatsAppBadge size="sm" />
          </div>
        </div>
      </header>

      {/* ── main section rail ── */}
      <nav className="shrink-0 border-b border-ink/14 bg-paper-2/80">
        <div className="no-bar flex gap-1.5 overflow-x-auto px-4 py-2.5 sm:px-6 lg:px-10">
          {sectionTitles.map((t, i) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setSectionIdx(i)}
              aria-current={i === sectionIdx}
              className={`flex shrink-0 items-center gap-2.5 rounded-[3px] px-3.5 py-2 text-[12.5px] font-semibold transition-colors duration-150 ${
                i === sectionIdx
                  ? "bg-ink text-paper shadow-[3px_3px_0_rgba(196,52,43,0.85)]"
                  : "border border-ink/18 bg-paper text-ink-2 hover:bg-ochre/30 hover:text-ink"
              }`}
            >
              <span className="font-display tabular opacity-60">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="whitespace-nowrap">{t.title}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* ── sub-tab rail ── */}
      {!isVocabGrammar && subTabs.length > 1 && (
        <nav className="shrink-0 border-b border-ink/10 bg-paper/70">
          <div className="no-bar flex gap-1 overflow-x-auto px-4 py-2 sm:px-6 lg:px-10">
            {subTabs.map((tab, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setSubTabIdx(i)}
                aria-current={i === subTabIdx}
                className={`shrink-0 rounded-[3px] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                  i === subTabIdx
                    ? "bg-vermilion text-paper"
                    : "text-ink-2 hover:bg-ochre/30 hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </nav>
      )}

      {/* ── content ── */}
      <div
        ref={contentRef}
        className="paper-ruled min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-8 sm:py-8 lg:px-12"
      >
        <div className="mx-auto w-full max-w-[2000px]">
          <AnimatePresence mode="wait">
            {isVocabGrammar ? (
              <motion.div
                key="vocabGrammar"
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <VocabGrammarTab words={words} grammar={grammar} />
              </motion.div>
            ) : subTabs.length > 0 ? (
              <SubTabContent
                key={`${sectionIdx}-${subTabIdx}`}
                blocks={subTabs[subTabIdx]?.blocks ?? []}
              />
            ) : (
              <motion.div
                key="pending"
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <Pending what={activeSection.title} />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-14 border-t border-dashed border-ink/20 pt-5">
            <Micro className="text-ink-2">
              {ENGINEER} · {PHONE}
            </Micro>
          </div>
        </div>
      </div>

      {/* ── bottom contact bar ── */}
      <footer className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t-2 border-ink bg-paper px-4 py-3 sm:px-6 lg:px-10">
        <Micro className="text-ink-2">
          Questions on this lesson? {ENGINEER}
        </Micro>
        <WhatsAppBadge size="sm" />
      </footer>
    </motion.main>
  );
}
