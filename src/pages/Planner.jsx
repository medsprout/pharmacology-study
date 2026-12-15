import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, CalendarClock, CalendarPlus, Check, Layers, ListChecks, Play, Trash2 } from "lucide-react";
import { categories, lectureById, lectures } from "../data/index.js";
import { lectureProgress, lectureStatus, today, useStore } from "../lib/store.jsx";
import { CategoryIcon, TONE } from "../components/ui.jsx";
import { EmptyState, PageHeader, SectionHeader, StatTrio, StatusChip } from "../components/campus.jsx";

const KINDS = {
  read: { label: "Reading", icon: BookOpen, tile: "bg-lav text-lav-ink", tab: "" },
  cards: { label: "Flashcards", icon: Layers, tile: "bg-sky text-sky-ink", tab: "/cards" },
  quiz: { label: "Quiz", icon: ListChecks, tile: "bg-butter text-butter-ink", tab: "/quiz" },
};

const fmtDay = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" });
const daysUntil = (iso) => Math.round((Date.parse(`${iso}T12:00:00`) - Date.parse(`${today()}T12:00:00`)) / 86_400_000);

function PathCard({ l, i, state, current, onPlan }) {
  const st = lectureStatus(state, l.id);
  const pct = lectureProgress(state, l.id);
  const c = categories[l.category];
  const t = TONE[c.tone];
  const hi = current;
  const last = l.sections.find((s) => s.id === state.lectures[l.id]?.last);
  return (
    <article
      className={`relative rounded-[1.5rem] p-5 transition-shadow duration-300 ${hi ? `${t.tile} shadow-[var(--e-3)] lg:-rotate-[1.2deg]` : "surface"} ${i % 2 ? "lg:col-start-3" : "lg:col-start-1"} lg:[grid-row:var(--r)]`}
      style={{ "--r": `${i + 1} / span 2` }}
      aria-label={`${l.title}: ${st === "done" ? "completed" : st === "active" ? `${pct}% read` : "not started"}`}
    >
      <span className={`absolute top-1/2 hidden size-3 -translate-y-1/2 rounded-full border-2 border-base-200 bg-primary lg:block ${i % 2 ? "-left-[2.075rem]" : "-right-[2.075rem]"}`} aria-hidden="true" />
      <span className={`badge-ic absolute top-4 right-4 ${hi ? "bg-base-100/75" : t.tile}`} aria-hidden="true">
        <CategoryIcon category={l.category} size={16} />
      </span>
      <h3 className={`h-card pr-12 ${hi ? "text-base-content" : ""}`}>{l.title}</h3>
      <p className={`mt-1.5 line-clamp-2 text-[0.86rem] leading-relaxed ${hi ? "font-medium text-base-content/70" : "text-muted"}`}>{l.summary}</p>
      <div className="mt-4 flex items-center gap-2">
        {hi ? (
          <Link to={`/lecture/${l.id}${last ? `?s=${last.id}` : ""}`} className="inline-flex items-center gap-2 rounded-full bg-base-100 px-3.5 py-1.5 text-[0.8rem] font-semibold text-base-content shadow-[var(--e-1)]">
            <Play size={13} className="fill-current" aria-hidden="true" /> Reading · {pct}%
          </Link>
        ) : (
          <StatusChip status={st} label={st === "active" ? `${pct}% read` : undefined} />
        )}
        <span className="ml-auto flex items-center gap-1.5">
          <button type="button" onClick={() => onPlan(l.id)} className={`icon-btn size-9 ${hi ? "bg-base-100/60 hover:bg-base-100" : ""}`} aria-label={`Schedule ${l.short}`} title="Schedule a session">
            <CalendarPlus size={16} aria-hidden="true" />
          </button>
          <Link to={`/lecture/${l.id}`} className={`grid size-9 place-items-center rounded-full transition-transform active:scale-95 ${hi ? "bg-frame text-frame-content" : "bg-frame text-frame-content"}`} aria-label={`Open ${l.short}`}>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </span>
      </div>
    </article>
  );
}

