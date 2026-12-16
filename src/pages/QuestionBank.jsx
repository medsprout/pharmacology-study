import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Check, ChevronDown, ClipboardCheck, Play, Search, X } from "lucide-react";
import { allMcqs, categories, lectureById, lectures } from "../data/index.js";
import { useStore } from "../lib/store.jsx";
import Quiz from "../components/Quiz.jsx";
import { OptionReasons } from "../components/content/Figures.jsx";
import { Inline, Segmented, TONE, shuffle } from "../components/ui.jsx";
import { EmptyState, PageHeader, StatTrio } from "../components/campus.jsx";

const STATUS = [
  { value: "all", label: "All" },
  { value: "new", label: "Unanswered" },
  { value: "wrong", label: "Incorrect" },
  { value: "right", label: "Correct" },
];
const PAGE = 15;
const LETTERS = "ABCDEF";

/** One question: pick an option to answer it in place; the explanation follows. */
function Question({ m, n }) {
  const { state, recordAnswer } = useStore();
  const [open, setOpen] = useState(false);
  const [pick, setPick] = useState(null);
  const prev = state.answers[m.id];
  const l = lectureById[m.lectureId];
  const t = TONE[categories[l.category].tone];
  const answered = pick != null;
  const choose = (i) => {
    if (answered) return;
    setPick(i);
    recordAnswer(m.id, i === m.answer);
  };
  return (
    <li className="surface overflow-hidden">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex w-full items-start gap-3.5 p-4 text-left transition-colors hover:bg-base-content/2 sm:p-5">
        <span className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-full text-[0.75rem] font-bold tabular-nums ${t.tile}`}>{n}</span>
        <span className="min-w-0 flex-1">
          <span className="block text-[0.95rem] leading-snug font-semibold">
            <Inline text={m.q} />
          </span>
          <span className="mt-1.5 flex flex-wrap items-center gap-2 text-[0.74rem] text-faint">
            {l.short}
            {prev && <span className={`chip ${prev.correct ? "chip-done" : "chip-locked"} !py-0.5`}>{prev.correct ? "Last answer correct" : "Last answer incorrect"}</span>}
          </span>
        </span>
        <ChevronDown size={18} className={`mt-1 shrink-0 text-faint transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      <div className="ar-reveal" style={{ gridTemplateRows: open ? "1fr" : "0fr" }} inert={!open}>
        <div className="min-h-0 overflow-hidden">
          <div className="border-t border-base-content/6 px-4 pt-3 pb-4 sm:px-5">
            <ol className="grid gap-2" aria-label="Options">
              {m.options.map((o, i) => {
                const right = answered && i === m.answer;
                const wrong = answered && i === pick && i !== m.answer;
                return (
                  <li key={i}>
                    <button
                      type="button"
                      onClick={() => choose(i)}
                      disabled={answered}
                      className={`flex w-full items-center gap-3 rounded-2xl border px-3.5 py-2.5 text-left text-[0.9rem] transition-colors ${
                        right ? "border-transparent bg-mint font-semibold text-mint-ink" : wrong ? "border-transparent bg-rose text-rose-ink" : "border-base-content/10 hover:border-base-content/25 disabled:opacity-60"
                      }`}
                    >
                      <span className={`grid size-6 shrink-0 place-items-center rounded-full text-[0.72rem] font-bold ${right ? "bg-mint-ink text-mint" : wrong ? "bg-rose-ink text-rose" : "bg-base-content/6"}`}>{right ? <Check size={13} strokeWidth={3} /> : LETTERS[i]}</span>
                      <Inline text={o} />
                    </button>
                  </li>
                );
              })}
            </ol>
            {answered && (
              <p className="animate-rise mt-3 rounded-2xl bg-base-content/4 px-4 py-3 text-[0.88rem] leading-relaxed">
                <span className="font-semibold">{pick === m.answer ? "Correct. " : `Answer: ${LETTERS[m.answer]}. `}</span>
                <Inline text={m.explanation} />
              </p>
            )}
            {answered && <OptionReasons options={m.options} correct={m.answer} chosen={pick} why={m.why} />}
          </div>
        </div>
      </div>
    </li>
  );
}

