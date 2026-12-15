import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Brain, Droplets, HeartPulse, Syringe, X } from "lucide-react";
import { categories } from "../data/index.js";
import { AnimatePresence, fade, m, pop, useFocusTrap } from "./motion.jsx";
import { lookupTerm } from "../data/glossary.js";

const ICONS = { Brain, Syringe, HeartPulse, Droplets };

// Tailwind needs literal class names, so tone → classes is spelled out.
export const TONE = {
  primary: { text: "text-primary", bg: "bg-primary", soft: "bg-primary/10", ring: "ring-primary/25", border: "border-primary/25" },
  secondary: { text: "text-secondary", bg: "bg-secondary", soft: "bg-secondary/10", ring: "ring-secondary/25", border: "border-secondary/25" },
  accent: { text: "text-accent", bg: "bg-accent", soft: "bg-accent/10", ring: "ring-accent/25", border: "border-accent/25" },
  error: { text: "text-error", bg: "bg-error", soft: "bg-error/10", ring: "ring-error/25", border: "border-error/25" },
  warning: { text: "text-warning", bg: "bg-warning", soft: "bg-warning/10", ring: "ring-warning/25", border: "border-warning/25" },
  success: { text: "text-success", bg: "bg-success", soft: "bg-success/10", ring: "ring-success/25", border: "border-success/25" },
  info: { text: "text-info", bg: "bg-info", soft: "bg-info/10", ring: "ring-info/25", border: "border-info/25" },
  // Subject pastels: soft is the surface, text/bg the paired ink.
  lav: { text: "text-lav-ink", bg: "bg-lav-ink", soft: "bg-lav", ring: "ring-lav-ink/20", border: "border-lav-ink/20", tile: "bg-lav text-lav-ink" },
  sky: { text: "text-sky-ink", bg: "bg-sky-ink", soft: "bg-sky", ring: "ring-sky-ink/20", border: "border-sky-ink/20", tile: "bg-sky text-sky-ink" },
  rose: { text: "text-rose-ink", bg: "bg-rose-ink", soft: "bg-rose", ring: "ring-rose-ink/20", border: "border-rose-ink/20", tile: "bg-rose text-rose-ink" },
  butter: { text: "text-butter-ink", bg: "bg-butter-ink", soft: "bg-butter", ring: "ring-butter-ink/20", border: "border-butter-ink/20", tile: "bg-butter text-butter-ink" },
  mint: { text: "text-mint-ink", bg: "bg-mint-ink", soft: "bg-mint", ring: "ring-mint-ink/20", border: "border-mint-ink/20", tile: "bg-mint text-mint-ink" },
};

export function CategoryIcon({ category, size = 18, className = "" }) {
  const c = categories[category];
  const Icon = ICONS[c.icon];
  return <Icon size={size} strokeWidth={1.8} className={className} aria-hidden="true" />;
}

