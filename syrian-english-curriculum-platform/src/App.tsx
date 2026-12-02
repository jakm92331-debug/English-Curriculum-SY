import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import LessonSheet from "./components/LessonSheet";
import {
  ContactMarquee,
  Mark,
  Micro,
  WhatsAppBadge,
  WhatsAppGlyph,
} from "./components/ui";
import {
  CURRICULUM,
  ENGINEER,
  PHONE,
  WA_HREF,
  arabicNumeral,
  coverColor,
  getGrade,
  sectionTitlesFor,
  type Grade,
  type Lesson,
} from "./data/curriculum";
import awaitingImg from "./assets/awaiting.jpg";

/* ───────────────────────────────── header ─────────────────────────────── */
function Header({
  onHome,
  gradeNo,
}: {
  onHome: () => void;
  gradeNo: number | null;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/18 bg-paper/96 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1280px] items-center gap-5 px-5 py-3.5 sm:px-8">
        <button
          type="button"
          onClick={onHome}
          className="flex items-center gap-3 text-left"
          aria-label="Home"
        >
          <Mark className="h-9 w-9 sm:h-10 sm:w-10" />
          <span className="hidden leading-tight sm:block">
            <Micro className="text-ink-2">Syrian English Curriculum</Micro>
            <span className="mt-1.5 block font-display text-[17px] font-bold">
              Grades 1 – 9
            </span>
          </span>
        </button>

        {gradeNo !== null && (
          <button
            type="button"
            onClick={onHome}
            className="group ml-2 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-2 transition-colors hover:text-vermilion"
          >
            <span className="transition-transform duration-200 group-hover:-translate-x-1">
              ←
            </span>
            All Grades
          </button>
        )}

        <div className="ml-auto">
          <WhatsAppBadge size="sm" />
        </div>
      </div>
    </header>
  );
}

