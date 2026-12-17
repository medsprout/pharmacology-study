// Integrity check for Survival Mode. Run: node scripts/check-survival.mjs
//
// Survival Mode must be a condensed view of the real lectures, never a second set of medical
// claims. This script enforces that structurally:
//
//   * every [sectionId, blockIndex] reference resolves to a block that actually exists;
//   * every Rapid Review heading comes from the closed RAPID_HEADS vocabulary;
//   * every trap tag comes from the closed TRAP_TAGS vocabulary;
//   * MCQ and flashcard picks are in range, and the quick test and Final Sprint do not overlap;
//   * no plan carries any free text of its own;
//   * every subject in survival-mode/index.js has a markdown file, and every file is listed.
//
// The last check is the important one: if a plan ever grows a string field that is not a
// known label, this fails, so prose cannot be smuggled into Survival Mode without review.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { lectureById, lectures, stripMarkup } from "../src/data/index.js";
import { RAPID_HEADS, TRAP_TAGS, spreadIndices, survivalFor, survivalPlans } from "../src/data/survival/index.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const warn = [];
const RAPID_SET = new Set(RAPID_HEADS);
const TAG_SET = new Set(Object.keys(TRAP_TAGS));
// Keys a plan may contain. Anything else — above all a new string field — is a review failure.
const PLAN_KEYS = new Set(["id", "minutes", "note", "rapid", "compare", "traps", "recall", "mcq", "sprintMcq"]);
const MIN_MCQ = 5;
const MAX_MCQ = 10;

const refOk = (lecture, ref, where) => {
  if (!Array.isArray(ref) || ref.length !== 2 || typeof ref[0] !== "string" || !Number.isInteger(ref[1])) {
    errors.push(`${where}: malformed reference ${JSON.stringify(ref)}`);
    return false;
  }
  const section = lecture.sections.find((s) => s.id === ref[0]);
  if (!section) {
    errors.push(`${where}: no section "${ref[0]}" in ${lecture.id}`);
    return false;
  }
  if (!section.blocks[ref[1]]) {
    errors.push(`${where}: ${lecture.id}/${ref[0]} has ${section.blocks.length} blocks, no index ${ref[1]}`);
    return false;
  }
  return true;
};

for (const [id, plan] of Object.entries(survivalPlans)) {
  const lecture = lectureById[id];
  if (!lecture) {
    errors.push(`plan "${id}" matches no lecture`);
    continue;
  }

  for (const k of Object.keys(plan)) if (!PLAN_KEYS.has(k)) errors.push(`${id}: unexpected plan key "${k}" (free text must not live in a survival plan)`);
  if (!Number.isInteger(plan.minutes) || plan.minutes < 5 || plan.minutes > 30) errors.push(`${id}: minutes should be 5-30, got ${plan.minutes}`);

  const seen = new Set();
  for (const group of plan.rapid || []) {
    if (!RAPID_SET.has(group.head)) errors.push(`${id}: Rapid Review heading "${group.head}" is not in RAPID_HEADS`);
    for (const ref of group.refs || []) {
      if (!refOk(lecture, ref, `${id} rapid/${group.head}`)) continue;
      const key = ref.join(":");
      if (seen.has(key)) warn.push(`${id}: ${key} appears twice in Rapid Review`);
      seen.add(key);
    }
  }
  if (!seen.size) errors.push(`${id}: Rapid Review is empty`);

  for (const ref of plan.compare || []) refOk(lecture, ref, `${id} compare`);
  if (!(plan.compare || []).length) errors.push(`${id}: no drug comparison`);

  for (const t of plan.traps || []) {
    if (!TAG_SET.has(t.tag)) errors.push(`${id}: trap tag "${t.tag}" is not in TRAP_TAGS`);
    for (const k of Object.keys(t)) if (k !== "ref" && k !== "tag") errors.push(`${id}: trap has unexpected key "${k}"`);
    refOk(lecture, t.ref, `${id} trap`);
  }
  if ((plan.traps || []).length < 3) warn.push(`${id}: only ${(plan.traps || []).length} exam traps`);

  // Comparison blocks should really be comparisons.
  for (const ref of plan.compare || []) {
    const b = lecture.sections.find((s) => s.id === ref[0])?.blocks?.[ref[1]];
    if (b && !["compare", "table"].includes(b.type)) warn.push(`${id}: comparison ${ref.join(":")} is a "${b.type}", not a table or compare block`);
  }

  if (!Number.isInteger(plan.recall) || plan.recall < 5) errors.push(`${id}: recall should be a count of at least 5`);
  else if (plan.recall > lecture.flashcards.length) errors.push(`${id}: recall ${plan.recall} > ${lecture.flashcards.length} flashcards`);

  for (const [field, min, max] of [["mcq", MIN_MCQ, MAX_MCQ], ["sprintMcq", MIN_MCQ, MAX_MCQ]]) {
    const list = plan[field] || [];
    if (list.length < min || list.length > max) errors.push(`${id}: ${field} should hold ${min}-${max} questions, got ${list.length}`);
    if (new Set(list).size !== list.length) errors.push(`${id}: ${field} repeats a question`);
    for (const i of list) if (!Number.isInteger(i) || i < 0 || i >= lecture.mcqs.length) errors.push(`${id}: ${field} index ${i} out of range (${lecture.mcqs.length} MCQs)`);
  }
  const overlap = (plan.mcq || []).filter((i) => (plan.sprintMcq || []).includes(i));
  if (overlap.length) errors.push(`${id}: Final Sprint repeats quick-test questions ${overlap.join(", ")}`);

  // Every question used must be answerable and explained — the brief requires an explanation
  // for each, and four options with exactly one correct answer.
  for (const i of [...(plan.mcq || []), ...(plan.sprintMcq || [])]) {
    const m = lecture.mcqs[i];
    if (!m) continue;
    if (m.options.length !== 4) errors.push(`${id} mcq ${i}: ${m.options.length} options, expected 4`);
    // Feedback can come either as one explanation or as a reason per option (`why`, which the
    // Quiz renders beside each choice). Some lecture explanations are only a slide citation,
    // so a short one counts only when per-option reasons back it up.
    const why = m.why || lecture.mcqWhy?.[i];
    const reasoned = Array.isArray(why) && why.length === m.options.length && why.every((w) => typeof w === "string" && w.trim());
    if (!reasoned && (!m.explanation || m.explanation.length < 25)) errors.push(`${id} mcq ${i}: no usable feedback (explanation "${m.explanation || ""}" and no per-option reasons)`);
  }

  // The survival view must actually build, and every part must have something in it.
  const s = survivalFor(id);
  if (!s) {
    errors.push(`${id}: survivalFor() returned nothing`);
    continue;
  }
  for (const [part, n] of [["rapid", s.rapid.length], ["mustKnow", s.mustKnow.length], ["compare", s.compare.length], ["traps", s.traps.length], ["recall", s.recall.length], ["mcq", s.mcq.length], ["sprintMcq", s.sprintMcq.length]])
    if (!n) errors.push(`${id}: "${part}" resolved to nothing`);

  const words = s.rapid.reduce((n, g) => n + g.items.reduce((m, it) => m + stripMarkup(JSON.stringify(it.block)).split(/\s+/).length, 0), 0);
  if (words > 1400) warn.push(`${id}: Rapid Review is ~${words} words — long for a ${plan.minutes} min pass`);
}

