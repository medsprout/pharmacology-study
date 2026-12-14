import { Fragment } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Inline, TONE } from "../ui.jsx";
import { plainLabel } from "./select.js";

const branchesOf = (s) => (s.includes(" · ") ? s.split(" · ") : null);
const strip = (s = "") => s.replace(/\*\*|\[\[|\]\]/g, "");

/** A diagram node: the one place in the notes where text sits inside a shape. */
function Node({ text, className = "" }) {
  const lab = plainLabel(text);
  return (
    <div className={`rounded-lg border border-base-content/15 bg-base-100/70 px-3.5 py-2.5 text-[0.95rem] leading-snug ${className}`}>
      {lab ? (
        <>
          <span className="block font-semibold">{lab.label}</span>
          <span className="text-base-content/85">
            <Inline text={lab.rest} />
          </span>
        </>
      ) : (
        <Inline text={text} />
      )}
    </div>
  );
}

function Caption({ children }) {
  return children ? <figcaption className="kicker mb-3">{children}</figcaption> : null;
}

/* ---------- Mechanism: connected chain, fanning out where one step has several effects ---------- */

export function Chain({ b }) {
  const steps = b.steps;
  const horizontal = steps.length <= 4 && steps.every((s) => !branchesOf(s) && strip(s).length <= 90);

  if (horizontal) {
    return (
      <figure>
        <Caption>{b.title}</Caption>
        <ol className="flex flex-col items-stretch gap-1.5 lg:flex-row lg:items-stretch" role="list">
          {steps.map((s, i) => (
            <Fragment key={i}>
              <li className="flex-1">
                <Node text={s} className="h-full" />
              </li>
              {i < steps.length - 1 && (
                <li className="chain-arrow lg:px-0.5" aria-hidden="true">
                  <ArrowRight size={16} className="rotate-90 lg:rotate-0" />
                </li>
              )}
            </Fragment>
          ))}
        </ol>
      </figure>
    );
  }

  return (
    <figure>
      <Caption>{b.title}</Caption>
      <ol className="flex flex-col gap-1.5" role="list">
        {steps.map((s, i) => {
          const branches = branchesOf(s);
          return (
            <Fragment key={i}>
              <li>
                {branches ? (
                  <ul className="grid gap-2 border-t border-dashed border-base-content/25 pt-2.5 sm:grid-cols-2 xl:grid-cols-4" role="list">
                    {branches.map((br, j) => (
                      <li key={j}>
                        <Node text={br} className="h-full" />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <Node text={s} className="max-w-2xl" />
                )}
              </li>
              {i < steps.length - 1 && (
                <li className="chain-arrow max-w-2xl" aria-hidden="true">
                  <ArrowDown size={16} />
                </li>
              )}
            </Fragment>
          );
        })}
      </ol>
    </figure>
  );
}

/* ---------- Pathophysiology: stage on a rail → what it causes ---------- */

function splitCause(s) {
  const i = s.indexOf(" → ");
  if (i > 0) return [s.slice(0, i), s.slice(i + 3)];
  const lab = plainLabel(s);
  return lab ? [lab.label, lab.rest] : [s, ""];
}

export function Cascade({ b }) {
  return (
    <figure>
      <Caption>{b.title}</Caption>
      <ol role="list">
        {b.steps.map((s, i) => {
          const [stage, effect] = splitCause(s);
          const last = i === b.steps.length - 1;
          return (
            <li key={i} className="relative grid gap-x-4 pb-4 pl-7 last:pb-0 sm:grid-cols-[minmax(11rem,17rem)_1.25rem_1fr]">
              {!last && <span className="absolute top-3 bottom-0 left-[0.45rem] w-px bg-base-content/20" aria-hidden="true" />}
              <span className="absolute top-[0.45rem] left-[0.2rem] size-[0.55rem] rounded-full border-2 border-base-content/55 bg-base-200" aria-hidden="true" />
              <p className="font-semibold leading-snug">
                <Inline text={stage} />
              </p>
              {effect && (
                <>
                  <ArrowRight size={15} className="mt-1 hidden text-faint sm:block" aria-hidden="true" />
                  <p className="leading-snug text-base-content/85">
                    <span className="sr-only">leads to </span>
                    <Inline text={effect} />
                  </p>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </figure>
  );
}

/* ---------- Management / algorithms: numbered steps, branching outcomes ---------- */

export function Protocol({ steps, title }) {
  return (
    <figure>
      <Caption>{title}</Caption>
      <ol role="list">
        {steps.map((s, i) => {
          const branches = branchesOf(s);
          const last = i === steps.length - 1;
          return (
            <li key={i} className="relative grid grid-cols-[1.75rem_1fr] gap-x-3 pb-3.5 last:pb-0">
              {!last && <span className="absolute top-7 bottom-1 left-[0.86rem] w-px bg-base-content/18" aria-hidden="true" />}
              <span className="grid size-7 place-items-center rounded-full border border-base-content/25 text-[0.78rem] font-semibold tabular-nums">{i + 1}</span>
              {branches ? (
                <ul className="flex flex-wrap gap-2 pt-0.5" role="list">
                  {branches.map((br, j) => (
                    <li key={j} className="rounded-md border border-base-content/15 px-2.5 py-1 text-[0.93rem] leading-snug">
                      <Inline text={br} />
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="pt-0.5 leading-snug">
                  <Inline text={s} />
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </figure>
  );
}

/* ---------- Side-by-side comparison: columns divided by rules, not boxed ---------- */

function ColumnHead({ c }) {
  const t = TONE[c.tone] || TONE.primary;
  return (
    <>
      <h4 className="flex items-baseline gap-2 text-[1.02rem] leading-snug font-semibold">
        <span className={`size-2 shrink-0 translate-y-[-0.1em] rounded-[2px] ${t.bg}`} aria-hidden="true" />
        <Inline text={c.title} />
      </h4>
      {c.note && (
        <p className="mt-1 text-[0.93rem] leading-snug text-muted italic">
          <Inline text={c.note} />
        </p>
      )}
    </>
  );
}

export function Split({ b }) {
  const n = b.columns.length;
  return (
    <div className={`grid border-y border-base-content/10 md:divide-x md:divide-base-content/10 ${n >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
      {b.columns.map((c, i) => (
        <section key={i} className="border-base-content/10 py-4 not-first:border-t md:px-6 md:not-first:border-t-0 md:first:pl-0 md:last:pr-0">
          <ColumnHead c={c} />
          <ul className="dash-list mt-2.5 space-y-1.5 text-[0.96rem] leading-snug" role="list">
            {c.items.map((it, j) => (
              <li key={j}>
                <Inline text={it} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function Region({ c, shape }) {
  const t = TONE[c.tone] || TONE.primary;
  return (
    <section className={`grid gap-x-6 gap-y-1 border px-4 py-3.5 sm:grid-cols-[11rem_1fr] ${t.border} ${shape}`}>
      <div>
        <ColumnHead c={c} />
      </div>
      <ul className="dash-list space-y-1 text-[0.96rem] leading-snug" role="list">
        {c.items.map((it, j) => (
          <li key={j}>
            <Inline text={it} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Presynaptic / postsynaptic content laid out where it happens: either side of the cleft. */
export function Layers({ b }) {
  const pre = b.columns.find((c) => /pre.?synaptic/i.test(c.title));
  const post = b.columns.find((c) => /post.?synaptic/i.test(c.title));
  const others = b.columns.filter((c) => c !== pre && c !== post);
  return (
    <figure className="max-w-3xl">
      <Region c={pre} shape="rounded-t-lg rounded-b-[2.25rem]" />
      <div className="my-1.5 flex items-center gap-3 px-2" aria-hidden="true">
        <span className="h-px flex-1 border-t border-dashed border-base-content/30" />
        <span className="kicker">Synaptic cleft</span>
        <span className="h-px flex-1 border-t border-dashed border-base-content/30" />
      </div>
      <Region c={post} shape="rounded-t-[0.6rem] rounded-b-lg" />
      {others.map((c, i) => (
        <Region key={i} c={c} shape="mt-3 rounded-lg" />
      ))}
    </figure>
  );
}
