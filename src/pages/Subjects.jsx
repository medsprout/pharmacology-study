import { Link } from "react-router-dom";
import { ArrowRight, Check, GraduationCap } from "lucide-react";
import { categories, lectures } from "../data/index.js";
import { lectureStatus, subjectProgress, useStore } from "../lib/store.jsx";
import { CategoryIcon, ProgressRing, TONE } from "../components/ui.jsx";
import { PageHeader } from "../components/campus.jsx";

const YEARS = ["1", "2", "3", "4", "5", "6"];

/** Academic year: a profile preference today. Only pharmacology content exists, so it does not filter. */
function YearPicker() {
  const { state, setSetting } = useStore();
  const year = state.settings.year;
  return (
    <section className="surface animate-rise flex flex-col gap-4 p-5 sm:flex-row sm:items-center" aria-labelledby="year">
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-mint text-mint-ink">
        <GraduationCap size={20} aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <h2 id="year" className="font-bold tracking-[-0.01em]">
          {year ? `Year ${year} · Pharmacology` : "Which year are you in?"}
        </h2>
        <p className="text-[0.85rem] text-muted">MedSprout covers pharmacology today. Other courses will appear here when they are added.</p>
      </div>
      <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Academic year">
        {YEARS.map((y) => (
          <button
            key={y}
            type="button"
            role="radio"
            aria-checked={year === y}
            onClick={() => setSetting("year", year === y ? "" : y)}
            className={`h-9 min-w-9 rounded-full px-3 text-[0.85rem] font-semibold transition-[background-color,color,transform] active:scale-95 ${year === y ? "bg-frame text-frame-content" : "bg-base-content/6 hover:bg-base-content/10"}`}
          >
            Y{y}
          </button>
        ))}
      </div>
    </section>
  );
}

export default function Subjects() {
  const { state } = useStore();
  return (
    <div className="space-y-6">
      <PageHeader kicker="Your campus" title="Subjects" sub={`Four body systems, ${lectures.length} lectures. Each subject keeps its own colour so you always know where you are.`} />
      <YearPicker />
      <div className="grid gap-5 md:grid-cols-2">
        {Object.entries(categories).map(([k, c], i) => {
          const p = subjectProgress(state, k);
          const t = TONE[c.tone];
          return (
            <Link
              key={k}
              to={`/subjects/${k}`}
              className="surface surface-hover animate-rise group flex flex-col overflow-hidden"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className={`relative flex items-start gap-4 p-6 ${t.tile}`}>
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-base-100/75">
                  <CategoryIcon category={k} size={26} />
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-[1.35rem] leading-tight font-bold tracking-[-0.025em] text-base-content">{c.label}</h2>
                  <p className="mt-1 text-[0.88rem] font-medium text-base-content/70">{c.blurb}</p>
                </div>
                <ProgressRing value={p.pct} size={52} stroke={5} tone={c.tone} label={`${p.pct}% read`} />
              </div>
              <ul className="flex-1 divide-y divide-base-content/6 px-6 py-2">
                {p.lectures.map((l) => {
                  const st = lectureStatus(state, l.id);
                  return (
                    <li key={l.id} className="flex items-center gap-3 py-2.5 text-[0.9rem]">
                      <span className={`grid size-5 shrink-0 place-items-center rounded-full ${st === "done" ? "bg-primary text-primary-content" : st === "active" ? `${t.soft} ${t.text}` : "border border-base-content/20"}`} aria-label={st === "done" ? "Completed" : st === "active" ? "In progress" : "Not started"}>
                        {st === "done" && <Check size={11} strokeWidth={3} />}
                        {st === "active" && <span className={`size-1.5 rounded-full ${t.bg}`} />}
                      </span>
                      <span className="min-w-0 flex-1 truncate font-medium">{l.title}</span>
                    </li>
                  );
                })}
              </ul>
              <span className="flex items-center justify-between border-t border-base-content/6 px-6 py-3.5 text-[0.85rem] font-semibold">
                <span className="text-muted">
                  {p.done} of {p.lectures.length} completed
                </span>
                <span className="inline-flex items-center gap-1 text-primary">
                  Enter subject <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
