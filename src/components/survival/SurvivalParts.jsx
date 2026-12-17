import { Check, Quote } from "lucide-react";
import { Link } from "react-router-dom";
import Blocks from "../Blocks.jsx";
import { Inline } from "../ui.jsx";
import { TRAP_TAGS } from "../../data/survival/index.js";

/**
 * The pieces a survival revision page is built from.
 *
 * Every one of them renders blocks that came out of the lecture itself, through the same
 * `Blocks` renderer the full notes use — so tables keep their mobile layout, callouts keep
 * their tone, and a lecture edit shows up here with no extra work.
 */

/** Where a referenced block came from, so a student can always open the full passage. */
export function Source({ lectureId, section }) {
  if (!section) return null;
  return (
    <Link
      to={`/lecture/${lectureId}?s=${section.id}`}
      className="mt-2 inline-flex items-center gap-1.5 text-[0.78rem] text-faint transition-colors hover:text-primary"
    >
      <Quote size={11} aria-hidden="true" /> {section.title}
    </Link>
  );
}

/** One referenced block, rendered as the lecture renders it. */
function Ref({ item, lectureId, showSource = true }) {
  return (
    <div>
      <Blocks blocks={[item.block]} section={item.section} />
      {showSource && <Source lectureId={lectureId} section={item.section} />}
    </div>
  );
}

/** A. Rapid Review — the lecture's own high-yield blocks under standard headings. */
export function RapidReview({ groups, lectureId }) {
  return (
    <div className="space-y-10">
      {groups.map((g) => (
        <section key={g.head} aria-labelledby={`rapid-${g.head}`}>
          <h3 id={`rapid-${g.head}`} className="ar-keyline-label mb-4 text-[0.78rem] font-bold tracking-[0.08em] text-primary uppercase">
            {g.head}
          </h3>
          <div className="space-y-7">
            {g.items.map((it) => (
              <Ref key={it.key} item={it} lectureId={lectureId} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

/** B. Must-Know Facts — the lecture's own key points, numbered for recall. */
export function MustKnow({ facts }) {
  return (
    <ol className="measure counter-reset-none space-y-0">
      {facts.map((f, i) => (
        <li key={i} className="flex gap-4 border-base-content/10 py-4 not-first:border-t">
          <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-mint text-[0.72rem] font-bold text-mint-ink tabular-nums">{i + 1}</span>
          <p className="text-[1.02rem] leading-relaxed">
            <Inline text={f} />
          </p>
        </li>
      ))}
    </ol>
  );
}

/** C. Drug Comparisons — the lecture's comparison tables and side-by-side blocks. */
export function Comparisons({ items, lectureId }) {
  return (
    <div className="space-y-9">
      {items.map((it) => (
        <Ref key={it.key} item={it} lectureId={lectureId} />
      ))}
    </div>
  );
}

/** D. Exam Traps — the same blocks, labelled with why they catch people out. */
export function Traps({ items, lectureId }) {
  return (
    <div className="space-y-8">
      {items.map((it) => {
        const tag = TRAP_TAGS[it.tag];
        return (
          <section key={`${it.key}:${it.tag}`}>
            <p className="mb-2.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className="chip chip-active !py-0.5 !text-[0.68rem] normal-case">{tag.label}</span>
              <span className="text-[0.8rem] text-muted">{tag.detail}</span>
            </p>
            <Ref item={it} lectureId={lectureId} />
          </section>
        );
      })}
    </div>
  );
}

/** The tick that records a step as revised. */
export function StepDone({ done, onToggle, label }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={done}
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.88rem] font-semibold transition-all duration-200 active:scale-[0.97] ${
        done ? "bg-success/12 text-success ring-1 ring-success/30 ring-inset" : "btn btn-primary"
      }`}
    >
      <span className={`grid size-4 place-items-center rounded-full ${done ? "bg-success text-success-content" : "border-2 border-current"}`}>
        {done && <Check size={10} strokeWidth={3.5} aria-hidden="true" />}
      </span>
      {done ? "Revised" : label || "Mark as revised"}
    </button>
  );
}
