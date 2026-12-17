import { cnsBilingualMeta } from "./meta-cns.js";
import { cardioHemeBilingualMeta } from "./meta-cardio-heme.js";

export const bilingualMeta = {
  ...cnsBilingualMeta,
  ...cardioHemeBilingualMeta,
};

export function bilingualMetaFor(lectureId) {
  return bilingualMeta[lectureId] || null;
}

export function sectionTitleAr(lectureId, sectionId) {
  return bilingualMeta[lectureId]?.sections?.[sectionId] || "";
}