function Session({ item, onToggle, onRemove }) {
  const k = KINDS[item.kind];
  const l = lectureById[item.lectureId];
  const d = daysUntil(item.date);
  const when = d === 0 ? "Today" : d === 1 ? "Tomorrow" : d === -1 ? "Yesterday" : fmtDay(item.date);
  return (
    <li className={`rounded-[1.5rem] p-1.5 ${k.tile} ${item.done ? "opacity-60" : ""}`}>
      <div className="flex items-center gap-2 px-3 pt-2 pb-2.5">
        <k.icon size={15} aria-hidden="true" />
        <span className="text-[0.82rem] font-semibold">{k.label}</span>
        <span className={`ml-auto text-[0.78rem] font-semibold tabular-nums ${d < 0 && !item.done ? "text-error" : ""}`}>{when}</span>
      </div>
      <div className="rounded-[1.15rem] bg-base-100/80 p-3.5 text-base-content">
        <p className={`text-[0.9rem] leading-snug font-semibold ${item.done ? "line-through" : ""}`}>{l.title}</p>
        <div className="mt-3 flex items-center gap-1.5">
          <Link to={`/lecture/${l.id}${k.tab}`} className="inline-flex items-center gap-1.5 rounded-full bg-base-content/6 px-3 py-1.5 text-[0.78rem] font-semibold transition-colors hover:bg-base-content/10">
            Start <ArrowRight size={13} aria-hidden="true" />
          </Link>
          <button type="button" onClick={onRemove} className="icon-btn ml-auto size-8" aria-label={`Remove ${k.label} session for ${l.short}`}>
            <Trash2 size={14} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onToggle}
            aria-pressed={!!item.done}
            className={`grid size-8 place-items-center rounded-full transition-colors ${item.done ? "bg-primary text-primary-content" : "bg-frame text-frame-content"}`}
            aria-label={item.done ? "Mark as not done" : "Mark as done"}
          >
            <Check size={15} strokeWidth={2.8} aria-hidden="true" />
          </button>
        </div>
      </div>
    </li>
  );
}

