// Derived Qbank figures. Imported only by the Qbank pages, so the question data stays in
// the Qbank chunk and never lands in the first download.
import {
  needsReview,
  qbankByDoctor,
  qbankDoctors,
  qbankLectures,
  qbankQuestions,
} from "../data/qbank/index.js";

const empty = { answers: {}, bookmarks: {}, flagged: {}, sessions: [] };
export const qb = (state) => state.qbank || empty;

/** Attempt figures for any list of questions. */
export function tally(state, questions) {
  const a = qb(state).answers;
  let answered = 0;
  let correct = 0;
  for (const q of questions) {
    const r = a[q.id];
    if (!r) continue;
    answered++;
    if (r.correct) correct++;
  }
  return {
    total: questions.length,
    answered,
    correct,
    incorrect: answered - correct,
    unanswered: questions.length - answered,
    accuracy: answered ? Math.round((correct / answered) * 100) : null,
    coverage: questions.length ? Math.round((answered / questions.length) * 100) : 0,
  };
}

export const doctorTally = (state, doctorId) => tally(state, qbankByDoctor[doctorId] || []);

export function overall(state) {
  const t = tally(state, qbankQuestions);
  const s = qb(state);
  return {
    ...t,
    bookmarks: Object.keys(s.bookmarks).length,
    flagged: Object.keys(s.flagged).length,
    sessions: s.sessions.length,
    needsReview: qbankQuestions.filter(needsReview).length,
  };
}

export function doctorBreakdown(state) {
  return qbankDoctors.map((d) => ({ doctor: d, ...doctorTally(state, d.id) }));
}

export function lectureBreakdown(state, doctorId) {
  return qbankLectures
    .filter((l) => !doctorId || l.doctorId === doctorId)
    .map((l) => ({ lecture: l, ...tally(state, qbankQuestions.filter((q) => q.lectureId === l.id)) }));
}

/** Lectures worth revising: enough attempts to mean something, accuracy below target.
 *  Returned weakest first. Lectures you have barely touched are listed separately by the
 *  caller, because low accuracy and no data are different problems. */
export function weakLectures(state, { minAnswered = 3, below = 70 } = {}) {
  return lectureBreakdown(state)
    .filter((r) => r.answered >= minAnswered && r.accuracy < below)
    .sort((a, b) => a.accuracy - b.accuracy);
}

export function untouchedLectures(state) {
  return lectureBreakdown(state).filter((r) => r.answered === 0);
}

/** The student's own marks and attempt status for one question. */
export function marksFor(state, id) {
  const s = qb(state);
  return { answer: s.answers[id] || null, bookmarked: !!s.bookmarks[id], flagged: !!s.flagged[id] };
}
