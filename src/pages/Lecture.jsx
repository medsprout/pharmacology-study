import { useEffect, useMemo, useRef, useState } from "react";
import { Link, Navigate, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, Check, FileText, Images, Layers, ListChecks, ListTree, X } from "lucide-react";
import { allFlashcards, allMcqs, categories, lectureById, lectures } from "../data/index.js";
import { lectureProgress, useStore } from "../lib/store.jsx";
import Blocks, { Numbering } from "../components/Blocks.jsx";
import { ArabicPanel, useArabic } from "../components/Arabic.jsx";
import { numberLecture } from "../components/content/select.js";
import Flashcards from "../components/Flashcards.jsx";
import Quiz from "../components/Quiz.jsx";
import SlideViewer from "../components/SlideViewer.jsx";
import { CategoryIcon, Inline, Segmented, TONE, shuffle } from "../components/ui.jsx";

function ReadingProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setP(max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 0);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[45] h-[3px]" aria-hidden="true">
      <div className="h-full bg-primary" style={{ width: `${p}%`, transition: "width .12s linear" }} />
    </div>
  );
}

function SectionNav({ lecture, active, visited, onJump, className = "" }) {
  return (
    <nav aria-label="Sections" className={className}>
      <ol className="border-l border-base-content/12">
        {lecture.sections.map((s, i) => {
          const on = s.id === active;
          const seen = visited.includes(s.id);
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => onJump(s.id)}
                aria-current={on ? "true" : undefined}
                className={`-ml-px grid w-full grid-cols-[1.6rem_1fr] border-l-2 py-1.5 pr-2 pl-3 text-left text-[0.82rem] leading-snug transition-colors duration-200 ${
                  on ? "border-primary font-semibold text-base-content" : "border-transparent text-base-content/65 hover:border-base-content/30 hover:text-base-content"
                }`}
              >
                <span className={`pt-px text-[0.72rem] tabular-nums ${seen ? "text-success" : "text-faint"}`}>
                  {seen ? <Check size={12} strokeWidth={2.6} className="mt-0.5" aria-label="Read" /> : String(i + 1).padStart(2, "0")}
                </span>
                <span>{s.title}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function Notes({ lecture, onSlide }) {
  const { state, markSection, setSetting } = useStore();
  const arabic = useArabic(lecture.id);
  const showAll = Boolean(state.settings.showArabic);
  const [arOpen, setArOpen] = useState({});
  const arIsOpen = (id) => arOpen[id] ?? showAll;
  const [params, setParams] = useSearchParams();
  const [active, setActive] = useState(lecture.sections[0].id);
  const [toc, setToc] = useState(false);
  const refs = useRef({});
  const visited = state.lectures[lecture.id]?.visited || [];
  const pct = lectureProgress(state, lecture.id);

  const jump = (id, smooth = true) => {
    const el = refs.current[id];
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 84;
    window.scrollTo({ top: y, behavior: smooth ? "smooth" : "auto" });
    setActive(id);
    markSection(lecture.id, id);
    setToc(false);
  };

  // Deep link (?s=section) from search, dashboard or breadcrumbs.
  // Ignore the ?s= updates this component writes itself while scrolling.
  const target = params.get("s");
  const written = useRef(null);
  const pending = useRef(null);
  useEffect(() => {
    if (target && target !== written.current && refs.current[target]) {
      written.current = target;
      pending.current = target;
      setTimeout(() => {
        jump(target, false);
        setTimeout(() => (pending.current = null), 120);
      }, 60);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lecture.id, target]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        if (pending.current) return;
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) {
          const id = vis[0].target.dataset.section;
          setActive(id);
          markSection(lecture.id, id);
        }
      },
      { rootMargin: "-90px 0px -55% 0px" },
    );
    Object.values(refs.current).forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [lecture.id, markSection]);

  useEffect(() => {
    if (pending.current) return;
    if (params.get("s") !== active) {
      written.current = active;
      const next = new URLSearchParams(params);
      next.set("s", active);
      setParams(next, { replace: true, preventScrollReset: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const idx = lectures.findIndex((l) => l.id === lecture.id);
  const prev = lectures[idx - 1];
  const next = lectures[idx + 1];
  const numbers = useMemo(() => numberLecture(lecture), [lecture]);

  return (
    <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_14rem]">
      <Numbering.Provider value={numbers}>
        <article className="reader min-w-0">
          {arabic && (
            <div className="measure mb-10 flex items-center justify-between gap-4 border-y border-base-content/10 py-2.5" lang="ar" dir="rtl">
              <p className="text-[0.92rem] text-muted">شرح عربي لكل قسم، والمصطلحات بالإنجليزية.</p>
              <label className="flex shrink-0 cursor-pointer items-center gap-2 text-[0.88rem] font-medium">
                إظهار الكل
                <input
                  type="checkbox"
                  className="toggle toggle-sm toggle-primary"
                  checked={showAll}
                  onChange={(e) => {
                    setArOpen({});
                    setSetting("showArabic", e.target.checked);
                  }}
                />
              </label>
            </div>
          )}
          {lecture.sections.map((s, i) => (
            <section
              key={s.id}
              id={s.id}
              data-section={s.id}
              ref={(el) => (refs.current[s.id] = el)}
              className={`scroll-mt-24 ${i ? "mt-14 border-t border-base-content/10 pt-10" : ""}`}
              aria-labelledby={`h-${s.id}`}
            >
              <header className="measure mb-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="kicker tabular-nums">Section {String(i + 1).padStart(2, "0")}</p>
                  {lecture.slides && s.slide && (
                    <button type="button" onClick={() => onSlide(s.slide)} className="inline-flex items-center gap-1 text-[0.78rem] text-muted transition-colors hover:text-primary">
                      <Images size={13} aria-hidden="true" /> Slide {s.slide}
                    </button>
                  )}
                </div>
                <h2 id={`h-${s.id}`} className="mt-1.5 font-serif text-[1.6rem] leading-[1.2] font-medium tracking-[-0.012em] sm:text-[1.9rem]">
                  {s.title}
                </h2>
              </header>
              <Blocks blocks={s.blocks} section={s} />
              <ArabicPanel entry={arabic?.[s.id]} id={s.id} open={arIsOpen(s.id)} onToggle={() => setArOpen((o) => ({ ...o, [s.id]: !arIsOpen(s.id) }))} />
            </section>
          ))}

          <section className="mt-16 border-t-2 border-base-content/75 pt-6" aria-labelledby="kp">
            <p className="kicker">Summary</p>
            <h2 id="kp" className="mt-1.5 font-serif text-[1.6rem] leading-tight font-medium tracking-[-0.012em] sm:text-[1.9rem]">
              Key points
            </h2>
            <ol className="measure mt-5 divide-y divide-base-content/8 border-y border-base-content/8">
              {lecture.keyPoints.map((k, i) => (
                <li key={i} className="grid grid-cols-[2rem_1fr] py-2.5">
                  <span className="pt-0.5 text-[0.85rem] font-semibold text-faint tabular-nums">{i + 1}</span>
                  <span>
                    <Inline text={k} />
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <nav aria-label="Other lectures" className="mt-14 grid gap-5 border-t border-base-content/10 pt-6 sm:grid-cols-2">
            {prev ? (
              <Link to={`/lecture/${prev.id}`} className="group block">
                <span className="kicker flex items-center gap-1">
                  <ArrowLeft size={12} aria-hidden="true" /> Previous lecture
                </span>
                <span className="mt-1 block leading-snug font-semibold transition-colors group-hover:text-primary">{prev.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link to={`/lecture/${next.id}`} className="group block sm:text-right">
                <span className="kicker flex items-center gap-1 sm:justify-end">
                  Next lecture <ArrowRight size={12} aria-hidden="true" />
                </span>
                <span className="mt-1 block leading-snug font-semibold transition-colors group-hover:text-primary">{next.title}</span>
              </Link>
            )}
          </nav>
        </article>
      </Numbering.Provider>

      {/* Section navigation (desktop): a plain rail beside the text */}
      <aside className="hidden xl:block">
        <div className="sticky top-[5.25rem] max-h-[calc(100dvh-6.5rem)] overflow-y-auto pb-4">
          <div className="mb-3 flex items-baseline justify-between gap-2">
            <p className="kicker">Contents</p>
            <span className="text-[0.75rem] text-muted tabular-nums">{pct}% read</span>
          </div>
          <SectionNav lecture={lecture} active={active} visited={visited} onJump={jump} />
        </div>
      </aside>

      {/* Mobile / tablet contents button + sheet */}
      <button
        type="button"
        onClick={() => setToc(true)}
        className="glass shadow-float fixed right-4 bottom-[5.6rem] z-30 flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium xl:hidden"
        aria-label="Open contents"
      >
        <ListTree size={17} /> Contents
      </button>
      {toc && (
        <div className="fixed inset-0 z-50 xl:hidden" role="dialog" aria-modal="true" aria-label="Contents">
          <div className="animate-fade absolute inset-0 bg-black/25 backdrop-blur-[2px]" onClick={() => setToc(false)} />
          <div className="glass-strong shadow-float animate-rise absolute inset-x-2 bottom-2 max-h-[75dvh] overflow-y-auto rounded-3xl p-3 sm:inset-x-auto sm:right-4 sm:w-96">
            <div className="mb-2 flex items-center justify-between px-2.5 pt-1">
              <p className="font-semibold">Contents</p>
              <button type="button" className="btn btn-ghost btn-sm btn-circle" onClick={() => setToc(false)} aria-label="Close" autoFocus>
                <X size={17} />
              </button>
            </div>
            <SectionNav lecture={lecture} active={active} visited={visited} onJump={jump} />
          </div>
        </div>
      )}
    </div>
  );
}

const TABS = ["notes", "slides", "cards", "quiz"];

export default function Lecture() {
  const { id, tab = "notes" } = useParams();
  const nav = useNavigate();
  const lecture = lectureById[id];
  const [page, setPage] = useState(1);
  const [quizKey, setQuizKey] = useState(0);

  useEffect(() => setPage(1), [id]);

  const cards = useMemo(() => allFlashcards.filter((c) => c.lectureId === id), [id]);
  const mcqs = useMemo(
    () => shuffle(allMcqs.filter((m) => m.lectureId === id)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [id, quizKey],
  );

  if (!lecture || !TABS.includes(tab)) return <Navigate to="/library" replace />;
  if (tab === "slides" && !lecture.slides) return <Navigate to={`/lecture/${id}`} replace />;

  const setTab = (v) => nav(v === "notes" ? `/lecture/${id}` : `/lecture/${id}/${v}`);
  const options = [
    { value: "notes", label: "Notes", icon: FileText },
    ...(lecture.slides ? [{ value: "slides", label: "Slides", icon: Images }] : []),
    { value: "cards", label: "Cards", icon: Layers },
    { value: "quiz", label: "Quiz", icon: ListChecks },
  ];

  return (
    <div>
      {tab === "notes" && <ReadingProgress />}
      <header className="animate-rise mb-8">
        <div className="flex flex-col gap-4 py-1 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <p className={`kicker flex items-center gap-1.5 ${TONE[categories[lecture.category].tone].text}`}>
              <CategoryIcon category={lecture.category} size={13} />
              {categories[lecture.category].label}
            </p>
            <h1 className="mt-2 text-[1.75rem] leading-[1.15] font-semibold tracking-[-0.02em] sm:text-[2.2rem]">{lecture.title}</h1>
            <p className="mt-2 flex flex-wrap items-center gap-x-2 text-sm text-muted">
              <span>{lecture.lecturer}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <BookOpen size={13} aria-hidden="true" /> {lecture.source}
              </span>
            </p>
          </div>
          <Segmented label="Lecture view" value={tab} onChange={setTab} options={options} className="shrink-0 self-start lg:self-auto" />
        </div>
        {tab === "notes" && <p className="mt-6 max-w-3xl border-t border-base-content/10 pt-5 font-serif text-[1.15rem] leading-relaxed text-base-content/80">{lecture.summary}</p>}
      </header>

      <div key={tab} className="animate-rise">
        {tab === "notes" && (
          <Notes
            lecture={lecture}
            onSlide={(n) => {
              setPage(n);
              setTab("slides");
            }}
          />
        )}
        {tab === "slides" && (
          <div className="mx-auto max-w-5xl">
            <SlideViewer slides={lecture.slides} title={lecture.short} page={page} onPage={setPage} />
            {(() => {
              const sec = [...lecture.sections].reverse().find((s) => s.slide && s.slide <= page);
              return sec ? (
                <Link to={`/lecture/${id}?s=${sec.id}`} className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
                  <FileText size={14} /> Read notes: {sec.title}
                </Link>
              ) : null;
            })()}
          </div>
        )}
        {tab === "cards" && <Flashcards cards={cards} />}
        {tab === "quiz" && (
          <div className="mx-auto max-w-3xl">
            <Quiz questions={mcqs} mode="practice" title={`${lecture.short} quiz`} onRestart={() => setQuizKey((k) => k + 1)} />
          </div>
        )}
      </div>
    </div>
  );
}
