/**
 * Generate survival-mode/<subject>/*.md from the lectures.
 *
 * Every line these files contain is the lecture's own wording, pulled through the same
 * `[sectionId, blockIndex]` references the survival plans have always used. Nothing here
 * writes medicine: this script only reformats blocks the lectures already hold, so a summary
 * can never drift away from its lecture by accident.
 *
 * Run it after editing a lecture or a plan:  npm run build:survival
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const load = (p) => import(pathToFileURL(join(root, p)).href);

const { survivalFor, TRAP_TAGS } = await load("src/data/survival/index.js");
const { subjects } = await load("survival-mode/index.js");

/* ---------- block -> markdown ---------- */

const cell = (s) => String(s ?? "").replace(/\|/g, "\\|").replace(/\n+/g, " ").trim();
const line = (s) => String(s ?? "").replace(/\s+/g, " ").trim();

// A block the lecture marked `src: "extra"` came from standard references rather than the
// slides. The full notes label that; the summaries must keep the distinction.
const EXTRA = "*Beyond the slides.*";

const TONE_ALERT = { info: "NOTE", success: "TIP", warning: "WARNING", error: "CAUTION", primary: "NOTE" };

function blockToMd(b) {
  const out = [];
  if (b.src === "extra") out.push(EXTRA);

  switch (b.type) {
    case "p":
      out.push(line(b.text));
      break;

    case "chips":
      out.push(b.items.map(line).join(" · "));
      break;

    case "list": {
      const items = b.items.map((it, i) => `${b.ordered ? `${i + 1}.` : "-"} ${line(it)}`);
      out.push(items.join("\n"));
      break;
    }

    case "table": {
      if (b.caption) out.push(`**${line(b.caption)}**`);
      const head = `| ${b.headers.map(cell).join(" | ")} |`;
      const rule = `| ${b.headers.map(() => "---").join(" | ")} |`;
      const rows = b.rows.map((r) => `| ${r.map(cell).join(" | ")} |`);
      out.push([head, rule, ...rows].join("\n"));
      break;
    }

    case "callout": {
      const alert = TONE_ALERT[b.tone] || "NOTE";
      const body = [`> [!${alert}]`];
      if (b.title) body.push(`> **${line(b.title)}**`);
      if (b.text) body.push(`> ${line(b.text)}`);
      out.push(body.join("\n"));
      break;
    }

    case "flow": {
      if (b.title) out.push(`**${line(b.title)}**`);
      out.push(b.steps.map((s, i) => `${i + 1}. ${line(s)}`).join("\n"));
      break;
    }

    case "compare": {
      // Side-by-side columns become one labelled group each: the items of two columns do not
      // line up row for row, so forcing them into a table would imply pairings that are not there.
      for (const col of b.columns) {
        out.push(`**${line(col.title)}**`);
        out.push(col.items.map((it) => `- ${line(it)}`).join("\n"));
      }
      break;
    }

    default:
      throw new Error(`no markdown rule for block type "${b.type}"`);
  }
  return out.join("\n\n");
}

const blocks = (items) => items.map((it) => blockToMd(it.block)).join("\n\n");

/* ---------- subject -> file ---------- */

function summaryMd(subject, data) {
  const { lecture } = data;
  const md = [];

  md.push(`# ${subject.title}`);
  md.push(`*${lecture.lecturer} · about ${data.minutes} minutes to revise*`);

  if (data.mustKnow.length) {
    md.push("## Must-know facts");
    md.push("*If you read nothing else, read these.*");
    md.push(data.mustKnow.map((f, i) => `${i + 1}. ${line(f)}`).join("\n"));
  }

  if (data.rapid.length) {
    md.push("## Rapid review");
    for (const g of data.rapid) {
      md.push(`### ${g.head}`);
      md.push(blocks(g.items));
    }
  }

  if (data.compare.length) {
    md.push("## Drug comparisons");
    md.push(blocks(data.compare));
  }

  if (data.traps.length) {
    md.push("## Exam traps");
    for (const t of data.traps) {
      const tag = TRAP_TAGS[t.tag];
      md.push(`### ${tag.label}`);
      md.push(`*${tag.detail}*`);
      md.push(blockToMd(t.block));
    }
  }

  return `${md.join("\n\n").replace(/\n{3,}/g, "\n\n")}\n`;
}

/* ---------- write ---------- */

let files = 0;
let bytes = 0;
const report = [];

for (const s of subjects) {
  const data = survivalFor(s.lectureId);
  if (!data) throw new Error(`${s.path}: no survival plan for lecture "${s.lectureId}"`);
  const md = summaryMd(s, data);
  const abs = join(root, "survival-mode", s.path);
  mkdirSync(dirname(abs), { recursive: true });

  let before = null;
  try {
    before = readFileSync(abs, "utf8");
  } catch {
    /* new file */
  }
  if (before !== md) writeFileSync(abs, md, "utf8");

  files += 1;
  bytes += Buffer.byteLength(md);
  const words = md.split(/\s+/).filter(Boolean).length;
  report.push(`${s.path.padEnd(28)} ${String(words).padStart(5)} words  ${before === md ? "unchanged" : before === null ? "created" : "updated"}`);
}

if (process.argv.includes("--report")) report.forEach((r) => console.log(r));
console.log(`survival-mode: ${files} files · ${(bytes / 1024).toFixed(1)} kB of markdown, generated from the lectures`);
