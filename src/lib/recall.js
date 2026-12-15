import { blockText, stripMarkup } from "../data/index.js";

/*
 * Quick Recall: the lecture's own flashcards, each placed after the section
 * that teaches it. A card goes to the section whose text shares the most
 * distinctive words with the card (drug names, transporters, terms).
 * Nothing is generated: cards come from the lecture file as written.
 */

const STOP = new Set(
  "which what when where with without that this than from into used most first drug drugs class classes effect effects patient patients cause causes caused called main major given treat treatment does about their there these those other after before during between".split(
    " ",
  ),
);

const words = (s) =>
  stripMarkup(s)
    .toLowerCase()
    .replace(/[^a-z0-9₀-₉⁺⁻²³α-ω\s-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 4 && !STOP.has(w));

export function recallBySection(lecture, cards) {
  const texts = lecture.sections.map((s) => ` ${stripMarkup(`${s.title} ${s.blocks.map(blockText).join(" ")}`).toLowerCase()} `);
  const out = Object.fromEntries(lecture.sections.map((s) => [s.id, []]));
  for (const c of cards) {
    const ws = [...new Set([...words(c.q), ...words(c.a)])];
    let best = -1;
    let score = 0;
    texts.forEach((t, i) => {
      // Rare words count more: a word found in one section says more than one found everywhere.
      const sc = ws.reduce((n, w) => {
        if (!t.includes(w)) return n;
        const spread = texts.filter((x) => x.includes(w)).length;
        return n + 1 / spread;
      }, 0);
      if (sc > score) {
        score = sc;
        best = i;
      }
    });
    if (best >= 0 && score >= 0.5) out[lecture.sections[best].id].push(c);
  }
  return out;
}
