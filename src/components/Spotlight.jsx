import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarDays, ChartColumn, ClipboardCheck, CornerDownLeft, Crown, FileText, House, Layers, LayoutGrid, Library, ListChecks, Search, StickyNote, UserRound } from "lucide-react";
import { lectures, searchIndex } from "../data/index.js";
import { AppIcon } from "./ui.jsx";
import { AnimatePresence, fade, m, pop, useFocusTrap } from "./motion.jsx";

const PAGES = [
  { title: "Home", to: "/", icon: House, keywords: "dashboard home start" },
  { title: "All lectures", to: "/library", icon: Library, keywords: "library lectures browse" },
  { title: "Flashcard review", to: "/flashcards", icon: Layers, keywords: "flashcards review spaced repetition cards" },
  { title: "Exam simulation", to: "/exam", icon: ClipboardCheck, keywords: "exam test quiz mcq practice" },
  { title: "Analytics", to: "/progress", icon: ChartColumn, keywords: "progress statistics stats analytics charts" },
  { title: "Subjects", to: "/subjects", icon: LayoutGrid, keywords: "subjects modules systems cns cardio anesthesia hematology" },
  { title: "Question bank", to: "/questions", icon: ListChecks, keywords: "questions mcq bank practice incorrect" },
  { title: "Study planner", to: "/planner", icon: CalendarDays, keywords: "planner plan schedule exam date goals" },
  { title: "Profile and settings", to: "/profile", icon: UserRound, keywords: "profile settings name year theme text size reset" },
  { title: "Plans", to: "/plans", icon: Crown, keywords: "premium subscription plans billing" },
];

function snippet(text, q) {
  const lower = text.toLowerCase();
  const idx = lower.indexOf(q.split(/\s+/)[0]);
  if (idx < 0) return text.slice(0, 110) + (text.length > 110 ? "…" : "");
  const start = Math.max(0, idx - 40);
  return (start ? "…" : "") + text.slice(start, start + 120) + (start + 120 < text.length ? "…" : "");
}

