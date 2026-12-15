import { useState } from "react";
import { Check, ChevronDown, RotateCcw } from "lucide-react";
import { useStore } from "../lib/store.jsx";

/**
 * Quick Recall: the lecture's own flashcards that this section teaches,
 * asked straight after reading it. Rating feeds the same spaced-repetition
 * boxes as the Flashcards page.
 */
function Row({ c, n }) {
  const { rateCard } = useStore();
  const [shown, setShown] = useState(false);
  const [rated, setRated] = useState(null);
  const rate = (r) => {
    rateCard(c.id, r);
    setRated(r);
  };
  return (
    <li className={`qr-row ${shown ? "is-shown" : ""} ${rated === 1 ? "is-rated" : rated === 0 ? "is-again" : ""}`}>
      <span className="qr-n tabular-nums" aria-hidden="true">
        {rated === 1 ? <Check size={11} strokeWidth={3} /> : rated === 0 ? <RotateCcw size={10} strokeWidth={3} /> : n}
      </span>
      <button type="button" className="qr-head" onClick={() => setShown((s) => !s)} aria-expanded={shown}>
        <span className="qr-q">{c.q}</span>
        <span className="qr-cta">
          {shown ? "Hide" : "Answer"}
          <ChevronDown size={14} className="transition-transform duration-300" style={{ transform: shown ? "rotate(180deg)" : "none" }} aria-hidden="true" />
        </span>
      </button>
      <div className="ar-reveal" style={{ gridTemplateRows: shown ? "1fr" : "0fr" }}>
        <div className="overflow-hidden" inert={!shown}>
          <p className="qr-a">{c.a}</p>
          <div className="qr-rate">
            {rated === null ? (
              <>
                <button type="button" onClick={() => rate(0)}>
                  <RotateCcw size={12} aria-hidden="true" /> Again
                </button>
                <button type="button" className="is-good" onClick={() => rate(1)}>
                  <Check size={12} aria-hidden="true" /> Knew it
                </button>
              </>
            ) : (
              <span className="text-[0.8rem] text-muted">{rated ? "Scheduled for a later review" : "Back in the queue in 10 minutes"}</span>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}

export default function QuickRecall({ cards }) {
  if (!cards?.length) return null;
  const list = cards.slice(0, 4);
  return (
    <section className="qr measure" aria-label="Quick Recall">
      <header className="mb-2 flex items-baseline justify-between gap-3 px-1">
        <p className="kicker">Quick Recall</p>
        <p className="text-[0.78rem] text-faint">Answer in your head first</p>
      </header>
      <ol className="qr-list">
        {list.map((c, i) => (
          <Row key={c.id} c={c} n={i + 1} />
        ))}
      </ol>
    </section>
  );
}
