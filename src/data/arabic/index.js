// Arabic explanations, one file per lecture, keyed by section id.
// Loaded on demand so initial bundle weight stays small.
//
// Each section entry:
//   body       Arabic explanation. Blank line = new paragraph, "## " = subheading,
//              "- " = bullet, "1. " = numbered step. Latin-script runs (drug names,
//              medical terms, inequalities) are isolated left-to-right automatically.
//   highYield  facts to memorise            examTips   MCQ tactics & recall prompts
//   confusions look-alike drugs/concepts    clinical   bedside & clinical importance
//   extra      clarification from standard pharmacology references (paired with extra blocks)
//   review     points in the source that are unclear and need checking
import { bilingualMeta, bilingualMetaFor, sectionTitleAr } from "./bilingual-meta.js";

const loaders = import.meta.glob("./lectures/*.js");

const cache = new Map();

export function loadArabic(lectureId) {
  const key = `./lectures/${lectureId}.js`;
  if (!loaders[key]) return Promise.resolve(null);
  if (!cache.has(lectureId)) cache.set(lectureId, loaders[key]().then((m) => m.default));
  return cache.get(lectureId);
}

export const hasArabic = (lectureId) => Boolean(loaders[`./lectures/${lectureId}.js`]);

export { bilingualMeta, bilingualMetaFor, sectionTitleAr };
