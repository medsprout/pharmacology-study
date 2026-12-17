import { Fragment, useMemo } from "react";
import { parseMarkdown, slugify } from "../../lib/markdown.js";

/**
 * Renders the parsed Survival Mode summaries (see src/lib/markdown.js for the subset).
 *
 * Tables stack into a definition list below `sm` so a phone never scrolls sideways.
 */

const ALERT = {
  NOTE: "border-info/40 bg-info/8",
  TIP: "border-success/40 bg-success/8",
  WARNING: "border-warning/45 bg-warning/10",
  CAUTION: "border-error/45 bg-error/10",
  IMPORTANT: "border-primary/40 bg-primary/8",
};

/* ---------- inline ---------- */

// **bold**, *italic*, `code`, [[glossary term]]. Split on all four at once so nesting order cannot matter.
const INLINE = /(\*\*[^*]+\*\*|\[\[[^\]]+\]\]|\*[^*]+\*|`[^`]+`)/g;

function Inline({ text }) {
  if (!text) return null;
  const parts = String(text).split(INLINE);
  return parts.map((p, i) => {
    if (!p) return null;
    if (p.startsWith("**") && p.endsWith("**")) return <strong key={i}>{p.slice(2, -2)}</strong>;
    if (p.startsWith("[[") && p.endsWith("]]")) return <span key={i} className="font-medium">{p.slice(2, -2)}</span>;
    if (p.startsWith("`") && p.endsWith("`")) return <code key={i}>{p.slice(1, -1)}</code>;
    if (p.startsWith("*") && p.endsWith("*")) return <em key={i}>{p.slice(1, -1)}</em>;
    return <Fragment key={i}>{p}</Fragment>;
  });
}

/* ---------- render ---------- */

function Table({ headers, rows }) {
  return (
    <div className="my-5">
      {/* The overflow guard only ever bites on a table too wide to wrap; phones get the
          stacked list below instead, so nothing important hides off the right edge. */}
      <div className="hidden overflow-x-auto sm:block">
        <table className="ed-table">
        <thead>
          <tr>
            {headers.map((h, j) => (
              <th key={j} scope="col">
                <Inline text={h} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) =>
                j === 0 ? (
                  <th key={j} scope="row">
                    <Inline text={c} />
                  </th>
                ) : (
                  <td key={j}>{c ? <Inline text={c} /> : <span className="text-faint">–</span>}</td>
                ),
              )}
            </tr>
          ))}
          </tbody>
        </table>
      </div>

      {/* Below sm the same rows read as blocks, so nothing scrolls sideways. */}
      <dl className="border-y border-base-content/20 sm:hidden">
        {rows.map((r, i) => (
          <div key={i} className="border-b border-base-content/10 py-3 last:border-b-0">
            <dt className="mb-1.5 font-semibold">
              <Inline text={r[0]} />
            </dt>
            {r.slice(1).map((c, j) => (
              <dd key={j} className="mt-1.5 text-[0.93rem] leading-snug">
                <span className="kicker block">{headers[j + 1]}</span>
                {c ? <Inline text={c} /> : <span className="text-faint">–</span>}
              </dd>
            ))}
          </div>
        ))}
      </dl>
    </div>
  );
}

function Block({ b }) {
  switch (b.type) {
    case "h":
      if (b.level <= 2)
        return (
          <h2 id={slugify(b.text)} className="h-section mt-11 mb-4 scroll-mt-24 border-t border-base-content/10 pt-7 first:mt-0 first:border-0 first:pt-0">
            {b.text}
          </h2>
        );
      return (
        <h3 id={slugify(b.text)} className="mt-7 mb-3 scroll-mt-24 text-[0.78rem] font-bold tracking-[0.08em] text-primary uppercase">
          {b.text}
        </h3>
      );

    case "p":
      return (
        <p className="my-3.5 leading-relaxed">
          <Inline text={b.text} />
        </p>
      );

    case "list": {
      const List = b.ordered ? "ol" : "ul";
      return (
        <List className={`my-4 space-y-2 ${b.ordered ? "ml-5 list-decimal" : "dash-list"}`} role="list">
          {b.items.map((it, i) => (
            <li key={i} className="leading-relaxed">
              <Inline text={it} />
            </li>
          ))}
        </List>
      );
    }

    case "table":
      return <Table headers={b.headers} rows={b.rows} />;

    case "alert":
      return (
        <aside className={`my-5 rounded-2xl border-l-4 px-4 py-3.5 ${ALERT[b.kind] || ALERT.NOTE}`}>
          {b.title && <p className="font-semibold">{b.title}</p>}
          {b.body.map((t, i) => (
            <p key={i} className={`leading-relaxed ${b.title || i ? "mt-1" : ""}`}>
              <Inline text={t} />
            </p>
          ))}
        </aside>
      );

    default:
      return null;
  }
}

export default function Markdown({ source, className = "", skipTitle = false, skipMustKnow = false }) {
  const blocks = useMemo(() => {
    const all = parseMarkdown(source);
    let rest = all;
    if (skipTitle && rest[0]?.type === "h" && rest[0].level === 1) {
      rest = rest.slice(1);
      if (rest[0]?.type === "p" && /^\*.*\*$/.test(rest[0].text)) rest = rest.slice(1);
    }
    if (skipMustKnow && rest[0]?.type === "h" && /must-know facts/i.test(rest[0].text)) {
      let cut = 1;
      while (cut < rest.length && !(rest[cut].type === "h" && rest[cut].level <= 2)) cut++;
      rest = rest.slice(cut);
    }
    return rest;
  }, [source, skipTitle, skipMustKnow]);
  return (
    <div className={className} dir="ltr">
      {blocks.map((b, i) => (
        <Block key={i} b={b} />
      ))}
    </div>
  );
}
