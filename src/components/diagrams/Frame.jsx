import { MousePointerClick } from "lucide-react";
import { useFigureLabel } from "../content/Figures.jsx";

/** A numbered figure: caption above, a plain plate for the drawing, notes below. */
export default function Frame({ title, caption, children, interactive = true, controls }) {
  const label = useFigureLabel();
  return (
    <figure className="not-prose">
      <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <figcaption className="text-[0.98rem] leading-snug font-semibold tracking-tight">
          {label && <span className="kicker mr-2 !text-base-content/75">{label}</span>}
          {title}
        </figcaption>
        {interactive && (
          <span className="inline-flex items-center gap-1 text-[0.75rem] text-muted">
            <MousePointerClick size={13} aria-hidden="true" /> Interactive
          </span>
        )}
      </div>
      <div className="rounded-xl border border-base-content/10 bg-base-100/55">
        {controls && <div className="border-b border-base-content/8 px-4 py-2.5">{controls}</div>}
        <div className="p-3 sm:p-4">{children}</div>
      </div>
      {caption && <p className="mt-2 text-[0.88rem] leading-relaxed text-muted">{caption}</p>}
    </figure>
  );
}

export function Pills({ options, value, onChange, label }) {
  return (
    <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={label}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(o.value)}
            className={`rounded-full px-3 py-1 text-[0.8rem] font-medium transition-all duration-200 ${
              on ? "bg-base-content text-base-100" : "bg-base-content/6 text-base-content/75 hover:bg-base-content/10"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export function Toggle({ checked, onChange, label, tone = "primary" }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-base-content/5 py-1 pr-3 pl-1 text-[0.8rem] font-medium select-none">
      <input
        type="checkbox"
        className={`toggle toggle-xs ${tone === "error" ? "toggle-error" : tone === "secondary" ? "toggle-secondary" : "toggle-primary"}`}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      {label}
    </label>
  );
}
