import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, BookOpen, Check, RotateCcw } from "lucide-react";
import { lectureFor, loadSummary, survivalSubjectBySlug } from "../data/survival/content.js";
import { questionsFor, subjectKey, subjectMinutes, wrongQuestions } from "../lib/survival.js";
import { useStore } from "../lib/store.jsx";
import { shuffle } from "../components/ui.jsx";
import { EmptyState } from "../components/campus.jsx";
import { ArText, BilingualKeyPoints } from "../components/Arabic.jsx";
import { bilingualMetaFor } from "../data/arabic/index.js";
import Markdown from "../components/survival/Markdown.jsx";
import Quiz from "../components/Quiz.jsx";

/**
 * One subject: its summary, then a test on it.
 */

function SelfTest({ subject, lecture }) {
  const { state } = useStore();
  const all = useMemo(() => questionsFor(subject), [subject]);
  const [questions, setQuestions] = useState(null);
  const wrong = wrongQuestions(state, subject);

  if (!all.length) return null;

  if (questions)
    return (
      <Quiz
        questions={questions}
        mode="practice"
        title={`${subject.title} test`}
        onRestart={() => setQuestions((qs) => shuffle(qs))}
      />
    );

  return (
    <div className="rounded-[1.5rem] bg-base-200/60 px-5 py-6 text-center sm:px-8 sm:py-7">
      <p className="text-[1.08rem] font-bold">Test yourself</p>
      <p className="mx-auto mt-1 max-w-md text-[0.92rem] text-muted">
        {all.length} questions from {lecture ? "this lecture" : "this subject"}, with an explanation after each one.
      </p>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        <button type="button" className="btn btn-primary" onClick={() => setQuestions(shuffle(all))}>
          Start the test
        </button>
        {wrong.length > 0 && (
          <button type="button" className="btn" onClick={() => setQuestions(shuffle(wrong))}>
            <RotateCcw size={15} aria-hidden="true" /> Retry the {wrong.length} you got wrong
          </button>
        )}
      </div>
    </div>
  );
}

export default function SurvivalSubject() {
  const { slug } = useParams();
  const { state, survivalStep } = useStore();
  const [loaded, setLoaded] = useState({ slug: null, md: null, failed: false });

  const subject = survivalSubjectBySlug[slug];
  const lecture = subject ? lectureFor(subject) : null;
  const meta = lecture ? bilingualMetaFor(lecture.id) : null;
  const bilingual = state.settings.readingMode !== "english";

  useEffect(() => {
    if (!subject) return undefined;
    let live = true;
    window.scrollTo({ top: 0 });
    loadSummary(subject.slug).then(
      (text) => live && setLoaded({ slug: subject.slug, md: text, failed: false }),
      () => live && setLoaded({ slug: subject.slug, md: null, failed: true }),
    );
    return () => {
      live = false;
    };
  }, [subject]);

  const md = loaded.slug === slug ? loaded.md : null;
  const failed = loaded.slug === slug && loaded.failed;

  if (!subject) {
    const byLecture = Object.values(survivalSubjectBySlug).find((s) => s.lectureId === slug);
    if (byLecture) return <Navigate to={`/survival/${byLecture.slug}`} replace />;
    return (
      <EmptyState
        title="No summary for that subject"
        action={
          <Link to="/survival" className="btn btn-sm">
            All subjects
          </Link>
        }
      >
        It may have been renamed. Pick it from the list instead.
      </EmptyState>
    );
  }

  const key = subjectKey(subject);
  const done = Boolean(state.survival?.steps?.[`${key}:read`]);
  const minutes = subjectMinutes(subject);
  const hasBiMustKnow = Boolean(bilingual && lecture?.keyPoints?.length && meta?.keyPoints?.length);

  return (
    <article className="mx-auto max-w-3xl">
      <Link to="/survival" className="inline-flex items-center gap-1.5 text-[0.88rem] font-medium text-muted transition-colors hover:text-primary">
        <ArrowLeft size={16} aria-hidden="true" /> All subjects
      </Link>

      <header className="mt-4 mb-8">
        <h1 dir="ltr" className="h-display">{subject.title}</h1>
        {bilingual && meta?.titleAr && (
          <p className="bi-lec-ar" dir="rtl" lang="ar">
            <ArText text={meta.titleAr} />
          </p>
        )}
        <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.9rem] text-muted" dir="ltr">
          {lecture && <span>{lecture.lecturer}</span>}
          {lecture && minutes ? <span aria-hidden="true">·</span> : null}
          {minutes ? <span>about {minutes} min</span> : null}
          {lecture && (
            <>
              <span aria-hidden="true">·</span>
              <Link to={`/lecture/${lecture.id}`} className="inline-flex items-center gap-1 font-medium text-primary hover:underline">
                <BookOpen size={14} aria-hidden="true" /> Full lecture
              </Link>
            </>
          )}
        </p>
      </header>

      {failed && (
        <p className="rounded-2xl border border-error/40 bg-error/10 px-4 py-3 text-[0.95rem]">
          This summary could not be loaded. Check your connection and reload the page.
        </p>
      )}

      {!md && !failed && (
        <div className="space-y-3" aria-busy="true" aria-label="Loading the summary">
          <div className="skeleton-line h-7 w-56" />
          <div className="skeleton-line h-4 w-full" />
          <div className="skeleton-line h-4 w-11/12" />
          <div className="skeleton-line h-40 w-full" />
        </div>
      )}

      {md && hasBiMustKnow && (
        <section className="surface mb-10 px-5 py-6 sm:px-8 sm:py-7" aria-labelledby="surv-mk">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="surv-mk" dir="ltr" className="h-section">Must-know facts</h2>
            <span lang="ar" dir="rtl" className="font-arabic text-[0.86rem] font-semibold text-primary">
              الحقائق الامتحانية الأساسية
            </span>
          </div>
          <p dir="ltr" className="mt-1 text-[0.88rem] text-muted italic">
            If you read nothing else, master these core concepts in English and Arabic.
          </p>
          <BilingualKeyPoints keyPoints={lecture.keyPoints} metaKeyPoints={meta.keyPoints} bilingual />
        </section>
      )}

      {md && <Markdown source={md} skipTitle skipMustKnow={hasBiMustKnow} className="animate-rise" />}

      {md && (
        <div className="mt-12 space-y-8 border-t border-base-content/10 pt-8">
          <SelfTest subject={subject} lecture={lecture} />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => survivalStep(key, "read")}
              aria-pressed={done}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.9rem] font-semibold transition-all active:scale-[0.97] ${
                done ? "bg-success/12 text-success ring-1 ring-success/30 ring-inset" : "btn btn-primary"
              }`}
            >
              <span className={`grid size-4 place-items-center rounded-full ${done ? "bg-success text-success-content" : "border-2 border-current"}`}>
                {done && <Check size={10} strokeWidth={3.5} aria-hidden="true" />}
              </span>
              {done ? "Revised" : "Mark as revised"}
            </button>
            <Link to="/survival" className="text-[0.88rem] font-medium text-primary hover:underline">
              Back to all subjects
            </Link>
          </div>
        </div>
      )}
    </article>
  );
}
