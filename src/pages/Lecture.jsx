import { useEffect, useMemo, useRef, useState } from "react";
import { Link, Navigate, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, BookPlus, Check, FileText, Flame, Images, Languages, Layers, ListChecks, ListTree, Stethoscope, X } from "lucide-react";
import { lectureProgress, useStore } from "../lib/store.jsx";
import { Numbering } from "../components/Blocks.jsx";
import BilingualSection from "../components/BilingualSection.jsx";
import { Case } from "../components/content/Figures.jsx";
import { ArText, BilingualKeyPoints, useArabic } from "../components/Arabic.jsx";
import { bilingualMetaFor, sectionTitleAr } from "../data/arabic/index.js";
import { numberLecture } from "../components/content/select.js";
import { isLocked } from "../data/plans.js";
import { subjectForLecture } from "../data/survival/content.js";
import { LockedLecture } from "../components/PremiumGate.jsx";
import { AnimatePresence, fade, m, pop, sheet, useDragControls, useFocusTrap } from "../components/motion.jsx";
import { recallBySection } from "../lib/recall.js";
import { allFlashcards, allMcqs, blockText, categories, lectureById, lectures, stripMarkup } from "../data/index.js";
import Flashcards from "../components/Flashcards.jsx";
import Quiz from "../components/Quiz.jsx";
import SlideViewer from "../components/SlideViewer.jsx";
import { CategoryIcon, Segmented, TONE, shuffle } from "../components/ui.jsx";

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
    <div className="pointer-events-none fixed inset-x-0 top-[env(safe-area-inset-top)] z-[45] h-[3px]" aria-hidden="true">
      <div className="h-full bg-primary" style={{ width: `${p}%`, transition: "width .12s linear" }} />
    </div>
  );
}

const minutes = (s) => Math.max(1, Math.round(stripMarkup(s.blocks.map(blockText).join(" ")).split(/\s+/).length / 200));

const SIZES = [0.9, 1, 1.1, 1.2];
const THEMES = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "Auto" },
];

