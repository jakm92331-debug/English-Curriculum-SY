# Syrian English Curriculum — grades 1 to 9

A single-page, fully static site for the Syrian English curriculum
(Eng. Somer Shaheen). Each lesson is published as four sections: **Student's /
Pupil's Book**, **Workbook**, **Vocabulary and Grammar**, and a **Lesson Test**
written by the platform.

The app lives in [`syrian-english-curriculum-platform`](syrian-english-curriculum-platform)
and is built with React 19, Vite 7 and Tailwind 4. It compiles to one
self-contained `index.html`, which is what GitHub Pages serves.

## Commands

```bash
cd syrian-english-curriculum-platform
npm ci
npm run dev              # local site on http://localhost:5173
npm run check:lessons    # the house rules, see below
npm run check:voice      # which vocabulary words have no recording yet
npm run voice:manifest   # regenerate src/data/voiceManifest.ts after recording
npm run build            # single-file build in dist/
```

## The three standing rules

These come from the teacher, and every future lesson follows them:

1. **Build every lesson like Grade 8 Lesson 1.** That lesson
   (`src/data/grade8Lesson1.ts`) is the reference: an opening board, speaking,
   listening with its printed script, reading with its own tasks and glossary,
   the book's charts as reference tables, grammar as boards, pronunciation as
   sound boards, writing with two model answers, and a ten-question test.
   A lesson is *built* — page scans of the printed book are never published.
2. **Always write an expanded Grammar section for every lesson — existing
   and future.** Never stop at, or merely repeat, the short explanation printed
   in the textbook. Every lesson includes at least two detailed grammar points,
   each with a full explanation and at least two examples. This rule applies
   retroactively too: if an older lesson falls short, expand it rather than
   treating the textbook box as enough.
3. **Record every vocabulary word, in American English.** British spellings
   may appear in the text (`colour`, `centre`, `neighbour`), but the voice a
   student hears is `en-US`. Each clip's accent is on the record in
   `src/data/voiceLedger.ts`, and CI fails if a word has no recording, no
   ledger entry, or a non-American accent. When a lesson requests a particular
   voice gender, record it in the ledger and enforce it too; Grade 3 Lessons 1–11,
   Grade 4 Lessons 4–10, Grade 5 Lessons 5–10 and Grade 8 Lesson 6 use a feminine
   `en-US` voice.

All three are code, not advice: `src/data/houseRules.ts` and
`src/data/lessonChecks.ts` run in `npm run check:lessons` and in CI.

## House rules (enforced, not suggestions)

`src/data/lessonChecks.ts` holds the rules; the same function runs in the
browser console, in `npm run check:lessons`, and in CI:

1. A task that says *look at the picture* must show that picture on the page —
   the lessons replace the printed book, they never send the student back to it.
2. Every Lesson Test is an interactive quiz of **exactly 10** multiple-choice
   questions, each with a valid answer key.
3. Every Writing task has **at least two model answers**, each **at least 85
   words**. A writing frame or planning checklist is a scaffold, not a model
   answer, and does not count.
4. A lesson is **built**, never photocopied. The Grade 8 lesson design is the
   reference — an opening board, speaking and listening with a printed script,
   the book's charts as tables, its tasks written out as interactive blocks,
   and a writing task with model answers. Page scans of the printed book are
   not published.
5. A **listening** task must print the words that are heard, because the site
   does not carry the book's audio — otherwise the task cannot be checked at
   home. This is a *warning*: Grade 8 lessons 1–3 still need their transcripts.
6. A **matching** task's answer must appear in its right-hand list, and any
   deliberate distractor in that list must be announced in the intro. An
   unused item with no explanation is a warning.
7. Every word in a **Vocabulary** list should have a spoken recording, so the
   speaker button beside it always has sound. This rule reports a *warning*
   rather than blocking the build, so a new lesson can be published while its
   last few words are still being recorded. Today: **all 1,334 vocabulary entries
   recorded across grade 3 lessons 1–11, grade 4 lessons 1–10, grade
   5 lessons 1–10 and grade 8 lessons 1–6** (1,035 clips — some words are shared
   between lessons), and `check:voice` is clean.

## Pronunciation: a real voice for every word

Every word in a Vocabulary list carries a small speaker button that plays a
natural spoken recording of it — not the browser's built-in text-to-speech,
which can sound robotic and mispronounce names and phrases.

- Recordings live in `src/assets/audio/<slug>.mp3` (about 4 KB each, mono
  22 kHz, **1,035 files** in total, inlined into the single HTML file so
  they work offline from GitHub Pages). `<slug>` comes from `voiceKey()` in `src/utils/voiceKey.ts`, so
  `to provide` → `provide.mp3` and `High-quality education` →
  `high-quality-education.mp3`.
- `src/data/voiceManifest.ts` is generated by `npm run voice:manifest`; it is
  the single list of what can be played.
- `src/components/SpeakButton.tsx` + `src/utils/pronunciation.ts` do the
  playing: one shared audio element, warmed on `pointerdown` so the sound
  starts on the same tap, and only one word speaking at a time.

### The accent of the recordings

The vocabulary is **American English**. `src/data/voiceLedger.ts` is the
record of every clip — which batch made it, in which accent, on which date:

```bash
npm run voice:ledger     # regenerate the ledger from scripts/voice/batches*.json
```

The ledger is the source of truth for each accent and any explicitly
requested gender; `npm run check:lessons` fails when a vocabulary word has no
recording or ledger entry, has an accent other than `en-US`, or does not meet a
lesson's requested voice gender. Re-recording a batch means changing its line
in `scripts/voice/ledger.mjs` and re-running the ledger generator.

### Adding the voice for a new lesson

1. Add the words to the lesson's `vocabulary` list.
2. `npm run check:voice` lists every word that is still silent, with the exact
   file name it needs.
3. Record or generate the clips — the `scripts/voice/` folder documents the
   pipeline used so far: `extract.py` collects the words, `split.py` cuts a
   batch recording into one clip per word (energy-based segmentation, then
   level-matched and encoded to a small MP3), `manifest.mjs` rewrites the
   manifest.
4. `npm run voice:manifest && npm run check:lessons`.

## Content status

| Grade | Book | Lessons |
| ----- | ---- | ------- |
| 1 – 2, 6 | Pupil's Book | awaiting content |
| 3 | Pupil's Book | Units 1–11 (Back to School, School Subjects, My Lovely School, My Five Senses, Revision 1, My Daily Routine, TV Programmes, Let's Have Fun, Places to Go, Revision 2, Friendly Neighbours) |
| 4 | Pupil's Book | Units 1–10 (Nice to Meet You, My Family, Daily Routine, My House, School Subjects, Where I Live, Hobbies and Interests, Places in My Town, Giving Directions, My Computer incl. Revision 2 & Let's Sing) |
| 5 | Pupil's Book | Units 1, 2, 3, 4 (rebuilt in the Grade 8 lesson design — no page scans); Units 5, 6, 7, 8, 9, 10 (Clothes, Healthy Lifestyle, Hobbies, Inventions, Music, Technology incl. Revision 2 & Let's Sing — built from the book pages) |
| 7 | Student's Book | awaiting content |
| 8 | Student's Book | Units 1, 2, 3, 4, 5 |
| 9 | Student's Book | awaiting content |
