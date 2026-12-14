import { createContext, useContext, useState } from "react";
import { ChevronRight, Stethoscope } from "lucide-react";
import { Inline } from "../ui.jsx";

/** "Figure 3": set by the notes, read by diagram frames. */
export const FigureLabel = createContext(null);
export const useFigureLabel = () => useContext(FigureLabel);

/** Clinical vignette: question set like a case in a textbook, answer on demand. */
export function Case({ b }) {
  const [shown, setShown] = useState(false);
  return (
    <section className="border-y border-base-content/12 py-4" aria-label={b.title}>
      <p className="kicker flex items-center gap-1.5">
        <Stethoscope size={13} aria-hidden="true" /> {b.title}
      </p>
      <p className="mt-2 font-serif text-[1.1rem] leading-relaxed">
        <Inline text={b.question} />
      </p>
      {shown ? (
        <div className="animate-rise mt-3 grid gap-x-4 gap-y-1 sm:grid-cols-[4.5rem_1fr]" aria-live="polite">
          <p className="kicker pt-1 !text-success">Answer</p>
          <p className="leading-relaxed">
            <Inline text={b.answer} />
          </p>
        </div>
      ) : (
        <button type="button" className="mt-3 inline-flex items-center gap-1 text-[0.95rem] font-medium text-primary hover:underline" onClick={() => setShown(true)}>
          Reveal answer <ChevronRight size={16} aria-hidden="true" />
        </button>
      )}
    </section>
  );
}

const SERIES = ["bg-primary", "bg-secondary"];

/** Paired horizontal bars for a two-drug comparison. */
export function Bars({ b, label }) {
  const max = Math.max(...b.rows.flatMap((r) => r.slice(1)));
  return (
    <figure>
      <figcaption className="mb-3 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-[0.82rem] text-muted">
        {label && <span className="kicker !text-base-content/75">{label}</span>}
        {b.series.map((s, i) => (
          <span key={s} className="flex items-center gap-1.5">
            <span className={`h-2 w-3 rounded-[2px] ${SERIES[i]}`} aria-hidden="true" /> {s}
          </span>
        ))}
        <span className="ml-auto">% of patients</span>
      </figcaption>
      <div className="border-y border-base-content/12">
        {b.rows.map((r) => (
          <div key={r[0]} className="grid grid-cols-[minmax(7rem,12rem)_1fr] items-center gap-4 border-b border-base-content/6 py-2 text-[0.92rem] last:border-b-0">
            <span>{r[0]}</span>
            <div className="space-y-1">
              {r.slice(1).map((v, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className={`h-[7px] rounded-[2px] ${SERIES[i]}`} style={{ width: `${(v / max) * 85}%`, minWidth: v ? 3 : 0 }} />
                  <span className="text-[0.78rem] text-muted tabular-nums">
                    {v}% <span className="sr-only">{b.series[i]}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {b.note && <p className="mt-2.5 text-[0.9rem] leading-relaxed text-muted">{b.note}</p>}
    </figure>
  );
}
