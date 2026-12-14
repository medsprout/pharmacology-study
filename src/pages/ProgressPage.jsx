import { Link } from "react-router-dom";
import { allFlashcards, categories, lectures } from "../data/index.js";
import { lectureAccuracy, lectureProgress, overallStats, useStore } from "../lib/store.jsx";
import { Bar, CategoryIcon, ProgressRing, TONE } from "../components/ui.jsx";
import { gridRules } from "../components/content/grid.js";

function Heatmap({ days }) {
  const set = new Set(days);
  const weeks = 15;
  const end = new Date();
  const start = new Date(end);
  start.setDate(end.getDate() - (weeks * 7 - 1) - end.getDay());
  const cells = [];
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const iso = d.toISOString().slice(0, 10);
    cells.push({ iso, on: set.has(iso) });
  }
  return (
    <div className="overflow-x-auto">
      <div className="grid w-max grid-flow-col grid-rows-7 gap-1" role="img" aria-label={`${days.length} active study days`}>
        {cells.map((c) => (
          <span key={c.iso} title={c.iso} className={`size-3.5 rounded-[3px] ${c.on ? "bg-success" : "bg-base-content/8"}`} />
        ))}
      </div>
    </div>
  );
}

export default function ProgressPage() {
  const { state } = useStore();
  const s = overallStats(state);
  const sessions = [...state.sessions].reverse().slice(0, 8);
  const figures = [
    { label: "Sections read", value: `${s.sectionsRead}`, sub: `of ${s.sectionsTotal}` },
    { label: "Quiz accuracy", value: s.accuracy == null ? "–" : `${s.accuracy}%`, sub: s.accuracy == null ? "No questions yet" : `${s.answered} answered` },
    { label: "Cards mastered", value: `${s.mastered}`, sub: `${s.cardsSeen} of ${s.cardsTotal} studied` },
    { label: "Streak", value: `${s.streak}`, sub: s.streak === 1 ? "day" : "days" },
  ];

  return (
    <div>
      <header className="animate-rise">
        <h1 className="text-[1.9rem] font-semibold tracking-[-0.02em]">Progress</h1>
        <p className="text-muted">Everything is saved privately in this browser.</p>
      </header>

      <section className="animate-rise mt-8 grid border-y border-base-content/20 lg:grid-cols-[1fr_1.25fr] lg:divide-x lg:divide-base-content/10">
        <div className="flex items-center gap-6 py-5 lg:pr-8">
          <ProgressRing value={s.readPct} size={104} stroke={8} label={`${s.readPct}% of all sections read`}>
            <span className="text-center leading-tight">
              <span className="block text-2xl font-semibold">{s.readPct}%</span>
              <span className="block text-[0.62rem] font-normal text-muted">read</span>
            </span>
          </ProgressRing>
          <dl className="grid flex-1 grid-cols-2">
            {figures.map((f, i) => (
              <div key={f.label} className={`border-base-content/10 py-2 ${gridRules(i, { base: 2 })}`}>
                <dt className="kicker">{f.label}</dt>
                <dd className="mt-1 text-[1.35rem] leading-none font-medium tracking-[-0.02em] tabular-nums">{f.value}</dd>
                <dd className="mt-0.5 text-[0.72rem] text-faint">{f.sub}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="border-t border-base-content/10 py-5 lg:border-t-0 lg:pl-8">
          <figcaption className="kicker mb-3">Study activity</figcaption>
          <Heatmap days={state.days} />
          <p className="mt-2 text-xs text-faint">Last 15 weeks · each square is a day you studied</p>
        </figure>
      </section>

      <section className="mt-10" aria-labelledby="by-lecture">
        <h2 id="by-lecture" className="kicker mb-2">
          By lecture
        </h2>
        <div className="overflow-x-auto">
          <table className="ed-table">
            <thead>
              <tr>
                <th scope="col">Lecture</th>
                <th scope="col">Reading</th>
                <th scope="col">Quiz accuracy</th>
                <th scope="col" className="num">
                  Cards mastered
                </th>
              </tr>
            </thead>
            <tbody>
              {lectures.map((l) => {
                const pct = lectureProgress(state, l.id);
                const acc = lectureAccuracy(state, l.id);
                const cs = allFlashcards.filter((c) => c.lectureId === l.id);
                const m = cs.filter((c) => (state.cards[c.id]?.box || 0) >= 4).length;
                const tone = categories[l.category].tone;
                return (
                  <tr key={l.id}>
                    <th scope="row">
                      <Link to={`/lecture/${l.id}`} className="flex items-center gap-2 whitespace-nowrap transition-colors hover:text-primary">
                        <CategoryIcon category={l.category} size={13} className={TONE[tone].text} />
                        {l.short}
                      </Link>
                    </th>
                    <td className="min-w-[9rem]">
                      <div className="flex items-center gap-2 pt-1">
                        <Bar value={pct} tone={tone} />
                        <span className="w-9 text-right text-xs text-muted tabular-nums">{pct}%</span>
                      </div>
                    </td>
                    <td className="tabular-nums">{acc ? `${acc.pct}% (${acc.answered}/${acc.total})` : <span className="text-faint">–</span>}</td>
                    <td className="num">
                      {m} / {cs.length}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10" aria-labelledby="recent-q">
        <h2 id="recent-q" className="kicker mb-2">
          Recent quizzes
        </h2>
        {sessions.length ? (
          <ol className="divide-y divide-base-content/8 border-y border-base-content/12">
            {sessions.map((x, i) => {
              const pct = Math.round((x.score / x.total) * 100);
              const tone = pct >= 70 ? "text-success" : pct >= 50 ? "text-warning" : "text-error";
              return (
                <li key={i} className="grid grid-cols-[3.5rem_1fr_auto] items-baseline gap-3 py-2.5 sm:grid-cols-[3.5rem_1fr_auto_9rem]">
                  <span className={`text-[1.05rem] font-semibold tabular-nums ${tone}`}>{pct}%</span>
                  <span className="truncate text-sm font-medium">{x.scope}</span>
                  <span className="text-sm text-muted tabular-nums">
                    {x.score}/{x.total}
                  </span>
                  <span className="hidden text-right text-xs text-faint sm:inline">{new Date(x.at).toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}</span>
                </li>
              );
            })}
          </ol>
        ) : (
          <p className="border-y border-base-content/12 py-4 text-sm text-muted">
            No quizzes yet. Try a{" "}
            <Link to="/exam" className="font-medium text-primary hover:underline">
              practice exam
            </Link>
            .
          </p>
        )}
      </section>
    </div>
  );
}
