import { useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, Clock, Layers, ListChecks, Search, X } from "lucide-react";
import { categories, lectures } from "../data/index.js";
import { lectureAccuracy, lectureProgress, lectureStatus, subjectProgress, useStore } from "../lib/store.jsx";
import { isLocked } from "../data/plans.js";
import { CategoryIcon, ProgressRing, Segmented, TONE } from "../components/ui.jsx";
import { EmptyState, SectionHeader, StatTrio, StatusChip } from "../components/campus.jsx";

const FILTERS = [
  { value: "all", label: "All" },
  { value: "todo", label: "Not started" },
  { value: "active", label: "In progress" },
  { value: "done", label: "Completed" },
];

export default function Subject() {
  const { cat } = useParams();
  const { state } = useStore();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("all");
  const c = categories[cat];
  const p = c ? subjectProgress(state, cat) : null;
  const list = useMemo(() => {
    if (!p) return [];
    const needle = q.trim().toLowerCase();
    return p.lectures.filter((l) => {
      if (filter !== "all" && lectureStatus(state, l.id) !== filter) return false;
      if (!needle) return true;
      return [l.title, l.summary, ...l.sections.map((s) => s.title)].join(" ").toLowerCase().includes(needle);
    });
  }, [p, q, filter, state]);
  if (!c) return <Navigate to="/subjects" replace />;
  const t = TONE[c.tone];
  const recent = p.lectures.filter((l) => state.lectures[l.id]?.lastVisit).sort((a, b) => state.lectures[b.id].lastVisit - state.lectures[a.id].lastVisit);

  return (
    <div className="space-y-7">
      <header className={`animate-rise relative overflow-hidden rounded-[1.75rem] p-6 sm:p-8 ${t.tile}`}>
        <span className="pointer-events-none absolute -top-20 -right-10 size-64 rounded-full bg-base-100/25" aria-hidden="true" />
        <div className="relative grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="flex items-start gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-base-100/80 sm:size-16">
              <CategoryIcon category={cat} size={28} />
            </span>
            <div className="min-w-0">
              <p className="text-[0.82rem] font-semibold">Subject · {p.lectures.length} lectures</p>
              <h1 className="h-display mt-1 text-base-content">{c.label}</h1>
              <p className="mt-2 max-w-xl text-[0.95rem] font-medium text-base-content/70">{c.blurb}</p>
            </div>
          </div>
          <div className="flex w-full items-center gap-3 sm:w-auto sm:gap-4">
            <ProgressRing value={p.pct} size={64} stroke={6} tone={c.tone} label={`${p.pct}% of ${c.label} read`} />
            <StatTrio className="min-w-0 flex-1 sm:w-[17rem] sm:flex-none [&_.tile]:bg-base-100/70 [&_.tile]:text-base-content [&_.tile:last-child]:border-base-content/15 [&_.tile:last-child]:bg-transparent" items={[{ label: "Lectures", value: p.lectures.length }, { label: "Completed", value: p.done }, { label: "Remaining", value: p.lectures.length - p.done }]} />
          </div>
        </div>
      </header>

      <div className="grid gap-7 lg:grid-cols-[1fr_18rem]">
        <section className="min-w-0" aria-labelledby="lectures">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <h2 id="lectures" className="h-section mr-auto">
              Lectures
            </h2>
            <label className="relative block sm:w-64">
              <span className="sr-only">Search this subject</span>
              <Search size={16} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-faint" aria-hidden="true" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search lectures and sections" className="input h-10 w-full rounded-full border-base-content/10 bg-base-100 pr-9 pl-10 text-[0.88rem]" />
              {q && (
                <button type="button" onClick={() => setQ("")} className="absolute top-1/2 right-2 grid size-7 -translate-y-1/2 place-items-center rounded-full hover:bg-base-content/8" aria-label="Clear search">
                  <X size={14} />
                </button>
              )}
            </label>
          </div>
          <div className="no-scrollbar -mx-4 mb-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            <Segmented label="Filter by status" value={filter} onChange={setFilter} options={FILTERS} />
          </div>

          {list.length ? (
            <ol className="space-y-3">
              {list.map((l) => {
                const n = lectures.indexOf(l) + 1;
                const st = isLocked(l.id) ? "locked" : lectureStatus(state, l.id);
                const pct = lectureProgress(state, l.id);
                const acc = lectureAccuracy(state, l.id);
                return (
                  <li key={l.id}>
                    <Link to={`/lecture/${l.id}`} className="surface surface-hover group grid grid-cols-[auto_1fr] gap-x-4 gap-y-3 p-5 sm:grid-cols-[auto_1fr_auto] sm:items-center">
                      <span className={`grid size-11 place-items-center rounded-full text-[0.95rem] font-bold tabular-nums ${t.tile}`}>{String(n).padStart(2, "0")}</span>
                      <span className="min-w-0">
                        <span className="block text-[1.05rem] leading-snug font-bold tracking-[-0.015em] transition-colors group-hover:text-primary">{l.title}</span>
                        <span className="mt-1 line-clamp-2 block text-[0.86rem] text-muted">{l.summary}</span>
                        <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.76rem] text-faint">
                          <span className="inline-flex items-center gap-1">
                            <Clock size={12} aria-hidden="true" /> {l.sections.length} sections
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Layers size={12} aria-hidden="true" /> {l.flashcards.length} cards
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <ListChecks size={12} aria-hidden="true" /> {acc ? `${acc.pct}% on ${acc.answered} questions` : `${l.mcqs.length} questions`}
                          </span>
                        </span>
                      </span>
                      <span className="col-span-2 flex items-center gap-3 sm:col-span-1 sm:flex-col sm:items-end">
                        <StatusChip status={st} />
                        <span className="text-[0.75rem] font-semibold text-muted tabular-nums">{pct}% read</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          ) : (
            <EmptyState icon={Search} title="No lectures match" action={<button type="button" className="btn btn-sm" onClick={() => (setQ(""), setFilter("all"))}>Clear filters</button>}>
              Try another word or status.
            </EmptyState>
          )}
        </section>

        <aside className="space-y-5">
          <section className="surface p-5" aria-labelledby="recent-sub">
            <SectionHeader id="recent-sub" title="Recently studied" />
            {recent.length ? (
              <ul className="space-y-3">
                {recent.slice(0, 3).map((l) => {
                  const last = l.sections.find((s) => s.id === state.lectures[l.id].last);
                  return (
                    <li key={l.id}>
                      <Link to={`/lecture/${l.id}${last ? `?s=${last.id}` : ""}`} className="group block">
                        <span className="block text-[0.9rem] font-semibold group-hover:text-primary">{l.short}</span>
                        <span className="block truncate text-[0.78rem] text-muted">{last ? last.title : "Opened"}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="text-[0.85rem] text-muted">Lectures you open in this subject will appear here.</p>
            )}
          </section>
          <section className="surface p-5" aria-labelledby="practice-sub">
            <SectionHeader id="practice-sub" title="Practise this subject" />
            <div className="grid gap-2">
              <Link to="/questions" className="flex items-center justify-between rounded-2xl bg-base-content/4 px-4 py-3 text-[0.88rem] font-semibold transition-colors hover:bg-base-content/7">
                Question bank <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link to="/flashcards" className="flex items-center justify-between rounded-2xl bg-base-content/4 px-4 py-3 text-[0.88rem] font-semibold transition-colors hover:bg-base-content/7">
                Flashcards <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
