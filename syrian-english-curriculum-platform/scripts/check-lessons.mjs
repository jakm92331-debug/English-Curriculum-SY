#!/usr/bin/env node
/* ---------------------------------------------------------------------------
   Checks the real curriculum data against the three house rules implemented in
   src/data/lessonChecks.ts:

     1. every "Look at the picture" task has its picture on the page
     2. every Lesson Test is a quiz of exactly 10 valid questions
     3. every Writing task has at least two model answers of at least 85 words

   The data is TypeScript and imports images, so it is bundled with esbuild
   (the same compiler Vite uses) before it is loaded here.

   Usage:  npm run check:lessons
   Exit code 1 means the content breaks a rule — the site must not be published.
--------------------------------------------------------------------------- */
import { build } from "esbuild";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = await mkdtemp(path.join(tmpdir(), "lesson-check-"));

try {
  await build({
    absWorkingDir: root,
    entryPoints: [
      "src/data/curriculum.ts",
      "src/data/lessonChecks.ts",
      "src/data/houseRules.ts",
    ],
    /* lessonChecks imports the audio manifest through Vite's import.meta.glob */
    define: { "import.meta.glob": "__voiceGlob" },
    inject: [path.join(root, "scripts/voice/manifest-shim.js")],
    outdir: outDir,
    outExtension: { ".js": ".mjs" },
    bundle: true,
    platform: "node",
    format: "esm",
    logLevel: "warning",
    loader: {
      ".jpg": "dataurl",
      ".jpeg": "dataurl",
      ".png": "dataurl",
      ".webp": "dataurl",
      ".svg": "dataurl",
    },
  });

  const { CURRICULUM } = await import(
    pathToFileURL(path.join(outDir, "curriculum.mjs")).href
  );
  const { describeIssue, findCurriculumIssues, isError } = await import(
    pathToFileURL(path.join(outDir, "lessonChecks.mjs")).href
  );
  /* standing instructions: the Grade 8 Lesson 1 design, expanded Grammar,
     every vocabulary recording in American English, and requested voice gender */
  const { checkHouseRules } = await import(
    pathToFileURL(path.join(outDir, "houseRules.mjs")).href
  );

  const lessons = CURRICULUM.flatMap((grade) => grade.lessons);
  const report = checkHouseRules(CURRICULUM, findCurriculumIssues(CURRICULUM));
  const issues = [...report.design, ...report.grammar, ...report.voice, ...report.content];

  const errors = issues.filter(isError);
  const warnings = issues.filter((issue) => !isError(issue));

  for (const issue of warnings) console.warn(`  ! warning  ${describeIssue(issue)}`);
  if (warnings.length) console.warn("");

  if (errors.length > 0) {
    console.error(`✗ ${errors.length} lesson content issue(s):\n`);
    for (const issue of errors) console.error(`  • ${describeIssue(issue)}`);
    console.error("");
    process.exitCode = 1;
  } else {
    console.log(
      `✓ ${lessons.length} lesson(s) checked against the house rules: each is built like Grade 8 Lesson 1, ` +
        `pictures are present, Grammar is expanded beyond the book, lesson tests have 10 valid questions, ` +
        `writing tasks have two model answers of at least 85 words, every vocabulary word is recorded in American English (en-US), and requested voice genders are honored.`,
    );
  }
} finally {
  await rm(outDir, { recursive: true, force: true });
}