export default function QuestionBank() {
  const { state } = useStore();
  const [lecture, setLecture] = useState("all");
  const [status, setStatus] = useState("all");
  const [q, setQ] = useState("");
  const [shown, setShown] = useState(PAGE);
  const [run, setRun] = useState(null);

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return allMcqs.filter((m) => {
      if (lecture !== "all" && m.lectureId !== lecture) return false;
      const a = state.answers[m.id];
      if (status === "new" && a) return false;
      if (status === "wrong" && (!a || a.correct)) return false;
      if (status === "right" && (!a || !a.correct)) return false;
      return !needle || [m.q, ...m.options, m.explanation].join(" ").toLowerCase().includes(needle);
    });
  }, [lecture, status, q, state.answers]);

  const answered = allMcqs.filter((m) => state.answers[m.id]);
  const correct = answered.filter((m) => state.answers[m.id].correct).length;
  const start = () => setRun({ questions: shuffle(list).slice(0, 30), id: Date.now() });

  if (run)
    return (
      <div className="mx-auto max-w-3xl space-y-4">
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setRun(null)}>
          <ArrowLeft size={16} /> Question bank
        </button>
        <Quiz key={run.id} questions={run.questions} mode="practice" title="Question bank practice" onRestart={start} />
      </div>
    );

  return (
    <div className="space-y-6">
      <PageHeader kicker="Practice" title="Question bank" sub={`${allMcqs.length} questions from all ${lectures.length} lectures. Answer any question in place, or practise a filtered set.`}>
        <StatTrio className="w-full md:w-[22rem]" items={[{ label: "Answered", value: answered.length }, { label: "Correct", value: correct }, { label: "Unanswered", value: allMcqs.length - answered.length }]} />
      </PageHeader>

      <div className="surface animate-rise space-y-3 p-4 sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row">
          <label className="relative block flex-1">
            <span className="sr-only">Search questions</span>
            <Search size={16} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-faint" aria-hidden="true" />
            <input value={q} onChange={(e) => (setQ(e.target.value), setShown(PAGE))} placeholder="Search questions, options and explanations" className="input h-11 w-full rounded-full border-base-content/10 bg-base-200/60 pr-9 pl-10 text-[0.9rem]" />
            {q && (
              <button type="button" onClick={() => setQ("")} className="absolute top-1/2 right-2 grid size-7 -translate-y-1/2 place-items-center rounded-full hover:bg-base-content/8" aria-label="Clear search">
                <X size={14} />
              </button>
            )}
          </label>
          <label className="block md:w-64">
            <span className="sr-only">Lecture</span>
            <select value={lecture} onChange={(e) => (setLecture(e.target.value), setShown(PAGE))} className="select h-11 w-full rounded-full border-base-content/10 bg-base-200/60 text-[0.9rem]">
              <option value="all">All lectures</option>
              {lectures.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.short}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="no-scrollbar -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            <Segmented label="Filter by result" value={status} onChange={(v) => (setStatus(v), setShown(PAGE))} options={STATUS} />
          </div>
          <div className="flex items-center gap-2 sm:ml-auto">
            <Link to="/exam" className="btn btn-sm">
              <ClipboardCheck size={15} aria-hidden="true" /> Exam simulation
            </Link>
            <button type="button" onClick={start} disabled={!list.length} className="btn btn-primary btn-sm">
              <Play size={14} className="fill-current" aria-hidden="true" /> Practise {Math.min(30, list.length)}
            </button>
          </div>
        </div>
      </div>

      <p className="text-[0.85rem] text-muted" aria-live="polite">
        {list.length} {list.length === 1 ? "question" : "questions"}
      </p>
      {list.length ? (
        <>
          <ol className="space-y-3">
            {list.slice(0, shown).map((m, i) => (
              <Question key={m.id} m={m} n={i + 1} />
            ))}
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
        <EmptyState icon={Search} title={status === "wrong" ? "No incorrect answers" : "No questions match"}>
          {status === "wrong" ? "Questions you get wrong collect here for another try." : "Change the lecture, result filter or search words."}
        </EmptyState>
      )}
    </div>
  );
}
