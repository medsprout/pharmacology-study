import { useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { useStore } from "../lib/store.jsx";

/**
 * Quick Recall: the lecture's own flashcards that this section teaches,
 * asked straight after reading it. Rating feeds the same spaced-repetition
 * boxes as the Flashcards page.
 */
function Card({ c, n, total }) {
  const { rateCard } = useStore();
  const [shown, setShown] = useState(false);
  const [rated, setRated] = useState(null);
  const rate = (r) => {
    rateCard(c.id, r);
    setRated(r);
  };
  return (
    <li className={`qr-card ${shown ? "is-shown" : ""}`}>
      <p className="qr-n tabular-nums" aria-hidden="true">
        {n}/{total}
      </p>
      <p className="qr-q">{c.q}</p>
      {!shown ? (
        <button type="button" className="qr-reveal" onClick={() => setShown(true)}>
          Show answer
        </button>
      ) : (
        <div className="animate-fade">
          <p className="qr-a">{c.a}</p>
          <div className="qr-rate">
            {rated === null ? (
              <>
                <button type="button" onClick={() => rate(0)}>
                  <RotateCcw size={13} aria-hidden="true" /> Again
                </button>
                <button type="button" className="is-good" onClick={() => rate(1)}>
                  <Check size={13} aria-hidden="true" /> Knew it
                </button>
              </>
            ) : (
              <span className="text-[0.8rem] text-muted">{rated ? "Scheduled for later review" : "Will come back soon"}</span>
            )}
          </div>
        </div>
      )}
    </li>
  );
}

export default function QuickRecall({ cards }) {
  if (!cards?.length) return null;
  const list = cards.slice(0, 4);
  return (
    <section className="qr measure" aria-label="Quick Recall">
      <header className="mb-3 flex items-baseline justify-between gap-3">
        <p className="kicker !text-secondary">Quick Recall</p>
        <p className="text-[0.8rem] text-muted">Answer in your head first</p>
      </header>
      <ol className="qr-list">
        {list.map((c, i) => (
          <Card key={c.id} c={c} n={i + 1} total={list.length} />
        ))}
      </ol>
    </section>
  );
}
