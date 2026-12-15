import { useState } from "react";
import { ArrowLeft, Check, ClipboardCheck, Timer } from "lucide-react";
import { allMcqs, categories, lectures } from "../data/index.js";
import { useStore } from "../lib/store.jsx";
import Quiz from "../components/Quiz.jsx";
import { CategoryIcon, Segmented, TONE, shuffle } from "../components/ui.jsx";
import { PageHeader } from "../components/campus.jsx";

export default function ExamPage() {
  const { state } = useStore();
  const [picked, setPicked] = useState(() => new Set(lectures.map((l) => l.id)));
  const [count, setCount] = useState("20");
  const [mode, setMode] = useState("exam");
  const [focus, setFocus] = useState("all");
  const [run, setRun] = useState(null);

  const pool = allMcqs.filter((m) => picked.has(m.lectureId)).filter((m) => (focus === "weak" ? !state.answers[m.id] || !state.answers[m.id].correct : true));
  const n = count === "all" ? pool.length : Math.min(+count, pool.length);
  const minutes = Math.max(1, Math.round(n * 1.2));

  const start = () => setRun({ questions: shuffle(pool).slice(0, n), mode, minutes: mode === "exam" ? minutes : null, id: Date.now() });

  const toggle = (id) =>
    setPicked((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  if (run)
    return (
      <div className="mx-auto max-w-3xl space-y-4">
        <div className="flex items-center gap-3">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setRun(null)}>
            <ArrowLeft size={16} /> Setup
          </button>
          <h1 className="text-lg font-semibold tracking-tight">{run.mode === "exam" ? "Practice exam" : "Practice questions"}</h1>
        </div>
        <Quiz key={run.id} questions={run.questions} mode={run.mode} minutes={run.minutes} title={run.mode === "exam" ? "Practice exam" : "Mixed practice"} onRestart={start} />
      </div>
    );

  return (
    <div className="space-y-7">
      <PageHeader kicker="Exam simulation" title="Practice exam" sub="Build a mixed set from any lectures. Timed mode hides feedback until you submit, like the real thing." />

      <div className="animate-rise grid gap-5 lg:grid-cols-[1fr_22rem]">
        <section className="surface p-5 sm:p-6" aria-label="Lectures">
          <div className="mb-2.5 flex items-center justify-between">
            <h2 className="h-section">Lectures <span className="text-[0.85rem] font-semibold text-muted">{picked.size} of {lectures.length}</span></h2>
            <div className="flex gap-1">
              <button type="button" className="btn btn-ghost btn-xs rounded-full" onClick={() => setPicked(new Set(lectures.map((l) => l.id)))}>
                All
              </button>
              <button type="button" className="btn btn-ghost btn-xs rounded-full" onClick={() => setPicked(new Set())}>
                None
              </button>
            </div>
          </div>
          {Object.entries(categories).map(([k, c]) => (
            <div key={k} className="mb-3">
              <p className="mt-4 mb-2 flex items-center gap-2 text-[0.78rem] font-semibold text-muted"><span className={`grid size-6 place-items-center rounded-full ${TONE[c.tone].tile}`}><CategoryIcon category={k} size={12} /></span>{c.label}</p>
              <div className="flex flex-wrap gap-1.5">
                {lectures
                  .filter((l) => l.category === k)
                  .map((l) => {
                    const on = picked.has(l.id);
                    return (
                      <button
                        key={l.id}
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggle(l.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.82rem] font-medium ring-1 ring-inset transition-[background-color,color,box-shadow,transform] duration-200 active:scale-95 ${
                          on ? "bg-mint text-mint-ink ring-transparent" : "bg-transparent text-base-content/60 ring-base-content/12 hover:ring-base-content/25"
                        }`}
                      >
                        <Check size={13} strokeWidth={2.6} className={`transition-all duration-200 ${on ? "w-[13px] opacity-100" : "w-0 opacity-0"}`} aria-hidden="true" />
                        {l.short}
                        <span className="opacity-60 tabular-nums">{l.mcqs.length}</span>
                      </button>
                    );
                  })}
              </div>
            </div>
          ))}
        </section>

        <aside className="surface flex flex-col p-5 sm:p-6 lg:sticky lg:top-24 lg:self-start" aria-label="Exam settings">
          <h2 className="h-section">Settings</h2>
        <div className="mt-2 divide-y divide-base-content/6">
          <div className="flex flex-col gap-2 py-3.5">
            <p className="font-medium">Questions</p>
            <Segmented
              label="Number of questions"
              value={count}
              onChange={setCount}
              options={[
                { value: "10", label: "10" },
                { value: "20", label: "20" },
                { value: "40", label: "40" },
                { value: "all", label: "All" },
              ]}
            />
          </div>
          <div className="flex flex-col gap-2 py-3.5">
            <p className="font-medium">Mode</p>
            <Segmented
              label="Mode"
              value={mode}
              onChange={setMode}
              options={[
                { value: "exam", label: "Timed exam" },
                { value: "practice", label: "Practice" },
              ]}
            />
          </div>
          <div className="flex flex-col gap-2 py-3.5">
            <p className="font-medium">Focus</p>
            <Segmented
              label="Question focus"
              value={focus}
              onChange={setFocus}
              options={[
                { value: "all", label: "All" },
                { value: "weak", label: "Missed + new" },
              ]}
            />
          </div>
        </div>

        <div className="mt-5 rounded-[1.25rem] bg-frame p-4 text-frame-content">
          <p className="frame-muted flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.85rem]">
            <span className="inline-flex items-center gap-1.5">
              <ClipboardCheck size={15} /> {n} of {pool.length} available questions
            </span>
            {mode === "exam" && n > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <Timer size={15} /> {minutes} min
              </span>
            )}
          </p>
          <button type="button" className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-full bg-mint font-semibold text-mint-ink transition-transform active:scale-[0.98] disabled:opacity-40" disabled={!n} onClick={start}>
            Start {mode === "exam" ? "exam" : "practice"}
          </button>
        </div>
        </aside>
      </div>
    </div>
  );
}
