import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Check, Flame, Layers, ListChecks, Play } from "lucide-react";
import { categories, lectures } from "../data/index.js";
import { activitySeries, dueCards, lectureProgress, lectureStatus, overallStats, reviewedDueCards, subjectProgress, todayLog, upcomingReviews, useStore } from "../lib/store.jsx";
import { CategoryIcon, TONE } from "../components/ui.jsx";
import { PremiumBanner, SectionHeader, StatTrio, StatusChip, SubjectTile, TextLink, WeekStreak, longestStreak } from "../components/campus.jsx";

const ActivityChart = lazy(() => import("../components/charts.jsx").then((m) => ({ default: m.ActivityChart })));

function greeting() {
  const h = new Date().getHours();
  return h < 5 ? "Good evening" : h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}

function ContinueCard({ state }) {
  const recent = lectures.filter((l) => state.lectures[l.id]?.lastVisit).sort((a, b) => state.lectures[b.id].lastVisit - state.lectures[a.id].lastVisit);
  const current = recent[0] || lectures[0];
  const st = state.lectures[current.id];
  const i = Math.max(0, current.sections.findIndex((s) => s.id === st?.last));
  const sec = current.sections[i];
  const pct = lectureProgress(state, current.id);
  const t = TONE[categories[current.category].tone];
  const next = current.sections.slice(i + 1, i + 3);
  return (
    <section className={`@container relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-6 sm:p-7 ${t.tile}`} aria-labelledby="continue">
      <span className="pointer-events-none absolute -top-16 -right-16 size-56 rounded-full bg-base-100/30" aria-hidden="true" />
      {/* Laid out by the card's own width. Narrow (a phone): the play button shares the short kicker
          line and the title gets the full width under it. From 26rem: the button sits beside the
          whole title block. Either way the title never runs under the button. */}
      <div className="relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 @[26rem]:items-start">
        <p className="flex items-center gap-1.5 text-[0.8rem] font-semibold">
          <CategoryIcon category={current.category} size={14} /> {recent.length ? "Continue learning" : "Start here"} · {categories[current.category].short}
        </p>
        <h2 id="continue" className="col-span-2 mt-3 text-[clamp(1.6rem,1rem+3.2cqi,2.05rem)] leading-[1.1] font-bold tracking-[-0.03em] break-words text-base-content @[26rem]:col-span-1">
          {current.title}
        </h2>
        <p className="col-span-2 mt-2 text-[0.92rem] font-medium text-base-content/70 @[26rem]:col-span-1">
          Section {i + 1} of {current.sections.length}: {sec.title}
        </p>
        <Link
          to={`/lecture/${current.id}?s=${sec.id}`}
          className="group relative col-start-2 row-start-1 grid size-14 shrink-0 place-items-center rounded-full bg-base-100 text-base-content shadow-[var(--e-2)] transition-transform duration-300 ease-[var(--ease-spring)] hover:scale-105 active:scale-95 @[26rem]:row-span-3 @[26rem]:size-16 sm:@[26rem]:size-[4.5rem]"
          aria-label={`${recent.length ? "Resume" : "Begin"} ${current.title}`}
        >
          <span className="absolute inset-[-6px] rounded-full border-2 border-base-100/70" aria-hidden="true" />
          <Play size={22} className="translate-x-0.5 fill-current" aria-hidden="true" />
        </Link>
      </div>
      {/* Title block on top, progress and "up next" pinned to the bottom, so the card reads evenly at any height. */}
      <div className="relative mt-auto pt-6">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <span className="inline-flex items-center gap-2 rounded-full bg-base-100 px-3.5 py-1.5 text-[0.82rem] font-semibold text-base-content">
          <BookOpen size={14} aria-hidden="true" /> {pct}% read
        </span>
        <span className="h-1.5 min-w-[8rem] flex-1 overflow-hidden rounded-full bg-base-100/60" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Lecture progress">
          <span className={`block h-full rounded-full ${t.bg}`} style={{ width: `${pct}%` }} />
        </span>
      </div>
      {next.length > 0 && (
        <div className="mt-5 border-t border-base-content/10 pt-4">
          <p className="text-[0.72rem] font-semibold tracking-wide uppercase opacity-80">Up next</p>
          <ul className="mt-1.5 space-y-1">
            {next.map((s, k) => (
              <li key={s.id}>
                <Link to={`/lecture/${current.id}?s=${s.id}`} className="flex min-w-0 items-center gap-2 text-[0.88rem] font-medium text-base-content/80 hover:text-base-content">
                  <span className="shrink-0 text-[0.75rem] tabular-nums opacity-60">{String(i + k + 2).padStart(2, "0")}</span>
                  <span className="min-w-0 truncate">{s.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      </div>
    </section>
  );
}

function Goal({ icon: Icon, label, done, target, to }) {
  const ok = done >= target;
  const pct = Math.min(100, Math.round((done / target) * 100));
  return (
    <li>
      <Link to={to} className="group flex items-center gap-3 rounded-2xl px-2 py-2 transition-colors hover:bg-base-content/4">
        <span className={`grid size-9 shrink-0 place-items-center rounded-full transition-colors ${ok ? "bg-primary text-primary-content" : "bg-base-content/6 text-base-content/70"}`}>
          {ok ? <Check size={16} strokeWidth={2.8} aria-hidden="true" /> : <Icon size={16} aria-hidden="true" />}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline justify-between gap-2">
            <span className={`truncate text-[0.9rem] font-semibold ${ok ? "text-base-content/55 line-through decoration-base-content/30" : ""}`}>{label}</span>
            <span className="shrink-0 text-[0.78rem] font-semibold text-muted tabular-nums">
              {Math.min(done, target)}/{target}
            </span>
          </span>
          <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-base-content/8">
            <span className="block h-full rounded-full bg-primary" style={{ width: `${pct}%`, transition: "width .8s var(--ease-spring)" }} />
          </span>
        </span>
      </Link>
    </li>
  );
}

export default function Dashboard() {
  const { state } = useStore();
  const stats = overallStats(state);
  const name = state.settings.name?.trim();
  const goals = state.settings.goals;
  const log = todayLog(state);
  const due = reviewedDueCards(state).length;
  const fresh = dueCards(state).length - due;
  const completed = lectures.filter((l) => lectureStatus(state, l.id) === "done").length;
  const goalsDone = [log.sections >= goals.sections, log.answered >= goals.questions, log.reviews >= goals.cards].filter(Boolean).length;
  const upcoming = upcomingReviews(state, 7);
  const maxUp = Math.max(1, ...upcoming.map((u) => u.count));
  const best = longestStreak(state.days);
  const recent = lectures
    .filter((l) => state.lectures[l.id]?.lastVisit)
    .sort((a, b) => state.lectures[b.id].lastVisit - state.lectures[a.id].lastVisit)
    .slice(0, 4);

  return (
    <div className="space-y-8">
      <header className="animate-rise grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="text-[0.88rem] font-medium text-muted">{new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}</p>
          <h1 className="h-display mt-1">
            {greeting()}
            {name ? `, ${name}` : ""}
          </h1>
          <p className="mt-2 text-[0.98rem] text-muted">
            {goalsDone === 3 ? "All of today's goals are done." : `${goalsDone} of 3 goals done today${stats.streak > 1 ? ` · ${stats.streak}-day streak` : ""}.`}
          </p>
        </div>
        <StatTrio
          className="w-full lg:w-[25rem]"
          items={[
            { label: "Lectures", value: lectures.length },
            { label: "Completed", value: completed },
            { label: "Remaining", value: lectures.length - completed },
          ]}
        />
      </header>

      <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        <div className="animate-rise" style={{ animationDelay: "40ms" }}>
          <ContinueCard state={state} />
        </div>

        <div className="animate-rise grid gap-5 md:grid-cols-2 lg:grid-cols-1" style={{ animationDelay: "80ms" }}>
          <section className="surface p-5" aria-labelledby="streak">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 id="streak" className="h-section">
                  Study streak
                </h2>
                <p className="mt-0.5 text-[0.82rem] text-muted">{best > 0 ? `Longest: ${best} ${best === 1 ? "day" : "days"}` : "Study today to start one"}</p>
              </div>
              <span className="flex items-center gap-1.5 rounded-full bg-butter px-3 py-1 text-[0.95rem] font-bold text-butter-ink tabular-nums" aria-label={`Current streak ${stats.streak} days`}>
                <Flame size={15} aria-hidden="true" /> {stats.streak}
              </span>
            </div>
            <div className="mt-4">
              <WeekStreak days={state.days} />
            </div>
          </section>

          <section className="surface p-5" aria-labelledby="goals">
            <SectionHeader id="goals" title="Today's goals" action={<TextLink to="/profile">Edit</TextLink>} />
            <ul className="-mx-2 -my-1">
              <Goal icon={BookOpen} label="Read sections" done={log.sections} target={goals.sections} to="/library" />
              <Goal icon={ListChecks} label="Answer questions" done={log.answered} target={goals.questions} to="/questions" />
              <Goal icon={Layers} label="Review flashcards" done={log.reviews} target={goals.cards} to="/flashcards" />
            </ul>
          </section>
        </div>
      </div>

      <section className="animate-rise" style={{ animationDelay: "120ms" }} aria-labelledby="subjects">
        <SectionHeader id="subjects" title="Your subjects" sub="Pharmacology, organised by body system" action={<TextLink to="/subjects">All subjects</TextLink>} />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,9.5rem),1fr))] gap-3 sm:gap-4">
          {Object.keys(categories).map((k) => (
            <SubjectTile key={k} k={k} progress={subjectProgress(state, k)} />
          ))}
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        <section className="surface p-5 sm:p-6" aria-labelledby="activity">
          <SectionHeader id="activity" title="Learning progress" sub="What you did each day over the last two weeks" action={<TextLink to="/progress">Analytics</TextLink>} />
          <Suspense fallback={<div className="skeleton-line h-[220px]" />}>
            <ActivityChart data={activitySeries(state, 14)} />
          </Suspense>
        </section>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-1">
          <section className="surface p-5" aria-labelledby="revision">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 id="revision" className="h-section">
                  Revision
                </h2>
                <p className="mt-0.5 text-[0.82rem] text-muted">
                  <span className="font-semibold text-base-content tabular-nums">{due}</span> cards due{fresh > 0 && ` · ${fresh} new`}
                </p>
              </div>
              <Link to="/flashcards" className="btn btn-primary btn-sm">
                {due ? "Review" : "Study"} <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-4 flex h-16 items-end gap-1.5" role="img" aria-label={`Reviews scheduled over the next 7 days: ${upcoming.map((u) => u.count).join(", ")}`}>
              {upcoming.map((u, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-1">
                  <div className={`w-full rounded-md ${i === 0 ? "bg-lav-ink" : "bg-lav"}`} style={{ height: `${Math.max(4, (u.count / maxUp) * 44)}px`, transition: "height .8s var(--ease-spring)" }} title={`${u.count} cards`} />
                  <span className="text-[0.6875rem] font-medium text-faint">{i === 0 ? "Today" : new Date(Date.now() + i * 864e5).toLocaleDateString(undefined, { weekday: "short" })}</span>
                </div>
              ))}
            </div>
          </section>
          <PremiumBanner />
        </div>
      </div>

      {recent.length > 0 && (
        <section aria-labelledby="recent">
          <SectionHeader id="recent" title="Recently studied" action={<TextLink to="/library">All lectures</TextLink>} />
          <ul className="surface divide-y divide-base-content/6 overflow-hidden">
            {recent.map((l) => {
              const pct = lectureProgress(state, l.id);
              return (
                <li key={l.id}>
                  <Link to={`/lecture/${l.id}`} className="flex items-center gap-3.5 px-5 py-3.5 transition-colors hover:bg-base-content/3">
                    <span className={`grid size-9 shrink-0 place-items-center rounded-full ${TONE[categories[l.category].tone].tile}`}>
                      <CategoryIcon category={l.category} size={16} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold">{l.title}</span>
                      <span className="block text-[0.78rem] text-muted">
                        {categories[l.category].short} · {pct}% read
                      </span>
                    </span>
                    <StatusChip status={lectureStatus(state, l.id)} className="hidden sm:inline-flex" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
