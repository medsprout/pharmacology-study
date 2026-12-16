import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronDown, CircleCheck, CircleX, Flag, RotateCcw, Timer, Trophy } from "lucide-react";
import { lectureById } from "../data/index.js";
import { useStore } from "../lib/store.jsx";
import { Bar, Inline, ProgressRing } from "./ui.jsx";
import { OptionReasons } from "./content/Figures.jsx";

const LETTERS = "ABCDEFG";

function OptionCard({ letter, text, state, onClick, disabled }) {
  // state: idle | selected | correct | wrong | reveal
  const styles = {
    idle: "ring-base-content/10 hover:ring-primary/40 hover:bg-primary/4",
    selected: "ring-2 ring-primary bg-primary/8",
    correct: "ring-2 ring-success bg-success/10",
    wrong: "ring-2 ring-error bg-error/8",
    reveal: "ring-2 ring-success/60 bg-success/6",
    muted: "ring-base-content/8 opacity-55",
  }[state];
  const badge = {
    idle: "bg-base-content/7 text-base-content/70",
    selected: "bg-primary text-primary-content",
    correct: "bg-success text-success-content",
    wrong: "bg-error text-error-content",
    reveal: "bg-success/80 text-success-content",
    muted: "bg-base-content/7 text-base-content/50",
  }[state];
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={state === "selected"}
      className={`group flex w-full items-start gap-3 rounded-2xl bg-base-100/70 p-3.5 text-left ring-1 ring-inset transition-all duration-200 active:scale-[0.99] disabled:cursor-default sm:p-4 ${styles}`}
    >
      <span className={`grid size-7 shrink-0 place-items-center rounded-full text-[0.8rem] font-semibold transition-colors ${badge}`}>
        {state === "correct" || state === "reveal" ? <Check size={15} strokeWidth={2.6} /> : state === "wrong" ? <CircleX size={15} strokeWidth={2.4} /> : letter}
      </span>
      <span className="pt-0.5 text-[0.97rem] leading-snug">
        <Inline text={text} />
      </span>
    </button>
  );
}

