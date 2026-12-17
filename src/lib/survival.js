import { allMcqs, lectureById } from "../data/index.js";
import { SURVIVAL_STEPS, survivalLectures, survivalPlans } from "../data/survival/index.js";

/**
 * Selectors for Survival Mode.
 *
 * Only two things are stored (see `survival` in store.jsx): the steps a student ticked off and
 * their best Final Sprint per lecture. Everything else here — accuracy, weak topics, what to
 * revise next — is derived from the MCQ answers the rest of the app already records, so a
 * question answered in the full lecture quiz counts here too, and vice versa.
 */

const STEP_KEYS = SURVIVAL_STEPS.map((s) => s.key);

/** Days until the exam: null with no date set, negative once it has passed. */
export function daysToExam(state, now = Date.now()) {
  const d = state.plan?.examDate;
  if (!d) return null;
  const exam = new Date(`${d}T00:00:00`).getTime();
  if (!Number.isFinite(exam)) return null;
  const midnight = new Date(now);
  midnight.setHours(0, 0, 0, 0);
  return Math.round((exam - midnight.getTime()) / 86_400_000);
}

/** One lecture's survival state: steps done, sprint result, MCQ accuracy, readiness. */
export function lectureSurvival(state, lectureId) {
  const plan = survivalPlans[lectureId];
  if (!plan) return null;
  const steps = Object.fromEntries(STEP_KEYS.map((k) => [k, Boolean(state.survival?.steps?.[`${lectureId}:${k}`])]));
  const doneCount = STEP_KEYS.filter((k) => steps[k]).length;
  const sprint = state.survival?.sprints?.[lectureId] || null;

  const questions = allMcqs.filter((m) => m.lectureId === lectureId);
  const answered = questions.filter((m) => state.answers[m.id]);
  const correct = answered.filter((m) => state.answers[m.id].correct);
  const accuracy = answered.length ? Math.round((correct.length / answered.length) * 100) : null;

  // Readiness blends covering the material with getting questions right. A lecture a student
  // has read but never tested is deliberately capped below "ready".
  const coverage = doneCount / STEP_KEYS.length;
  const tested = Math.min(1, answered.length / 5);
  const scored = accuracy == null ? 0 : accuracy / 100;
  const readiness = Math.round((coverage * 0.5 + tested * 0.2 + scored * 0.3) * 100);

  return {
    lectureId,
    lecture: lectureById[lectureId],
    minutes: plan.minutes,
    steps,
    doneCount,
    stepTotal: STEP_KEYS.length,
    complete: doneCount === STEP_KEYS.length,
    sprint,
    sprintDone: Boolean(state.survival?.steps?.[`${lectureId}:sprint`]),
    answered: answered.length,
    questionTotal: questions.length,
    accuracy,
    readiness,
  };
}

/** Every lecture's survival state, in course order. */
export const allSurvival = (state) => survivalLectures.map((l) => lectureSurvival(state, l.id));

/** Headline figures for the dashboard. */
export function survivalOverview(state) {
  const rows = allSurvival(state);
  const stepsDone = rows.reduce((n, r) => n + r.doneCount, 0);
  const stepsTotal = rows.reduce((n, r) => n + r.stepTotal, 0);
  const answered = rows.reduce((n, r) => n + r.answered, 0);
  const minutesLeft = rows.reduce((n, r) => n + (r.complete ? 0 : Math.round((r.minutes * (r.stepTotal - r.doneCount)) / r.stepTotal)), 0);
  return {
    lectures: rows.length,
    lecturesDone: rows.filter((r) => r.complete).length,
    sprintsDone: rows.filter((r) => r.sprintDone).length,
    stepsDone,
    stepsTotal,
    progress: stepsTotal ? Math.round((stepsDone / stepsTotal) * 100) : 0,
    readiness: rows.length ? Math.round(rows.reduce((n, r) => n + r.readiness, 0) / rows.length) : 0,
    answered,
    minutesLeft,
    daysLeft: daysToExam(state),
  };
}

/**
 * Lectures worth going back to: tested at least three times and under 70% correct,
 * weakest first. The same threshold the Qbank uses, so "weak" means one thing in the app.
 */
export function weakLectures(state, { minAnswered = 3, below = 70 } = {}) {
  return allSurvival(state)
    .filter((r) => r.answered >= minAnswered && r.accuracy != null && r.accuracy < below)
    .sort((a, b) => a.accuracy - b.accuracy);
}

/**
 * What to revise next. A weak lecture outranks an untouched one — re-reading something you
 * are getting wrong beats starting fresh material — then least-revised, then course order.
 */
export function nextUp(state) {
  const rows = allSurvival(state).filter((r) => !r.complete);
  if (!rows.length) return null;
  const weak = weakLectures(state).find((w) => !w.complete);
  if (weak) return { row: weak, why: `${weak.accuracy}% correct so far — worth another pass` };
  const started = rows.filter((r) => r.doneCount > 0).sort((a, b) => b.doneCount - a.doneCount)[0];
  if (started) return { row: started, why: `${started.doneCount} of ${started.stepTotal} steps done — finish it off` };
  return { row: rows[0], why: "Not started yet" };
}

/** Questions from this lecture the student has answered wrongly, for the retest button. */
export function wrongQuestions(state, lectureId) {
  return allMcqs.filter((m) => (!lectureId || m.lectureId === lectureId) && state.answers[m.id]?.correct === false);
}
