import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { CURRICULUM } from "./data/curriculum";
import { describeIssue, findCurriculumIssues } from "./data/lessonChecks";

/* While writing content, the browser console says so the moment a
   "Look at the picture" task loses its picture, a lesson test is not
   10 valid questions, or a writing task has fewer than two model answers of
   at least 85 words. `npm run check:lessons` enforces the same rules in CI. */
if (import.meta.env.DEV) {
  for (const issue of findCurriculumIssues(CURRICULUM)) {
    console.warn(`[lesson check] ${describeIssue(issue)}`);
  }
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
