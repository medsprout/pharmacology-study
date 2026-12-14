import { Inline } from "../ui.jsx";
import { leadingLabel } from "./select.js";
import { Protocol } from "./Structures.jsx";

const num = (i) => String(i + 1).padStart(2, "0");

/* ---------- Lists ---------- */

function Compact({ b }) {
  if (b.ordered) return <Numbered b={b} />;
  return (
    <ul className="dash-list space-y-1.5" role="list">
      {b.items.map((it, i) => (
        <li key={i}>
          <Inline text={it} />
        </li>
      ))}
    </ul>
  );
}

/** Long statements: each gets its own ruled line so they don't run together. */
function Spaced({ b }) {
  const Tag = b.ordered ? "ol" : "ul";
  return (
    <Tag className="divide-y divide-base-content/8 border-y border-base-content/8" role="list">
      {b.items.map((it, i) => (
        <li key={i} className="flex gap-3 py-2.5">
          {b.ordered ? (
            <span className="w-5 shrink-0 pt-px text-[0.85rem] font-semibold text-faint tabular-nums">{i + 1}</span>
          ) : (
            <span className="mt-[0.8em] h-px w-2 shrink-0 bg-base-content/45" aria-hidden="true" />
          )}
          <span>
            <Inline text={it} />
          </span>
        </li>
      ))}
    </Tag>
  );
}

function Numbered({ b }) {
  return (
    <ol className="space-y-1.5" role="list">
      {b.items.map((it, i) => (
        <li key={i} className="grid grid-cols-[1.6rem_1fr]">
          <span className="pt-px text-[0.85rem] font-semibold text-faint tabular-nums">{i + 1}.</span>
          <span>
            <Inline text={it} />
          </span>
        </li>
      ))}
    </ol>
  );
}

/** Short parallel items (indications, causes) flow into columns. */
export function Columns({ items, ordered }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag className={`grid gap-x-8 gap-y-1.5 sm:grid-cols-2 ${items.length > 4 ? "lg:grid-cols-3" : ""} ${ordered ? "" : "dash-list"}`} role="list">
      {items.map((it, i) => (
        <li key={i} className={ordered ? "grid grid-cols-[1.4rem_1fr]" : ""}>
          {ordered && <span className="pt-px text-[0.85rem] font-semibold text-faint tabular-nums">{i + 1}.</span>}
          <span>
            <Inline text={it} />
          </span>
        </li>
      ))}
    </Tag>
  );
}

/** Every item is "**Term:** explanation" → a definition list with a term column. */
function DefinitionList({ b }) {
  return (
    <dl className="border-t border-base-content/8">
      {b.items.map((it, i) => {
        const { label, rest } = leadingLabel(it);
        return (
          <div key={i} className="grid gap-x-6 gap-y-0.5 border-b border-base-content/8 py-2.5 sm:grid-cols-[minmax(9rem,13rem)_1fr]">
            <dt className="font-semibold leading-snug">
              {b.ordered && <span className="mr-1.5 text-faint tabular-nums">{i + 1}.</span>}
              <Inline text={label} />
            </dt>
            <dd className="leading-relaxed text-base-content/88">
              <Inline text={rest} />
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

/** Learning objectives: a numbered brief at the start of a lecture. */
function Objectives({ b }) {
  return (
    <ol className="grid gap-x-10 gap-y-4 sm:grid-cols-2" role="list">
      {b.items.map((it, i) => (
        <li key={i} className="grid grid-cols-[2.4rem_1fr] border-t border-base-content/12 pt-3">
          <span className="font-serif text-[1.35rem] leading-none text-faint tabular-nums">{num(i)}</span>
          <span className="leading-snug">
            <Inline text={it} />
          </span>
        </li>
      ))}
    </ol>
  );
}

export function ListBlock({ b, layout }) {
  switch (layout.name) {
    case "objectives":
      return <Objectives b={b} />;
    case "definitions":
      return <DefinitionList b={b} />;
    case "protocol":
      return <Protocol steps={b.items} />;
    case "columns":
      return <Columns items={b.items} ordered={b.ordered} />;
    case "spaced":
      return <Spaced b={b} />;
    case "numbered":
      return <Numbered b={b} />;
    default:
      return <Compact b={b} />;
  }
}

/* ---------- Former "chips": what the items are decides the layout ---------- */

/** Clinical findings or adverse effects: a scannable grid, like an examination sheet. */
function Findings({ items, adverse }) {
  return (
    <ul className="grid grid-cols-2 gap-x-6 border-t border-base-content/10 sm:grid-cols-3" role="list" aria-label={adverse ? "Adverse effects" : "Clinical findings"}>
      {items.map((it, i) => (
        <li key={i} className="flex gap-2.5 border-b border-base-content/8 py-2 text-[0.97rem] leading-snug">
          <span className={`mt-[0.5em] size-[6px] shrink-0 rounded-full ${adverse ? "bg-warning/80" : "bg-base-content/45"}`} aria-hidden="true" />
          <span>
            <Inline text={it} />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Members of a drug class, set inline like a formulary entry. */
function Roster({ items }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-y border-base-content/8 py-2.5">
      <span className="kicker">Agents</span>
      <ul className="flex flex-wrap items-baseline gap-y-1" role="list">
        {items.map((it, i) => (
          <li key={i} className="font-semibold tracking-[-0.005em]">
            <Inline text={it} />
            {i < items.length - 1 && (
              <span className="mx-2.5 font-normal text-faint" aria-hidden="true">
                ·
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ChipsBlock({ b, layout }) {
  if (layout.name === "findings") return <Findings items={b.items} adverse={layout.variant === "adverse"} />;
  if (layout.name === "roster") return <Roster items={b.items} />;
  return <Columns items={b.items} />;
}