function Highlight({ text, q }) {
  const terms = q.split(/\s+/).filter((t) => t.length > 1);
  if (!terms.length) return text;
  const re = new RegExp(`(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  return text.split(re).map((p, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="rounded bg-warning/25 px-0.5 text-inherit">
        {p}
      </mark>
    ) : (
      p
    ),
  );
}

export function useSearch(query) {
  return useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const terms = q.split(/\s+/);
    const match = (s) => terms.every((t) => s.includes(t));
    const out = [];
    for (const p of PAGES) if (match(`${p.title} ${p.keywords}`.toLowerCase())) out.push({ kind: "page", ...p, score: 5 });
    for (const l of lectures) {
      const hay = `${l.title} ${l.short} ${l.summary}`.toLowerCase();
      if (match(hay)) out.push({ kind: "lecture", lecture: l, title: l.title, to: `/lecture/${l.id}`, score: match(l.title.toLowerCase()) ? 4 : 2.5 });
    }
    for (const e of searchIndex) {
      const t = e.title.toLowerCase();
      const full = `${t} ${e.text.toLowerCase()}`;
      if (!match(full)) continue;
      const score = (match(t) ? 3 : 1) + (e.kind === "section" ? 0.5 : 0);
      out.push({
        ...e,
        score,
        to: e.kind === "section" ? `/lecture/${e.lectureId}?s=${e.sectionId}` : `/lecture/${e.lectureId}/cards`,
        snippet: snippet(e.text, q),
      });
    }
    return out.sort((a, b) => b.score - a.score).slice(0, 30);
  }, [query]);
}

export default function Spotlight({ open, onClose }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef(null);
  const list = useRef(null);
  const panel = useRef(null);
  const nav = useNavigate();
  const results = useSearch(q);

  useEffect(() => {
    if (open) {
      setQ("");
      setSel(0);
      setTimeout(() => input.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => setSel(0), [q]);
  useEffect(() => {
    list.current?.querySelector(`[data-i="${sel}"]`)?.scrollIntoView({ block: "nearest" });
  }, [sel]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  useFocusTrap(panel, open);

  const go = (r) => {
    nav(r.to);
    onClose();
  };

  const onKey = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel((s) => Math.min(results.length - 1, s + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel((s) => Math.max(0, s - 1));
    } else if (e.key === "Enter" && results[sel]) {
      e.preventDefault();
      go(results[sel]);
    }
  };

  const suggestions = ["serotonin syndrome", "digoxin toxicity", "malignant hyperthermia", "naloxone", "atrial flutter", "clozapine"];

  return (
    <AnimatePresence>
      {open && (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto overscroll-contain pt-[max(9vh,calc(env(safe-area-inset-top)+0.75rem))] pr-[max(0.75rem,env(safe-area-inset-right))] pb-[max(0.75rem,env(safe-area-inset-bottom))] pl-[max(0.75rem,env(safe-area-inset-left))] sm:pt-[max(14vh,calc(env(safe-area-inset-top)+1.5rem))]" role="dialog" aria-modal="true" aria-label="Search">
      <m.div {...fade} className="fixed inset-0 bg-black/20 backdrop-blur-[2px]" onClick={onClose} aria-hidden="true" />
      <m.div {...pop} ref={panel} className="glass-strong shadow-float relative w-full max-w-xl overflow-hidden rounded-2xl">
        <div className="flex items-center gap-3 px-4">
          <Search size={20} className="shrink-0 text-muted" aria-hidden="true" />
          <input
            ref={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={onKey}
            placeholder="Search drugs, topics, flashcards…"
            className="h-14 w-full bg-transparent text-[1.1rem] outline-none placeholder:text-base-content/40"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls="spotlight-list"
            aria-activedescendant={results[sel] ? `sr-${sel}` : undefined}
            aria-label="Search"
          />
          <kbd className="kbd hidden sm:inline-flex">esc</kbd>
        </div>
        {q && (
          <div ref={list} id="spotlight-list" role="listbox" className="max-h-[55vh] overflow-y-auto border-t hairline p-1.5">
            {results.length === 0 && <p className="px-3 py-8 text-center text-sm text-muted">No results for “{q}”</p>}
            {results.map((r, i) => {
              const Icon = r.kind === "page" ? r.icon : r.kind === "section" ? FileText : StickyNote;
              return (
                <button
                  key={`${r.kind}-${r.to}-${i}`}
                  id={`sr-${i}`}
                  data-i={i}
                  role="option"
                  aria-selected={i === sel}
                  type="button"
                  onMouseMove={() => setSel(i)}
                  onClick={() => go(r)}
                  className={`flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${i === sel ? "bg-primary text-primary-content" : ""}`}
                >
                  {r.kind === "lecture" ? (
                    <AppIcon category={r.lecture.category} size="sm" />
                  ) : (
                    <span className={`grid size-8 shrink-0 place-items-center rounded-[0.6rem] ${i === sel ? "bg-white/20" : "bg-base-content/6"}`}>
                      <Icon size={16} />
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[0.92rem] font-medium">
                      <Highlight text={r.title} q={q} />
                    </span>
                    <span className={`block truncate text-xs ${i === sel ? "text-primary-content/80" : "text-muted"}`}>
                      {r.kind === "page" ? "Go to page" : r.kind === "lecture" ? "Lecture" : `${r.kind === "section" ? "Section" : "Flashcard"} · ${r.context}`}
                      {r.snippet && <> — {r.snippet}</>}
                    </span>
                  </span>
                  {i === sel && <CornerDownLeft size={15} className="mt-2 shrink-0 opacity-80" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        )}
        {!q && (
          <div className="border-t hairline px-4 py-3">
            <p className="mb-2 text-xs font-medium text-faint">Try</p>
            <div className="flex flex-wrap gap-1.5">
              {suggestions.map((s) => (
                <button key={s} type="button" onClick={() => setQ(s)} className="rounded-full bg-base-content/6 px-2.5 py-1 text-[0.8rem] hover:bg-base-content/10">
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
      </m.div>
    </div>
      )}
    </AnimatePresence>
  );
}
