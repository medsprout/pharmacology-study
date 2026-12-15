import { useState } from "react";
import { Link } from "react-router-dom";
import { categories, lectures } from "../data/index.js";
import { lectureAccuracy, lectureProgress, useStore } from "../lib/store.jsx";
import { Bar, CategoryIcon, Segmented, TONE } from "../components/ui.jsx";

/** One lecture as a catalogue entry: number, title, what's inside, how far you are. */
function Entry({ l, n, state }) {
  const pct = lectureProgress(state, l.id);
  const acc = lectureAccuracy(state, l.id);
  const tone = categories[l.category].tone;
  const meta = [`${l.sections.length} sections`, l.slides && `${l.slides.count} slides`, `${l.flashcards.length} cards`, `${l.mcqs.length} MCQs`].filter(Boolean).join(" · ");
  return (
    <li>
      <Link to={`/lecture/${l.id}`} className="group grid grid-cols-[2.25rem_1fr] gap-x-3 py-4 sm:grid-cols-[2.75rem_1fr_10rem] sm:gap-x-5">
        <span className="pt-0.5 font-serif text-[1.25rem] leading-none text-faint tabular-nums">{String(n).padStart(2, "0")}</span>
        <span className="min-w-0">
          <span className="block text-[1.06rem] leading-snug font-semibold tracking-[-0.01em] transition-colors group-hover:text-primary">{l.title}</span>
          <span className="mt-0.5 block text-[0.8rem] text-muted">
            {l.lecturer} · {meta}
          </span>
          <span className="mt-1.5 line-clamp-2 text-[0.9rem] leading-relaxed text-base-content/70">{l.summary}</span>
        </span>
        <span className="col-start-2 mt-3 sm:col-start-3 sm:mt-0 sm:pt-1">
          <span className="flex items-center gap-2">
            <Bar value={pct} tone={tone} />
            <span className="w-9 shrink-0 text-right text-xs text-muted tabular-nums">{pct}%</span>
          </span>
          <span className="mt-1 block text-[0.72rem] text-faint">{acc ? `Quiz ${acc.pct}% · ${acc.answered}/${acc.total} tried` : "Quiz not started"}</span>
        </span>
      </Link>
    </li>
  );
}

export default function Library() {
  const { state } = useStore();
  const [cat, setCat] = useState("all");
  const groups = Object.entries(categories)
    .filter(([k]) => cat === "all" || k === cat)
    .map(([k, c]) => ({ k, c, items: lectures.filter((l) => l.category === k) }));
  const number = (l) => lectures.indexOf(l) + 1;

  return (
    <div>
      <header className="animate-rise flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[1.9rem] font-semibold tracking-[-0.02em]">Lectures</h1>
          <p className="text-muted">
            {lectures.length} lectures · {lectures.reduce((n, l) => n + l.sections.length, 0)} sections
          </p>
        </div>
        <div className="no-scrollbar -mx-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
          <Segmented
            label="Filter by category"
            value={cat}
            onChange={setCat}
            options={[{ value: "all", label: "All" }, ...Object.entries(categories).map(([value, c]) => ({ value, label: c.label.split(" ")[0] }))]}
          />
        </div>
      </header>

      <div className="animate-rise mt-8 space-y-10">
        {groups.map(({ k, c, items }) => (
          <section key={k} aria-labelledby={`cat-${k}`}>
            <h2 id={`cat-${k}`} className={`kicker flex items-center gap-1.5 border-b-2 border-base-content/70 pb-2 ${TONE[c.tone].text}`}>
              <CategoryIcon category={k} size={13} />
              {c.label}
              <span className="ml-auto font-medium text-faint tabular-nums">{items.length}</span>
            </h2>
            <ol className="divide-y divide-base-content/8">
              {items.map((l) => (
                <Entry key={l.id} l={l} n={number(l)} state={state} />
              ))}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
