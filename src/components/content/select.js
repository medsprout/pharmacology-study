/*
 * Content-aware layout selection.
 *
 * Every lecture block is plain data (paragraph, list, table, flow…). This
 * module decides HOW it is presented by reading what it teaches: table
 * headers, the shape of a list, the heading it sits under, the section it
 * belongs to. Rules are deterministic, so the same kind of content always
 * gets the same presentation. A block can force a layout with `as`.
 *
 *   drug classes         → taxonomy columns, grouped tables, rosters
 *   mechanisms           → connected chains (with branches)
 *   pathophysiology      → cascades: stage → what happens
 *   ordered processes    → pathways / timelines
 *   clinical features    → findings grids
 *   drug comparisons     → side-by-side matrices, profiles, pillars
 *   warnings             → quiet clinical alerts
 *   definitions          → editorial typography, no container
 */

const strip = (s = "") => s.replace(/\*\*|\[\[|\]\]/g, "");
const len = (s) => strip(s).length;

/** "**Label:** rest" or "**Label**: rest" → { label, rest } */
export function leadingLabel(text = "") {
  const m = text.match(/^\*\*([^*]+?):\*\*\s*(.*)$/s) || text.match(/^\*\*([^*]+?)\*\*:\s*(.*)$/s);
  return m ? { label: m[1], rest: m[2] } : null;
}

/** "Label: rest" in plain text (flow steps) → { label, rest } when the label is short. */
export function plainLabel(text = "") {
  const m = text.match(/^([^:→·]{2,40}):\s+(.*)$/s);
  return m ? { label: m[1], rest: m[2] } : null;
}

/** Split on separator characters only outside parentheses and **bold**. */
export function splitTop(text, sep = /[;,]/) {
  const out = [];
  let depth = 0;
  let bold = false;
  let cur = "";
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === "*" && text[i + 1] === "*") {
      bold = !bold;
      cur += "**";
      i++;
      continue;
    }
    if (ch === "(") depth++;
    if (ch === ")") depth = Math.max(0, depth - 1);
    if (depth === 0 && !bold && sep.test(ch)) {
      if (cur.trim()) out.push(cur.trim());
      cur = "";
    } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim().replace(/\.$/, ""));
  return out;
}

const DRUG_NAME = /(am|ine|ide|one|ole|il|an|ol|acid|mab|pril|sartan|zine|pine|lam|cin|azole|ate)$/i;
function looksLikeDrugNames(items) {
  const hits = items.filter((i) => {
    const t = strip(i).trim();
    return t.split(/\s+/).length <= 3 && /^[A-Z]/.test(t) && DRUG_NAME.test(t);
  });
  return hits.length / items.length >= 0.8;
}

export function isNumeric(v = "") {
  const t = strip(v).trim();
  return t.length > 0 && t.length <= 14 && /^[≈~<>≤≥±+\-–]*\s*[+-]?\d[\d.,\s–%-]*\s*(mg|mL|g|min|h|bpm|%)?$/i.test(t);
}

const SEQUENCE_HEAD = /^(phase|stage|step|onset)$/i;

function tableLayout(b, ctx) {
  const { headers, rows } = b;
  const cols = headers.length;
  const cells = rows.flat();
  const empties = cells.filter((c) => !c).length;
  const maxCell = Math.max(...cells.map(len));
  const body = rows.flatMap((r) => r.slice(1));
  const avgBody = body.reduce((n, c) => n + len(c), 0) / Math.max(1, body.length);
  const first = headers[0].trim();
  const groups = new Set(rows.map((r) => r[0])).size;

  // Graded severity (mild → severe): show escalation, not just columns.
  if (headers.some((h) => /\b(mild|moderate|severe)\b/i.test(h))) return "severity";

  // Unlabelled first column = attributes compared across 2-4 entities.
  if ((!first || /^feature$/i.test(first)) && cols <= 4) return "matrix";

  // Every header is a category and cells are its members (ragged columns).
  if (first && empties > 0 && maxCell <= 50) return "taxonomy";

  // A class column that repeats: group the drugs under their class.
  if (cols >= 3 && /^class$/i.test(first) && groups <= rows.length / 2) return "grouped";

  // Ordered processes: phases, stages, steps, onset timelines.
  // Side by side only while each stage stays readable in a narrow column.
  if (SEQUENCE_HEAD.test(first)) return rows.length * (cols - 1) <= 8 && maxCell <= 70 ? "pathway" : "timeline";

  // Effect sizes: a measure and a number.
  if (cols === 2 && rows.filter((r) => isNumeric(r[1])).length >= rows.length / 2) return "stats";

  // Numbered pillars of therapy → side-by-side columns.
  if (cols >= 4 && rows.length <= 5 && rows.every((r) => /^\d+\.\s/.test(r[0]))) return "pillars";

  // Drug-by-drug descriptions → monograph-style profiles.
  if (cols >= 3 && /^(drug|drug\(s\)|target)$/i.test(first) && avgBody > 28) return "profiles";

  // Two columns = term + explanation.
  if (cols === 2) {
    if (/adverse|toxicity|side effect/i.test(`${headers.join(" ")} ${ctx.heading}`)) return "definitions:adverse";
    if (/^system$/i.test(first)) return "definitions:system";
    return "definitions";
  }

  return "reference";
}

