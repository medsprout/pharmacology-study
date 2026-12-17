import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { categories } from "../data/index.js";
import { lectureFor, survivalSubjects } from "../data/survival/content.js";
import { isRevised, revisedCount, subjectMinutes } from "../lib/survival.js";
import { useStore } from "../lib/store.jsx";
import { Bar } from "../components/ui.jsx";
import { PageHeader } from "../components/campus.jsx";

/**
 * Survival Mode, the way in: one list of subjects and nothing else.
 *
 * Everything here is one click from a summary, so the page carries no dashboard, no counters
 * beyond a single line, and no decisions to make before a student can start reading.
 */

/** Subjects in course order, split under their subject area. */
function useGroups() {
  return useMemo(() => {
    const groups = [];
    for (const s of survivalSubjects) {
      const lecture = lectureFor(s);
      const key = lecture?.category || "other";
      const last = groups.at(-1);
      const item = { ...s, minutes: subjectMinutes(s) };
      if (last && last.key === key) last.items.push(item);
      else groups.push({ key, label: categories[key]?.label || "Other", items: [item] });
    }
    return groups;
  }, []);
}

function Row({ subject, done }) {
  return (
    <li>
      <Link
        to={`/survival/${subject.slug}`}
        className="group flex items-center gap-4 border-b border-base-content/10 py-4 transition-colors hover:text-primary"
      >
        <span
          className={`grid size-6 shrink-0 place-items-center rounded-full border transition-colors ${
            done ? "border-success bg-success text-success-content" : "border-base-content/25 group-hover:border-primary"
          }`}
          aria-hidden="true"
        >
          {done && <Check size={13} strokeWidth={3} />}
        </span>
        <span className="min-w-0 flex-1 text-[1.05rem] leading-snug font-semibold">{subject.title}</span>
        {subject.minutes ? <span className="shrink-0 text-[0.85rem] text-muted tabular-nums">{subject.minutes} min</span> : null}
        {done && <span className="sr-only">Revised</span>}
      </Link>
    </li>
  );
}

export default function Survival() {
  const { state } = useStore();
  const groups = useGroups();
  const done = revisedCount(state);
  const total = survivalSubjects.length;

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        kicker="Survival Mode"
        title="Pick a subject"
        sub="Each one is its lecture, condensed to what an exam asks for. Open it, read it, test yourself."
      />

      <p className="mt-7 mb-1.5 flex items-baseline justify-between gap-3 text-[0.88rem] text-muted">
        <span>
          <strong className="font-semibold text-base-content tabular-nums">{done}</strong> of {total} revised
        </span>
        {done > 0 && <span className="tabular-nums">{Math.round((done / total) * 100)}%</span>}
      </p>
      <Bar value={(done / total) * 100} tone="mint" />

      <div className="mt-9 space-y-9">
        {groups.map((g) => (
          <section key={g.key}>
            <h2 className="mb-1 text-[0.78rem] font-bold tracking-[0.08em] text-muted uppercase">{g.label}</h2>
            <ul className="border-t border-base-content/10">
              {g.items.map((s) => (
                <Row key={s.slug} subject={s} done={isRevised(state, s)} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
