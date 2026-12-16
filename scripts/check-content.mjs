// Content integrity check for the lecture data. Run: node scripts/check-content.mjs
//
// Progress is stored by position ("<lecture>:<index>" for flashcards and MCQs, section ids for
// reading), so existing items must keep their place: new cards and questions are appended.
// scripts/content-baseline.json records the first words of every item as it was when this check
// was introduced; an item whose start changes is reported so a reorder is never silent.
import { existsSync, readFileSync } from "node:fs";
import { lectures } from "../src/data/index.js";

const base = JSON.parse(readFileSync(new URL("./content-baseline.json", import.meta.url)));
const errors = [];
const warn = [];
const head = (s) => s.replace(/\*\*/g, "").slice(0, 24);

function walk(blocks, where, fn) {
  for (const b of blocks) {
    fn(b, where);
    if (b.type === "expand") walk(b.blocks, where, fn);
  }
}

for (const l of lectures) {
  const ids = new Set();
  for (const s of l.sections) {
    if (ids.has(s.id)) errors.push(`${l.id}: duplicate section id ${s.id}`);
    ids.add(s.id);
    walk(s.blocks, `${l.id}/${s.id}`, (b, w) => {
      if (b.type === "case" && b.options) {
        if (!Number.isInteger(b.correct) || b.correct < 0 || b.correct >= b.options.length) errors.push(`${w}: case "${b.title}" has no valid correct index`);
        if (b.why && b.why.length !== b.options.length) errors.push(`${w}: case "${b.title}" why[] length differs from options`);
      }
      if (b.type === "table") for (const r of b.rows) if (r.length !== b.headers.length) errors.push(`${w}: table row length ${r.length} ≠ ${b.headers.length}: ${r[0]}`);
      if (b.type === "diagram" && !b.name) errors.push(`${w}: diagram without name`);
    });
  }
  l.mcqs.forEach((m, i) => {
    if (!Number.isInteger(m.answer) || m.answer < 0 || m.answer >= m.options.length) errors.push(`${l.id} mcq ${i}: answer index out of range`);
    if (m.why && m.why.length !== m.options.length) errors.push(`${l.id} mcq ${i}: why[] length differs from options`);
    if (new Set(m.options).size !== m.options.length) errors.push(`${l.id} mcq ${i}: duplicate options`);
  });
  for (const [k, why] of Object.entries(l.mcqWhy || {})) {
    const m = l.mcqs[k];
    if (!m) errors.push(`${l.id} mcqWhy ${k}: no such MCQ`);
    else if (m.why) errors.push(`${l.id} mcqWhy ${k}: MCQ already has its own why[]`);
    else if (why.length !== m.options.length) errors.push(`${l.id} mcqWhy ${k}: ${why.length} reasons for ${m.options.length} options`);
  }
  const arPath = new URL(`../src/data/arabic/lectures/${l.id}.js`, import.meta.url);
  if (existsSync(arPath)) {
    const ar = (await import(arPath)).default;
    for (const k of Object.keys(ar)) if (!ids.has(k)) errors.push(`${l.id}: Arabic entry "${k}" matches no section`);
    for (const sid of ids) if (!ar[sid]) warn.push(`${l.id}: section "${sid}" has no Arabic explanation`);
  }
  const b = base[l.id];
  if (!b) continue;
  for (const sid of b.sections) if (!ids.has(sid)) errors.push(`${l.id}: section id "${sid}" was removed (breaks saved reading progress)`);
  if (l.flashcards.length < b.cards.length) errors.push(`${l.id}: flashcards removed (${l.flashcards.length} < ${b.cards.length})`);
  if (l.mcqs.length < b.mcqs.length) errors.push(`${l.id}: MCQs removed (${l.mcqs.length} < ${b.mcqs.length})`);
  b.cards.forEach((h, i) => l.flashcards[i] && head(l.flashcards[i].q) !== h && warn.push(`${l.id} card ${i}: start changed ("${h}" → "${head(l.flashcards[i].q)}")`));
  b.mcqs.forEach((h, i) => l.mcqs[i] && head(l.mcqs[i].q) !== h && warn.push(`${l.id} mcq ${i}: start changed ("${h}" → "${head(l.mcqs[i].q)}")`));
}

if (process.argv.includes("--baseline")) {
  const out = Object.fromEntries(lectures.map((l) => [l.id, { sections: l.sections.map((s) => s.id), cards: l.flashcards.map((c) => head(c.q)), mcqs: l.mcqs.map((m) => head(m.q)) }]));
  console.log(JSON.stringify(out, null, 1));
  process.exit(0);
}

const n = (k) => lectures.reduce((a, l) => a + l[k].length, 0);
const cases = lectures.reduce((a, l) => {
  let c = 0;
  l.sections.forEach((s) => walk(s.blocks, "", (b) => b.type === "case" && c++));
  return a + c;
}, 0);
for (const w of warn) console.warn("warn:", w);
for (const e of errors) console.error("error:", e);
console.log(`${lectures.length} lectures · ${lectures.reduce((a, l) => a + l.sections.length, 0)} sections · ${n("flashcards")} flashcards · ${n("mcqs")} MCQs · ${cases} cases`);
process.exit(errors.length ? 1 : 0);
