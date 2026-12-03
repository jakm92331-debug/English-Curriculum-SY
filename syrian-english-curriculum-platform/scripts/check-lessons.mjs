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
    entryPoints: ["src/data/curriculum.ts", "src/data/lessonChecks.ts"],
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

  const lessons = CURRICULUM.flatMap((grade) => grade.lessons);
  const issues = findCurriculumIssues(CURRICULUM);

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
      `✓ ${lessons.length} lesson(s) checked: pictures are present, lesson tests have 10 valid questions, and writing tasks have two model answers of at least 85 words.`,
    );
  }
} finally {
  await rm(outDir, { recursive: true, force: true });
}