function Results({ questions, answers, onRetry, onRetryWrong, title, elapsed }) {
  const correct = questions.filter((q) => answers[q.id] === q.answer).length;
  const pct = Math.round((correct / questions.length) * 100);
  const [open, setOpen] = useState(null);
  const wrong = questions.filter((q) => answers[q.id] !== q.answer);

  return (
    <div className="animate-rise space-y-5">
      <div className="card-surface flex flex-col items-center gap-4 p-6 text-center sm:flex-row sm:text-left">
        <ProgressRing value={pct} size={96} stroke={7} tone={pct >= 70 ? "success" : pct >= 50 ? "warning" : "error"}>
          <span className="text-xl font-semibold">{pct}%</span>
        </ProgressRing>
        <div className="flex-1">
          <p className="flex items-center justify-center gap-2 text-sm text-muted sm:justify-start">
            <Trophy size={15} /> {title}
          </p>
          <h3 className="mt-0.5 text-2xl font-semibold tracking-tight">
            {correct} of {questions.length} correct
          </h3>
          <p className="mt-1 text-muted">
            {wrong.length ? `${wrong.length} to review below` : "None missed"}
            {elapsed != null && ` · ${Math.floor(elapsed / 60)}m ${String(elapsed % 60).padStart(2, "0")}s`}
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {wrong.length > 0 && (
            <button type="button" className="btn btn-primary rounded-full" onClick={() => onRetryWrong(wrong)}>
              <RotateCcw size={16} /> Retry {wrong.length} missed
            </button>
          )}
          <button type="button" className="btn btn-soft-neutral rounded-full" onClick={onRetry}>
            New set
          </button>
        </div>
      </div>

      <div className="card-surface divide-y divide-base-content/7 overflow-hidden">
        {questions.map((q, i) => {
          const ok = answers[q.id] === q.answer;
          const isOpen = open === i;
          return (
            <div key={q.id}>
              <button type="button" className="flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-base-content/3" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}>
                {ok ? <CircleCheck size={19} className="mt-0.5 shrink-0 text-success" aria-label="Correct" /> : <CircleX size={19} className="mt-0.5 shrink-0 text-error" aria-label="Incorrect" />}
                <span className="flex-1 text-[0.93rem] leading-snug">
                  <span className="text-muted">{i + 1}. </span>
                  <Inline text={q.q} />
                </span>
                <ChevronDown size={17} className={`mt-0.5 shrink-0 text-muted transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
              </button>
              {isOpen && (
                <div className="animate-rise space-y-2 px-4 pb-4 pl-11 text-[0.9rem]">
                  {answers[q.id] != null && !ok && (
                    <p className="text-error">
                      Your answer: {LETTERS[answers[q.id]]}. <Inline text={q.options[answers[q.id]]} />
                    </p>
                  )}
                  {answers[q.id] == null && <p className="text-warning">Not answered</p>}
                  <p className="text-success">
                    Correct: {LETTERS[q.answer]}. <Inline text={q.options[q.answer]} />
                  </p>
                  <p className="rounded-lg bg-base-content/4 p-2.5 leading-relaxed">
                    <Inline text={q.explanation} />
                  </p>
                  <OptionReasons options={q.options} correct={q.answer} chosen={answers[q.id]} why={q.why} />
                  <p className="text-xs text-faint">{lectureById[q.lectureId]?.short}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Quiz({ questions: initial, mode = "practice", minutes, title = "Quiz", onRestart }) {
  const { recordAnswer, recordSession } = useStore();
  const [questions, setQuestions] = useState(initial);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState({});
  const [flagged, setFlagged] = useState({});
  const [done, setDone] = useState(false);
  const [start, setStart] = useState(() => Date.now());
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    setQuestions(initial);
    setI(0);
    setAnswers({});
    setChecked({});
    setFlagged({});
    setDone(false);
    setStart(Date.now());
  }, [initial]);

  const limit = minutes ? minutes * 60 : null;
  const elapsed = Math.floor((now - start) / 1000);
  const remaining = limit ? Math.max(0, limit - elapsed) : null;

  const finish = useCallback(() => {
    if (done) return;
    if (mode === "exam") questions.forEach((q) => answers[q.id] != null && recordAnswer(q.id, answers[q.id] === q.answer));
    const score = questions.filter((q) => answers[q.id] === q.answer).length;
    recordSession(title, score, questions.length);
    setDone(true);
  }, [done, mode, questions, answers, recordAnswer, recordSession, title]);

  useEffect(() => {
    if (done || mode !== "exam") return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [done, mode]);

  useEffect(() => {
    if (remaining === 0 && !done) finish();
  }, [remaining, done, finish]);

  const q = questions[i];
  const chosen = answers[q?.id];
  const isChecked = !!checked[q?.id];

  const choose = useCallback(
    (idx) => {
      if (done || !q) return;
      if (mode === "practice") {
        if (checked[q.id]) return;
        setAnswers((a) => ({ ...a, [q.id]: idx }));
        setChecked((c) => ({ ...c, [q.id]: true }));
        recordAnswer(q.id, idx === q.answer);
      } else {
        setAnswers((a) => ({ ...a, [q.id]: idx }));
      }
    },
    [done, q, mode, checked, recordAnswer],
  );

  const next = useCallback(() => {
    if (i < questions.length - 1) setI(i + 1);
    else finish();
  }, [i, questions.length, finish]);

  useEffect(() => {
    if (done) return;
    const onKey = (e) => {
      if (e.target.closest?.("input,textarea,[contenteditable]")) return;
      const k = e.key.toUpperCase();
      const n = "1234".indexOf(k) >= 0 ? "1234".indexOf(k) : "ABCD".indexOf(k);
      if (n >= 0 && q && n < q.options.length) {
        e.preventDefault();
        choose(n);
      } else if (e.key === "Enter" && (mode === "exam" || isChecked)) {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft" && mode === "exam" && i > 0) setI(i - 1);
      else if (e.key === "ArrowRight" && mode === "exam" && i < questions.length - 1) setI(i + 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [done, q, choose, next, mode, isChecked, i, questions.length]);

  const answeredCount = useMemo(() => questions.filter((x) => answers[x.id] != null).length, [questions, answers]);

  if (!questions.length) return <p className="text-muted">No questions available.</p>;

  if (done)
    return (
      <Results
        questions={questions}
        answers={answers}
        title={title}
        elapsed={mode === "exam" ? Math.min(elapsed, limit ?? elapsed) : null}
        onRetry={onRestart}
        onRetryWrong={(wrong) => {
          setQuestions(wrong);
          setI(0);
          setAnswers({});
          setChecked({});
          setFlagged({});
          setDone(false);
          setStart(Date.now());
        }}
      />
    );

  const optionState = (idx) => {
    if (mode === "exam") return chosen === idx ? "selected" : "idle";
    if (!isChecked) return "idle";
    if (idx === q.answer) return chosen === idx ? "correct" : "reveal";
    if (idx === chosen) return "wrong";
    return "muted";
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm font-medium text-muted tabular-nums">
          Question {i + 1} of {questions.length}
        </span>
        <Bar value={((mode === "exam" ? answeredCount : i + (isChecked ? 1 : 0)) / questions.length) * 100} className="max-w-xs flex-1" />
        {remaining != null && (
          <span
            className={`ml-auto inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold tabular-nums ${remaining < 60 ? "bg-error/12 text-error" : "bg-base-content/6"}`}
            aria-live={remaining < 60 ? "polite" : "off"}
          >
            <Timer size={15} /> {Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, "0")}
          </span>
        )}
      </div>

      <div key={q.id} className="card-surface animate-rise p-5 sm:p-6">
        <div className="mb-1 flex items-center justify-between gap-2">
          <p className="text-xs font-medium text-faint">{lectureById[q.lectureId]?.short}</p>
          {mode === "exam" && (
            <button
              type="button"
              onClick={() => setFlagged((f) => ({ ...f, [q.id]: !f[q.id] }))}
              className={`btn btn-ghost btn-xs rounded-full ${flagged[q.id] ? "text-warning" : "text-muted"}`}
              aria-pressed={!!flagged[q.id]}
            >
              <Flag size={13} fill={flagged[q.id] ? "currentColor" : "none"} /> {flagged[q.id] ? "Flagged" : "Flag"}
            </button>
          )}
        </div>
        <h3 className="mb-5 text-[1.12rem] leading-snug font-semibold tracking-tight">
          <Inline text={q.q} />
        </h3>
        <div className="grid gap-2.5" role="group" aria-label="Answer options">
          {q.options.map((o, idx) => (
            <OptionCard key={idx} letter={LETTERS[idx]} text={o} state={optionState(idx)} onClick={() => choose(idx)} disabled={mode === "practice" && isChecked} />
          ))}
        </div>

        {mode === "practice" && isChecked && (
          <div className={`animate-rise mt-4 flex gap-3 rounded-xl p-3.5 ${chosen === q.answer ? "bg-success/10" : "bg-error/8"}`} role="status">
            {chosen === q.answer ? <CircleCheck size={19} className="mt-0.5 shrink-0 text-success" /> : <CircleX size={19} className="mt-0.5 shrink-0 text-error" />}
            <div className="min-w-0 flex-1 text-[0.93rem] leading-relaxed">
              <p className="font-semibold">{chosen === q.answer ? "Correct" : `Not quite: the answer is ${LETTERS[q.answer]}`}</p>
              <p className="mt-0.5">
                <Inline text={q.explanation} />
              </p>
              <OptionReasons options={q.options} correct={q.answer} chosen={chosen} why={q.why} />
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        {mode === "exam" ? (
          <>
            <button type="button" className="btn btn-soft-neutral rounded-full" disabled={i === 0} onClick={() => setI(i - 1)}>
              <ArrowLeft size={16} /> Previous
            </button>
            <div className="order-last flex w-full flex-wrap justify-center gap-1 sm:order-none sm:w-auto" aria-label="Question navigator">
              {questions.map((x, k) => (
                <button
                  key={x.id}
                  type="button"
                  onClick={() => setI(k)}
                  aria-label={`Question ${k + 1}${answers[x.id] != null ? ", answered" : ""}${flagged[x.id] ? ", flagged" : ""}`}
                  aria-current={k === i}
                  className={`size-7 rounded-lg text-[0.72rem] font-semibold tabular-nums transition-colors ${
                    k === i ? "bg-primary text-primary-content" : flagged[x.id] ? "bg-warning/20 text-warning" : answers[x.id] != null ? "bg-primary/15 text-primary" : "bg-base-content/6 text-muted"
                  }`}
                >
                  {k + 1}
                </button>
              ))}
            </div>
            {i < questions.length - 1 ? (
              <button type="button" className="btn btn-primary rounded-full" onClick={next}>
                Next <ArrowRight size={16} />
              </button>
            ) : (
              <button type="button" className="btn btn-primary rounded-full" onClick={finish}>
                Submit exam
              </button>
            )}
          </>
        ) : (
          <>
            <span className="hidden text-xs text-faint sm:inline">
              Keys <kbd className="kbd">1</kbd>–<kbd className="kbd">4</kbd> to answer · <kbd className="kbd">Enter</kbd> next
            </span>
            <button type="button" className="btn btn-primary ml-auto rounded-full" disabled={!isChecked} onClick={next}>
              {i < questions.length - 1 ? (
                <>
                  Next question <ArrowRight size={16} />
                </>
              ) : (
                "See results"
              )}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