/** Apple Books-style "Aa": text size, bilingual mode and appearance, in one small popover. */
function ReadingControls() {
  const { state, setSetting } = useStore();
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const size = state.settings.readerScale || 1;
  const mode = state.settings.readingMode === "english" ? "english" : "bilingual";
  const i = Math.max(0, SIZES.indexOf(size));
  useEffect(() => {
    if (!open) return;
    const off = (e) => !box.current?.contains(e.target) && setOpen(false);
    const esc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", off);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", off);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  return (
    <div ref={box} className="relative ml-auto">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Reading settings"
        className={`grid h-[2.15rem] w-[2.6rem] place-items-center rounded-[0.6rem] font-serif text-[0.98rem] font-semibold transition-[background-color,transform] duration-200 active:scale-95 ${open ? "bg-primary/12 text-primary" : "bg-base-content/7 hover:bg-base-content/10"}`}
      >
        <span aria-hidden="true">
          A<span className="text-[0.75em]">a</span>
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <m.div {...pop} className="aa-pop" role="dialog" aria-label="Reading settings">
            <div className="aa-row">
              <p className="aa-label">Text size</p>
              <div className="aa-size">
                <button type="button" onClick={() => setSetting("readerScale", SIZES[i - 1])} disabled={i === 0} aria-label="Smaller text" className="text-[0.82rem]">
                  A
                </button>
                <span className="aa-dots" aria-hidden="true">
                  {SIZES.map((x, k) => (
                    <span key={x} className={k <= i ? "on" : ""} />
                  ))}
                </span>
                <button type="button" onClick={() => setSetting("readerScale", SIZES[i + 1])} disabled={i === SIZES.length - 1} aria-label="Larger text" className="text-[1.15rem]">
                  A
                </button>
              </div>
            </div>
            <div className="aa-row">
              <p className="aa-label">Language layout</p>
              <Segmented
                label="Language layout"
                value={mode}
                onChange={(v) => {
                  setSetting("readingMode", v);
                  setSetting("showArabic", v === "bilingual");
                }}
                options={[
                  { value: "bilingual", label: "Bilingual · ع/En" },
                  { value: "english", label: "English first" },
                ]}
              />
            </div>
            <div className="aa-row">
              <p className="aa-label">Appearance</p>
              <Segmented label="Appearance" value={state.settings.theme} onChange={(v) => setSetting("theme", v)} options={THEMES} />
            </div>
            <p className="mt-3 hidden text-[0.72rem] text-faint lg:block">
              <kbd className="kbd kbd-xs">J</kbd> <kbd className="kbd kbd-xs">K</kbd> next and previous section
            </p>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SectionNav({ lecture, active, visited, bilingual, onJump, className = "" }) {
  return (
    <nav aria-label="Sections" className={className} dir="ltr">
      <ol className="border-l border-base-content/12">
        {lecture.sections.map((s, i) => {
          const on = s.id === active;
          const seen = visited.includes(s.id);
          const arTitle = bilingual ? sectionTitleAr(lecture.id, s.id) : "";
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => onJump(s.id)}
                aria-current={on ? "true" : undefined}
                className={`-ml-px grid w-full grid-cols-[1.6rem_1fr] border-l-2 py-1.5 pr-2 pl-3 text-left text-[0.81rem] leading-snug transition-colors duration-200 ${
                  on ? "border-primary font-semibold text-base-content" : "border-transparent text-base-content/65 hover:border-base-content/30 hover:text-base-content"
                }`}
              >
                <span className={`pt-px text-[0.72rem] tabular-nums ${seen ? "text-success" : "text-faint"}`}>
                  {seen ? <Check size={12} strokeWidth={2.6} className="mt-0.5" aria-label="Read" /> : String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className="block" dir="ltr">{s.title}</span>
                  {arTitle && (
                    <span className="mt-0.5 block font-arabic text-[0.74rem] font-normal text-muted" dir="rtl" lang="ar">
                      <ArText text={arTitle} />
                    </span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function Notes({ lecture, onSlide }) {
  const { state, markSection } = useStore();
  const arabic = useArabic(lecture.id);
  const meta = bilingualMetaFor(lecture.id);
  const bilingual = state.settings.readingMode !== "english";
  const [arOpen, setArOpen] = useState({});
  const arIsOpen = (id) => arOpen[id] ?? false;

  const [params, setParams] = useSearchParams();
  const [active, setActive] = useState(lecture.sections[0].id);
  const [toc, setToc] = useState(false);
  const drag = useDragControls();
  const sheetRef = useRef(null);
  useFocusTrap(sheetRef, toc);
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
      () => {
        if (pending.current) return;
        const line = window.innerHeight * 0.45;
        let id = lecture.sections[0].id;
        for (const sec of lecture.sections) {
          const el = refs.current[sec.id];
          if (el && el.getBoundingClientRect().top <= line) id = sec.id;
        }
        setActive(id);
        markSection(lecture.id, id);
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
  const recall = useMemo(() => recallBySection(lecture, allFlashcards.filter((c) => c.lectureId === lecture.id)), [lecture]);
  const activeIdx = lecture.sections.findIndex((s) => s.id === active);

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.("input,textarea,select,[contenteditable]")) return;
      const k = e.key.toLowerCase();
      if (k !== "j" && k !== "k") return;
      const i = lecture.sections.findIndex((x) => x.id === active) + (k === "j" ? 1 : -1);
      const to = lecture.sections[i];
      if (to) {
        e.preventDefault();
        jump(to.id);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, lecture]);

  return (
    <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_15.5rem]">
      <Numbering.Provider value={numbers}>
        <article className="reader surface min-w-0 px-4 py-7 sm:px-9 sm:py-10 lg:px-12" style={{ zoom: state.settings.readerScale || 1 }}>
          {lecture.sections.map((s, i) => (
            <BilingualSection
              key={s.id}
              section={s}
              sectionIndex={i}
              totalSections={lecture.sections.length}
              readMinutes={minutes(s)}
              hasSlides={Boolean(lecture.slides)}
              onSlide={onSlide}
              arabicEntry={arabic?.[s.id]}
              titleAr={sectionTitleAr(lecture.id, s.id)}
              bilingual={bilingual}
              arOpen={arIsOpen(s.id)}
              onToggleAr={() => setArOpen((o) => ({ ...o, [s.id]: !arIsOpen(s.id) }))}
              recallCards={recall[s.id]}
              sectionRef={(el) => (refs.current[s.id] = el)}
            />
          ))}

          <section className="mt-16 border-t-2 border-base-content/75 pt-7" aria-labelledby="kp">
            <div className="measure">
              <p className="kicker flex flex-wrap items-center gap-2" dir="ltr">
                <span>High-yield summary</span>
                {bilingual && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span lang="ar" dir="rtl" className="font-arabic text-[0.76rem] font-semibold tracking-normal normal-case">
                      خلاصة المحاضرة والنقاط الامتحانية
                    </span>
                  </>
                )}
              </p>
              <h2 id="kp" dir="ltr" className="mt-1.5 font-serif text-[1.6rem] leading-tight font-semibold tracking-[-0.015em] sm:text-[1.9rem]">
                Key points
              </h2>
            </div>
            <BilingualKeyPoints
              keyPoints={lecture.keyPoints}
              metaKeyPoints={meta?.keyPoints}
              bilingual={bilingual}
            />
          </section>

          <nav aria-label="Other lectures" dir="ltr" className="mt-14 grid gap-5 border-t border-base-content/10 pt-6 sm:grid-cols-2">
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
        <div className="sticky top-[5.25rem] max-h-[calc(100dvh-13.5rem)] overflow-y-auto pb-4">
          <div className="mb-3 flex items-baseline justify-between gap-2" dir="ltr">
            <p className="kicker">Contents</p>
            <span className="text-[0.75rem] text-muted tabular-nums">{pct}% read</span>
          </div>
          <SectionNav lecture={lecture} active={active} visited={visited} bilingual={bilingual} onJump={jump} />
        </div>
      </aside>

      {/* Mobile / tablet contents button + sheet */}
      <button
        type="button"
        onClick={() => setToc(true)}
        className="toc-fab glass shadow-float fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[calc(5.6rem+env(safe-area-inset-bottom))] z-30 flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium transition-transform active:scale-95 xl:hidden"
        aria-label="Open contents"
      >
        <span className="relative grid size-[1.35rem] place-items-center" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="absolute inset-0 -rotate-90">
            <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeOpacity=".15" strokeWidth="2.5" />
            <circle cx="12" cy="12" r="10" fill="none" stroke="var(--color-primary)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={`${(pct / 100) * 62.83} 62.83`} />
          </svg>
          <ListTree size={11} />
        </span>
        <span className="tabular-nums">
          {String(activeIdx + 1).padStart(2, "0")}
          <span className="text-faint"> / {String(lecture.sections.length).padStart(2, "0")}</span>
        </span>
      </button>
      <AnimatePresence>
        {toc && (
          <div className="fixed inset-0 z-50 xl:hidden" role="dialog" aria-modal="true" aria-label="Contents">
            <m.div {...fade} className="absolute inset-0 bg-black/25 backdrop-blur-[2px]" onClick={() => setToc(false)} />
            <m.div
              {...sheet}
              ref={sheetRef}
              drag="y"
              dragListener={false}
              dragControls={drag}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.7 }}
              onDragEnd={(_, i) => (i.offset.y > 90 || i.velocity.y > 500) && setToc(false)}
              className="glass-strong shadow-float absolute right-[max(0.5rem,env(safe-area-inset-right))] bottom-[max(0.5rem,env(safe-area-inset-bottom))] left-[max(0.5rem,env(safe-area-inset-left))] flex max-h-[min(75dvh,calc(100dvh-env(safe-area-inset-top)-env(safe-area-inset-bottom)-1.5rem))] flex-col overflow-hidden rounded-3xl sm:left-auto sm:right-[max(1rem,env(safe-area-inset-right))] sm:w-96"
            >
              <div className="shrink-0 touch-none px-3 pt-2" onPointerDown={(e) => drag.start(e)}>
                <span className="mx-auto mb-1.5 block h-1.5 w-9 cursor-grab rounded-full bg-base-content/20" aria-hidden="true" />
                <div className="mb-2 flex items-center justify-between px-2.5">
                  <p className="font-semibold">Contents</p>
                  <button type="button" className="btn btn-ghost btn-sm btn-circle" onClick={() => setToc(false)} aria-label="Close" autoFocus>
                    <X size={17} />
                  </button>
                </div>
              </div>
              <div className="overflow-y-auto overscroll-contain px-3 pb-3">
                <SectionNav lecture={lecture} active={active} visited={visited} bilingual={bilingual} onJump={jump} />
              </div>
            </m.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

const TABS = ["notes", "slides", "cards", "quiz", "cases"];

function lectureCases(lecture) {
  const out = [];
  const walk = (blocks, section) =>
    blocks.forEach((b) => {
      if (b.type === "case") out.push({ b, section });
      else if (b.type === "expand") walk(b.blocks, section);
    });
  lecture.sections.forEach((s) => walk(s.blocks, s));
  return out;
}

function Cases({ lecture }) {
  const list = useMemo(() => lectureCases(lecture), [lecture]);
  if (!list.length) return <p className="text-muted">No clinical cases for this lecture yet.</p>;
  return (
    <div className="surface px-5 py-6 sm:px-8" dir="ltr">
      <p className="measure text-[0.95rem] text-muted">
        Read the scenario, commit to an answer, then check the reasoning. Each case links back to the notes that teach it.
      </p>
      <ol className="mt-4 space-y-6">
        {list.map(({ b, section }, i) => (
          <li key={i} className="measure">
            <Case b={b} />
            <Link to={`/lecture/${lecture.id}?s=${section.id}`} className="mt-1.5 inline-flex items-center gap-1 text-[0.82rem] text-muted hover:text-primary">
              <FileText size={13} aria-hidden="true" /> {section.title}
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Lecture() {
  const { id, tab = "notes" } = useParams();
  const nav = useNavigate();
  const { state } = useStore();
  const lecture = lectureById[id];
  const meta = lecture ? bilingualMetaFor(lecture.id) : null;
  const bilingual = state.settings.readingMode !== "english";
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
  const hasCases = lectureCases(lecture).length > 0;
  if (tab === "cases" && !hasCases) return <Navigate to={`/lecture/${id}`} replace />;
  if (tab === "slides" && !lecture.slides) return <Navigate to={`/lecture/${id}`} replace />;

  const setTab = (v) => nav(v === "notes" ? `/lecture/${id}` : `/lecture/${id}/${v}`);
  const options = [
    { value: "notes", label: "Notes", icon: FileText },
    ...(lecture.slides ? [{ value: "slides", label: "Slides", icon: Images }] : []),
    { value: "cards", label: "Cards", icon: Layers },
    { value: "quiz", label: "Quiz", icon: ListChecks },
    ...(hasCases ? [{ value: "cases", label: "Cases", icon: Stethoscope }] : []),
  ];

  if (isLocked(lecture.id)) return <LockedLecture lecture={lecture} />;

  return (
    <div className="mx-auto max-w-[80rem]">
      {tab === "notes" && <ReadingProgress />}
      <header className="animate-rise mb-8">
        <div className="flex flex-col gap-4 py-1 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Link to={`/subjects/${lecture.category}`} className={`chip ${TONE[categories[lecture.category].tone].tile} transition-transform active:scale-95`}>
                <CategoryIcon category={lecture.category} size={13} />
                {categories[lecture.category].label}
              </Link>
              {tab === "notes" && bilingual && (
                <span className="chip chip-done">
                  <Languages size={13} aria-hidden="true" />
                  <span>Bilingual · عربي / EN</span>
                </span>
              )}
            </div>
            <h1 dir="ltr" className="h-display mt-3">{lecture.title}</h1>
            {bilingual && meta?.titleAr && (
              <p className="bi-lec-ar" dir="rtl" lang="ar">
                <ArText text={meta.titleAr} />
              </p>
            )}
            <p className="mt-2 flex flex-wrap items-center gap-x-2 text-sm text-muted" dir="ltr">
              <span>{lecture.lecturer}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <BookOpen size={13} aria-hidden="true" /> {lecture.source}
              </span>
            </p>
          </div>
          <div className="flex max-w-full shrink-0 flex-wrap items-center gap-2 self-start lg:self-auto" dir="ltr">
            {subjectForLecture(lecture.id) && (
              <Segmented
                label="Study mode"
                value="full"
                onChange={(v) => v === "survival" && nav(`/survival/${subjectForLecture(lecture.id).slug}`)}
                options={[
                  { value: "full", label: "Full Learning", icon: BookOpen },
                  { value: "survival", label: "Survival", icon: Flame },
                ]}
                className="seg-compact"
              />
            )}
            <Segmented label="Lecture view" value={tab} onChange={setTab} options={options} className="seg-compact" />
            {tab === "notes" && <ReadingControls />}
          </div>
        </div>
        {tab === "notes" && (
          <p dir="ltr" className="mt-5 max-w-3xl text-[1.06rem] leading-relaxed text-base-content/78">
            {lecture.summary}
          </p>
        )}
        {tab === "notes" && (
          <p dir="ltr" className="mt-3 flex max-w-3xl flex-wrap items-center gap-x-1.5 gap-y-1 text-[0.82rem] text-muted">
            Unmarked notes follow the lecture slides, paired directly with their Arabic medical explanation. Material labelled
            <span className="extra-chip">
              <BookPlus size={11} aria-hidden="true" /> Beyond the slides
            </span>
            was added from standard pharmacology references.
          </p>
        )}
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
          <div className="mx-auto max-w-5xl" dir="ltr">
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
        {tab === "cases" && (
          <div className="mx-auto max-w-3xl">
            <Cases lecture={lecture} />
          </div>
        )}
        {tab === "quiz" && (
          <div className="mx-auto max-w-3xl">
            <Quiz questions={mcqs} mode="practice" title={`${lecture.short} quiz`} onRestart={() => setQuizKey((k) => k + 1)} />
          </div>
        )}
      </div>
    </div>
  );
}
