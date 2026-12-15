import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles } from "lucide-react";
import { PageHeader, SectionHeader } from "../components/campus.jsx";
import { allFlashcards, categories, lectures } from "../data/index.js";
import { dueCards, reviewedDueCards, useStore } from "../lib/store.jsx";
import Flashcards from "../components/Flashcards.jsx";
import { Bar, CategoryIcon, TONE, shuffle } from "../components/ui.jsx";

const SESSION = 20;

function Queue({ label, count, sub, action, tile, disabled, onStart, icon: Icon }) {
  return (
    <div className={`relative flex flex-col overflow-hidden rounded-[1.75rem] p-6 ${tile}`}>
      <span className="pointer-events-none absolute -top-12 -right-10 size-40 rounded-full bg-base-100/30" aria-hidden="true" />
      <span className="relative grid size-11 place-items-center rounded-full bg-base-100/75">
        <Icon size={19} aria-hidden="true" />
      </span>
      <p className="relative mt-5 text-[0.85rem] font-semibold">{label}</p>
      <p className="relative mt-1 text-[2.6rem] leading-none font-bold tracking-[-0.035em] text-base-content tabular-nums">{count}</p>
      <p className="relative mt-1.5 text-[0.82rem] font-medium opacity-80">{sub}</p>
      <button
        type="button"
        disabled={disabled}
        onClick={onStart}
        className="relative mt-6 inline-flex h-11 items-center justify-center gap-2 self-start rounded-full bg-frame px-5 text-[0.88rem] font-semibold text-frame-content transition-transform active:scale-[0.97] disabled:opacity-40"
      >
        {action} <ArrowRight size={15} aria-hidden="true" />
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
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setDeck(null)}>
            <ArrowLeft size={16} /> Decks
          </button>
          <h1 className="truncate text-lg font-semibold tracking-tight">{deck.title}</h1>
        </div>
        <Flashcards cards={deck.cards} onDone={() => setDeck(null)} emptyText="Nothing due right now." />
        <p className="text-center text-xs text-faint">
          <kbd className="kbd kbd-xs">Space</kbd> flip · <kbd className="kbd kbd-xs">1</kbd> Again · <kbd className="kbd kbd-xs">2</kbd> Good · <kbd className="kbd kbd-xs">3</kbd> Easy
        </p>
      </div>
    );

  return (
    <div className="space-y-7">
      <PageHeader kicker="Spaced repetition" title="Flashcards" sub="Cards you find hard come back sooner; easy ones wait longer. Rate each card honestly and the schedule does the rest." />

      <section className="animate-rise grid gap-5 sm:grid-cols-2" aria-label="Study queues">
        <Queue
          icon={RotateCcw}
          tile="bg-lav text-lav-ink"
          label="Due for review"
          count={due.length}
          sub={due.length ? "Cards scheduled for today" : "Nothing due right now"}
          action="Review"
          disabled={!due.length}
          onStart={() => setDeck({ title: "Due for review", cards: shuffle(due).slice(0, SESSION * 2) })}
        />
        <Queue
          icon={Sparkles}
          tile="bg-mint text-mint-ink"
          label="New cards"
          count={fresh.length}
          sub={`Sessions of up to ${SESSION}`}
          action={`Learn ${Math.min(SESSION, fresh.length)}`}
          disabled={!fresh.length}
          onStart={() => setDeck({ title: "New cards", cards: fresh.slice(0, SESSION) })}
        />
      </section>

      <section aria-labelledby="decks">
        <SectionHeader id="decks" title="Decks by lecture" sub="A card counts as mastered once it reaches box 4 or 5." />
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,18rem),1fr))] gap-3">
          {stats.map(({ l, total, seen, mastered, due: d }) => {
            const tone = categories[l.category].tone;
            return (
              <li key={l.id}>
                <button type="button" onClick={() => setDeck({ title: l.title, cards: allFlashcards.filter((c) => c.lectureId === l.id) })} className="surface surface-hover group flex w-full items-center gap-3.5 p-4 text-left">
                  <span className={`grid size-10 shrink-0 place-items-center rounded-full ${TONE[tone].tile}`}>
                    <CategoryIcon category={l.category} size={17} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="truncate font-semibold transition-colors group-hover:text-primary">{l.short}</span>
                      {d ? <span className="chip chip-active !py-0.5">{d} due</span> : null}
                    </span>
                    <span className="mt-0.5 block text-[0.76rem] text-muted">
                      {total} cards · {seen} studied · {mastered} mastered
                    </span>
                    <span className="mt-2 block" aria-label={`${mastered} of ${total} mastered`}>
                      <Bar value={Math.round((mastered / total) * 100)} tone={tone} />
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
