import antidepressants from "./lectures/antidepressants.js";
import antipsychotics from "./lectures/antipsychotics.js";
import anxiolytics from "./lectures/anxiolytics.js";
import parkinsons from "./lectures/parkinsons.js";
import alzheimersMs from "./lectures/alzheimers-ms.js";
import opioids from "./lectures/opioids.js";
import anesthetics1 from "./lectures/anesthetics-1.js";
import anesthetics2 from "./lectures/anesthetics-2.js";
import diuretics from "./lectures/diuretics.js";
import heartFailure from "./lectures/heart-failure.js";
import arrhythmias from "./lectures/arrhythmias.js";
import anemia from "./lectures/anemia.js";

// Category colours are DaisyUI semantic tokens, so they adapt to light and dark themes.
export const categories = {
  cns: { label: "CNS Pharmacology", tone: "primary", icon: "Brain" },
  anesthesia: { label: "Anesthesia", tone: "secondary", icon: "Syringe" },
  cardio: { label: "Cardiovascular & Renal", tone: "error", icon: "HeartPulse" },
  hematology: { label: "Hematology", tone: "accent", icon: "Droplets" },
};

export const lectures = [
  antidepressants,
  antipsychotics,
  anxiolytics,
  parkinsons,
  alzheimersMs,
  opioids,
  anesthetics1,
  anesthetics2,
  diuretics,
  heartFailure,
  arrhythmias,
  anemia,
];

export const lectureById = Object.fromEntries(lectures.map((l) => [l.id, l]));

export const allFlashcards = lectures.flatMap((l) =>
  l.flashcards.map((c, i) => ({ ...c, id: `${l.id}:${i}`, lectureId: l.id })),
);

export const allMcqs = lectures.flatMap((l) =>
  l.mcqs.map((m, i) => ({ ...m, id: `${l.id}:${i}`, lectureId: l.id })),
);

// Plain text of a block, for search indexing.
export function blockText(b) {
  if (!b) return "";
  switch (b.type) {
    case "p":
    case "h":
    case "formula":
      return b.text;
    case "list":
    case "chips":
      return b.items.join(" ");
    case "table":
      return [b.headers.join(" "), ...b.rows.map((r) => r.join(" "))].join(" ");
    case "callout":
      return `${b.title} ${b.text}`;
    case "compare":
      return b.columns.map((c) => `${c.title} ${c.note || ""} ${c.items.join(" ")}`).join(" ");
    case "flow":
      return `${b.title} ${b.steps.join(" ")}`;
    case "expand":
      return `${b.title} ${b.blocks.map(blockText).join(" ")}`;
    case "case":
      return `${b.title} ${b.question} ${b.answer}`;
    case "bars":
      return b.rows.map((r) => r[0]).join(" ");
    default:
      return "";
  }
}

export const stripMarkup = (s) => s.replace(/\*\*|\[\[|\]\]/g, "");

// Flat search index: one entry per section, plus flashcards.
export const searchIndex = [
  ...lectures.flatMap((l) =>
    l.sections.map((s) => ({
      kind: "section",
      lectureId: l.id,
      sectionId: s.id,
      title: s.title,
      context: l.short,
      text: stripMarkup(s.blocks.map(blockText).join(" ")),
    })),
  ),
  ...allFlashcards.map((c) => ({
    kind: "flashcard",
    lectureId: c.lectureId,
    title: c.q,
    context: lectureById[c.lectureId].short,
    text: c.a,
  })),
];