export function CategoryBadge({ category, className = "" }) {
  const c = categories[category];
  const t = TONE[c.tone];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${t.soft} ${t.text} ${className}`}>
      <CategoryIcon category={category} size={13} />
      {c.label}
    </span>
  );
}

export function AppIcon({ category, size = "md" }) {
  const t = TONE[categories[category].tone];
  const dims = size === "lg" ? "size-12 rounded-2xl" : size === "sm" ? "size-8 rounded-[0.6rem]" : "size-10 rounded-xl";
  return (
    <span className={`grid shrink-0 place-items-center ${dims} ${t.soft} ${t.text} ring-1 ring-inset ${t.ring}`}>
      <CategoryIcon category={category} size={size === "lg" ? 22 : size === "sm" ? 16 : 19} />
    </span>
  );
}

/* ---------- Inline markup: **bold**, [[term]] ---------- */

function Term({ children }) {
  const def = lookupTerm(children);
  const [open, setOpen] = useState(false);
  // No glossary entry: no affordance, so nothing promises a definition.
  if (!def) return <span className="font-medium">{children}</span>;
  return (
    <span className="relative inline">
      <button
        type="button"
        className="term"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onBlur={() => setOpen(false)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        {children}
      </button>
      {open && (
        <span
          role="tooltip"
          className="glass-strong shadow-float animate-pop absolute bottom-full left-1/2 z-30 mb-2 block w-64 -translate-x-1/2 rounded-xl p-3 text-left text-[0.8125rem] leading-snug font-normal text-base-content"
        >
          <span className="mb-1 block text-[0.7rem] font-semibold tracking-wide text-primary uppercase">{children}</span>
          {def}
        </span>
      )}
    </span>
  );
}

export function Inline({ text }) {
  if (text == null) return null;
  const parts = String(text).split(/(\*\*[^*]+\*\*|\[\[[^\]]+\]\])/g);
  return parts.map((p, i) => {
    if (p.startsWith("**") && p.endsWith("**")) return <strong key={i}>{p.slice(2, -2)}</strong>;
    if (p.startsWith("[[") && p.endsWith("]]")) return <Term key={i}>{p.slice(2, -2)}</Term>;
    return p;
  });
}

/* ---------- iOS segmented control ---------- */

export function Segmented({ options, value, onChange, label, className = "" }) {
  const ref = useRef(null);
  const [thumb, setThumb] = useState(null);

  useLayoutEffect(() => {
    const el = ref.current?.querySelector('[aria-selected="true"]');
    if (el) setThumb({ left: el.offsetLeft, width: el.offsetWidth });
  }, [value, options.length]);

  useEffect(() => {
    const ro = new ResizeObserver(() => {
      const el = ref.current?.querySelector('[aria-selected="true"]');
      if (el) setThumb({ left: el.offsetLeft, width: el.offsetWidth });
    });
    if (ref.current) ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);

  const onKey = (e) => {
    const i = options.findIndex((o) => o.value === value);
    if (e.key === "ArrowRight") onChange(options[(i + 1) % options.length].value);
    if (e.key === "ArrowLeft") onChange(options[(i - 1 + options.length) % options.length].value);
  };

  return (
    <div ref={ref} role="tablist" aria-label={label} className={`segmented ${className}`} onKeyDown={onKey}>
      {thumb && <span className="seg-thumb" style={{ left: thumb.left, width: thumb.width }} aria-hidden="true" />}
      {options.map((o) => {
        const Icon = o.icon;
        return (
          <button
            key={o.value}
            type="button"
            role="tab"
            aria-selected={o.value === value}
            tabIndex={o.value === value ? 0 : -1}
            onClick={() => onChange(o.value)}
          >
            {Icon && <Icon size={15} strokeWidth={1.9} aria-hidden="true" />}
            <span className={o.icon && o.compact ? "hidden sm:inline" : ""}>{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ---------- Progress ---------- */

export function ProgressRing({ value, size = 44, stroke = 4, tone = "primary", children, label }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(100, value || 0));
  return (
    <div className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }} role="img" aria-label={label || `${v}%`}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="currentColor" strokeWidth={stroke} className="text-base-content/10" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (c * v) / 100}
          className={TONE[tone].text}
          style={{ transition: "stroke-dashoffset 0.9s var(--ease-spring)" }}
        />
      </svg>
      <span className="absolute inset-0 grid place-items-center text-[0.7rem] font-semibold tabular-nums">{children ?? `${v}%`}</span>
    </div>
  );
}

export function Bar({ value, tone = "primary", className = "" }) {
  const v = Math.max(0, Math.min(100, value || 0));
  return (
    <div
      className={`h-1.5 w-full overflow-hidden rounded-full bg-base-content/10 ${className}`}
      role="progressbar"
      aria-valuenow={v}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className={`h-full rounded-full ${TONE[tone].bg}`} style={{ width: `${v}%`, transition: "width 0.9s var(--ease-spring)" }} />
    </div>
  );
}

/* ---------- Translucent modal ---------- */

export function Modal({ open, onClose, title, children, wide = false, labelledBy }) {
  const panel = useRef(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const t = setTimeout(() => panel.current?.querySelector("input,button,[tabindex]")?.focus(), 30);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(t);
      prev?.focus?.();
    };
  }, [open, onClose]);
  useFocusTrap(panel, open);
  return (
    <AnimatePresence>
      {open && (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto overscroll-contain pt-[max(10vh,calc(env(safe-area-inset-top)+0.75rem))] pr-[max(0.75rem,env(safe-area-inset-right))] pb-[max(0.75rem,env(safe-area-inset-bottom))] pl-[max(0.75rem,env(safe-area-inset-left))] sm:pt-[max(12vh,calc(env(safe-area-inset-top)+1.5rem))]" role="dialog" aria-modal="true" aria-labelledby={labelledBy} aria-label={labelledBy ? undefined : title}>
      <m.div {...fade} className="fixed inset-0 bg-black/25 backdrop-blur-[3px]" onClick={onClose} aria-hidden="true" />
      <m.div {...pop} ref={panel} className={`glass-strong shadow-float relative w-full overflow-hidden rounded-2xl ${wide ? "max-w-2xl" : "max-w-md"}`}>
        {title && (
          <div className="flex items-center justify-between border-b hairline px-5 py-3.5">
            <h2 className="text-[0.95rem] font-semibold">{title}</h2>
            <button type="button" className="btn btn-ghost btn-sm btn-circle" onClick={onClose} aria-label="Close">
              <X size={17} />
            </button>
          </div>
        )}
        {children}
      </m.div>
    </div>
      )}
    </AnimatePresence>
  );
}

export function SectionTitle({ children, action }) {
  return (
    <div className="mb-3 flex items-end justify-between gap-3">
      <h2 className="text-[1.05rem] font-semibold tracking-tight">{children}</h2>
      {action}
    </div>
  );
}

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
