#!/usr/bin/env node
/* ---------------------------------------------------------------------------
   Reports every vocabulary word that has no spoken recording yet.

   The site shows a speaker button beside a word only when a recording exists
   for it (`data/voiceManifest.ts`). This script lists the gaps so the voice
   can be recorded for them — it is the second half of house rule 4, which
   `npm run check:lessons` enforces at build time.

   Usage:  npm run check:voice
   Exit code 1 means some words are still silent.
-------------------------------------------------------------------------- */
import { build } from "esbuild";
import { mkdtemp, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const audioDir = path.join(root, "src/assets/audio");
const outDir = await mkdtemp(path.join(tmpdir(), "voice-check-"));

try {
  await build({
    absWorkingDir: root,
    entryPoints: ["src/data/curriculum.ts", "src/utils/voiceKey.ts"],
    outdir: outDir,
    outbase: "src",
    outExtension: { ".js": ".mjs" },
    bundle: true,
    platform: "node",
    format: "esm",
    logLevel: "warning",
    define: { "import.meta.glob": "__voiceGlob" },
    inject: [path.join(root, "scripts/voice/manifest-shim.js")],
    loader: {
      ".jpg": "dataurl",
      ".jpeg": "dataurl",
      ".png": "dataurl",
      ".webp": "dataurl",
      ".svg": "dataurl",
    },
  });

  const { CURRICULUM } = await import(
    pathToFileURL(path.join(outDir, "data/curriculum.mjs")).href
  );
  const { voiceKey } = await import(
    pathToFileURL(path.join(outDir, "utils/voiceKey.mjs")).href
  );

  const have = new Set(
    (await readdir(audioDir))
      .filter((f) => f.endsWith(".mp3"))
      .map((f) => f.replace(/\.mp3$/, "")),
  );

  let missing = 0;
  let total = 0;
  for (const grade of CURRICULUM) {
    for (const lesson of grade.lessons) {
      for (const section of lesson.sections ?? []) {
        const words = section.vocabulary ?? [];
        if (!words.length) continue;
        const silent = words.filter((w) => !have.has(voiceKey(w.en)));
        total += words.length;
        if (silent.length) {
          missing += silent.length;
          console.error(
            `✗ ${lesson.id} · ${lesson.title} — ${silent.length} word(s) with no recording:`,
          );
          for (const w of silent) {
            console.error(`    ${w.en}  →  ${voiceKey(w.en)}.mp3`);
          }
        }
      }
    }
  }

  if (missing) {
    console.error(`\n${missing} of ${total} vocabulary word(s) are silent.`);
    process.exitCode = 1;
  } else {
    console.log(`✓ ${total} vocabulary word(s) all have a spoken recording.`);
  }
} finally {
  await rm(outDir, { recursive: true, force: true });
}
