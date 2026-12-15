// Shared MedSprout campus components: one place for chips, tiles and headers so every page speaks the same language.
import { Link } from "react-router-dom";
import { ArrowRight, Check, Circle, Crown, Lock, PlayCircle } from "lucide-react";
import { categories } from "../data/index.js";
import { CategoryIcon, TONE } from "./ui.jsx";

const STATUS = {
  done: { cls: "chip-done", label: "Completed", Icon: Check },
  active: { cls: "chip-active", label: "In progress", Icon: PlayCircle },
  todo: { cls: "chip-todo", label: "Not started", Icon: Circle },
  locked: { cls: "chip-locked", label: "Premium", Icon: Lock },
};

export function StatusChip({ status, label, className = "" }) {
  const s = STATUS[status];
  return (
    <span className={`chip ${s.cls} ${className}`}>
      <s.Icon size={12} strokeWidth={2.4} aria-hidden="true" />
      {label || s.label}
    </span>
  );
}

export function PageHeader({ kicker, title, sub, children }) {
  return (
    <header className="animate-rise flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="min-w-0">
        {kicker && <p className="mb-1.5 text-[0.82rem] font-semibold text-primary">{kicker}</p>}
        <h1 className="h-display">{title}</h1>
        {sub && <p className="mt-2 max-w-2xl text-[0.98rem] text-muted">{sub}</p>}
      </div>
      {children && <div className="shrink-0">{children}</div>}
    </header>
  );
}

