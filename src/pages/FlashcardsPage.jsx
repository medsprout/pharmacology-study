import { useMemo, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { allFlashcards, categories, lectures } from "../data/index.js";
import { dueCards, reviewedDueCards, useStore } from "../lib/store.jsx";
import Flashcards from "../components/Flashcards.jsx";
import { Bar, CategoryIcon, TONE, shuffle } from "../components/ui.jsx";

const SESSION = 20;

function Queue({ label, count, action, tone, disabled, onStart, className = "" }) {
  return (
    <div className={`flex items-end justify-between gap-4 py-5 ${className}`}>
      <div>
        <p className="kicker">{label}</p>
        <p className="mt-1.5 text-[2.1rem] leading-none font-medium tracking-[-0.02em] tabular-nums">{count}</p>
      </div>
      <button
        type="button"
        disabled={disabled}
        onClick={onStart}
        className={`rounded-full px-4 py-1.5 text-sm font-medium transition-transform active:scale-[0.97] disabled:opacity-40 ${tone === "secondary" ? "bg-secondary text-secondary-content" : "bg-primary text-primary-content"}`}
      >
        {action}
      </button>
    </div>
  );
}

export default function FlashcardsPage() {
  const { state } = useStore();
  const [deck, setDeck] = useState(null); // { title, cards }

  const due = reviewedDueCards(state);
  const fresh = dueCards(state).filter((c) => !state.cards[c.id]);

  const stats = useMemo(
    () =>
      lectures.map((l) => {
        const cs = allFlashcards.filter((c) => c.lectureId === l.id);
        const seen = cs.filter((c) => state.cards[c.id]);
        const mastered = cs.filter((c) => (state.cards[c.id]?.box || 0) >= 4).length;
        const dueN = cs.filter((c) => state.cards[c.id] && state.cards[c.id].due <= Date.now()).length;
        return { l, total: cs.length, seen: seen.length, mastered, due: dueN };
      }),
    [state.cards],
  );

  if (deck)
    return (
      <div className="space-y-5">
        <div className="flex items-center gap-3">
          <button type="button" className="btn btn-ghost btn-sm rounded-full" onClick={() => setDeck(null)}>
            <ArrowLeft size={16} /> Decks
          </button>
          <h1 className="truncate text-lg font-semibold tracking-tight">{deck.title}</h1>
        </div>
        <Flashcards cards={deck.cards} onDone={() => setDeck(null)} emptyText="Nothing due. Nice work!" />
        <p className="text-center text-xs text-faint">
          <kbd className="kbd kbd-xs">Space</kbd> flip · <kbd className="kbd kbd-xs">1</kbd> Again · <kbd className="kbd kbd-xs">2</kbd> Good · <kbd className="kbd kbd-xs">3</kbd> Easy
        </p>
      </div>
    );

  return (
    <div>
      <header className="animate-rise">
        <h1 className="text-[1.9rem] font-semibold tracking-[-0.02em]">Flashcards</h1>
        <p className="text-muted">Spaced repetition: cards you find hard come back sooner; easy ones wait longer.</p>
      </header>

      <section className="animate-rise mt-8 grid border-y border-base-content/20 sm:grid-cols-2 sm:divide-x sm:divide-base-content/10" aria-label="Study queues">
        <Queue
          label="Due for review"
          count={due.length}
          action="Review"
          tone="secondary"
          disabled={!due.length}
          onStart={() => setDeck({ title: "Due for review", cards: shuffle(due).slice(0, SESSION * 2) })}
          className="sm:pr-8"
        />
        <Queue
          label="New cards"
          count={fresh.length}
          action={`Learn ${Math.min(SESSION, fresh.length)}`}
          disabled={!fresh.length}
          onStart={() => setDeck({ title: "New cards", cards: fresh.slice(0, SESSION) })}
          className="border-t border-base-content/10 sm:border-t-0 sm:pl-8"
        />
      </section>

      <section className="mt-10" aria-labelledby="decks">
        <h2 id="decks" className="kicker mb-2">
          Decks by lecture
        </h2>
        <ul className="grid border-t border-base-content/12 lg:grid-cols-2 lg:gap-x-10">
          {stats.map(({ l, total, seen, mastered, due: d }) => {
            const tone = categories[l.category].tone;
            return (
              <li key={l.id} className="border-b border-base-content/8">
                <button type="button" onClick={() => setDeck({ title: l.title, cards: allFlashcards.filter((c) => c.lectureId === l.id) })} className="group grid w-full grid-cols-[1fr_7rem] items-center gap-4 py-3 text-left">
                  <span className="min-w-0">
                    <span className="flex items-center gap-1.5 font-semibold tracking-[-0.005em] transition-colors group-hover:text-primary">
                      <CategoryIcon category={l.category} size={13} className={TONE[tone].text} />
                      <span className="truncate">{l.short}</span>
                    </span>
                    <span className="mt-0.5 block text-xs text-muted">
                      {total} cards · {seen} studied
                      {d ? <span className="font-medium text-secondary"> · {d} due</span> : ""}
                    </span>
                  </span>
                  <span aria-label={`${mastered} of ${total} mastered`}>
                    <span className="mb-1 block text-right text-[0.72rem] text-muted tabular-nums">
                      {mastered}/{total} mastered
                    </span>
                    <Bar value={Math.round((mastered / total) * 100)} tone="secondary" />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-3 text-xs text-faint">A card counts as mastered once it reaches box 4 or 5.</p>
      </section>
    </div>
  );
}