export default function Planner() {
  const { state, setPlan } = useStore();
  const { items, examDate } = state.plan;
  const [form, setForm] = useState({ lectureId: lectures[0].id, kind: "read", date: today() });

  const done = lectures.filter((l) => lectureStatus(state, l.id) === "done");
  const recent = lectures.filter((l) => state.lectures[l.id]?.lastVisit && lectureStatus(state, l.id) !== "done").sort((a, b) => state.lectures[b.id].lastVisit - state.lectures[a.id].lastVisit)[0];
  const sectionsLeft = lectures.reduce((n, l) => n + l.sections.length - (state.lectures[l.id]?.visited?.length || 0), 0);
  const left = examDate ? daysUntil(examDate) : null;
  const pace = left > 0 ? Math.ceil(sectionsLeft / left) : null;
  const sorted = [...items].sort((a, b) => (a.done - b.done) || a.date.localeCompare(b.date));

  const add = (e) => {
    e?.preventDefault();
    setPlan((p) => ({ items: [...p.items, { ...form, id: `${Date.now()}`, done: false }] }));
  };
  const planFor = (lectureId) => {
    setForm((f) => ({ ...f, lectureId }));
    document.getElementById("plan-form")?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => document.getElementById("plan-kind")?.focus(), 300);
  };

  return (
    <div className="space-y-7">
      <PageHeader kicker="Study planner" title="My learning plan" sub="Your lectures as a path, with the sessions you schedule beside it.">
        <StatTrio className="w-full md:w-[22rem]" items={[{ label: "Total", value: lectures.length }, { label: "Completed", value: done.length }, { label: "Upcoming", value: lectures.length - done.length }]} />
      </PageHeader>

      <div className="grid gap-7 xl:grid-cols-[1fr_21rem]">
        <section className="min-w-0" aria-labelledby="path">
          <h2 id="path" className="sr-only">
            Lecture path
          </h2>
          <div className="relative">
            <span className="path-line absolute top-6 bottom-6 left-1/2 hidden w-1 -translate-x-1/2 lg:block" aria-hidden="true" />
            <ol className="grid gap-4 lg:grid-cols-[1fr_3.4rem_1fr] lg:gap-x-0 lg:gap-y-3">
              {lectures.map((l, i) => (
                <li key={l.id} className="contents">
                  <PathCard l={l} i={i} state={state} current={recent?.id === l.id} onPlan={planFor} />
                </li>
              ))}
            </ol>
          </div>
        </section>

        <aside className="order-first space-y-5 xl:sticky xl:top-24 xl:order-none xl:self-start">
          <section className="surface p-5" aria-labelledby="exam-date">
            <SectionHeader id="exam-date" title="Exam date" />
            <label className="block">
              <span className="sr-only">Exam date</span>
              <input type="date" value={examDate} min={today()} onChange={(e) => setPlan({ examDate: e.target.value })} className="input h-11 w-full rounded-full border-base-content/10 bg-base-200/60" />
            </label>
            {examDate ? (
              <p className="mt-3 flex items-start gap-2.5 text-[0.86rem]">
                <CalendarClock size={17} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  {left > 0 ? (
                    <>
                      <span className="font-bold tabular-nums">{left}</span> {left === 1 ? "day" : "days"} left · {sectionsLeft} sections to read, about <span className="font-bold tabular-nums">{pace}</span> a day.
                    </>
                  ) : left === 0 ? (
                    "Your exam is today. Good luck."
                  ) : (
                    "This date has passed. Set your next exam."
                  )}
                </span>
              </p>
            ) : (
              <p className="mt-3 text-[0.84rem] text-muted">Set it to see days left and a daily reading pace.</p>
            )}
          </section>

          <section aria-labelledby="sessions">
            <SectionHeader id="sessions" title="My sessions" sub={items.length ? `${items.filter((x) => !x.done).length} to do` : undefined} />
            <form id="plan-form" onSubmit={add} className="surface mb-3 grid gap-2 p-3.5">
              <div className="grid grid-cols-2 gap-2">
                <label>
                  <span className="sr-only">Session type</span>
                  <select id="plan-kind" value={form.kind} onChange={(e) => setForm({ ...form, kind: e.target.value })} className="select select-sm h-10 w-full rounded-full border-base-content/10 bg-base-200/60">
                    {Object.entries(KINDS).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  <span className="sr-only">Date</span>
                  <input type="date" required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="input input-sm h-10 w-full rounded-full border-base-content/10 bg-base-200/60" />
                </label>
              </div>
              <label>
                <span className="sr-only">Lecture</span>
                <select value={form.lectureId} onChange={(e) => setForm({ ...form, lectureId: e.target.value })} className="select select-sm h-10 w-full rounded-full border-base-content/10 bg-base-200/60">
                  {lectures.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.title}
                    </option>
                  ))}
                </select>
              </label>
              <button type="submit" className="btn btn-ink btn-sm h-10">
                <CalendarPlus size={15} aria-hidden="true" /> Add session
              </button>
            </form>
            {sorted.length ? (
              <ul className="space-y-3">
                {sorted.map((it) => (
                  <Session
                    key={it.id}
                    item={it}
                    onToggle={() => setPlan((p) => ({ items: p.items.map((x) => (x.id === it.id ? { ...x, done: !x.done } : x)) }))}
                    onRemove={() => setPlan((p) => ({ items: p.items.filter((x) => x.id !== it.id) }))}
                  />
                ))}
              </ul>
            ) : (
              <EmptyState icon={CalendarPlus} title="No sessions yet">
                Schedule reading, flashcards or a quiz for any lecture. Sessions stay on this device.
              </EmptyState>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}
