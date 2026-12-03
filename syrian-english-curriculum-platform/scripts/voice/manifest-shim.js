/* Injects a Node-side stand-in for Vite's `import.meta.glob` so the lesson
   checks can be bundled and run outside Vite (see scripts/check-lessons.mjs).
   It reads src/assets/audio/*.mp3 and returns { path: url } pairs exactly as
   Vite would with { eager: true, query: "?url" }. */
import { readdirSync } from "node:fs";
import path from "node:path";

export const __voiceGlob = (pattern, options = {}) => {
  const dir = path.resolve(process.cwd(), "src/assets/audio");
  const out = {};
  for (const file of readdirSync(dir)) {
    if (!file.endsWith(".mp3")) continue;
    const url = options.query === "?url" ? `./assets/audio/${file}` : file;
    out[`../assets/audio/${file}`] = options.import === "default" ? url : { default: url };
  }
  return out;
};