export function SectionHeader({ title, sub, action, id }) {
  return (
    <div className="mb-3.5 flex items-end justify-between gap-3">
      <div>
        <h2 id={id} className="h-section">
          {title}
        </h2>
        {sub && <p className="mt-0.5 text-[0.85rem] text-muted">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

export function TextLink({ to, children }) {
  return (
    <Link to={to} className="group inline-flex min-h-6 shrink-0 items-center gap-1 text-[0.85rem] font-semibold text-primary">
      {children}
      <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  );
}

/** The reference's trio: soft blue total, mint done, dashed remaining. */
export function StatTrio({ items, className = "" }) {
  const styles = ["bg-sky text-sky-ink", "bg-mint text-mint-ink", "border border-dashed border-base-content/20 text-base-content"];
  return (
    <dl className={`grid grid-cols-3 gap-2.5 ${className}`}>
      {items.map((it, i) => (
        <div key={it.label} className={`tile text-center ${styles[i]}`}>
          <dd className="text-[1.9rem] leading-none font-bold tracking-[-0.03em] tabular-nums">{it.value}</dd>
          <dt className="mt-1.5 text-[0.76rem] font-medium opacity-80">{it.label}</dt>
        </div>
      ))}
    </dl>
  );
}

export function SubjectBadge({ category, size = "md", className = "" }) {
  const t = TONE[categories[category].tone];
  const dims = size === "lg" ? "size-12" : size === "sm" ? "size-7" : "size-9";
  return (
    <span className={`grid shrink-0 place-items-center rounded-full ${dims} ${t.tile} ${className}`}>
      <CategoryIcon category={category} size={size === "lg" ? 22 : size === "sm" ? 14 : 17} />
    </span>
  );
}

/** A subject as a pastel tile with its own identity. */
export function SubjectTile({ k, progress, className = "" }) {
  const c = categories[k];
  const t = TONE[c.tone];
  return (
    <Link to={`/subjects/${k}`} className={`@container group relative flex min-h-[9.5rem] flex-col rounded-[1.5rem] p-4 sm:min-h-[10.5rem] sm:p-5 transition-transform duration-300 ease-[var(--ease-spring)] hover:-translate-y-0.5 active:scale-[0.99] ${t.tile} ${className}`}>
      {/* The tile lays itself out by its own width: when narrow, the badge sits above
          the title; wide enough, beside it. Either way it is in the flow, so it never covers the name. */}
      <span className="flex flex-col-reverse gap-2.5 @[13rem]:flex-row @[13rem]:items-start @[13rem]:justify-between @[13rem]:gap-3">
        <span className="min-w-0 text-[1rem] leading-tight font-bold tracking-[-0.02em] break-words text-base-content @[12rem]:text-[1.12rem]">{c.label}</span>
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-base-100/70 transition-transform duration-300 group-hover:scale-105 sm:size-10">
          <CategoryIcon category={k} size={18} />
        </span>
      </span>
      <span className="mt-1 text-[0.8rem] font-medium">
        {progress.lectures.length} lectures · {progress.done} completed
      </span>
      <span className="mt-auto flex items-center gap-2.5 pt-5">
        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-base-100/70" role="progressbar" aria-valuenow={progress.pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${c.label} ${progress.pct}% read`}>
          <span className={`block h-full rounded-full ${t.bg}`} style={{ width: `${progress.pct}%`, transition: "width .9s var(--ease-spring)" }} />
        </span>
        <span className="text-[0.8rem] font-bold tabular-nums">{progress.pct}%</span>
      </span>
    </Link>
  );
}

/** Seven days ending today, filled when you studied. */
export function WeekStreak({ days }) {
  const set = new Set(days);
  const out = [];
  const d = new Date();
  d.setDate(d.getDate() - 6);
  for (let i = 0; i < 7; i++) {
    const iso = d.toISOString().slice(0, 10);
    out.push({ iso, on: set.has(iso), label: d.toLocaleDateString(undefined, { weekday: "narrow" }), today: i === 6 });
    d.setDate(d.getDate() + 1);
  }
  return (
    <ol className="grid grid-cols-7 gap-1.5" aria-label="Last seven days">
      {out.map((x) => (
        <li key={x.iso} className="flex flex-col items-center gap-1.5">
          <span
            className={`grid size-8 place-items-center rounded-full text-[0.7rem] font-bold transition-colors ${x.on ? "bg-primary text-primary-content" : x.today ? "border-2 border-dashed border-primary/40 text-primary" : "bg-base-content/6 text-base-content/35"}`}
            aria-label={`${new Date(x.iso).toLocaleDateString(undefined, { weekday: "long" })}: ${x.on ? "studied" : "no study"}`}
          >
            {x.on ? <Check size={14} strokeWidth={3} aria-hidden="true" /> : null}
          </span>
          <span className={`text-[0.6875rem] font-semibold ${x.today ? "text-base-content" : "text-base-content/45"}`}>{x.label}</span>
        </li>
      ))}
    </ol>
  );
}

export function longestStreak(days) {
  const sorted = [...new Set(days)].sort();
  let best = 0;
  let run = 0;
  let prev = null;
  for (const iso of sorted) {
    const t = Date.parse(iso);
    run = prev != null && t - prev === 86_400_000 ? run + 1 : 1;
    best = Math.max(best, run);
    prev = t;
  }
  return best;
}

/** Calm, honest Premium promotion on the ink surface. */
export function PremiumBanner({ className = "" }) {
  return (
    <section className={`relative overflow-hidden rounded-[1.5rem] bg-frame p-6 text-frame-content ${className}`} aria-labelledby="premium-banner">
      <span className="pointer-events-none absolute -top-10 -right-8 size-40 rounded-full bg-butter/10" aria-hidden="true" />
      <span className="pointer-events-none absolute -right-2 -bottom-14 size-32 rounded-full bg-mint/10" aria-hidden="true" />
      <span className="relative grid size-10 place-items-center rounded-full bg-butter text-butter-ink">
        <Crown size={18} aria-hidden="true" />
      </span>
      <h2 id="premium-banner" className="relative mt-4 text-[1.2rem] font-bold tracking-[-0.02em]">
        MedSprout Premium
      </h2>
      <p className="frame-muted relative mt-1.5 max-w-sm text-[0.88rem] leading-relaxed">New subjects, offline access and printable revision sheets are being prepared. Everything you use today stays free.</p>
      <Link to="/plans" className="relative mt-5 inline-flex items-center gap-1.5 rounded-full bg-frame-content px-4 py-2 text-[0.85rem] font-semibold text-frame transition-transform active:scale-95">
        Compare plans <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </section>
  );
}

export function EmptyState({ icon: Icon, title, children, action }) {
  return (
    <div className="flex flex-col items-center rounded-[1.5rem] border border-dashed border-base-content/15 px-6 py-10 text-center">
      {Icon && (
        <span className="grid size-12 place-items-center rounded-full bg-mint text-mint-ink">
          <Icon size={20} aria-hidden="true" />
        </span>
      )}
      <p className="mt-3 font-semibold">{title}</p>
      {children && <p className="mt-1 max-w-sm text-sm text-muted">{children}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
