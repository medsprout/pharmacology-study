import { allFlashcards, allMcqs, lectureById, lectures } from "../index.js";
import plans from "./plans.js";

/**
 * Survival Mode: a condensed, exam-night view of a lecture.
 *
 * The rule that shapes this whole module: Survival Mode never stores its own medical prose.
 * A plan is a list of *references* into the lecture the student is already reading —
 * `[sectionId, blockIndex]` — plus headings drawn from a closed vocabulary and indices into
 * the lecture's own flashcards and MCQs. Everything a student reads here is therefore the
 * lecture's own wording, rendered by the same block components as the full notes.
 *
 * That gives three things the brief asked for at once: nothing is fabricated, nothing is
 * duplicated, and a lecture edit flows straight through to its survival view.
 */

/** Headings allowed above a group of Rapid Review references. Labels only — never claims. */
export const RAPID_HEADS = [
  "Classification",
  "Mechanism",
  "Uses",
  "Adverse effects",
  "Contraindications",
  "Interactions",
  "Pharmacokinetics",
  "Toxicity and overdose",
  "Monitoring",
];

/** Why a referenced block is a trap. Fixed set, so a trap can never carry invented reasoning. */
export const TRAP_TAGS = {
  confusable: { label: "Commonly confused", detail: "Two facts that students routinely swap." },
  lookalike: { label: "Look-alike name", detail: "Drug names that read alike but behave differently." },
  mechanism: { label: "Mechanism difference", detail: "Same family, different molecular target." },
  contraindication: { label: "Contraindication", detail: "A situation where the drug must not be used." },
  adverse: { label: "Distinctive adverse effect", detail: "The effect that identifies the drug in a question." },
  exception: { label: "Exception", detail: "The one agent or case that breaks the rule." },
};

/**
 * Resolve one `[sectionId, blockIndex]` reference against a lecture.
 * Returns null when it does not resolve, so a stale reference is skipped rather than crashing;
 * `scripts/check-survival.mjs` fails the build on any such reference.
 */
export function resolveRef(lecture, ref) {
  if (!Array.isArray(ref)) return null;
  const [sectionId, index] = ref;
  const section = lecture.sections.find((s) => s.id === sectionId);
  const block = section?.blocks?.[index];
  if (!block) return null;
  return { block, section, key: `${sectionId}:${index}` };
}

const resolveAll = (lecture, refs = []) => refs.map((r) => resolveRef(lecture, r)).filter(Boolean);

/**
 * `want` items spread evenly across a deck of `total`, first and last included.
 * Active Recall uses this rather than the first N cards so a short session still samples the
 * whole lecture instead of stopping at whatever the author happened to write first.
 */
export function spreadIndices(total, want) {
  if (total <= want) return Array.from({ length: total }, (_, i) => i);
  if (want <= 1) return total ? [0] : [];
  return Array.from({ length: want }, (_, i) => Math.round((i * (total - 1)) / (want - 1)));
}

/**
 * The six parts of a lecture's survival view, with every reference already resolved.
 * `null` when the lecture has no plan yet, so the UI can say so rather than invent one.
 */
export function survivalFor(lectureId) {
  const lecture = lectureById[lectureId];
  const plan = plans[lectureId];
  if (!lecture || !plan) return null;

  const cards = allFlashcards.filter((c) => c.lectureId === lectureId);
  const mcqs = allMcqs.filter((m) => m.lectureId === lectureId);
  const pick = (list, idx) => idx.map((i) => list[i]).filter(Boolean);

  return {
    lecture,
    minutes: plan.minutes,
    note: plan.note || null,
    rapid: plan.rapid.map((g) => ({ head: g.head, items: resolveAll(lecture, g.refs) })).filter((g) => g.items.length),
    mustKnow: lecture.keyPoints || [],
    compare: resolveAll(lecture, plan.compare),
    traps: (plan.traps || [])
      .map((t) => ({ ...resolveRef(lecture, t.ref), tag: t.tag }))
      .filter((t) => t.block),
    recall: pick(cards, spreadIndices(cards.length, plan.recall)),
    recallTotal: cards.length,
    mcq: pick(mcqs, plan.mcq),
    sprintMcq: pick(mcqs, plan.sprintMcq),
  };
}

/** The parts a student can tick off, in the order they are studied. Used for progress. */
export const SURVIVAL_STEPS = [
  { key: "rapid", label: "Rapid Review", blurb: "The high-yield cut of the lecture." },
  { key: "mustKnow", label: "Must-Know Facts", blurb: "The lecture's own key points." },
  { key: "compare", label: "Drug Comparisons", blurb: "Side by side, where students mix them up." },
  { key: "traps", label: "Exam Traps", blurb: "The distinctions questions are built on." },
  { key: "recall", label: "Active Recall", blurb: "Answer before you reveal." },
  { key: "mcq", label: "Quick MCQ Test", blurb: "Apply it, then see why." },
];

export const survivalLectures = lectures.filter((l) => plans[l.id]);
export const hasSurvival = (lectureId) => Boolean(plans[lectureId]);
export const SURVIVAL_TOTAL = survivalLectures.length;

/** Total minutes to revise everything, for the dashboard's "time needed" figure. */
export const SURVIVAL_MINUTES = survivalLectures.reduce((n, l) => n + (plans[l.id].minutes || 0), 0);

export { plans as survivalPlans };