function listLayout(b, ctx) {
  const n = b.items.length;
  const labelled = b.items.filter((i) => leadingLabel(i)).length;
  const maxLen = Math.max(...b.items.map(len));
  if (ctx.index === 0 && /objectives|outcomes/i.test(ctx.section.id)) return "objectives";
  if (labelled === n) return "definitions";
  if (b.ordered && /treat|manag|step|approach/i.test(ctx.heading)) return "protocol";
  if (n >= 3 && maxLen <= 60) return "columns";
  if (b.ordered) return "numbered";
  return maxLen > 120 ? "spaced" : "compact";
}

function chipsLayout(b, ctx) {
  const where = `${ctx.section.title} ${ctx.heading}`;
  if (b.tone === "warning" || /adverse|side effect/i.test(ctx.heading)) return "findings:adverse";
  if (looksLikeDrugNames(b.items)) return "roster";
  if (b.items.length >= 4 && /symptom|presentation|clinical|feature|sign|overview/i.test(where)) return "findings";
  return "enumerated";
}

function calloutLayout(b) {
  const t = b.title || "";
  if (/definition/i.test(t)) return "definition";
  if (b.tone === "error") return "alert";
  if (b.tone === "warning") return "caution";
  if (/exam|remember|key|core|takeaway|rule/i.test(t)) return "keypoint";
  if (/how to use/i.test(t)) return "hint";
  return "aside";
}

function flowLayout(b) {
  const t = b.title || "";
  if (/patho|develops/i.test(t)) return "cascade";
  if (/algorithm|manag|path|treatment|protocol/i.test(t)) return "protocol";
  return "chain";
}

function compareLayout(b) {
  const titles = b.columns.map((c) => c.title.toLowerCase());
  if (titles.some((t) => /pre.?synaptic/.test(t)) && titles.some((t) => /post.?synaptic/.test(t))) return "layers";
  return "split";
}

function paragraphLayout(b, ctx) {
  const lab = leadingLabel(b.text);
  if (lab) {
    const semi = splitTop(lab.rest, /;/);
    const comma = splitTop(lab.rest, /,/);
    if (/risk factor|causes|suspect|features|signs|symptoms|complications/i.test(lab.label)) {
      if (semi.length >= 3 || (comma.length >= 4 && comma.every((p) => len(p) < 70))) return "findings";
    }
    return "runin";
  }
  if (ctx.index === 0 && len(b.text) > 90) return "lead";
  return "prose";
}

/** Layouts that read as running text keep a comfortable measure; structures use the full column. */
const TEXT_WIDTH = new Set([
  "p:lead",
  "p:prose",
  "p:runin",
  "h",
  "list:compact",
  "list:spaced",
  "list:numbered",
  "list:definitions",
  "callout:definition",
  "callout:aside",
  "callout:keypoint",
  "callout:hint",
  "callout:alert",
  "callout:caution",
  "chips:roster",
  "case",
]);

export function chooseLayout(b, ctx) {
  let layout = "";
  if (b.as) layout = b.as;
  else if (b.type === "p") layout = paragraphLayout(b, ctx);
  else if (b.type === "list") layout = listLayout(b, ctx);
  else if (b.type === "chips") layout = chipsLayout(b, ctx);
  else if (b.type === "table") layout = tableLayout(b, ctx);
  else if (b.type === "callout") layout = calloutLayout(b);
  else if (b.type === "flow") layout = flowLayout(b);
  else if (b.type === "compare") layout = compareLayout(b);
  const [name = "", variant = ""] = layout.split(":");
  const key = name ? `${b.type}:${name}` : b.type;
  return { name, variant, key, width: TEXT_WIDTH.has(key) ? "text" : "wide" };
}

/** Context for every block in a list: nearest heading, position, section. */
export function blockContexts(blocks, section, heading = "") {
  let h = heading;
  return blocks.map((b, index) => {
    if (b.type === "h") h = b.text;
    return { section, index, heading: b.type === "h" ? "" : h, prev: blocks[index - 1] };
  });
}

const NUMBERED_TABLES = new Set(["reference", "matrix", "taxonomy", "grouped", "severity", "profiles", "pillars"]);

/** Number figures (diagrams, charts) and reference tables through a lecture, textbook style. */
export function numberLecture(lecture) {
  const map = new Map();
  let fig = 0;
  let tab = 0;
  for (const s of lecture.sections) {
    const ctxs = blockContexts(s.blocks, s);
    s.blocks.forEach((b, i) => {
      if (b.type === "diagram" || b.type === "bars") map.set(b, `Figure ${++fig}`);
      else if (b.type === "table" && NUMBERED_TABLES.has(chooseLayout(b, ctxs[i]).name)) map.set(b, `Table ${++tab}`);
    });
  }
  return map;
}