/* ──────────────────────────── grade cover card ─────────────────────────── */
function GradeCard({
  grade,
  index,
  onOpen,
}: {
  grade: Grade;
  index: number;
  onOpen: () => void;
}) {
  const reduce = useReducedMotion();
  const count = grade.lessons.length;

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      initial={reduce ? false : { opacity: 0, y: 24, rotate: -1.2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.5,
        delay: (index % 3) * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex min-h-[220px] w-full flex-col justify-between overflow-hidden rounded-[3px] pb-5 pl-9 pr-5 pt-7 text-left transition-all duration-200 hover:-translate-y-1.5 hover:rotate-[0.4deg]"
      style={{
        backgroundColor: coverColor(grade.grade),
        boxShadow: "7px 7px 0 rgba(20,33,58,0.14)",
      }}
      aria-label={`Open Grade ${grade.word}`}
    >
      {/* book spine */}
      <span aria-hidden className="absolute inset-y-0 left-0 w-[16px] bg-black/28" />
      <span
        aria-hidden
        className="spine-stitch absolute inset-y-3 left-[5px] w-[5px]"
      />
      <span aria-hidden className="absolute inset-y-0 left-[16px] w-px bg-white/18" />

      {/* ghost numeral */}
      <span
        aria-hidden
        className="num-outline pointer-events-none absolute -right-3 -top-7 font-display text-[8rem] font-black leading-none sm:text-[9rem]"
      >
        {arabicNumeral(grade.grade)}
      </span>

      {/* content */}
      <div className="relative">
        <span className="inline-block bg-paper px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.3em] text-ink shadow-[2px_2px_0_rgba(0,0,0,0.18)]">
          Grade {grade.word}
        </span>
        <p className="mt-5 font-display text-[1.4rem] font-semibold leading-tight text-paper">
          {grade.bookTitle}
        </p>
      </div>

      <div className="relative mt-6 flex items-center justify-between border-t border-paper/30 pt-3.5">
        <span className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-paper/80">
          {count > 0 ? (
            <span className="tabular">
              {count} {count === 1 ? "lesson" : "lessons"}
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-ochre" />
              Awaiting content
            </span>
          )}
        </span>
        <span className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-paper transition-transform duration-200 group-hover:translate-x-1">
          Open <span aria-hidden>→</span>
        </span>
      </div>
    </motion.button>
  );
}

/* ──────────────────────────────── home page ────────────────────────────── */
function Home({ onOpenGrade }: { onOpenGrade: (n: number) => void }) {
  const foundation = CURRICULUM.filter((g) => g.grade <= 6);
  const upper = CURRICULUM.filter((g) => g.grade >= 7);

  return (
    <main className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8 sm:py-14">
      {/* page title */}
      <div className="mb-10 flex items-end justify-between gap-6 border-b-2 border-ink pb-7">
        <div>
          <Micro className="text-vermilion">Syrian English Curriculum</Micro>
          <h1 className="mt-3 font-display text-[clamp(2.2rem,6vw,4rem)] font-black leading-[0.9] tracking-[-0.025em]">
            Choose a Grade
          </h1>
        </div>
        <div className="hidden shrink-0 sm:block">
          <WhatsAppBadge size="md" />
        </div>
      </div>

      {/* Grades 1 – 6 */}
      <section className="mb-14">
        <div className="mb-5 flex items-center gap-4">
          <span className="h-px flex-1 bg-ink/12" />
          <Micro className="shrink-0 text-ink-2">
            Grades 1 – 6 · Pupil's Book
          </Micro>
          <span className="h-px flex-1 bg-ink/12" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {foundation.map((g, i) => (
            <GradeCard
              key={g.grade}
              grade={g}
              index={i}
              onOpen={() => onOpenGrade(g.grade)}
            />
          ))}
        </div>
      </section>

      {/* Grades 7 – 9 */}
      <section>
        <div className="mb-5 flex items-center gap-4">
          <span className="h-px flex-1 bg-ink/12" />
          <Micro className="shrink-0 text-ink-2">
            Grades 7 – 9 · Student's Book
          </Micro>
          <span className="h-px flex-1 bg-ink/12" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {upper.map((g, i) => (
            <GradeCard
              key={g.grade}
              grade={g}
              index={i}
              onOpen={() => onOpenGrade(g.grade)}
            />
          ))}
        </div>
      </section>

      {/* contact strip */}
      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-ink/20 pt-7">
        <Micro className="text-ink-2">
          {ENGINEER} · {PHONE}
        </Micro>
        <WhatsAppBadge size="sm" />
      </div>
    </main>
  );
}

/* ─────────────────────────── lesson card (grade page) ─────────────────── */
function LessonCard({
  lesson,
  grade,
  onOpen,
}: {
  lesson: Lesson;
  grade: Grade;
  onOpen: () => void;
}) {
  const reduce = useReducedMotion();
  const titles = sectionTitlesFor(grade.grade);
  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.42 }}
      className="group flex flex-col border border-ink/20 bg-paper shadow-[6px_6px_0_rgba(20,33,58,0.08)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[8px_8px_0_rgba(196,52,43,0.32)]"
    >
      <button
        type="button"
        onClick={onOpen}
        className="flex flex-1 flex-col p-5 text-left"
      >
        <div className="flex items-start justify-between gap-3">
          <Micro className="text-vermilion">
            Lesson {String(lesson.number).padStart(2, "0")}
          </Micro>
          <span className="font-display text-3xl font-black leading-none tabular text-ink/12">
            {String(lesson.number).padStart(2, "0")}
          </span>
        </div>
        <h3 className="mt-3 font-display text-[1.3rem] font-bold leading-snug">
          {lesson.title}
        </h3>
        <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-dashed border-ink/20 pt-4">
          {titles.map((t) => (
            <li
              key={t.key}
              className="border border-ink/18 bg-paper-2 px-2 py-1 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-ink-2"
            >
              {t.title}
            </li>
          ))}
        </ul>
        <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink transition-transform duration-200 group-hover:translate-x-1">
          Open lesson <span aria-hidden>→</span>
        </span>
      </button>
      <a
        href={WA_HREF}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-between gap-3 border-t border-ink/14 bg-paper-2 px-5 py-3 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink-2 transition-colors hover:bg-ochre/35 hover:text-ink"
      >
        Ask about this lesson
        <span className="flex items-center gap-2 tabular text-wa-dark">
          {PHONE}
          <span className="grid h-4 w-4 place-items-center rounded-full bg-wa text-white">
            <svg
              viewBox="0 0 24 24"
              className="h-2.5 w-2.5"
              fill="currentColor"
              aria-hidden
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
            </svg>
          </span>
        </span>
      </a>
    </motion.article>
  );
}

