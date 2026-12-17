// Qbank: previous-exam questions imported from the four review-draft exam banks.
//
// The question text, option text and option order are reproduced from those PDFs; nothing
// here is rewritten, reordered or invented. Where a bank printed no option letters the
// options keep their original order with `marker: null`. Where a bank's own key disagrees
// with its reviewer, both are kept and the question is flagged rather than silently fixed.
//
// Everything is JSON so the browser parses it in one pass, and this module only loads when
// the Qbank route is opened (see App.jsx) — the lecture pages never pay for it.
import questions from "./questions.json";
import meta from "./doctors.json";

export const qbankQuestions = questions;
export const qbankDoctors = meta.doctors;
/** Groups of questions that repeat across the banks. Nothing is removed: the student
 *  decides. `identical` means the stems match word for word once the bank's own
 *  numbering is stripped; otherwise they are close and want comparing. */
export const qbankVariantGroups = meta.variantGroups;

export const qbankDoctorById = Object.fromEntries(qbankDoctors.map((d) => [d.id, d]));
export const qbankById = Object.fromEntries(qbankQuestions.map((q) => [q.id, q]));
export const qbankLectures = qbankDoctors.flatMap((d) =>
  d.lectures.map((l) => ({ ...l, doctorId: d.id })),
);
export const qbankLectureById = Object.fromEntries(qbankLectures.map((l) => [l.id, l]));
export const qbankVariantById = Object.fromEntries(
  qbankVariantGroups.flatMap((g) => g.questionIds.map((id) => [id, g])),
);

/** Why a question is flagged. `review` flags concern the answer itself; `note` flags
 *  record how the source was printed and say nothing about correctness. */
export const QBANK_FLAGS = {
  "answer-conflict": {
    kind: "review",
    label: "Conflicting answer key",
    detail: "The bank's own answer key differs from the reviewer's reading of the lecture. Both are shown — check it yourself.",
  },
  "inferred-answer": {
    kind: "review",
    label: "Answer inferred",
    detail: "The review marks this answer as inferred from the lecture rather than taken from a stated key.",
  },
  "inferred-evidence": {
    kind: "review",
    label: "Evidence inferred",
    detail: "The supporting lecture evidence is an inference, not a direct statement.",
  },
  "preliminary-source": {
    kind: "review",
    label: "Preliminary source",
    detail: "The source or repeat note is marked preliminary in the review draft.",
  },
  "no-option-letters": {
    kind: "note",
    label: "No option letters in source",
    detail: "The original printed this list without A/B/C labels. The order is the source's own.",
  },
};

const REVIEW_FLAGS = Object.keys(QBANK_FLAGS).filter((k) => QBANK_FLAGS[k].kind === "review");

/** True when something about the answer itself needs a human check. */
export function needsReview(q) {
  return q.flags.some((f) => REVIEW_FLAGS.includes(f));
}

export const QBANK_TOTAL = qbankQuestions.length;
export const QBANK_REVIEW_COUNT = qbankQuestions.filter(needsReview).length;

/** Question type as the source labelled it, for the type filter. */
export const QBANK_KINDS = [
  { value: "mcq", label: "MCQ" },
  { value: "case", label: "Clinical case" },
  { value: "sa", label: "Short answer" },
  { value: "tf", label: "True / false" },
];

export const qbankByDoctor = Object.fromEntries(
  qbankDoctors.map((d) => [d.id, qbankQuestions.filter((q) => q.doctorId === d.id)]),
);

export function qbankByLecture(lectureId) {
  return qbankQuestions.filter((q) => q.lectureId === lectureId);
}

/**
 * The label shown beside an option.
 *
 * When the bank printed a marker (A, a, 1, iii…) that exact marker is used — including the
 * banks that shuffled their letters, so `d.` can legitimately come first. When the bank
 * printed no markers at all, the position is shown instead of an invented letter: the
 * reviewers refer to those options by position ("fourth option"), and the question carries
 * a note saying the source had no letters.
 */
export function optionLabel(option, index) {
  return option.marker ?? String(index + 1);
}
