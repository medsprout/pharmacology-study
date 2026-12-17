import { useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarClock, Clock, Flame, Target, TrendingDown, Zap } from "lucide-react";
import { categories } from "../data/index.js";
import { SURVIVAL_MINUTES, SURVIVAL_STEPS, survivalLectures } from "../data/survival/index.js";
import { allSurvival, nextUp, survivalOverview, weakLectures } from "../lib/survival.js";
import { useStore } from "../lib/store.jsx";
import { Bar, CategoryIcon, ProgressRing, TONE } from "../components/ui.jsx";
import { PageHeader, SectionHeader } from "../components/campus.jsx";

const today = () => new Date().toISOString().slice(0, 10);

/** The countdown, and the one control that sets it. Shares plan.examDate with the planner. */
function ExamCountdown({ days, examDate, onChange, minutesLeft }) {
  const hours = Math.floor(minutesLeft / 60);
  const perDay = days > 0 ? Math.ceil(minutesLeft / days) : null;
  return (
    <section className="surface overflow-hidden px-6 py-7 sm:px-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          {days == null ? (
            <>
              <p className="h-section">When is the exam?</p>
              <p className="mt-1.5 max-w-md text-[0.92rem] text-muted">
                Set a date and Survival Mode works out how much revision is left and how much to do each day.
              </p>
            </>
          ) : days >= 0 ? (
            <>
              <p className="flex items-baseline gap-2.5">
                <span className="text-[3.4rem] leading-none font-bold tracking-[-0.04em] tabular-nums">{days}</span>
                <span className="text-[1.05rem] font-semibold text-muted">{days === 1 ? "day to go" : "days to go"}</span>
              </p>
              <p className="mt-2.5 max-w-md text-[0.92rem] text-muted">
                {minutesLeft > 0 ? (
                  <>
                    About{" "}
                    <strong className="font-semibold text-base-content tabular-nums">
                      {hours >= 1 ? `${hours} h ${minutesLeft % 60} min` : `${minutesLeft} min`}
                    </strong>{" "}
                    of revision left
                    {perDay ? (
                      <>
                        {" "}
                        — roughly <strong className="font-semibold text-base-content tabular-nums">{perDay} min a day</strong>.
                      </>
                    ) : (
                      "."
                    )}
                  </>
                ) : (
                  "Every lecture is revised. Use the Final Sprints to keep it fresh."
                )}
              </p>
            </>
          ) : (
            <>
              <p className="h-section">Exam day has passed</p>
              <p className="mt-1.5 text-[0.92rem] text-muted">Set a new date when the next one is scheduled.</p>
            </>
          )}
        </div>
        <label className="block shrink-0 md:w-56">
          <span className="mb-1.5 flex items-center gap-1.5 text-[0.8rem] font-semibold text-muted">
            <CalendarClock size={14} aria-hidden="true" /> Exam date
          </span>
          <input
            type="date"
            value={examDate}
            min={today()}
            onChange={(e) => onChange(e.target.value)}
            className="input h-11 w-full rounded-full border-base-content/10 bg-base-200/60"
          />
        </label>
      </div>
    </section>
  );
}

/** One lecture, as a row: progress, readiness and the two ways in. */
function LectureRow({ row }) {
  const cat = categories[row.lecture.category];
  const tone = TONE[cat.tone];
  const pct = Math.round((row.doneCount / row.stepTotal) * 100);
  return (
    <li>
      <Link
        to={`/survival/${row.lecture.id}`}
        className="surface-hover group flex items-center gap-4 rounded-[1.25rem] px-4 py-4 sm:gap-5 sm:px-5"
      >
        <span className={`grid size-11 shrink-0 place-items-center rounded-2xl ${tone.tile}`}>
          <CategoryIcon category={row.lecture.category} size={18} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="truncate font-semibold">{row.lecture.title}</span>
            {row.complete && <span className="chip chip-done !py-0 !text-[0.66rem]">revised</span>}
            {row.sprintDone && <span className="chip chip-active !py-0 !text-[0.66rem]">sprinted</span>}
          </span>
          <span className="mt-1 block text-[0.8rem] text-muted">
            {row.doneCount}/{row.stepTotal} steps · about {row.minutes} min
            {row.accuracy != null ? ` · ${row.accuracy}% correct` : ""}
          </span>
          <Bar value={pct} tone={cat.tone} className="mt-2 max-w-xs" />
        </span>
        <ProgressRing value={row.readiness} size={40} stroke={4} tone={cat.tone} label={`${row.readiness}% ready`} />
        <ArrowRight size={16} className="hidden shrink-0 text-faint transition-transform group-hover:translate-x-0.5 sm:block" aria-hidden="true" />
      </Link>
    </li>
  );
}

