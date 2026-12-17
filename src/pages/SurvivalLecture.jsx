import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, Clock, Flame, ListChecks, RotateCcw, Zap } from "lucide-react";
import { categories } from "../data/index.js";
import { SURVIVAL_STEPS, survivalFor } from "../data/survival/index.js";
import { lectureSurvival, wrongQuestions } from "../lib/survival.js";
import { useStore } from "../lib/store.jsx";
import { CategoryIcon, ProgressRing, Segmented, TONE, shuffle } from "../components/ui.jsx";
import { EmptyState, SectionHeader } from "../components/campus.jsx";
import Flashcards from "../components/Flashcards.jsx";
import Quiz from "../components/Quiz.jsx";
import { Comparisons, MustKnow, RapidReview, StepDone, Traps } from "../components/survival/SurvivalParts.jsx";

const STEP_KEYS = SURVIVAL_STEPS.map((s) => s.key);
const ALL_STEPS = [...STEP_KEYS, "sprint"];

/** G. Weak Points — questions from this lecture the student has got wrong, with a retest. */
function WeakPoints({ lectureId, onRetest }) {
  const { state } = useStore();
  const wrong = wrongQuestions(state, lectureId);
  if (!wrong.length)
    return (
      <p className="measure text-[0.95rem] text-muted">
        Nothing to go back to yet — questions you answer wrongly, here or in the full lecture quiz, collect here so you can retest just those.
      </p>
    );
  return (
    <div>
      <p className="measure text-[0.95rem] text-muted">
        {wrong.length} {wrong.length === 1 ? "question" : "questions"} from this lecture you have answered wrongly. Answering one correctly clears it.
      </p>
      <ol className="mt-4 space-y-0">
        {wrong.map((q) => (
          <li key={q.id} className="border-base-content/10 py-3 text-[0.95rem] leading-snug not-first:border-t">
            {q.q}
          </li>
        ))}
      </ol>
      <button type="button" className="btn btn-primary mt-5" onClick={() => onRetest(wrong)}>
        <RotateCcw size={15} aria-hidden="true" /> Retest these {wrong.length}
      </button>
    </div>
  );
}

/** F + G. The quick test, with the lecture's weak points underneath it. */
function QuickTest({ data, onRetest }) {
  // Shuffled once per mount, and again whenever the student restarts the test.
  const [questions, setQuestions] = useState(() => shuffle(data.mcq));
  return (
    <>
      <Quiz
        questions={questions}
        mode="practice"
        title={`${data.lecture.short} quick test`}
        onRestart={() => setQuestions((qs) => shuffle(qs))}
      />
      <section>
        <SectionHeader title="Weak points" sub="Questions you have got wrong, from here or the full quiz." />
        <WeakPoints lectureId={data.lecture.id} onRetest={onRetest} />
      </section>
    </>
  );
}

/** The Final Sprint: everything that matters, in one pass, then five questions. */
function FinalSprint({ data, onFinish }) {
  const [testing, setTesting] = useState(false);
  const questions = useMemo(() => shuffle(data.sprintMcq), [data.sprintMcq]);
  if (testing)
    return (
      <div className="mx-auto max-w-3xl">
        <Quiz
          questions={questions}
          mode="practice"
          title={`${data.lecture.short} final sprint`}
          onRestart={() => setTesting(false)}
        />
        <p className="mt-4 text-center">
          <button type="button" className="btn" onClick={() => onFinish(questions)}>
            Done — record this sprint
          </button>
        </p>
      </div>
    );
  return (
    <div className="space-y-12">
      <section>
        <SectionHeader title="Everything that matters" sub="The lecture's own key points, in order." />
        <MustKnow facts={data.mustKnow} />
      </section>
      <section>
        <SectionHeader title="The comparisons" sub="Where the drugs get mixed up." />
        <Comparisons items={data.compare} lectureId={data.lecture.id} />
      </section>
      <section>
        <SectionHeader title="Adverse effects, contraindications and traps" sub="The distinctions questions are built on." />
        <Traps items={data.traps} lectureId={data.lecture.id} />
      </section>
      <div className="rounded-[1.5rem] bg-mint px-6 py-7 text-center text-mint-ink">
        <p className="text-[1.05rem] font-bold">Ready? Five questions to close it out.</p>
        <p className="mt-1 text-[0.88rem] opacity-80">Different questions from the quick test, so this is a real check.</p>
        <button type="button" className="btn btn-ink mt-4" onClick={() => setTesting(true)}>
          <Zap size={15} aria-hidden="true" /> Start the final five
        </button>
      </div>
    </div>
  );
}

