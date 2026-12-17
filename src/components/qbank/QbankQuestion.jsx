import { useState } from "react";
import { Bookmark, Check, CircleAlert, Copy, Flag, Minus, X } from "lucide-react";
import { QBANK_FLAGS, needsReview, optionLabel, qbankDoctorById, qbankLectureById } from "../../data/qbank/index.js";
import { TONE } from "../ui.jsx";

/* The source's exact words are rendered as plain text: no markdown, no term lookup, no
   substitutions. A Latin-script run inside an otherwise Arabic UI is not a concern here —
   these banks are English throughout. */

export function SourceMeta({ q, className = "" }) {
  const lecture = qbankLectureById[q.lectureId];
  const doctor = qbankDoctorById[q.doctorId];
  return (
    <dl className={`grid gap-x-6 gap-y-1.5 text-[0.78rem] leading-relaxed sm:grid-cols-[auto_1fr] ${className}`}>
      <dt className="font-semibold text-faint sm:text-right">Lecture</dt>
      <dd className="text-muted">
        {lecture ? `${lecture.key} · ${lecture.title}` : "—"} · {doctor?.name}
      </dd>
      {q.originalNumber && (
        <>
          <dt className="font-semibold text-faint sm:text-right">Original no.</dt>
          <dd className="text-muted">Q{q.originalNumber}</dd>
        </>
      )}
      <dt className="font-semibold text-faint sm:text-right">Evidence</dt>
      <dd className="text-muted">{q.evidence || "—"}</dd>
      <dt className="font-semibold text-faint sm:text-right">Source</dt>
      <dd className="text-muted">{q.source || "—"}</dd>
      {q.repeats && (
        <>
          <dt className="font-semibold text-faint sm:text-right">Also appears</dt>
          <dd className="text-muted">{q.repeats}</dd>
        </>
      )}
    </dl>
  );
}

/** Review notes carried over from the audit. Never hidden behind a click when the answer
 *  itself is in question — the student should see that before trusting the key. */
export function ReviewNotes({ q }) {
  const review = q.flags.filter((f) => QBANK_FLAGS[f]?.kind === "review");
  const notes = q.flags.filter((f) => QBANK_FLAGS[f]?.kind === "note");
  if (!review.length && !notes.length && !q.bankKey) return null;
  return (
    <div className="mt-3 space-y-2">
      {review.length > 0 && (
        <div className="rounded-2xl bg-butter px-4 py-3 text-butter-ink">
          <p className="flex items-center gap-1.5 text-[0.8rem] font-bold">
            <CircleAlert size={14} strokeWidth={2.4} aria-hidden="true" /> Flagged for review — not verified
          </p>
          <ul className="mt-1.5 space-y-1 text-[0.8rem] leading-relaxed">
            {review.map((f) => (
              <li key={f}>
                <span className="font-semibold">{QBANK_FLAGS[f].label}.</span> {QBANK_FLAGS[f].detail}
              </li>
            ))}
          </ul>
          {q.bankKey && (
            <p className="mt-2 rounded-xl bg-butter-ink/10 px-3 py-2 text-[0.8rem]">
              <span className="font-semibold">Bank key:</span> {q.bankKey}
            </p>
          )}
        </div>
      )}
      {notes.map((f) => (
        <p key={f} className="text-[0.76rem] leading-relaxed text-faint">
          <span className="font-semibold">{QBANK_FLAGS[f].label}.</span> {QBANK_FLAGS[f].detail}
        </p>
      ))}
    </div>
  );
}

export function MarkButtons({ id, marks, onMark, size = "md" }) {
  const cls = size === "sm" ? "size-8" : "size-9";
  return (
    <span className="flex shrink-0 items-center gap-1">
      <button
        type="button"
        onClick={() => onMark("bookmarks", id)}
        aria-pressed={marks.bookmarked}
        className={`grid ${cls} place-items-center rounded-full transition-colors ${marks.bookmarked ? "bg-mint text-mint-ink" : "text-faint hover:bg-base-content/8"}`}
        title={marks.bookmarked ? "Remove bookmark" : "Bookmark this question"}
      >
        <Bookmark size={16} strokeWidth={2} fill={marks.bookmarked ? "currentColor" : "none"} aria-hidden="true" />
        <span className="sr-only">{marks.bookmarked ? "Remove bookmark" : "Bookmark"}</span>
      </button>
      <button
        type="button"
        onClick={() => onMark("flagged", id)}
        aria-pressed={marks.flagged}
        className={`grid ${cls} place-items-center rounded-full transition-colors ${marks.flagged ? "bg-rose text-rose-ink" : "text-faint hover:bg-base-content/8"}`}
        title={marks.flagged ? "Clear review flag" : "Flag for review"}
      >
        <Flag size={16} strokeWidth={2} fill={marks.flagged ? "currentColor" : "none"} aria-hidden="true" />
        <span className="sr-only">{marks.flagged ? "Clear flag" : "Flag for review"}</span>
      </button>
    </span>
  );
}

