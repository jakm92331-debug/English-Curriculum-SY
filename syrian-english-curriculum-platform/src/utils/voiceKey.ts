/* =========================================================================
   VOICE KEYS — one slug per word, shared by the site and by the checks
   -------------------------------------------------------------------------
   Kept in its own module with no imports so that the Node scripts can load
   exactly the same function the browser uses. If the two ever disagreed,
   a word would get a speaker button that had no sound behind it.
   ========================================================================= */

/** "to provide" → "provide" · "High-quality education" → "high-quality-education"
 *  · "To hold somebody’s hand" → "hold-somebodys-hand" */
export function voiceKey(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/^to\s+/, "")
    .trim()
    .replace(/[^a-z0-9']/g, "-")
    .replace(/'/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}