export default function SurvivalLecture() {
  const { id } = useParams();
  const [params, setParams] = useSearchParams();
  const { state, survivalStep, survivalSprint } = useStore();
  const [retest, setRetest] = useState(null);
  const rail = useRef(null);

  const data = useMemo(() => survivalFor(id), [id]);
  const step = ALL_STEPS.includes(params.get("step")) ? params.get("step") : "rapid";
  const row = lectureSurvival(state, id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    // On a phone the seven steps scroll sideways, so centre the current one. Done by hand
    // rather than with scrollIntoView, which also scrolls the page on a nested scroller.
    const box = rail.current;
    const on = box?.querySelector('[aria-selected="true"]');
    if (!box || !on) return;
    const left = on.getBoundingClientRect().left - box.getBoundingClientRect().left + box.scrollLeft;
    box.scrollTo({ left: left - (box.clientWidth - on.offsetWidth) / 2, behavior: "smooth" });
  }, [step]);

  if (!data) {
    return (
      <EmptyState
        icon={Flame}
        title="No Survival Mode for this lecture yet"
        action={
          <Link to="/survival" className="btn btn-sm">
            Back to Survival Mode
          </Link>
        }
      >
        Survival Mode condenses a lecture that has already been written up. This one is not ready.
      </EmptyState>
    );
  }

  const { lecture } = data;
  const cat = categories[lecture.category];
  const tone = TONE[cat.tone];
  const go = (next) => setParams(next === "rapid" ? {} : { step: next }, { replace: false });
  const atIndex = ALL_STEPS.indexOf(step);
  const nextStep = ALL_STEPS[atIndex + 1];

  const stepOptions = [
    ...SURVIVAL_STEPS.map((s) => ({ value: s.key, label: s.label })),
    { value: "sprint", label: "Final Sprint" },
  ];

  const done = (key) => Boolean(state.survival?.steps?.[`${lecture.id}:${key}`]);
  const toggle = (key) => survivalStep(lecture.id, key);

  const body = () => {
    if (retest)
      return (
        <div className="mx-auto max-w-3xl">
          <button type="button" className="btn btn-ghost btn-sm mb-3" onClick={() => setRetest(null)}>
            <ArrowLeft size={15} aria-hidden="true" /> Back to the lecture
          </button>
          <Quiz questions={retest} mode="practice" title={`${lecture.short} retest`} onRestart={() => setRetest(shuffle(retest))} />
        </div>
      );
    switch (step) {
      case "rapid":
        return <RapidReview groups={data.rapid} lectureId={lecture.id} />;
      case "mustKnow":
        return <MustKnow facts={data.mustKnow} />;
      case "compare":
        return <Comparisons items={data.compare} lectureId={lecture.id} />;
      case "traps":
        return <Traps items={data.traps} lectureId={lecture.id} />;
      case "recall":
        return (
          <div className="mx-auto max-w-3xl">
            <p className="measure mb-5 text-[0.95rem] text-muted">
              {data.recall.length} cards spread across the lecture, out of {data.recallTotal}. Answer in your head, then reveal. Ratings feed the same
              spaced-repetition deck as Flashcards.
            </p>
            <Flashcards cards={data.recall} onDone={() => survivalStep(lecture.id, "recall", true)} />
          </div>
        );
      case "mcq":
        return (
          <div className="mx-auto max-w-3xl space-y-10">
            <QuickTest key={lecture.id} data={data} onRetest={(qs) => setRetest(shuffle(qs))} />
          </div>
        );
      case "sprint":
        return (
          <FinalSprint
            data={data}
            onFinish={(qs) => {
              const score = qs.filter((q) => state.answers[q.id]?.correct).length;
              survivalSprint(lecture.id, score, qs.length);
              survivalStep(lecture.id, "sprint", true);
              go("rapid");
            }}
          />
        );
      default:
        return null;
    }
  };

  const meta = step === "sprint" ? { label: "Final Sprint", blurb: "One pass through everything, then five questions." } : SURVIVAL_STEPS[atIndex];

  return (
    <div className="mx-auto max-w-[80rem]">
      <header className="animate-rise mb-7">
        <Link to="/survival" className="inline-flex items-center gap-1.5 text-[0.85rem] text-muted transition-colors hover:text-primary">
          <ArrowLeft size={15} aria-hidden="true" /> Survival Mode
        </Link>
        <div className="mt-3 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <p className="flex flex-wrap items-center gap-2">
              <span className={`chip ${tone.tile}`}>
                <CategoryIcon category={lecture.category} size={13} /> {cat.label}
              </span>
              <span className="chip chip-active">
                <Flame size={12} aria-hidden="true" /> Survival Mode
              </span>
            </p>
            <h1 className="h-display mt-3">{lecture.title}</h1>
            <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
              <span className="inline-flex items-center gap-1">
                <Clock size={13} aria-hidden="true" /> about {data.minutes} minutes
              </span>
              <span aria-hidden="true">·</span>
              <span>{lecture.lecturer}</span>
              <span aria-hidden="true">·</span>
              <Link to={`/lecture/${lecture.id}`} className="inline-flex items-center gap-1 font-medium text-primary hover:underline">
                <BookOpen size={13} aria-hidden="true" /> Full Learning
              </Link>
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-4 self-start lg:self-auto">
            <ProgressRing value={row.readiness} size={58} stroke={5} tone={cat.tone} label={`${row.readiness}% ready`} />
            <div className="text-[0.82rem] leading-snug">
              <p className="font-bold">{row.readiness}% ready</p>
              <p className="text-muted">
                {row.doneCount} of {row.stepTotal} steps
                {row.accuracy != null ? ` · ${row.accuracy}% correct` : ""}
              </p>
            </div>
          </div>
        </div>
      </header>

      <nav ref={rail} aria-label="Revision steps" className="mb-6 -mx-1 overflow-x-auto px-1 pb-1">
        <Segmented
          label="Revision step"
          value={step}
          onChange={go}
          options={stepOptions.map((o) => ({ ...o, label: done(o.value) ? `${o.label} ✓` : o.label }))}
          className="seg-compact w-max"
        />
      </nav>

      <div key={step + (retest ? ":retest" : "")} className="animate-rise">
        {!retest && (
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="h-section">{meta.label}</h2>
              <p className="mt-0.5 text-[0.88rem] text-muted">{meta.blurb}</p>
            </div>
            {step !== "sprint" && step !== "recall" && <StepDone done={done(step)} onToggle={() => toggle(step)} />}
          </div>
        )}

        {body()}

        {!retest && nextStep && (
          <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-base-content/10 pt-6">
            <p className="text-[0.88rem] text-muted">
              {step === "mcq" ? "Finish with the Final Sprint when you are close to the exam." : "Next up"}
            </p>
            <button type="button" className="btn btn-primary" onClick={() => go(nextStep)}>
              {nextStep === "sprint" ? <Zap size={15} aria-hidden="true" /> : <ListChecks size={15} aria-hidden="true" />}
              {stepOptions.find((o) => o.value === nextStep).label}
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
