import { CircleAlert, Info, Lightbulb, TriangleAlert } from "lucide-react";
import { Inline } from "../ui.jsx";
import { leadingLabel, splitTop } from "./select.js";

/* ---------- Running text ---------- */

export function Heading({ b }) {
  return (
    <h3 className="pt-3">
      <Inline text={b.text} />
    </h3>
  );
}

/** Opening paragraph of a section: set larger, in the serif reading face. */
export function Lead({ b }) {
  return (
    <p className="font-serif text-[1.2rem] leading-[1.62] text-base-content/90">
      <Inline text={b.text} />
    </p>
  );
}

export function Prose({ b }) {
  return (
    <p>
      <Inline text={b.text} />
    </p>
  );
}

/** "**Goals:** …" → an editorial run-in head instead of bold-colon prose. */
export function RunIn({ b }) {
  const { label, rest } = leadingLabel(b.text);
  return (
    <p>
      <span className="mr-2 text-[0.78em] font-semibold tracking-[0.06em] text-base-content/65 uppercase">{label}</span>
      <Inline text={rest} />
    </p>
  );
}

/** "**Suspect HF with:** a; b; c" → the findings laid out as a checklist grid. */
export function FindingsParagraph({ b }) {
  const { label, rest } = leadingLabel(b.text);
  const semi = splitTop(rest, /;/);
  const items = semi.length >= 3 ? semi : splitTop(rest, /,/);
  return (
    <div>
      <p className="kicker mb-1.5">{label}</p>
      <ul className="grid gap-x-6 border-t hairline sm:grid-cols-2" role="list">
        {items.map((it, i) => (
          <li key={i} className="flex gap-2.5 border-b hairline py-2 text-[0.97rem] leading-snug">
            <span className="mt-[0.55em] size-[5px] shrink-0 rounded-full bg-base-content/40" aria-hidden="true" />
            <span>
              <Inline text={it} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Equations shown as display math, each on its own, worked examples muted. */
export function Formula({ b }) {
  const parts = b.text.split(/\s{3,}/);
  return (
    <div role="math" aria-label={b.text} className="overflow-x-auto border-y hairline py-4">
      <div className="flex min-w-max flex-wrap items-baseline justify-center gap-x-10 gap-y-2 px-2 font-serif text-[1.15rem] tracking-tight">
        {parts.map((p, i) => (
          <span key={i} className={/^e\.g\./i.test(p) ? "text-[0.95rem] text-muted italic" : ""}>
            {p}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- Notes, definitions and alerts ---------- */

/** A definition reads like a dictionary entry: term, then the definition. No box. */
export function Definition({ b }) {
  // "Key definition" is a label; "Balanced anaesthesia" is the term itself.
  const isLabel = /definition/i.test(b.title || "");
  return (
    <dl className="my-1 border-l-2 border-base-content/20 pl-5">
      <dt className={isLabel ? "kicker mb-1" : "font-serif text-[1.13rem] font-semibold tracking-tight"}>{b.title}</dt>
      <dd className="mt-0.5 font-serif text-[1.08rem] leading-[1.62] text-base-content/90">
        <Inline text={b.text} />
      </dd>
    </dl>
  );
}

/** Exam points and key concepts: a marginal note, label on the left, set apart by rules. */
export function KeyPoint({ b }) {
  return (
    <aside className="keyconcept" aria-label={b.title}>
      <p className="flex items-center gap-1.5 text-[0.74rem] font-semibold tracking-[0.06em] text-primary uppercase">
        <Lightbulb size={14} strokeWidth={2.2} aria-hidden="true" />
        {b.title}
      </p>
      <p className="mt-1 text-[1.04rem] leading-relaxed">
        <Inline text={b.text} />
      </p>
    </aside>
  );
}

/** Side remarks: smaller, indented, clearly secondary to the main text. */
export function Aside({ b }) {
  return (
    <aside className="border-l hairline pl-4 text-[0.96rem] leading-relaxed text-base-content/80" aria-label={b.title}>
      {b.title && <p className="kicker mb-0.5">{b.title}</p>}
      <p>
        <Inline text={b.text} />
      </p>
    </aside>
  );
}

export function Hint({ b }) {
  return (
    <p className="flex gap-2 text-[0.9rem] leading-relaxed text-muted">
      <Info size={16} className="mt-[0.2rem] shrink-0" aria-hidden="true" />
      <span>
        <span className="font-medium text-base-content/80">{b.title}. </span>
        <Inline text={b.text} />
      </span>
    </p>
  );
}

const ALERT = {
  alert: { Icon: CircleAlert, rule: "border-error", wash: "bg-error/[0.045]", ink: "text-error", label: "Clinical alert" },
  caution: { Icon: TriangleAlert, rule: "border-warning", wash: "bg-warning/[0.05]", ink: "text-warning", label: "Caution" },
};

/** Safety-critical content: a quiet panel with a coloured rule, never a loud banner. */
export function Alert({ b, kind }) {
  const a = ALERT[kind];
  return (
    <aside role="note" className={`rounded-r-lg border-l-2 py-3 pr-4 pl-4 ${a.rule} ${a.wash}`} aria-label={b.title || a.label}>
      <p className={`mb-1 flex items-center gap-1.5 text-[0.78rem] font-semibold tracking-[0.04em] uppercase ${a.ink}`}>
        <a.Icon size={14} strokeWidth={2.2} aria-hidden="true" />
        {b.title || a.label}
      </p>
      <p className="text-[0.98rem] leading-relaxed">
        <Inline text={b.text} />
      </p>
    </aside>
  );
}