const missing = lectures.filter((l) => !survivalPlans[l.id]);
for (const l of missing) warn.push(`${l.id}: no survival plan yet`);

/* ---------- the subject index, its files, and whether they are still in sync ---------- */

const { subjects } = await import(pathToFileURL(join(root, "survival-mode/index.js")).href);
const seenSlug = new Set();
const seenPath = new Set();

for (const sub of subjects) {
  for (const field of ["slug", "title", "path"]) if (!sub[field]) errors.push(`survival-mode/index.js: a subject is missing "${field}"`);
  if (seenSlug.has(sub.slug)) errors.push(`survival-mode/index.js: duplicate slug "${sub.slug}"`);
  if (seenPath.has(sub.path)) errors.push(`survival-mode/index.js: duplicate path "${sub.path}"`);
  seenSlug.add(sub.slug);
  seenPath.add(sub.path);
  if (!sub.path.endsWith(".md")) errors.push(`${sub.slug}: path "${sub.path}" is not a .md file`);
  if (sub.lectureId && !lectureById[sub.lectureId]) errors.push(`${sub.slug}: no lecture "${sub.lectureId}"`);

  const abs = join(root, "survival-mode", sub.path);
  if (!existsSync(abs)) {
    errors.push(`${sub.slug}: survival-mode/${sub.path} does not exist — run npm run build:survival`);
    continue;
  }
  const md = readFileSync(abs, "utf8");
  if (!md.startsWith("# ")) errors.push(`${sub.slug}: summary does not open with a "# " title`);
  // A markdown table whose rows do not match its header silently drops cells when rendered.
  const lines = md.split("\n");
  for (let i = 0; i < lines.length; i++) {
    if (!lines[i].startsWith("|") || !/^\|[\s:|-]*-[\s:|-]*\|?$/.test(lines[i + 1] || "")) continue;
    const width = lines[i].split(/(?<!\\)\|/).length;
    for (let j = i + 2; j < lines.length && lines[j].startsWith("|"); j++)
      if (lines[j].split(/(?<!\\)\|/).length !== width) errors.push(`${sub.slug}: table row ${j + 1} has a different width from its header`);
  }
}

// Every markdown file on disk should be registered, or it is dead weight nobody can reach.
for (const file of readdirSync(join(root, "survival-mode"), { recursive: true, withFileTypes: true })) {
  if (!file.name.endsWith(".md")) continue;
  const rel = join(file.parentPath || file.path, file.name).slice(join(root, "survival-mode").length + 1).split("\\").join("/");
  if (!seenPath.has(rel)) warn.push(`survival-mode/${rel} is not listed in survival-mode/index.js`);
}

for (const l of lectures) if (survivalPlans[l.id] && !subjects.some((sub) => sub.lectureId === l.id)) warn.push(`${l.id}: has a plan but no subject in survival-mode/index.js`);

if (process.argv.includes("--report")) {
  for (const [id, plan] of Object.entries(survivalPlans)) {
    const s = survivalFor(id);
    const refs = s.rapid.reduce((n, g) => n + g.items.length, 0) + s.compare.length + s.traps.length;
    console.log(
      `${id.padEnd(16)} ${String(plan.minutes).padStart(2)}min  refs=${String(refs).padStart(3)}  rapid=${String(s.rapid.length).padStart(2)}grp  compare=${s.compare.length}  traps=${s.traps.length}  recall=${s.recall.length}/${s.recallTotal}  mcq=${s.mcq.length}+${s.sprintMcq.length}`,
    );
  }
}

for (const w of warn) console.warn("warn:", w);
for (const e of errors) console.error("error:", e);
const planned = Object.keys(survivalPlans).length;
const refs = Object.keys(survivalPlans).reduce((n, id) => {
  const s = survivalFor(id);
  return n + s.rapid.reduce((m, g) => m + g.items.length, 0) + s.compare.length + s.traps.length;
}, 0);
console.log(
  `survival: ${planned}/${lectures.length} lectures · ${refs} lecture references · ${subjects.length} subjects · ${errors.length} errors · ${warn.length} warnings`,
);
process.exit(errors.length ? 1 : 0);