/* ─────────────────────────────── grade page ────────────────────────────── */
function GradePage({
  grade,
  onOpenLesson,
}: {
  grade: Grade;
  onOpenLesson: (l: Lesson) => void;
}) {
  const color = coverColor(grade.grade);

  return (
    <main className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8 sm:py-14">
      {/* grade header */}
      <header
        className="mb-10 flex items-end gap-6 overflow-hidden rounded-[3px] border border-ink/15 p-6 sm:p-8"
        style={{ backgroundColor: color, boxShadow: "6px 6px 0 rgba(20,33,58,0.12)" }}
      >
        {/* spine strip */}
        <span aria-hidden className="absolute left-0 h-full w-[14px] bg-black/22" />

        <div className="relative min-w-0 flex-1">
          <Micro className="text-paper/70">{grade.bookTitle}</Micro>
          <h1 className="mt-3 font-display font-black leading-[0.88] tracking-[-0.03em] text-paper text-[clamp(2.8rem,10vw,6rem)]">
            Grade {grade.word}
          </h1>
          <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.7] text-paper/80">
            {grade.lessons.length > 0
              ? `${grade.lessons.length} lesson${grade.lessons.length > 1 ? "s" : ""} available. Each lesson opens with four sections: Student's / Pupil's Book, Workbook, Vocabulary & Grammar, and Lesson Test.`
              : "Lessons will appear here as content is supplied by the instructor."}
          </p>
        </div>

        <span
          aria-hidden
          className="num-outline shrink-0 font-display text-[7rem] font-black leading-none text-paper sm:text-[9rem]"
        >
          {arabicNumeral(grade.grade)}
        </span>
      </header>

      {/* lessons */}
      {grade.lessons.length > 0 ? (
        <>
          <div className="mb-6 flex items-center gap-4">
            <h2 className="font-display text-[1.6rem] font-bold leading-none">
              Lessons
            </h2>
            <Micro className="text-ink-2 tabular">
              {grade.lessons.length} published
            </Micro>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {grade.lessons.map((l) => (
              <LessonCard
                key={l.id}
                lesson={l}
                grade={grade}
                onOpen={() => onOpenLesson(l)}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="grid gap-8 border-2 border-dashed border-ink/25 bg-paper-2/60 p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <img
            src={awaitingImg}
            alt="A closed exercise book awaiting content"
            className="aspect-[4/3] w-full border border-ink/15 object-cover"
          />
          <div>
            <span className="inline-block -rotate-[5deg] border-2 border-vermilion p-[3px] text-vermilion">
              <span className="block border border-vermilion px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.3em]">
                Awaiting curriculum
              </span>
            </span>
            <h3 className="mt-6 font-display text-[1.65rem] font-bold leading-tight">
              Grade {grade.word} lessons are issued by {ENGINEER}.
            </h3>
            <p className="mt-4 max-w-[50ch] text-[15px] leading-[1.75] text-ink-2">
              Lessons appear here the moment the material is supplied — nothing is
              written by the platform.
            </p>
            <div className="mt-6">
              <WhatsAppBadge size="md" />
            </div>
          </div>
        </div>
      )}

      {/* contact bar */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-ink/20 pt-7">
        <Micro className="text-ink-2">
          {ENGINEER} · {PHONE}
        </Micro>
        <WhatsAppBadge size="sm" />
      </div>
    </main>
  );
}

/* ─────────────────────────────── footer ────────────────────────────────── */
function Footer() {
  return (
    <footer className="border-t-2 border-ink bg-paper-2">
      <ContactMarquee tone="vermilion" />
      <div className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <Mark className="h-12 w-12" />
            <div>
              <p className="font-display text-xl font-bold">{ENGINEER}</p>
              <Micro className="mt-1.5 text-ink-2">
                English Curriculum · Grades 1 – 9
              </Micro>
            </div>
          </div>
          <div className="text-right">
            <a
              href={WA_HREF}
              target="_blank"
              rel="noreferrer"
              className="font-display text-[2rem] font-black tabular transition-colors hover:text-vermilion sm:text-[2.6rem]"
            >
              {PHONE}
            </a>
            <div className="mt-3 flex justify-end">
              <WhatsAppBadge size="md" />
            </div>
          </div>
        </div>
        <div className="mt-8 flex items-center justify-between border-t border-ink/15 pt-5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-ink-2">
          <span>English Curriculum Platform · Syrian Schools</span>
          <span className="tabular">© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}

/* ──────────────────────── floating WhatsApp button ─────────────────────── */
function FloatingWhatsApp() {
  return (
    <a
      href={WA_HREF}
      target="_blank"
      rel="noreferrer"
      aria-label={`WhatsApp ${ENGINEER} — ${PHONE}`}
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full bg-wa py-2.5 pl-2.5 pr-2.5 text-ink shadow-[0_6px_0_rgba(20,33,58,0.26)] ring-1 ring-ink/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1fbe5b] sm:pr-5"
    >
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-wa-dark shadow-[0_1px_0_rgba(20,33,58,0.22)] transition-transform duration-300 group-hover:rotate-12">
        <WhatsAppGlyph className="h-5 w-5" />
      </span>
      <span className="hidden text-[13px] font-semibold tabular sm:inline">
        {PHONE}
      </span>
    </a>
  );
}

/* ─────────────────────────────────── app ───────────────────────────────── */
export default function App() {
  const [gradeNo, setGradeNo] = useState<number | null>(null);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const grade = gradeNo !== null ? getGrade(gradeNo) : undefined;

  /* A lesson is a full page: the site chrome steps aside while one is open. */
  const lessonOpen = Boolean(grade && lesson);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [gradeNo, lesson?.id]);

  return (
    <div className="grain paper-ruled relative min-h-screen">
      {!lessonOpen && <ContactMarquee />}
      {!lessonOpen && <Header onHome={() => setGradeNo(null)} gradeNo={gradeNo} />}

      <AnimatePresence mode="wait">
        {grade && lesson ? (
          <motion.div
            key={`lesson-${lesson.id}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <LessonSheet
              grade={grade}
              lesson={lesson}
              onClose={() => setLesson(null)}
            />
          </motion.div>
        ) : grade ? (
          <motion.div
            key={`grade-${grade.grade}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <GradePage grade={grade} onOpenLesson={setLesson} />
          </motion.div>
        ) : (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <Home onOpenGrade={setGradeNo} />
          </motion.div>
        )}
      </AnimatePresence>

      {!lessonOpen && <Footer />}
      {!lessonOpen && <FloatingWhatsApp />}
    </div>
  );
}
