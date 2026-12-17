/**
 * The Markdown subset used by the Survival Mode summaries.
 *
 * Deliberately not a general-purpose parser and not a dependency: the summaries are generated
 * by scripts/build-survival-md.mjs, so exactly one dialect ever reaches here — headings,
 * paragraphs, bullet and numbered lists, GitHub tables, GitHub alerts, and `**bold**`,
 * `*italic*` and `\`code\`` inline. Anything else falls through as plain text rather than
 * being guessed at.
 */

export const slugify = (s) =>
  String(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const splitRow = (line) =>
  line
    .trim()
    .replace(/^\||\|$/g, "")
    .split(/(?<!\\)\|/)
    .map((c) => c.replace(/\\\|/g, "|").trim());

const isDivider = (line) => /^\|?[\s:-]*-[-\s|:]*\|?$/.test(line) && line.includes("-");

/** Markdown text -> a flat list of block descriptors. */
export function parseMarkdown(src) {
  const lines = String(src || "").replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i += 1;
      continue;
    }

    const heading = line.match(/^(#{1,4})\s+(.*)$/);
    if (heading) {
      out.push({ type: "h", level: heading[1].length, text: heading[2].trim() });
      i += 1;
      continue;
    }

    // > [!WARNING] / > **Title** / > body
    if (line.startsWith(">")) {
      const body = [];
      let kind = "NOTE";
      while (i < lines.length && lines[i].startsWith(">")) {
        const t = lines[i].replace(/^>\s?/, "");
        const tag = t.match(/^\[!(\w+)\]\s*$/);
        if (tag) kind = tag[1].toUpperCase();
        else if (t.trim()) body.push(t.trim());
        i += 1;
      }
      const title = body[0]?.startsWith("**") && body[0].endsWith("**") ? body.shift().slice(2, -2) : null;
      out.push({ type: "alert", kind, title, body });
      continue;
    }

    // | a | b |
    if (line.trim().startsWith("|") && isDivider(lines[i + 1] || "")) {
      const headers = splitRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(splitRow(lines[i]));
        i += 1;
      }
      out.push({ type: "table", headers, rows });
      continue;
    }

    const bullet = line.match(/^\s*[-*]\s+(.*)$/);
    const number = line.match(/^\s*(\d+)\.\s+(.*)$/);
    if (bullet || number) {
      const ordered = Boolean(number);
      const items = [];
      while (i < lines.length) {
        const m = ordered ? lines[i].match(/^\s*\d+\.\s+(.*)$/) : lines[i].match(/^\s*[-*]\s+(.*)$/);
        if (!m) break;
        items.push(m[1].trim());
        i += 1;
      }
      out.push({ type: "list", ordered, items });
      continue;
    }

    // Plain paragraph: gather until a blank line.
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^[>#]|^\s*[-*]\s|^\s*\d+\.\s/.test(lines[i]) && !lines[i].trim().startsWith("|")) {
      para.push(lines[i].trim());
      i += 1;
    }
    if (para.length) out.push({ type: "p", text: para.join(" ") });
  }

  return out;
}
