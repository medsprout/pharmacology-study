import { useState } from "react";
import { ArrowLeft, ClipboardCheck, GraduationCap, Timer } from "lucide-react";
import { allMcqs, categories, lectures } from "../data/index.js";
import { useStore } from "../lib/store.jsx";
import Quiz from "../components/Quiz.jsx";
import { CategoryIcon, Segmented, TONE, shuffle } from "../components/ui.jsx";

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
          <button type="button" className="btn btn-ghost btn-sm rounded-full" onClick={() => setRun(null)}>
            <ArrowLeft size={16} /> Setup
          </button>
          <h1 className="text-lg font-semibold tracking-tight">{run.mode === "exam" ? "Practice exam" : "Practice questions"}</h1>
        </div>
        <Quiz key={run.id} questions={run.questions} mode={run.mode} minutes={run.minutes} title={run.mode === "exam" ? "Practice exam" : "Mixed practice"} onRestart={start} />
      </div>
    );

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="animate-rise flex items-start gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary/12 text-primary">
          <GraduationCap size={24} />
        </span>
        <div>
          <h1 className="text-[1.9rem] leading-tight font-semibold tracking-tight">Practice exam</h1>
          <p className="text-muted">Build a mixed MCQ set from any lectures. Exam mode hides feedback until you submit.</p>
        </div>
      </header>

      <div className="card-surface animate-rise space-y-6 p-5 sm:p-6">
        <div>
          <div className="mb-2.5 flex items-center justify-between">
            <p className="font-semibold">Lectures</p>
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
              <p className="mb-1.5 text-[0.7rem] font-semibold tracking-wider text-faint uppercase">{c.label}</p>
              <div className="flex flex-wrap gap-1.5">
                {lectures
                  .filter((l) => l.category === k)
                  .map((l) => {
                    const on = picked.has(l.id);
                    const t = TONE[c.tone];
                    return (
                      <button
                        key={l.id}
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggle(l.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.82rem] font-medium ring-1 ring-inset transition-all duration-200 ${
                          on ? `${t.soft} ${t.text} ${t.ring}` : "bg-transparent text-base-content/55 ring-base-content/12 hover:ring-base-content/25"
                        }`}
                      >
                        <CategoryIcon category={k} size={14} />
                        {l.short}
                        <span className="opacity-60 tabular-nums">{l.mcqs.length}</span>
                      </button>
                    );
                  })}
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <div>
            <p className="mb-2 text-sm font-semibold">Questions</p>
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
          <div>
            <p className="mb-2 text-sm font-semibold">Mode</p>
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
          <div>
            <p className="mb-2 text-sm font-semibold">Focus</p>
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

        <div className="flex flex-col gap-3 border-t hairline pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5">
              <ClipboardCheck size={15} /> {n} of {pool.length} available questions
            </span>
            {mode === "exam" && n > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <Timer size={15} /> {minutes} min
              </span>
            )}
          </p>
          <button type="button" className="btn btn-primary rounded-full px-6" disabled={!n} onClick={start}>
            Start {mode === "exam" ? "exam" : "practice"}
          </button>
        </div>
      </div>
    </div>
  );
}
