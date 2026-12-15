import { Link } from "react-router-dom";
import { ArrowRight, ClipboardCheck, Layers, Search, TrendingUp } from "lucide-react";
import { allMcqs, categories, lectures } from "../data/index.js";
import { dueCards, lectureProgress, overallStats, reviewedDueCards, upcomingReviews, useStore } from "../lib/store.jsx";
import { Bar, CategoryIcon, TONE } from "../components/ui.jsx";
import { gridRules } from "../components/content/grid.js";

function greeting() {
  const h = new Date().getHours();
  return h < 5 ? "Good evening" : h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}

function Heading({ children, action }) {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-3">
      <h2 className="kicker">{children}</h2>
      {action}
    </div>
  );
}

export default function Dashboard() {
  const { state } = useStore();
  const stats = overallStats(state);
  const recent = lectures
    .filter((l) => state.lectures[l.id]?.lastVisit)
    .sort((a, b) => state.lectures[b.id].lastVisit - state.lectures[a.id].lastVisit);
  const current = recent[0] || lectures[0];
  const curState = state.lectures[current.id];
  const curIndex = Math.max(0, current.sections.findIndex((s) => s.id === curState?.last));
  const curSection = current.sections[curIndex];
  const curPct = lectureProgress(state, current.id);
  const due = reviewedDueCards(state).length;
  const fresh = dueCards(state).length - due;
  const upcoming = upcomingReviews(state, 7);
  const maxUp = Math.max(1, ...upcoming.map((u) => u.count));
  const name = state.settings.name?.trim();
  const dayNames = ["Today", ...Array.from({ length: 6 }, (_, i) => new Date(Date.now() + (i + 1) * 864e5).toLocaleDateString(undefined, { weekday: "short" }))];
  const cat = categories[current.category];

  const figures = [
    { label: "Sections read", value: `${stats.sectionsRead}`, sub: `of ${stats.sectionsTotal} · ${stats.readPct}%` },
    { label: "Quiz accuracy", value: stats.accuracy == null ? "–" : `${stats.accuracy}%`, sub: `${stats.answered} ${stats.answered === 1 ? "question" : "questions"} answered` },
    { label: "Cards mastered", value: `${stats.mastered}`, sub: `${stats.cardsSeen} of ${stats.cardsTotal} studied` },
    { label: "Study streak", value: `${stats.streak} ${stats.streak === 1 ? "day" : "days"}`, sub: `${stats.studyDays} active days` },
  ];

  return (
    <div>
      <header className="animate-rise">
        <p className="text-sm text-muted">{new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}</p>
        <h1 className="mt-0.5 text-[1.9rem] leading-tight font-semibold tracking-[-0.02em] sm:text-[2.25rem]">
          {greeting()}
          {name ? `, ${name}` : ""}
        </h1>
        <p className="mt-1 text-muted">
          {stats.streak > 1 ? `${stats.streak}-day study streak.` : `${lectures.length} lectures, ${stats.cardsTotal} flashcards and ${allMcqs.length} practice questions.`}
        </p>
      </header>

      {/* Reading and revision: the two things to do next */}
      <section className="animate-rise mt-8 grid border-y border-base-content/20 lg:grid-cols-[1.6fr_1fr] lg:divide-x lg:divide-base-content/10" style={{ animationDelay: "60ms" }}>
        <Link to={`/lecture/${current.id}?s=${curSection.id}`} className="group block py-6 lg:pr-8">
          <p className="kicker !text-primary">{recent.length ? "Continue studying" : "Start here"}</p>
          <h2 className="mt-2 font-serif text-[1.7rem] leading-[1.15] font-medium tracking-[-0.012em] transition-colors group-hover:text-primary sm:text-[2.1rem]">{current.title}</h2>
          <p className="mt-1.5 flex flex-wrap items-center gap-x-2 text-[0.95rem] text-muted">
            <span className={`inline-flex items-center gap-1 ${TONE[cat.tone].text}`}>
              <CategoryIcon category={current.category} size={14} /> {cat.label}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Section {curIndex + 1}: {curSection.title}
            </span>
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-sm font-medium text-primary-content transition-transform duration-300 group-hover:translate-x-0.5">
              {recent.length ? "Resume" : "Begin"} <ArrowRight size={15} aria-hidden="true" />
            </span>
            <span className="flex w-48 items-center gap-2">
              <Bar value={curPct} />
              <span className="shrink-0 text-xs text-muted tabular-nums">{curPct}% read</span>
            </span>
          </div>
        </Link>

        <div className="flex flex-col border-t border-base-content/10 py-6 lg:border-t-0 lg:pl-8">
          <p className="kicker">Revision</p>
          <p className="mt-2 flex items-baseline gap-2">
            <span className="text-[2.1rem] leading-none font-medium tracking-[-0.02em] tabular-nums">{due}</span>
            <span className="text-sm text-muted">
              cards due now{fresh > 0 && ` · ${fresh} new`}
            </span>
          </p>
          <div className="mt-4 flex h-16 items-end gap-1.5" role="img" aria-label={`Reviews scheduled over the next 7 days: ${upcoming.map((u, i) => `${dayNames[i]} ${u.count}`).join(", ")}`}>
            {upcoming.map((u, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <div className={`w-full rounded-[3px] ${i === 0 ? "bg-secondary" : "bg-secondary/30"}`} style={{ height: `${Math.max(4, (u.count / maxUp) * 46)}px`, transition: "height .8s var(--ease-spring)" }} title={`${u.count} cards`} />
                <span className="text-[0.62rem] text-faint">{dayNames[i]}</span>
              </div>
            ))}
          </div>
          <Link to="/flashcards" className="mt-4 inline-flex items-center gap-1 self-start text-sm font-medium text-secondary hover:underline">
            {due ? `Review ${due} cards` : "Study new cards"} <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Figures, not tiles */}
      <dl className="animate-rise grid grid-cols-2 border-b border-base-content/20 lg:grid-cols-4" style={{ animationDelay: "120ms" }} aria-label="Study statistics">
        {figures.map((f, i) => (
          <div key={f.label} className={`border-base-content/10 py-4 ${gridRules(i, { base: 2, lg: 4 })}`}>
            <dt className="kicker">{f.label}</dt>
            <dd className="mt-1.5 text-[1.7rem] leading-none font-medium tracking-[-0.02em] tabular-nums">{f.value}</dd>
            <dd className="mt-1 truncate text-xs text-faint">{f.sub}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        <section>
          <Heading
            action={
              <Link to="/library" className="text-sm font-medium text-primary hover:underline">
                All lectures
              </Link>
            }
          >
            {recent.length ? "Recent lectures" : "Lectures"}
          </Heading>
          <ol className="divide-y divide-base-content/8 border-y border-base-content/12">
            {(recent.length ? recent : lectures).slice(0, 5).map((l) => {
              const pct = lectureProgress(state, l.id);
              const c = categories[l.category];
              return (
                <li key={l.id}>
                  <Link to={`/lecture/${l.id}`} className="group grid grid-cols-[1fr_7.5rem] items-center gap-4 py-3">
                    <span className="min-w-0">
                      <span className="block truncate font-semibold tracking-[-0.005em] transition-colors group-hover:text-primary">{l.title}</span>
                      <span className="mt-0.5 flex items-center gap-1.5 truncate text-xs text-muted">
                        <CategoryIcon category={l.category} size={12} className={TONE[c.tone].text} />
                        {c.label} · {l.sections.length} sections · {l.mcqs.length} questions
                      </span>
                    </span>
                    <span className="flex items-center gap-2">
                      <Bar value={pct} tone={c.tone} />
                      <span className="w-9 shrink-0 text-right text-xs text-muted tabular-nums">{pct}%</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>

        <div className="space-y-9">
          <section>
            <Heading>Progress by subject</Heading>
            <ul className="space-y-3 border-t border-base-content/12 pt-3">
              {Object.entries(categories).map(([k, c]) => {
                const ls = lectures.filter((l) => l.category === k);
                const tot = ls.reduce((n, l) => n + l.sections.length, 0);
                const read = ls.reduce((n, l) => n + (state.lectures[l.id]?.visited?.length || 0), 0);
                const pct = Math.round((read / tot) * 100);
                return (
                  <li key={k}>
                    <div className="mb-1 flex justify-between text-sm">
                      <span className="font-medium">{c.label}</span>
                      <span className="text-muted tabular-nums">{pct}%</span>
                    </div>
                    <Bar value={pct} tone={c.tone} />
                  </li>
                );
              })}
            </ul>
          </section>

          <section>
            <Heading>Practice</Heading>
            <ul className="divide-y divide-base-content/8 border-y border-base-content/12">
              {[
                { to: "/flashcards", icon: Layers, label: "Flashcards", note: "Spaced repetition" },
                { to: "/exam", icon: ClipboardCheck, label: "Exam mode", note: "Timed, mixed lectures" },
                { to: "/progress", icon: TrendingUp, label: "Progress", note: "Accuracy and activity" },
              ].map((q) => (
                <li key={q.to}>
                  <Link to={q.to} className="group flex items-center gap-3 py-2.5">
                    <q.icon size={17} className="shrink-0 text-muted" aria-hidden="true" />
                    <span className="flex-1">
                      <span className="font-medium transition-colors group-hover:text-primary">{q.label}</span>
                      <span className="ml-2 text-xs text-faint">{q.note}</span>
                    </span>
                    <ArrowRight size={15} className="text-faint transition-colors group-hover:text-primary" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-2.5 flex items-center gap-1.5 text-xs text-faint">
              <Search size={12} aria-hidden="true" /> Press <kbd className="kbd kbd-xs">/</kbd> anywhere to search
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
