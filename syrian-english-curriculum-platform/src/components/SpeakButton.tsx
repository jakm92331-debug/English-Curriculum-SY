import { useEffect, useState } from "react";
import {
  onSpeakingChange,
  speak,
  speakingWord,
  voiceSrc,
  warm,
} from "../utils/pronunciation";

/* -------------------------------------------------------------------------
   SpeakButton — plays the real recording of one word.
   The clip is warmed on hover / touch-start, so the first tap responds at
   once on a phone. When several buttons are on screen, only the word that is
   currently speaking shows the animated state.
--------------------------------------------------------------------------*/

export function SpeakButton({
  word,
  size = "md",
  label,
}: {
  word: string;
  size?: "sm" | "md";
  label?: string;
}) {
  const [speaking, setSpeaking] = useState(false);
  const available = Boolean(voiceSrc(word));

  useEffect(() => {
    const read = () => setSpeaking(speakingWord() === word);
    read();
    return onSpeakingChange(read);
  }, [word]);

  const box = size === "sm" ? "h-8 w-8" : "h-9 w-9";

  if (!available) return null;

  return (
    <button
      type="button"
      onClick={() => speak(word)}
      onPointerEnter={() => warm(word)}
      onPointerDown={() => warm(word)}
      aria-label={label ?? `Listen to the pronunciation of “${word}”`}
      title={speaking ? "Stop" : "Listen"}
      className={`group/speak relative grid ${box} shrink-0 place-items-center rounded-full border transition-all duration-150 ${
        speaking
          ? "border-vermilion bg-vermilion text-paper shadow-[2px_2px_0_rgba(20,33,58,0.18)]"
          : "border-ink/20 bg-paper text-ink hover:border-vermilion hover:bg-vermilion/10 hover:text-vermilion"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className={size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor" stroke="none" />
        {speaking ? (
          <>
            <path d="M15.5 8.5a5 5 0 0 1 0 7" />
            <path d="M18.5 5.5a9 9 0 0 1 0 13" />
          </>
        ) : (
          <path d="M15.5 8.5a5 5 0 0 1 0 7" />
        )}
      </svg>
      {speaking && (
        <span aria-hidden className="speak-ping absolute inset-0 rounded-full" />
      )}
    </button>
  );
}

/** A compact "listen to the whole list" helper for a table header. */
export function SpeakHint() {
  return (
    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-paper/60">
      <svg viewBox="0 0 24 24" aria-hidden className="h-3 w-3" fill="currentColor">
        <path d="M11 5 6 9H3v6h3l5 4V5Z" />
        <path
          d="M15.5 8.5a5 5 0 0 1 0 7"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      Tap to hear
    </span>
  );
}
