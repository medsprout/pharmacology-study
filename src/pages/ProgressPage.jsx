import { useState } from "react";
import { Link } from "react-router-dom";
import { allFlashcards, categories, lectures } from "../data/index.js";
import { activitySeries, cardBoxes, lectureAccuracy, lectureProgress, overallStats, useStore } from "../lib/store.jsx";
import { ActivityChart, AccuracyChart, MemoryChart } from "../components/charts.jsx";
import { Bar, CategoryIcon, Segmented, TONE } from "../components/ui.jsx";
import { EmptyState, PageHeader, SectionHeader } from "../components/campus.jsx";
import { ListChecks } from "lucide-react";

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
    <div className="no-scrollbar overflow-x-auto">
      <div className="grid w-max grid-flow-col grid-rows-7 gap-1" role="img" aria-label={`${days.length} active study days in the last ${weeks} weeks`}>
        {cells.map((c) => (
          <span key={c.iso} title={c.iso} className={`size-3.5 rounded-[4px] ${c.on ? "bg-primary" : "bg-base-content/7"}`} />
        ))}
      </div>
    </div>
  );
}

export default function ProgressPage() {
  const { state } = useStore();
  const s = overallStats(state);
  const [span, setSpan] = useState("14");
  const sessions = [...state.sessions].reverse().slice(0, 8);
  const acc = lectures
    .map((l) => ({ name: l.short, ...lectureAccuracy(state, l.id) }))
    .filter((d) => d.pct != null);
  const figures = [
    { label: "Sections read", value: s.sectionsRead, sub: `of ${s.sectionsTotal} · ${s.readPct}%`, tile: "bg-sky text-sky-ink" },
    { label: "Quiz accuracy", value: s.accuracy == null ? "–" : `${s.accuracy}%`, sub: `${s.answered} answered`, tile: "bg-mint text-mint-ink" },
    { label: "Cards mastered", value: s.mastered, sub: `${s.cardsSeen} of ${s.cardsTotal} studied`, tile: "bg-lav text-lav-ink" },
    { label: "Study streak", value: s.streak, sub: `${s.studyDays} active ${s.studyDays === 1 ? "day" : "days"}`, tile: "bg-butter text-butter-ink" },
  ];

  return (
    <div className="space-y-7">
      <PageHeader kicker="Analytics" title="Learning analytics" sub="Built only from what you have done in this browser. Daily counts are recorded from the moment this version was installed; quiz history goes further back." />

      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {figures.map((f) => (
          <div key={f.label} className={`tile animate-rise ${f.tile}`}>
            <dt className="text-[0.78rem] font-semibold">{f.label}</dt>
            <dd className="mt-2 text-[1.9rem] leading-none font-bold tracking-[-0.03em] text-base-content tabular-nums">{f.value}</dd>
            <dd className="mt-1.5 text-[0.74rem] font-medium opacity-80">{f.sub}</dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-5 xl:grid-cols-[1.6fr_1fr]">
        <section className="surface p-5 sm:p-6" aria-labelledby="act">
          <SectionHeader
            id="act"
            title="Daily activity"
            action={
              <Segmented
                label="Time span"
                value={span}
                onChange={setSpan}
                options={[
                  { value: "14", label: "2 weeks" },
                  { value: "30", label: "30 days" },
                ]}
              />
            }
          />
          <ActivityChart data={activitySeries(state, +span)} height={240} />
        </section>
        <section className="surface p-5 sm:p-6" aria-labelledby="heat">
          <SectionHeader id="heat" title="Study days" sub="Last 15 weeks, one square per day" />
          <Heatmap days={state.days} />
        </section>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="surface p-5 sm:p-6" aria-labelledby="acc">
          <SectionHeader id="acc" title="Accuracy by lecture" sub="Green 70% and above · amber 50–69% · red below 50%" />
          <AccuracyChart data={acc} />
        </section>
        <section className="surface p-5 sm:p-6" aria-labelledby="mem">
          <SectionHeader id="mem" title="Flashcard memory" sub="Cards move up a box each time you know them; boxes 4–5 count as mastered" />
          <MemoryChart boxes={cardBoxes(state)} />
        </section>
      </div>

      <section aria-labelledby="by-lecture">
        <SectionHeader id="by-lecture" title="By lecture" />
        <ul className="surface divide-y divide-base-content/6 overflow-hidden">
          {lectures.map((l) => {
            const pct = lectureProgress(state, l.id);
            const a = lectureAccuracy(state, l.id);
            const cs = allFlashcards.filter((c) => c.lectureId === l.id);
            const m = cs.filter((c) => (state.cards[c.id]?.box || 0) >= 4).length;
            const tone = categories[l.category].tone;
            return (
              <li key={l.id}>
                <Link to={`/lecture/${l.id}`} className="grid grid-cols-[auto_1fr] items-center gap-x-3.5 gap-y-2 px-5 py-3.5 transition-colors hover:bg-base-content/2 md:grid-cols-[auto_minmax(0,1.3fr)_minmax(0,1fr)_7rem_6rem]">
                  <span className={`grid size-8 place-items-center rounded-full ${TONE[tone].tile}`}>
                    <CategoryIcon category={l.category} size={14} />
                  </span>
                  <span className="truncate font-semibold">{l.title}</span>
                  <span className="col-span-2 flex items-center gap-2 md:col-span-1">
                    <Bar value={pct} tone={tone} />
                    <span className="w-10 shrink-0 text-right text-[0.78rem] text-muted tabular-nums">{pct}%</span>
                  </span>
                  <span className="col-start-2 text-[0.8rem] text-muted tabular-nums md:col-start-auto md:text-right">{a ? `Quiz ${a.pct}% (${a.answered}/${a.total})` : "Quiz –"}</span>
                  <span className="col-start-2 text-[0.8rem] text-muted tabular-nums md:col-start-auto md:text-right">
                    {m}/{cs.length} mastered
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="recent-q">
        <SectionHeader id="recent-q" title="Recent quizzes" />
        {sessions.length ? (
          <ol className="surface divide-y divide-base-content/6 overflow-hidden">
            {sessions.map((x, i) => {
              const pct = Math.round((x.score / x.total) * 100);
              const chip = pct >= 70 ? "chip-done" : pct >= 50 ? "chip-locked" : "bg-rose text-rose-ink";
              return (
                <li key={i} className="flex items-center gap-3 px-5 py-3">
                  <span className={`chip ${chip} w-14 justify-center tabular-nums`}>{pct}%</span>
                  <span className="min-w-0 flex-1 truncate text-[0.9rem] font-semibold">{x.scope}</span>
                  <span className="text-[0.82rem] text-muted tabular-nums">
                    {x.score}/{x.total}
                  </span>
                  <span className="hidden w-36 text-right text-[0.76rem] text-faint sm:inline">{new Date(x.at).toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}</span>
                </li>
              );
            })}
          </ol>
        ) : (
          <EmptyState icon={ListChecks} title="No quizzes yet" action={<Link to="/exam" className="btn btn-primary btn-sm">Start an exam</Link>}>
            Finished quizzes and exams are listed here with their scores.
          </EmptyState>
        )}
      </section>
    </div>
  );
}
