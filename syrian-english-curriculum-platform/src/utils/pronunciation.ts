/* =========================================================================
   PRONUNCIATION — one real recording for every word of the curriculum
   -------------------------------------------------------------------------
   Every word in a lesson's Vocabulary list has a small MP3 recorded by a
   natural human voice (not a robotic beep). The files live in
   `src/assets/audio/<slug>.mp3` and are listed in `data/voiceManifest.ts`.

   `scripts/check-voice.mjs` fails the build when a word on the site has no
   recording, so the two can never drift apart.

   Why a hand-written player instead of `new Audio()` on every row:
   • a browser only allows sound after a tap — the clip is warmed on
     `pointerdown`, so audio starts on that same tap;
   • only one word speaks at a time; tapping a second word stops the first;
   • the player element is reused, so replays are instant.
   ========================================================================= */

import { VOICE_FILES } from "../data/voiceManifest";
import { voiceKey } from "./voiceKey";

export { voiceKey };

/** True when a recording exists for this slug. */
export function hasVoice(slug: string): boolean {
  return Boolean(VOICE_FILES[slug]);
}

/** The recording for a word, or `undefined` when none has been made yet. */
export function voiceSrc(text: string): string | undefined {
  return VOICE_FILES[voiceKey(text)];
}

/* ── the shared player ─────────────────────────────────────────────────── */

let clip: HTMLAudioElement | null = null;
let current: string | null = null;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((fn) => fn());
}

function player(): HTMLAudioElement {
  if (!clip) {
    clip = new Audio();
    clip.preload = "auto";
    clip.addEventListener("ended", () => {
      current = null;
      notify();
    });
    clip.addEventListener("error", () => {
      current = null;
      notify();
    });
  }
  return clip;
}

/** Speak one word. Returns false when there is no recording for it. */
export function speak(text: string): boolean {
  const src = voiceSrc(text);
  if (!src) return false;

  const el = player();

  /* tapping the word that is speaking stops it */
  if (current === text && !el.paused) {
    el.pause();
    el.currentTime = 0;
    current = null;
    notify();
    return true;
  }

  el.pause();
  if (el.src !== new URL(src, location.href).href) el.src = src;
  el.currentTime = 0;
  current = text;
  notify();

  void el.play().catch(() => {
    current = null;
    notify();
  });
  return true;
}

const warmed = new Set<string>();

/** Pull the clip into the browser cache ahead of the tap.
 *  It uses fetch, not the player, so touching a second word never
 *  interrupts the word that is speaking. */
export function warm(text: string): void {
  const src = voiceSrc(text);
  if (!src || warmed.has(src) || typeof fetch !== "function") return;
  warmed.add(src);
  void fetch(src, { cache: "force-cache" }).catch(() => {});
}

/** The word that is speaking right now, or null. */
export const speakingWord = (): string | null => current;

/** Subscribe to "a word started / stopped speaking". Returns an unsubscribe. */
export function onSpeakingChange(fn: () => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
