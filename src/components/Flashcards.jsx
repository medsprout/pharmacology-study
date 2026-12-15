import { useCallback, useEffect, useState } from "react";
import { PartyPopper, RotateCcw, Shuffle } from "lucide-react";
import { lectureById } from "../data/index.js";
import { useStore } from "../lib/store.jsx";
import { Bar, Inline, shuffle } from "./ui.jsx";

const RATINGS = [
  { r: 0, label: "Again", hint: "10 min", cls: "bg-error/12 text-error hover:bg-error/20" },
  { r: 1, label: "Good", hint: "next box", cls: "bg-primary/12 text-primary hover:bg-primary/20" },
  { r: 2, label: "Easy", hint: "skip ahead", cls: "bg-success/12 text-success hover:bg-success/20" },
];

export default function Flashcards({ cards: initial, emptyText = "No cards here.", onDone }) {
  const { state, rateCard } = useStore();
  const [deck, setDeck] = useState(initial);
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [tally, setTally] = useState([0, 0, 0]);

  useEffect(() => {
    setDeck(initial);
    setI(0);
    setFlipped(false);
    setTally([0, 0, 0]);
  }, [initial]);

  const card = deck[i];
  const finished = i >= deck.length;

  const rate = useCallback(
    (r) => {
      if (!card || !flipped) return;
      rateCard(card.id, r);
      setTally((t) => t.map((v, k) => (k === r ? v + 1 : v)));
      setFlipped(false);
      setTimeout(() => setI((x) => x + 1), 160);
    },
    [card, flipped, rateCard],
  );

  useEffect(() => {
    const onKey = (e) => {
      if (finished || e.target.closest?.("input,textarea,select,[contenteditable]")) return;
      if (e.key === " " || e.key === "Enter") {
        if (e.target.closest?.("button,a")) return; // native activation handles it
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (flipped && ["1", "2", "3"].includes(e.key)) rate(+e.key - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [finished, flipped, rate]);

  if (!deck.length)
    return (
      <div className="card-surface grid place-items-center p-10 text-center">
        <PartyPopper size={28} className="mb-2 text-success" />
        <p className="font-medium">{emptyText}</p>
      </div>
    );

  if (finished)
    return (
      <div className="card-surface animate-rise flex flex-col items-center p-8 text-center">
        <span className="mb-3 grid size-14 place-items-center rounded-2xl bg-success/12 text-success">
          <PartyPopper size={26} />
        </span>
        <h3 className="text-xl font-semibold tracking-tight">Session complete</h3>
        <p className="mt-1 text-muted">{deck.length} cards reviewed</p>
        <div className="mt-4 flex gap-2">
          {RATINGS.map((x) => (
            <span key={x.r} className={`rounded-full px-3 py-1 text-sm font-medium ${x.cls}`}>
              {x.label} {tally[x.r]}
            </span>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            className="btn btn-primary rounded-full"
            onClick={() => {
              setDeck(shuffle(deck));
              setI(0);
              setTally([0, 0, 0]);
            }}
          >
            <RotateCcw size={16} /> Study again
          </button>
          {onDone && (
            <button type="button" className="btn btn-soft-neutral rounded-full" onClick={onDone}>
              Done
            </button>
          )}
        </div>
      </div>
    );

  const box = state.cards[card.id]?.box;

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-muted tabular-nums">
          {i + 1} / {deck.length}
        </span>
        <Bar value={(i / deck.length) * 100} className="flex-1" tone="secondary" />
        <button
          type="button"
          className="btn btn-ghost btn-sm btn-circle"
          aria-label="Shuffle remaining cards"
          title="Shuffle"
          onClick={() => {
            setDeck([...deck.slice(0, i), ...shuffle(deck.slice(i))]);
            setFlipped(false);
          }}
        >
          <Shuffle size={16} />
        </button>
      </div>

      <div className="flip-scene">
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className={`flip-card min-h-[17rem] w-full text-left sm:min-h-[19rem] ${flipped ? "is-flipped" : ""}`}
          aria-label={flipped ? "Show question" : "Show answer"}
        >
          <div className="flip-face card-surface flex flex-col p-6 sm:p-8">
            <div className="flex items-center justify-between text-xs text-faint">
              <span>{lectureById[card.lectureId]?.short}</span>
              {box && <span className="rounded-full bg-base-content/6 px-2 py-0.5">Box {box}</span>}
            </div>
            <p className="m-auto max-w-lg text-center text-xl leading-snug font-semibold tracking-tight sm:text-[1.4rem]">
              <Inline text={card.q} />
            </p>
            <p className="text-center text-xs text-faint">Tap or press Space to reveal</p>
          </div>
          <div className="flip-face flip-back card-surface flex flex-col border-t-2 !border-t-secondary p-6 sm:p-8" aria-hidden={!flipped}>
            <p className="kicker !text-secondary">Answer</p>
            <p className="m-auto max-w-lg text-center text-[1.08rem] leading-relaxed text-pretty break-words sm:text-[1.2rem]">
              <Inline text={card.a} />
            </p>
          </div>
        </button>
      </div>

      <div className={`grid grid-cols-3 gap-2 transition-all duration-300 ${flipped ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-1 opacity-0"}`} aria-hidden={!flipped}>
        {RATINGS.map((x) => (
          <button key={x.r} type="button" tabIndex={flipped ? 0 : -1} onClick={() => rate(x.r)} className={`flex flex-col items-center rounded-2xl py-2.5 font-semibold transition-colors ${x.cls}`}>
            {x.label}
            <span className="text-[0.7rem] font-normal opacity-75">
              <kbd className="mr-1 font-sans">{x.r + 1}</kbd>
              {x.hint}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
