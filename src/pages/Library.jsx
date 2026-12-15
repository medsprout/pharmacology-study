import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FileText, Images, Layers, ListChecks, Search, X } from "lucide-react";
import { categories, lectures } from "../data/index.js";
import { lectureAccuracy, lectureProgress, lectureStatus, useStore } from "../lib/store.jsx";
import { isLocked } from "../data/plans.js";
import { CategoryIcon, Segmented, TONE } from "../components/ui.jsx";
import { EmptyState, PageHeader, StatusChip } from "../components/campus.jsx";
import { Tip } from "../components/ui/tip.jsx";

/** One lecture as a card in the reference's style: title, line, status chip, corner badge and quick actions. */
function LectureCard({ l, n, state }) {
  const nav = useNavigate();
  const pct = lectureProgress(state, l.id);
  const acc = lectureAccuracy(state, l.id);
  const st = isLocked(l.id) ? "locked" : lectureStatus(state, l.id);
  const t = TONE[categories[l.category].tone];
  const actions = [
    { label: "Notes", icon: FileText, to: `/lecture/${l.id}` },
    l.slides && { label: "Slides", icon: Images, to: `/lecture/${l.id}/slides` },
    { label: "Flashcards", icon: Layers, to: `/lecture/${l.id}/cards` },
    { label: "Quiz", icon: ListChecks, to: `/lecture/${l.id}/quiz` },
  ].filter(Boolean);
  return (
    <li className="surface surface-hover group relative flex flex-col p-5 sm:p-6">
      <span className={`badge-ic absolute top-5 right-5 ${t.tile}`} aria-hidden="true">
        <CategoryIcon category={l.category} size={16} />
      </span>
      <p className="pr-12 text-[0.75rem] font-semibold text-faint tabular-nums">
        Lecture {String(n).padStart(2, "0")} · {categories[l.category].short}
      </p>
      <h3 className="h-card mt-2 pr-10">
        <Link to={`/lecture/${l.id}`} className="after:absolute after:inset-0 after:rounded-[1.5rem] focus-visible:outline-none">
          {l.title}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-2 text-[0.88rem] leading-relaxed text-muted">{l.summary}</p>
      <p className="mt-2 text-[0.76rem] text-faint">
        {l.lecturer} · {l.sections.length} sections · {acc ? `quiz ${acc.pct}%` : `${l.mcqs.length} questions`}
      </p>
      <div className="mt-auto flex items-center gap-2 pt-5">
        <StatusChip status={st} label={st === "active" ? `${pct}% read` : undefined} />
        <span className="ml-auto flex items-center gap-1.5">
          {actions.map((a) => (
            <Tip key={a.label} label={a.label} side="top">
              <button type="button" onClick={() => nav(a.to)} className="icon-btn relative z-10 size-9" aria-label={`${a.label}: ${l.short}`}>
                <a.icon size={16} aria-hidden="true" />
              </button>
            </Tip>
          ))}
        </span>
      </div>
    </li>
  );
}

export default function Library() {
  const { state } = useStore();
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return lectures.filter((l) => (cat === "all" || l.category === cat) && (!needle || [l.title, l.summary, l.lecturer, ...l.sections.map((s) => s.title)].join(" ").toLowerCase().includes(needle)));
  }, [cat, q]);
  const sections = lectures.reduce((n, l) => n + l.sections.length, 0);

  return (
    <div className="space-y-6">
      <PageHeader kicker="Lecture library" title="Lectures" sub={`${lectures.length} lectures and ${sections} sections, each with slides, Arabic explanations, flashcards and questions.`} />

      <div className="animate-rise flex flex-col gap-3 lg:flex-row lg:items-center">
        <label className="relative block lg:w-80">
          <span className="sr-only">Search lectures</span>
          <Search size={16} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-faint" aria-hidden="true" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search titles, topics, lecturers" className="input h-11 w-full rounded-full border-base-content/10 bg-base-100 pr-9 pl-10 text-[0.9rem]" />
          {q && (
            <button type="button" onClick={() => setQ("")} className="absolute top-1/2 right-2 grid size-7 -translate-y-1/2 place-items-center rounded-full hover:bg-base-content/8" aria-label="Clear search">
              <X size={14} />
            </button>
          )}
        </label>
        <div className="no-scrollbar -mx-4 overflow-x-auto px-4 lg:mx-0 lg:ml-auto lg:px-0">
          <Segmented
            label="Filter by subject"
            value={cat}
            onChange={setCat}
            options={[{ value: "all", label: "All" }, ...Object.entries(categories).map(([value, c]) => ({ value, label: c.short }))]}
          />
        </div>
      </div>

      {list.length ? (
        <ol className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,18rem),1fr))] gap-4">
          {list.map((l) => (
            <LectureCard key={l.id} l={l} n={lectures.indexOf(l) + 1} state={state} />
          ))}
        </ol>
      ) : (
        <EmptyState
          icon={Search}
          title={`Nothing matches “${q}”`}
          action={
            <button type="button" className="btn btn-sm" onClick={() => (setQ(""), setCat("all"))}>
              Clear search
            </button>
          }
        >
          Search covers lecture titles, summaries and section headings. For drugs and terms, try the main search.
        </EmptyState>
      )}
    </div>
  );
}
