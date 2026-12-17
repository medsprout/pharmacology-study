import { lectureById } from "../index.js";
import { subjects, subjectBySlug } from "../../../survival-mode/index.js";

/**
 * Loads a subject's summary markdown.
 *
 * The markdown lives outside src/, in survival-mode/, one folder per subject — see the index
 * there. Vite turns each file into its own lazy chunk, so a subject's text is fetched the
 * first time it is opened and the path is resolved at build time: nothing to go wrong with
 * relative URLs under the GitHub Pages sub-path.
 */
const files = import.meta.glob("../../../survival-mode/**/*.md", { query: "?raw", import: "default" });

const chunk = (path) => files[`../../../survival-mode/${path}`];

/** Subjects that really have a markdown file behind them, in course order. */
export const survivalSubjects = subjects.filter((s) => chunk(s.path));

export const survivalSubjectBySlug = Object.fromEntries(survivalSubjects.map((s) => [s.slug, s]));

/** The lecture a subject condenses, when it has one. Supplies its questions and notes link. */
export const lectureFor = (subject) => (subject?.lectureId ? lectureById[subject.lectureId] || null : null);

/** Fetch one subject's markdown. Rejects if the subject has no file. */
export async function loadSummary(slug) {
  const subject = survivalSubjectBySlug[slug];
  if (!subject) throw new Error(`unknown survival subject "${slug}"`);
  return chunk(subject.path)();
}

export { subjectBySlug };

/** The survival subject that condenses a lecture, if there is one. */
export const subjectForLecture = (lectureId) => survivalSubjects.find((s) => s.lectureId === lectureId) || null;