export default function Survival() {
  const { state, setPlan } = useStore();
  const o = useMemo(() => survivalOverview(state), [state]);
  const rows = useMemo(() => allSurvival(state), [state]);
  const weak = useMemo(() => weakLectures(state), [state]);
  const next = useMemo(() => nextUp(state), [state]);

  const figures = [
    { label: "Lectures revised", value: `${o.lecturesDone}/${o.lectures}` },
    { label: "Revision done", value: `${o.progress}%` },
    { label: "Exam readiness", value: `${o.readiness}%` },
    { label: "Final sprints", value: `${o.sprintsDone}/${o.lectures}` },
  ];

  return (
    <div className="mx-auto max-w-[80rem] space-y-12">
      <PageHeader
        kicker="Survival Mode"
        title="Revise fast, before the exam"
        sub={`Every lecture condensed to its highest-yield parts — ${survivalLectures.length} lectures, about ${Math.round(SURVIVAL_MINUTES / 60)} hours in total. Each one is the lecture's own wording, cut down, not rewritten.`}
      />

      <section>
        <dl className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {figures.map((f) => (
            <div key={f.label} className="tile">
              <dd className="text-[1.9rem] leading-none font-bold tracking-[-0.03em] tabular-nums">{f.value}</dd>
              <dt className="mt-1.5 text-[0.76rem] text-muted">{f.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <ExamCountdown days={o.daysLeft} examDate={state.plan.examDate} onChange={(v) => setPlan({ examDate: v })} minutesLeft={o.minutesLeft} />

      {next && (
        <section>
          <SectionHeader title="Start here" sub="Picked from what you have revised and what you are getting wrong." />
          <Link
            to={`/survival/${next.row.lecture.id}`}
            className="surface-hover group flex flex-col gap-4 rounded-[1.5rem] px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-7"
          >
            <span className="min-w-0">
              <span className="flex items-center gap-2 text-[0.78rem] font-semibold text-primary">
                <Target size={13} aria-hidden="true" /> Recommended next
              </span>
              <span className="mt-1.5 block text-[1.25rem] leading-tight font-bold">{next.row.lecture.title}</span>
              <span className="mt-1 block text-[0.88rem] text-muted">
                {next.why} · about {next.row.minutes} min
              </span>
            </span>
            <span className="btn btn-primary shrink-0 self-start sm:self-auto">
              <Flame size={15} aria-hidden="true" /> Revise it
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </Link>
        </section>
      )}

      <section>
        <SectionHeader
          title="Every lecture"
          sub={`Six steps each — ${SURVIVAL_STEPS.map((s) => s.label).join(" · ")} — then a Final Sprint.`}
        />
        <ul className="space-y-2">
          {rows.map((r) => (
            <LectureRow key={r.lecture.id} row={r} />
          ))}
        </ul>
      </section>

      <section>
        <SectionHeader title="Weak topics" sub="Under 70% correct after at least three questions. Revise these first." />
        {weak.length ? (
          <ul className="space-y-2">
            {weak.map((r) => (
              <li key={r.lecture.id}>
                <Link to={`/survival/${r.lecture.id}`} className="surface-hover flex items-center gap-4 rounded-[1.25rem] px-4 py-3.5 sm:px-5">
                  <TrendingDown size={16} className="shrink-0 text-error" aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{r.lecture.title}</span>
                    <span className="text-[0.8rem] text-muted">
                      {r.accuracy}% correct over {r.answered} questions
                    </span>
                  </span>
                  <Bar value={r.accuracy} tone="error" className="hidden max-w-32 sm:block" />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="measure text-[0.95rem] text-muted">
            Nothing flagged yet. Answer a few quick tests and the lectures you are getting wrong will be listed here.
          </p>
        )}
      </section>

      <section>
        <SectionHeader title="Final Sprint" sub="The night before: one pass through a whole lecture in 10-15 minutes, then five questions." />
        <ul className="grid gap-2 sm:grid-cols-2">
          {rows.map((r) => (
            <li key={r.lecture.id}>
              <Link
                to={`/survival/${r.lecture.id}?step=sprint`}
                className="surface-hover flex items-center gap-3 rounded-[1.25rem] px-4 py-3.5"
              >
                <Zap size={15} className={r.sprintDone ? "shrink-0 text-success" : "shrink-0 text-faint"} aria-hidden="true" />
                <span className="min-w-0 flex-1 truncate text-[0.92rem] font-medium">{r.lecture.short}</span>
                {r.sprint ? (
                  <span className="shrink-0 text-[0.78rem] font-semibold tabular-nums text-muted">
                    {r.sprint.score}/{r.sprint.total}
                  </span>
                ) : (
                  <span className="inline-flex shrink-0 items-center gap-1 text-[0.78rem] text-faint">
                    <Clock size={11} aria-hidden="true" /> {r.minutes} min
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