function OptionRow({ option, index, state, onClick, disabled }) {
  // idle | picked | correct | wrong | missed | muted
  const ring = {
    idle: "ring-base-content/10 hover:ring-primary/45 hover:bg-primary/4",
    picked: "ring-2 ring-secondary bg-secondary/10",
    correct: "ring-2 ring-success bg-success/10",
    wrong: "ring-2 ring-error bg-error/8",
    missed: "ring-2 ring-success/55 bg-success/6",
    muted: "ring-base-content/8 opacity-55",
  }[state];
  const badge = {
    idle: "bg-base-content/7 text-base-content/70",
    picked: "bg-secondary text-secondary-content",
    correct: "bg-success text-success-content",
    wrong: "bg-error text-error-content",
    missed: "bg-success/80 text-success-content",
    muted: "bg-base-content/7 text-base-content/45",
  }[state];
  // The badge always carries the source's own letter, so the option keeps its original
  // label even once it is marked; the tick or cross sits beside the text instead.
  const Glyph = state === "correct" || state === "missed" ? Check : state === "wrong" ? X : null;
  const note = state === "correct" ? "correct" : state === "missed" ? "correct answer" : state === "wrong" ? "your answer" : null;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={state === "picked"}
      className={`flex w-full items-start gap-3 rounded-2xl bg-base-100/70 px-3.5 py-3 text-left ring-1 ring-inset transition-all duration-200 active:scale-[0.995] disabled:cursor-default ${ring}`}
    >
      <span className={`grid size-7 shrink-0 place-items-center rounded-full text-[0.78rem] font-bold uppercase transition-colors ${badge}`}>
        {optionLabel(option, index)}
      </span>
      <span className="pt-0.5 text-[0.95rem] leading-snug">
        {option.text}
        {Glyph && (
          <span className={`ml-2 inline-flex translate-y-0.5 items-center gap-1 text-[0.72rem] font-bold ${state === "wrong" ? "text-error" : "text-success"}`}>
            <Glyph size={13} strokeWidth={3} aria-hidden="true" />
            {note}
          </span>
        )}
      </span>
    </button>
  );
}

/**
 * One Qbank question.
 *
 * `reveal` decides what the interface is allowed to show. In exam mode the caller passes
 * false, so nothing about the correct answer reaches the page until the paper is submitted.
 */
export default function QbankQuestion({
  q,
  number,
  pick,
  reveal,
  onPick,
  marks,
  onMark,
  onSelfMark,
  showMeta = true,
  variantAction,
}) {
  const [metaOpen, setMetaOpen] = useState(false);
  const doctor = qbankDoctorById[q.doctorId];
  const tone = TONE[doctor?.tone || "mint"];
  const isSa = q.options.length === 0;
  const answered = pick != null;
  const locked = answered || !onPick;

  const stateOf = (i) => {
    if (!reveal) return pick === i ? "picked" : "idle";
    if (i === q.answerIndex) return pick === i ? "correct" : "missed";
    if (pick === i) return "wrong";
    return "muted";
  };

  return (
    <article className="surface animate-rise overflow-hidden">
      <div className="flex items-start gap-3 px-4 pt-4 sm:px-6 sm:pt-5">
        <span className={`grid size-8 shrink-0 place-items-center rounded-full text-[0.78rem] font-bold tabular-nums ${tone.tile}`}>{number}</span>
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-1.5 text-[0.72rem] font-semibold tracking-wide text-faint uppercase">
            <span>{q.bankQid}</span>
            <span aria-hidden="true">·</span>
            <span>{q.type}</span>
            {q.vignette && q.kind === "mcq" && <span className="chip chip-todo !py-0.5 !text-[0.68rem] normal-case">vignette</span>}
            {needsReview(q) && <span className="chip chip-locked !py-0.5 !text-[0.68rem] normal-case">needs review</span>}
            {q.variantGroup && variantAction}
          </p>
          <h3 className="mt-1.5 text-[1.02rem] leading-relaxed font-semibold whitespace-pre-line">{q.stem}</h3>
        </div>
        {onMark && marks && <MarkButtons id={q.id} marks={marks} onMark={onMark} />}
      </div>

      <div className="px-4 pt-3.5 pb-4 sm:px-6 sm:pb-5">
        {isSa ? (
          <div className="rounded-2xl bg-base-content/4 px-4 py-3">
            {reveal ? (
              <p className="text-[0.95rem] leading-relaxed">
                <span className="font-semibold">Answer: </span>
                {q.answerText}
              </p>
            ) : (
              <p className="text-[0.88rem] text-muted">Short answer — write your own, then reveal the bank's.</p>
            )}
          </div>
        ) : (
          <ol className="grid gap-2" aria-label="Options">
            {q.options.map((o, i) => (
              <li key={i}>
                <OptionRow option={o} index={i} state={stateOf(i)} disabled={locked} onClick={() => onPick?.(i)} />
              </li>
            ))}
          </ol>
        )}

        {reveal && !isSa && (
          <p className="mt-3 rounded-2xl bg-base-content/4 px-4 py-3 text-[0.9rem] leading-relaxed">
            <span className="font-semibold">
              {answered ? (pick === q.answerIndex ? "Correct. " : "Not this one. ") : ""}
              Answer: {q.answerText}
            </span>
          </p>
        )}

        {reveal && isSa && onSelfMark && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-[0.82rem] text-muted">Mark yourself:</span>
            <button type="button" className="btn btn-sm" onClick={() => onSelfMark(true)}>
              <Check size={14} aria-hidden="true" /> I had it
            </button>
            <button type="button" className="btn btn-sm" onClick={() => onSelfMark(false)}>
              <Minus size={14} aria-hidden="true" /> I missed it
            </button>
          </div>
        )}

        {reveal && <ReviewNotes q={q} />}

        {showMeta && (
          <>
            <button
              type="button"
              onClick={() => setMetaOpen((o) => !o)}
              aria-expanded={metaOpen}
              className="mt-3 inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-muted transition-colors hover:text-base-content"
            >
              <Copy size={13} aria-hidden="true" /> {metaOpen ? "Hide" : "Show"} source &amp; evidence
            </button>
            <div className="ar-reveal" style={{ gridTemplateRows: metaOpen ? "1fr" : "0fr" }} inert={!metaOpen}>
              <div className="min-h-0 overflow-hidden">
                <SourceMeta q={q} className="mt-3 border-t hairline pt-3" />
              </div>
            </div>
          </>
        )}
      </div>
    </article>
  );
}
