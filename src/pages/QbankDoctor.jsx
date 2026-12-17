import { useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, BookOpen, ClipboardCheck, Copy, Play, Search, SlidersHorizontal, X } from "lucide-react";
import {
  QBANK_KINDS,
  needsReview,
  qbankByDoctor,
  qbankDoctorById,
  qbankDoctors,
  qbankById,
  qbankQuestions,
  qbankVariantById,
} from "../data/qbank/index.js";
import { marksFor, qb, tally } from "../lib/qbank.js";
import { useStore } from "../lib/store.jsx";
import { Bar, Segmented, TONE, shuffle } from "../components/ui.jsx";
import { EmptyState, PageHeader, SectionHeader } from "../components/campus.jsx";
import QbankQuestion from "../components/qbank/QbankQuestion.jsx";
import QbankRunner from "../components/qbank/QbankRunner.jsx";

const MODES = [
  { value: "review", label: "Review", icon: BookOpen },
  { value: "practice", label: "Practice", icon: Play },
  { value: "exam", label: "Exam", icon: ClipboardCheck },
];
const STATUS = [
  { value: "all", label: "All" },
  { value: "unanswered", label: "Unanswered" },
  { value: "incorrect", label: "Incorrect" },
  { value: "correct", label: "Correct" },
  { value: "bookmarked", label: "Bookmarked" },
  { value: "flagged", label: "Flagged" },
  { value: "review", label: "Needs review" },
];
const PAGE = 10;
const SET_SIZES = [10, 20, 40];

/** Where the other copy of a repeated question lives. */
function variantLink(group, fromId) {
  const otherId = group.questionIds.find((x) => x !== fromId) || fromId;
  const other = qbankById[otherId];
  return `/qbank/${other?.doctorId || "all"}?q=${otherId}`;
}

/**
 * One question in the browse list.
 *
 * review  — the answer, evidence and source are shown straight away.
 * practice — answerable in place, with the result the moment an option is chosen.
 * exam    — nothing about the key is rendered; the paper itself runs in QbankRunner.
 */
function BrowseItem({ q, number, mode, marks, onMark, variantAction }) {
  const { qbankAnswer } = useStore();
  const [pick, setPick] = useState(null);
  const prior = marks.answer;
  const chosen = pick ?? (mode === "practice" ? (prior?.pick ?? null) : null);
  const reveal = mode === "review" || (mode === "practice" && (pick != null || prior != null));
  const [saRevealed, setSaRevealed] = useState(false);
  const isSa = q.options.length === 0;

  const choose = (i) => {
    if (chosen != null) return;
    setPick(i);
    qbankAnswer(q.id, i === q.answerIndex, i);
  };

  return (
    <>
      <QbankQuestion
        q={q}
        number={number}
        pick={chosen}
        reveal={reveal || (mode === "practice" && isSa && saRevealed)}
        onPick={mode === "practice" && !isSa ? choose : undefined}
        marks={marks}
        onMark={onMark}
        onSelfMark={mode === "practice" && isSa ? (ok) => qbankAnswer(q.id, ok, null) : undefined}
        // The evidence quotes the lecture line that gives the answer away, so outside
        // Review mode it only appears once the question has been answered.
        showMeta={mode === "review" || reveal}
        variantAction={variantAction}
      />
      {mode === "practice" && isSa && !saRevealed && prior == null && (
        <button type="button" className="btn btn-sm mt-2 w-full" onClick={() => setSaRevealed(true)}>
          Reveal the bank's answer
        </button>
      )}
    </>
  );
}

