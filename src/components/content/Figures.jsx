import { createContext, useContext, useState } from "react";
import { ChevronRight, CircleCheck, CircleX, RotateCcw, Stethoscope } from "lucide-react";
import { Inline } from "../ui.jsx";

/** "Figure 3": set by the notes, read by diagram frames. */
export const FigureLabel = createContext(null);
export const useFigureLabel = () => useContext(FigureLabel);

/** Per-option reasoning, shown only after an answer has been submitted. */
export function OptionReasons({ options, correct, chosen, why }) {
  if (!why?.length) return null;
  return (
    <ul className="mt-3 divide-y divide-base-content/8 border-y border-base-content/8 text-[0.9rem]" aria-label="Why each option is right or wrong">
      {options.map((o, i) =>
        why[i] ? (
          <li key={i} className="grid grid-cols-[1.4rem_1fr] gap-x-2 py-2">
            {i === correct ? <CircleCheck size={16} className="mt-0.5 text-success" aria-label="Correct option" /> : <CircleX size={16} className={`mt-0.5 ${i === chosen ? "text-error" : "text-base-content/35"}`} aria-label="Incorrect option" />}
            <p className="leading-snug">
              <span className={`font-semibold ${i === correct ? "text-success" : i === chosen ? "text-error" : ""}`}>
                <Inline text={o} />
              </span>
              <span className="text-base-content/80">
                {" "}
                <Inline text={why[i]} />
              </span>
            </p>
          </li>
        ) : null,
      )}
    </ul>
  );
}

/** Clinical vignette with choices: commit to an answer, then see the reasoning. */
function CaseQuiz({ b }) {
  const [pick, setPick] = useState(null);
  const [done, setDone] = useState(false);
  const right = done && pick === b.correct;
  return (
    <>
      {b.ask && (
        <p className="mt-3 font-semibold">
          <Inline text={b.ask} />
        </p>
      )}
      <div className="mt-3 grid gap-2" role="radiogroup" aria-label="Choose an answer">
        {b.options.map((o, i) => {
          const state = !done ? (pick === i ? "sel" : "") : i === b.correct ? "ok" : i === pick ? "bad" : "mute";
          return (
            <button
              key={i}
              type="button"
              role="radio"
              aria-checked={pick === i}
              disabled={done}
              onClick={() => setPick(i)}
              className={`case-opt ${state ? `is-${state}` : ""}`}
            >
              <span className="case-opt-dot" aria-hidden="true" />
              <span>
                <Inline text={o} />
              </span>
            </button>
          );
        })}
      </div>
      {!done ? (
        <button type="button" className="btn btn-primary btn-sm mt-3 rounded-full" disabled={pick == null} onClick={() => setDone(true)}>
          Check answer
        </button>
      ) : (
        <div className="animate-rise mt-3" aria-live="polite">
          <p className={`flex items-center gap-1.5 font-semibold ${right ? "text-success" : "text-error"}`}>
            {right ? <CircleCheck size={17} aria-hidden="true" /> : <CircleX size={17} aria-hidden="true" />}
            {right ? "Correct" : "Not quite"}
          </p>
          {b.explanation && (
            <p className="mt-1.5 leading-relaxed">
              <Inline text={b.explanation} />
            </p>
          )}
          <OptionReasons options={b.options} correct={b.correct} chosen={pick} why={b.why} />
          <button
            type="button"
            className="mt-2 inline-flex items-center gap-1 text-[0.88rem] font-medium text-primary hover:underline"
            onClick={() => {
              setPick(null);
              setDone(false);
            }}
          >
            <RotateCcw size={14} aria-hidden="true" /> Try again
          </button>
        </div>
      )}
    </>
  );
}

/** Clinical vignette: question set like a case in a textbook, answer on demand (or chosen, then explained). */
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
      {b.options ? (
        <CaseQuiz b={b} />
      ) : shown ? (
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
