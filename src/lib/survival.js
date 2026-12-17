import { allMcqs } from "../data/index.js";
import { survivalPlans } from "../data/survival/index.js";
import { survivalSubjects } from "../data/survival/content.js";

/**
 * Selectors for Survival Mode.
 *
 * Only one thing is stored per subject — whether the student marked it revised. Everything
 * else is derived from the MCQ answers the rest of the app already records, so a question
 * answered here counts in the full lecture quiz too, and the other way round.
 */

/** The key a subject's progress is stored under: its lecture id where it has one. */
export const subjectKey = (subject) => subject?.lectureId || subject?.slug || "";

/** Roughly how long the subject takes to revise, from its lecture's plan. */
export const subjectMinutes = (subject) => survivalPlans[subject?.lectureId]?.minutes || null;

/** Every question for a subject: its lecture's, in lecture order. */
export function questionsFor(subject) {
  if (!subject?.lectureId) return [];
  return allMcqs.filter((m) => m.lectureId === subject.lectureId);
}

export const isRevised = (state, subject) => Boolean(state.survival?.steps?.[`${subjectKey(subject)}:read`]);

export const revisedCount = (state) => survivalSubjects.filter((s) => isRevised(state, s)).length;

/** Questions from this subject the student has answered wrongly, for the retry button. */
export function wrongQuestions(state, subject) {
  return questionsFor(subject).filter((m) => state.answers[m.id]?.correct === false);
}