export default function QbankDoctor() {
  const { doctorId } = useParams();
  const [params, setParams] = useSearchParams();
  const { state, qbankMark } = useStore();

  const allDoctors = doctorId === "all";
  const doctor = allDoctors ? null : qbankDoctorById[doctorId];
  const pool = useMemo(
    () => (allDoctors ? qbankQuestions : qbankByDoctor[doctorId] || []),
    [allDoctors, doctorId],
  );

  // The filters live in the URL, so a dashboard link ("Flagged by you", a weak lecture)
  // simply arrives with them set, and a filtered view can be shared or bookmarked.
  const lecture = params.get("lecture") || "all";
  const status = STATUS.some((s) => s.value === params.get("view")) ? params.get("view") : "all";
  const kind = QBANK_KINDS.some((k) => k.value === params.get("type")) ? params.get("type") : "all";
  const focusId = params.get("q");

  const [mode, setMode] = useState("review");
  const [query, setQuery] = useState("");
  const [shown, setShown] = useState(PAGE);
  const [setSize, setSetSize] = useState(20);
  const [run, setRun] = useState(null);

  /** Change one filter, keeping the others, and go back to the top of the list. */
  const setFilter = (key, value) => {
    const next = new URLSearchParams(params);
    if (!value || value === "all") next.delete(key);
    else next.set(key, value);
    next.delete("q");
    setParams(next, { replace: true });
    setShown(PAGE);
  };

  const marksAll = qb(state);

  const list = useMemo(() => {
    // A ?q= link points at one exact question — often a repeat that lives in this bank but
    // far down the list — so it shows that question alone rather than trying to page to it.
    if (focusId) return pool.filter((q) => q.id === focusId);
    const needle = query.trim().toLowerCase();
    return pool.filter((q) => {
      if (lecture !== "all" && q.lectureId !== lecture) return false;
      if (kind !== "all" && q.kind !== kind) return false;
      const a = marksAll.answers[q.id];
      if (status === "unanswered" && a) return false;
      if (status === "incorrect" && (!a || a.correct)) return false;
      if (status === "correct" && (!a || !a.correct)) return false;
      if (status === "bookmarked" && !marksAll.bookmarks[q.id]) return false;
      if (status === "flagged" && !marksAll.flagged[q.id]) return false;
      if (status === "review" && !needsReview(q)) return false;
      if (!needle) return true;
      return [q.stem, q.answerText, q.evidence, q.source, ...q.options.map((o) => o.text)]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });
  }, [pool, focusId, lecture, kind, status, query, marksAll]);

  const t = useMemo(() => tally(state, list), [state, list]);
  const gradable = useMemo(() => list.filter((q) => q.options.length > 0), [list]);
  const lectures = allDoctors ? qbankDoctors.flatMap((d) => d.lectures.map((l) => ({ ...l, doctorId: d.id }))) : doctor?.lectures || [];
  const tone = TONE[doctor?.tone || "mint"];

  const startPractice = (questions) =>
    setRun({ key: Date.now(), mode: "practice", questions: questions ?? shuffle(list).slice(0, setSize) });
  const startExam = () =>
    setRun({ key: Date.now(), mode: "exam", questions: shuffle(gradable).slice(0, setSize) });

  const reset = () => {
    setQuery("");
    setShown(PAGE);
    setParams({}, { replace: true });
  };

  if (!allDoctors && !doctor)
    return (
      <EmptyState icon={Search} title="No such bank" action={<Link to="/qbank" className="btn btn-sm">Back to Qbank</Link>}>
        That doctor is not in the Qbank.
      </EmptyState>
    );

  if (run)
    return (
      <div className="mx-auto max-w-3xl space-y-4">
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setRun(null)}>
          <ArrowLeft size={16} aria-hidden="true" /> {doctor ? doctor.name : "Qbank"}
        </button>
        <QbankRunner
          key={run.key}
          mode={run.mode}
          questions={run.questions}
          doctorId={allDoctors ? "" : doctorId}
          title={`${doctor ? doctor.name : "All banks"} · ${run.questions.length} questions`}
          onExit={() => setRun(null)}
          onRestart={() => (run.mode === "exam" ? startExam() : startPractice())}
          onRetryWrong={(qs) => setRun({ key: Date.now(), mode: "practice", questions: qs })}
        />
      </div>
    );

  return (
    <div className="space-y-6">
      <Link to="/qbank" className="inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-muted transition-colors hover:text-base-content">
        <ArrowLeft size={15} aria-hidden="true" /> Qbank
      </Link>

      <PageHeader
        kicker={allDoctors ? "All banks" : doctor.subject}
        title={allDoctors ? "Every question" : doctor.name}
        sub={
          allDoctors
            ? `${pool.length} questions from all four banks. Filter by doctor's lecture, type or your own marks.`
            : `${pool.length} questions across ${doctor.lectures.length} lectures. ${doctor.draft}.`
        }
      >
        {!allDoctors && (
          <span className={`grid size-16 place-items-center rounded-[1.25rem] text-[1.2rem] font-bold tracking-tight ${tone.tile}`}>{doctor.initials}</span>
        )}
      </PageHeader>

      {!allDoctors && (
        <section aria-labelledby="qbank-lectures">
          <SectionHeader id="qbank-lectures" title="Lectures" />
          <ul className="surface divide-y divide-base-content/8">
            {doctor.lectures.map((l) => {
              const lt = tally(state, pool.filter((q) => q.lectureId === l.id));
              const on = lecture === l.id;
              return (
                <li key={l.id}>
                  <button
                    type="button"
                    onClick={() => setFilter("lecture", on ? "all" : l.id)}
                    aria-pressed={on}
                    className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors sm:px-5 ${on ? "bg-base-content/5" : "hover:bg-base-content/3"}`}
                  >
                    <span className={`grid size-7 shrink-0 place-items-center rounded-full text-[0.7rem] font-bold ${on ? tone.tile : "bg-base-content/7 text-base-content/60"}`}>{l.key}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[0.93rem] font-semibold">{l.title}</span>
                      <span className="block text-[0.76rem] text-faint">
                        {lt.total} questions · {lt.answered} attempted{lt.accuracy != null ? ` · ${lt.accuracy}% correct` : ""}
                      </span>
                    </span>
                    <span className="hidden w-24 shrink-0 sm:block">
                      <Bar value={lt.coverage} tone={doctor.tone} />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className="surface space-y-3.5 p-4 sm:p-5" aria-label="Modes and filters">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <Segmented label="Mode" value={mode} onChange={setMode} options={MODES} />
          <div className="flex flex-wrap items-center gap-2 lg:ml-auto">
            <label className="flex items-center gap-2 text-[0.82rem] text-muted">
              Set size
              <select
                value={setSize}
                onChange={(e) => setSetSize(Number(e.target.value))}
                className="select h-9 rounded-full border-base-content/10 bg-base-200/60 text-[0.85rem]"
              >
                {SET_SIZES.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </label>
            {mode === "exam" ? (
              <button type="button" className="btn btn-primary btn-sm" onClick={startExam} disabled={!gradable.length}>
                <ClipboardCheck size={15} aria-hidden="true" /> Start exam · {Math.min(setSize, gradable.length)}
              </button>
            ) : (
              <button type="button" className="btn btn-primary btn-sm" onClick={() => startPractice()} disabled={!list.length}>
                <Play size={14} className="fill-current" aria-hidden="true" /> Practise {Math.min(setSize, list.length)}
              </button>
            )}
          </div>
        </div>

        <p className="text-[0.8rem] leading-relaxed text-muted">
          {mode === "review" && "Browse with every answer, the lecture evidence and the bank reference visible."}
          {mode === "practice" && "Answer one at a time and see the result straight away."}
          {mode === "exam" && `A timed paper, one minute a question. Answers stay hidden until you submit. Short-answer items are left out — ${gradable.length} of these ${list.length} can be marked automatically.`}
        </p>

        <div className="flex flex-col gap-3 md:flex-row">
          <label className="relative block flex-1">
            <span className="sr-only">Search questions</span>
            <Search size={16} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-faint" aria-hidden="true" />
            <input
              value={query}
              onChange={(e) => (setQuery(e.target.value), setShown(PAGE))}
              placeholder="Search stems, options, answers and sources"
              className="input h-11 w-full rounded-full border-base-content/10 bg-base-200/60 pr-9 pl-10 text-[0.9rem]"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} className="absolute top-1/2 right-2 grid size-7 -translate-y-1/2 place-items-center rounded-full hover:bg-base-content/8" aria-label="Clear search">
                <X size={14} />
              </button>
            )}
          </label>
          <label className="block md:w-56">
            <span className="sr-only">Lecture</span>
            <select
              value={lecture}
              onChange={(e) => setFilter("lecture", e.target.value)}
              className="select h-11 w-full rounded-full border-base-content/10 bg-base-200/60 text-[0.9rem]"
            >
              <option value="all">All lectures</option>
              {lectures.map((l) => (
                <option key={l.id} value={l.id}>
                  {allDoctors ? `${qbankDoctorById[l.doctorId].initials} · ${l.title}` : l.title}
                </option>
              ))}
            </select>
          </label>
          <label className="block md:w-44">
            <span className="sr-only">Question type</span>
            <select value={kind} onChange={(e) => setFilter("type", e.target.value)} className="select h-11 w-full rounded-full border-base-content/10 bg-base-200/60 text-[0.9rem]">
              <option value="all">Any type</option>
              {QBANK_KINDS.map((k) => (
                <option key={k.value} value={k.value}>
                  {k.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="no-scrollbar -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <Segmented label="Filter" value={status} onChange={(v) => setFilter("view", v)} options={STATUS} />
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[0.85rem]" aria-live="polite">
        <span className="font-semibold">
          {list.length} {list.length === 1 ? "question" : "questions"}
        </span>
        <span className="text-muted">
          {t.answered} attempted{t.accuracy != null ? ` · ${t.accuracy}% correct` : ""}
        </span>
        {(focusId || lecture !== "all" || kind !== "all" || status !== "all" || query) && (
          <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 font-semibold text-primary">
            <SlidersHorizontal size={13} aria-hidden="true" /> {focusId ? "Show the whole bank" : "Clear filters"}
          </button>
        )}
      </div>

      {list.length ? (
        <>
          <ol className="space-y-3">
            {list.slice(0, shown).map((q, i) => {
              const group = qbankVariantById[q.id];
              return (
                <li key={q.id}>
                  <BrowseItem
                    q={q}
                    number={i + 1}
                    mode={mode}
                    marks={marksFor(state, q.id)}
                    onMark={qbankMark}
                    variantAction={
                      group ? (
                        // The repeat may sit in another doctor's bank, so this links to
                        // wherever that copy actually lives rather than filtering here.
                        <Link
                          to={variantLink(group, q.id)}
                          className="chip chip-active !py-0.5 !text-[0.68rem] normal-case"
                          title="This question also appears elsewhere in the banks"
                        >
                          <Copy size={11} aria-hidden="true" /> {group.identical ? "repeat" : "variant"} ×{group.questionIds.length}
                        </Link>
                      ) : null
                    }
                  />
                </li>
              );
            })}
          </ol>
          {shown < list.length && (
            <div className="text-center">
              <button type="button" className="btn" onClick={() => setShown((s) => s + PAGE)}>
                Show {Math.min(PAGE, list.length - shown)} more
              </button>
            </div>
          )}
        </>
      ) : (
        <EmptyState icon={Search} title="No questions match" action={<button type="button" className="btn btn-sm" onClick={reset}>Clear filters</button>}>
          Change the lecture, type, filter or search words.
        </EmptyState>
      )}
    </div>
  );
}
