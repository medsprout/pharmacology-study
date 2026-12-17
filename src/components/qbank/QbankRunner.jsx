import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, CircleAlert, Flag, ListChecks, RotateCcw, Timer, X } from "lucide-react";
import { useStore } from "../../lib/store.jsx";
import { marksFor } from "../../lib/qbank.js";
import { qbankDoctorById } from "../../data/qbank/index.js";
import { Bar, ProgressRing, TONE } from "../ui.jsx";
import QbankQuestion, { ReviewNotes, SourceMeta } from "./QbankQuestion.jsx";

const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

function Navigator({ questions, picks, index, onGo, examFlags }) {
  return (
    <nav aria-label="Question navigator" className="surface p-3 sm:p-4">
      <p className="mb-2.5 text-[0.76rem] font-semibold tracking-wide text-faint uppercase">Paper</p>
      <ol className="grid grid-cols-8 gap-1.5 sm:grid-cols-10">
        {questions.map((q, i) => {
          const done = picks[q.id] != null;
          const here = i === index;
          return (
            <li key={q.id}>
              <button
                type="button"
                onClick={() => onGo(i)}
                aria-current={here ? "true" : undefined}
                className={`relative grid aspect-square w-full place-items-center rounded-xl text-[0.74rem] font-bold tabular-nums transition-colors ${
                  here ? "bg-primary text-primary-content" : done ? "bg-mint text-mint-ink" : "bg-base-content/7 text-base-content/55 hover:bg-base-content/14"
                }`}
              >
                {i + 1}
                {examFlags[q.id] && <span className="absolute top-0.5 right-0.5 size-1.5 rounded-full bg-error" aria-hidden="true" />}
                <span className="sr-only">{done ? " answered" : " unanswered"}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function Results({ questions, picks, selfMarks, seconds, onRetry, onRetryWrong, onExit, title }) {
  const { state, qbankMark } = useStore();
  const [open, setOpen] = useState(null);
  const graded = questions.filter((q) => q.options.length > 0);
  const correct = graded.filter((q) => picks[q.id] === q.answerIndex).length;
  const pct = graded.length ? Math.round((correct / graded.length) * 100) : 0;
  const wrong = graded.filter((q) => picks[q.id] !== q.answerIndex);
  const sa = questions.filter((q) => q.options.length === 0);

  return (
    <div className="animate-rise space-y-5">
      <section className="surface flex flex-col items-center gap-5 p-6 text-center sm:flex-row sm:text-left">
        <ProgressRing value={pct} size={100} stroke={8} tone={pct >= 70 ? "success" : pct >= 50 ? "warning" : "error"}>
          <span className="text-[1.15rem] font-bold">{pct}%</span>
        </ProgressRing>
        <div className="min-w-0 flex-1">
          <p className="text-[0.82rem] font-semibold text-primary">{title}</p>
          <h2 className="mt-0.5 text-[1.6rem] leading-tight font-bold tracking-[-0.02em]">
            {correct} of {graded.length} correct
          </h2>
          <p className="mt-1 text-[0.9rem] text-muted">
            {wrong.length ? `${wrong.length} to go over below` : "Nothing missed"}
            {seconds != null && ` · ${fmt(seconds)} taken`}
            {sa.length > 0 && ` · ${sa.length} short answer, self-marked`}
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {wrong.length > 0 && (
            <button type="button" className="btn btn-sm" onClick={onRetryWrong}>
              <RotateCcw size={14} aria-hidden="true" /> Retry the {wrong.length} missed
            </button>
          )}
          <button type="button" className="btn btn-sm" onClick={onRetry}>
            <RotateCcw size={14} aria-hidden="true" /> New set
          </button>
          <button type="button" className="btn btn-primary btn-sm" onClick={onExit}>
            Done
          </button>
        </div>
      </section>

      <ol className="space-y-2.5">
        {questions.map((q, i) => {
          const pick = picks[q.id];
          const isSa = q.options.length === 0;
          const ok = isSa ? selfMarks[q.id] === true : pick === q.answerIndex;
          const show = open === q.id;
          const marks = marksFor(state, q.id);
          return (
            <li key={q.id} className="surface overflow-hidden">
              <button
                type="button"
                onClick={() => setOpen(show ? null : q.id)}
                aria-expanded={show}
                className="flex w-full items-start gap-3 p-4 text-left transition-colors hover:bg-base-content/2"
              >
                <span className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-full ${ok ? "bg-mint text-mint-ink" : "bg-rose text-rose-ink"}`}>
                  {ok ? <Check size={14} strokeWidth={3} aria-hidden="true" /> : <X size={14} strokeWidth={3} aria-hidden="true" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.74rem] font-semibold text-faint">
                    {i + 1}. {q.bankQid} · {q.type}
                  </span>
                  <span className="mt-0.5 block text-[0.92rem] leading-snug font-medium">{q.stem}</span>
                </span>
              </button>
              <div className="ar-reveal" style={{ gridTemplateRows: show ? "1fr" : "0fr" }} inert={!show}>
                <div className="min-h-0 overflow-hidden">
                  <div className="border-t hairline px-4 pt-3 pb-4">
                    {!isSa && (
                      <ol className="grid gap-1.5 text-[0.9rem]">
                        {q.options.map((o, oi) => {
                          const right = oi === q.answerIndex;
                          const chosen = oi === pick;
                          return (
                            <li
                              key={oi}
                              className={`rounded-xl px-3 py-2 ${right ? "bg-success/12 font-semibold" : chosen ? "bg-error/10" : "text-muted"}`}
                            >
                              {o.marker ? `${o.marker}. ` : ""}
                              {o.text}
                              {right && <span className="ml-1.5 text-[0.75rem] font-semibold text-success">correct</span>}
                              {chosen && !right && <span className="ml-1.5 text-[0.75rem] font-semibold text-error">your answer</span>}
                            </li>
                          );
                        })}
                      </ol>
                    )}
                    <p className="mt-2.5 text-[0.9rem] leading-relaxed">
                      <span className="font-semibold">Answer: </span>
                      {q.answerText}
                    </p>
                    <ReviewNotes q={q} />
                    <div className="mt-3 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => qbankMark("bookmarks", q.id)}
                        className={`btn btn-sm ${marks.bookmarked ? "btn-primary" : ""}`}
                      >
                        {marks.bookmarked ? "Bookmarked" : "Bookmark"}
                      </button>
                      <button
                        type="button"
                        onClick={() => qbankMark("flagged", q.id)}
                        className={`btn btn-sm ${marks.flagged ? "btn-primary" : ""}`}
                      >
                        <Flag size={13} aria-hidden="true" /> {marks.flagged ? "Flagged" : "Flag"}
                      </button>
                    </div>
                    <SourceMeta q={q} className="mt-3 border-t hairline pt-3" />
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/**
 * Runs one Qbank session.
 *
 * mode "practice": answer and see the result straight away.
 * mode "exam": a timed paper. Nothing about the key — not the styling of an option, not
 * the answer text, not the review notes — is rendered until the paper is submitted.
 */
export default function QbankRunner({ questions, mode, title, doctorId, minutesPerQuestion = 1, onExit, onRestart, onRetryWrong }) {
  const { state, qbankAnswer, qbankMark, qbankSession } = useStore();
  const [index, setIndex] = useState(0);
  const [picks, setPicks] = useState({});
  const [selfMarks, setSelfMarks] = useState({});
  const [revealed, setRevealed] = useState({});
  const [examFlags, setExamFlags] = useState({});
  const [done, setDone] = useState(false);
  const [elapsed, setElapsed] = useState(null);
  const [left, setLeft] = useState(mode === "exam" ? Math.round(questions.length * minutesPerQuestion * 60) : 0);
  // Stamped on mount rather than during render, so the clock starts once per session.
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);
  const total = mode === "exam" ? Math.round(questions.length * minutesPerQuestion * 60) : 0;
  const q = questions[index];
  const doctor = qbankDoctorById[doctorId];
  const tone = TONE[doctor?.tone || "mint"];

  // Writing progress must happen exactly once, so it is guarded by a ref and kept out of
  // the setState updater: React may call an updater more than once, and it did — an exam
  // was being logged twice and its answers double-counted.
  const finished = useRef(false);
  const finish = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    const seconds = Math.round((Date.now() - startedAt.current) / 1000);
    const graded = questions.filter((x) => x.options.length > 0);
    // Exam answers are recorded only now, so nothing is written mid-paper.
    if (mode === "exam") for (const x of graded) if (picks[x.id] != null) qbankAnswer(x.id, picks[x.id] === x.answerIndex, picks[x.id]);
    qbankSession({
      mode,
      doctorId: doctorId || "",
      label: title,
      score: graded.filter((x) => picks[x.id] === x.answerIndex).length,
      total: graded.length,
      seconds,
    });
    setElapsed(seconds);
    setDone(true);
  }, [mode, picks, questions, qbankAnswer, qbankSession, doctorId, title]);

  useEffect(() => {
    if (mode !== "exam" || done) return;
    const t = setInterval(() => {
      setLeft((v) => {
        if (v <= 1) {
          clearInterval(t);
          finish();
          return 0;
        }
        return v - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [mode, done, finish]);

  const go = (i) => setIndex(Math.max(0, Math.min(questions.length - 1, i)));

  const pickOption = (i) => {
    if (!q) return;
    if (mode === "exam") {
      setPicks((p) => ({ ...p, [q.id]: i }));
      return;
    }
    if (picks[q.id] != null) return;
    setPicks((p) => ({ ...p, [q.id]: i }));
    setRevealed((r) => ({ ...r, [q.id]: true }));
    qbankAnswer(q.id, i === q.answerIndex, i);
  };

  const selfMark = (ok) => {
    setSelfMarks((m) => ({ ...m, [q.id]: ok }));
    qbankAnswer(q.id, ok, null);
    if (index < questions.length - 1) go(index + 1);
  };

  const answeredCount = questions.filter((x) => picks[x.id] != null).length;
  const marks = q ? marksFor(state, q.id) : null;

  if (!questions.length)
    return (
      <div className="surface p-6 text-center">
        <p className="font-semibold">Nothing to run</p>
        <p className="mt-1 text-[0.9rem] text-muted">No questions match the current filters.</p>
        <button type="button" className="btn btn-sm mt-4" onClick={onExit}>
          Back
        </button>
      </div>
    );

  if (done)
    return (
      <Results
        questions={questions}
        picks={picks}
        selfMarks={selfMarks}
        seconds={elapsed}
        title={title}
        onRetry={onRestart}
        onRetryWrong={() => onRetryWrong?.(questions.filter((x) => x.options.length > 0 && picks[x.id] !== x.answerIndex))}
        onExit={onExit}
      />
    );

  const isSa = q.options.length === 0;
  const reveal = mode === "practice" && (revealed[q.id] || false);

  return (
    <div className="space-y-4">
      <header className="surface flex flex-wrap items-center gap-3 px-4 py-3 sm:px-5">
        <span className={`chip ${tone.tile}`}>{mode === "exam" ? "Exam" : "Practice"}</span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[0.9rem] font-semibold">{title}</span>
          <span className="mt-1 flex items-center gap-2">
            <Bar value={(answeredCount / questions.length) * 100} tone={mode === "exam" ? "secondary" : "primary"} className="max-w-[12rem]" />
            <span className="text-[0.75rem] tabular-nums text-muted">
              {answeredCount}/{questions.length}
            </span>
          </span>
        </span>
        {mode === "exam" && (
          <span
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.85rem] font-bold tabular-nums ${left <= 60 ? "bg-rose text-rose-ink" : "bg-base-content/7"}`}
            role="timer"
            aria-live="off"
          >
            <Timer size={15} aria-hidden="true" /> {fmt(left)}
          </span>
        )}
        <button type="button" className="btn btn-ghost btn-sm" onClick={onExit}>
          Leave
        </button>
      </header>

      {mode === "exam" && left === total && (
        <p className="flex items-start gap-2 rounded-2xl bg-sky px-4 py-3 text-[0.83rem] leading-relaxed text-sky-ink">
          <CircleAlert size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
          Answers and review notes stay hidden until you submit. Use the paper grid to move around and flag anything to come back to.
        </p>
      )}

      <QbankQuestion
        key={q.id}
        q={q}
        number={index + 1}
        pick={picks[q.id] ?? null}
        reveal={reveal}
        onPick={pickOption}
        marks={marks}
        onMark={qbankMark}
        onSelfMark={isSa ? selfMark : undefined}
        showMeta={mode === "practice" && reveal}
      />

      {mode === "practice" && isSa && !reveal && (
        <button type="button" className="btn btn-primary w-full" onClick={() => setRevealed((r) => ({ ...r, [q.id]: true }))}>
          Reveal the bank's answer
        </button>
      )}

      <div className="flex items-center gap-2">
        <button type="button" className="btn btn-sm" onClick={() => go(index - 1)} disabled={index === 0}>
          <ArrowLeft size={15} aria-hidden="true" /> Back
        </button>
        {mode === "exam" && (
          <button
            type="button"
            onClick={() => setExamFlags((f) => ({ ...f, [q.id]: !f[q.id] }))}
            aria-pressed={!!examFlags[q.id]}
            className={`btn btn-sm ${examFlags[q.id] ? "btn-primary" : ""}`}
          >
            <Flag size={14} aria-hidden="true" /> {examFlags[q.id] ? "Flagged" : "Flag"}
          </button>
        )}
        <span className="ml-auto flex items-center gap-2">
          {index < questions.length - 1 ? (
            <button type="button" className="btn btn-primary btn-sm" onClick={() => go(index + 1)}>
              Next <ArrowRight size={15} aria-hidden="true" />
            </button>
          ) : (
            <button type="button" className="btn btn-primary btn-sm" onClick={finish}>
              <ListChecks size={15} aria-hidden="true" /> {mode === "exam" ? "Submit paper" : "Finish"}
            </button>
          )}
        </span>
      </div>

      {mode === "exam" && <Navigator questions={questions} picks={picks} index={index} onGo={go} examFlags={examFlags} />}
      {mode === "exam" && index === questions.length - 1 && (
        <p className="text-center text-[0.8rem] text-muted">
          {questions.length - answeredCount > 0 ? `${questions.length - answeredCount} still unanswered.` : "All answered."} Submitting shows every answer and the review notes.
        </p>
      )}
    </div>
  );
}
