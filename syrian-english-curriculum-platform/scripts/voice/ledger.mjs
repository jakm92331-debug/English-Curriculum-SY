#!/usr/bin/env node
/* ---------------------------------------------------------------------------
   Writes the ledger entries of src/data/voiceLedger.ts.

   The ledger is the record of which accent every recording is in. The accent
   is a property of the batch that was recorded, so this script reads
   scripts/voice/batches*.json to know which batch produced which slug, and
   rewrites the `LEDGER` block of src/data/voiceLedger.ts accordingly.

   Usage:  npm run voice:ledger
--------------------------------------------------------------------------- */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

/* Which batch file belongs to which voice, and in which accent. Adding a batch
   means adding its line here — the ledger cannot guess. */
const BATCHES = [
  { file: "batches.json", key: "legacy", voice: "curriculum voice", accent: "en-US", recordedAt: "2025-11", pipeline: "scripts/voice/split.py" },
  { file: "batches-2.json", key: "legacy-2", voice: "curriculum voice", accent: "en-US", recordedAt: "2025-11", pipeline: "scripts/voice/split.py" },
  { file: "batches-3.json", key: "legacy-3", voice: "curriculum voice", accent: "en-US", recordedAt: "2025-11", pipeline: "scripts/voice/split.py" },
  { file: "batches-5.json", key: "g5-2026-12", voice: "curriculum voice (US)", accent: "en-US", recordedAt: "2026-12-05", pipeline: "scripts/voice/batches-5.json" },
  { file: "batches-6.json", key: "g5-u3u4-2026-12", voice: "curriculum voice (US)", accent: "en-US", recordedAt: "2026-12-05", pipeline: "scripts/voice/batches-6.json" },
  { file: "batches-7.json", key: "g4-u1u3-2026-12", voice: "female curriculum voice (US)", accent: "en-US", gender: "feminine", recordedAt: "2026-12-05", pipeline: "scripts/voice/batches-7.json" },
  { file: "batches-8.json", key: "g4-u4u5-2026-12", voice: "female curriculum voice (US)", accent: "en-US", gender: "feminine", recordedAt: "2026-12-05", pipeline: "scripts/voice/batches-8.json" },
  { file: "batches-9.json", key: "g4-u6u8-2026-12", voice: "female curriculum voice (US)", accent: "en-US", gender: "feminine", recordedAt: "2026-12-05", pipeline: "scripts/voice/batches-9.json" },
  { file: "batches-10.json", key: "g3-2026-12", voice: "female curriculum voice (US)", accent: "en-US", gender: "feminine", recordedAt: "2026-12-06", pipeline: "scripts/voice/batches-10.json" },
  { file: "batches-11.json", key: "g3-2026-12-2", voice: "female curriculum voice (US)", accent: "en-US", gender: "feminine", recordedAt: "2026-12-06", pipeline: "scripts/voice/batches-11.json" },
  { file: "batches-12.json", key: "g3-2026-12-3", voice: "female curriculum voice (US)", accent: "en-US", gender: "feminine", recordedAt: "2026-12-06", pipeline: "scripts/voice/batches-12.json" },
  { file: "batches-13.json", key: "g5-l5u6-2026-12", voice: "female curriculum voice (US)", accent: "en-US", gender: "feminine", recordedAt: "2026-12-07", pipeline: "scripts/voice/batches-13.json" },
  { file: "batches-14.json", key: "g8-l6-2026-12", voice: "female curriculum voice (US)", accent: "en-US", gender: "feminine", recordedAt: "2026-12-07", pipeline: "scripts/voice/batches-14.json" },
  { file: "batches-15.json", key: "g5-l7l9-2026-12", voice: "female curriculum voice (US)", accent: "en-US", gender: "feminine", recordedAt: "2026-12-24", pipeline: "scripts/voice/batches-15.json" },
  { file: "batches-16.json", key: "g5-l10-2026-12", voice: "female curriculum voice (US)", accent: "en-US", gender: "feminine", recordedAt: "2026-12-25", pipeline: "scripts/voice/batches-16.json" },
  { file: "batches-17.json", key: "g4-l9l10-2026-12", voice: "female curriculum voice (US)", accent: "en-US", gender: "feminine", recordedAt: "2026-12-26", pipeline: "scripts/voice/batches-17.json" },
  { file: "batches-18.json", key: "g3-l10-l11-2026-12-25", voice: "female curriculum voice (US)", accent: "en-US", gender: "feminine", recordedAt: "2026-12-25", pipeline: "generate_speech (voice-00)" },
];

const entries = new Map();
for (const b of BATCHES) {
  let data;
  try {
    data = JSON.parse(await readFile(path.join(root, "scripts/voice", b.file), "utf8"));
  } catch {
    console.log(`· ${b.file} not found — skipped`);
    continue;
  }
  for (const batch of data) {
    for (const slug of batch.slugs) {
      entries.set(slug, {
        batch: b.key,
        accent: b.accent,
        voice: b.voice,
        gender: b.gender,
        recordedAt: b.recordedAt,
        pipeline: b.pipeline,
      });
    }
  }
}

const body = [...entries.entries()]
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([slug, e]) => {
    const gender = e.gender ? `, gender: "${e.gender}"` : "";
    return `  "${slug}": { batch: "${e.batch}", accent: "${e.accent}", voice: "${e.voice}"${gender}, recordedAt: "${e.recordedAt}", pipeline: "${e.pipeline}" },`;
  })
  .join("\n");

const file = path.join(root, "src/data/voiceLedger.ts");
const source = await readFile(file, "utf8");
const marker = "/* Generated by `npm run voice:ledger`";
const exportLine = "export const VOICE_LEDGER: Record<string, VoiceLedgerEntry> = {";
const exportIdx = source.indexOf(exportLine);
if (exportIdx < 0) throw new Error("LEDGER block not found in voiceLedger.ts");
const markerIdx = source.lastIndexOf(marker, exportIdx);
const start = markerIdx >= 0 ? markerIdx : exportIdx;
const end = source.indexOf("};", exportIdx) + 2;

const next =
  source.slice(0, start) +
  `/* Generated by \`npm run voice:ledger\` from scripts/voice/batches*.json —\n   do not edit by hand; change the batch entry above and re-run it. */\nexport const VOICE_LEDGER: Record<string, VoiceLedgerEntry> = {\n${body}\n};` +
  source.slice(end);

await writeFile(file, next);
console.log(`✓ voiceLedger.ts written with ${entries.size} recording(s)`);
