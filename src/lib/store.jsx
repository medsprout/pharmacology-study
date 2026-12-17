import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { allFlashcards, allMcqs, lectureById, lectures } from "../data/index.js";
import { sanitizeState } from "./sanitize.js";

const KEY = "pharma-study.v1";
const DAY = 86_400_000;
// Leitner intervals in days for boxes 1..5
const INTERVALS = [0, 1, 3, 7, 16, 35];

const empty = {
  lectures: {}, // id -> { visited: [sectionId], last: sectionId, lastVisit: ts }
  answers: {}, // mcqId -> { correct, at }
  sessions: [], // { scope, score, total, at }
  cards: {}, // cardId -> { box, due, reviews }
  days: [], // ISO dates with activity
  log: {}, // ISO date -> { sections, answered, correct, reviews } (recorded from this version on)
  plan: { examDate: "", items: [] }, // study planner: items { id, lectureId, kind, date, done }
  // Qbank (previous-exam questions, kept apart from the lecture quizzes above so neither
  // skews the other's accuracy). answers: qId -> { correct, pick, at }; marks: qId -> flags.
  qbank: { answers: {}, bookmarks: {}, flagged: {}, sessions: [] },
  // Survival Mode. Only what cannot be derived: which revision steps a student ticked off
  // ("<lectureId>:<stepKey>" -> ts) and each lecture's best Final Sprint result. MCQ answers,
  // weak topics and "questions I got wrong" all come from `answers` above, so the quick tests
  // feed the same accuracy figures as the full lecture quizzes. The exam date lives in `plan`.
  survival: { steps: {}, sprints: {} },
  settings: { theme: "system", fontScale: 1, readerScale: 1, sidebarCollapsed: false, showArabic: false, year: "", name: "", goals: { sections: 3, questions: 10, cards: 20 } },
};

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty;
    return sanitizeState(JSON.parse(raw), empty);
  } catch {
    return empty;
  }
}

const today = () => new Date().toISOString().slice(0, 10);

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [state, setState] = useState(load);

  useEffect(() => {
    // Storage can be unavailable (private mode, sandboxed frames); progress then lasts for the visit.
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* ignore */
    }
  }, [state]);

  const touchDay = (s) => (s.days.includes(today()) ? s.days : [...s.days, today()].slice(-120));
  // Count today's work for goals and charts; keeps the last 180 days.
  const bump = (s, k, n = 1) => {
    const d = today();
    const cur = s.log[d] || { sections: 0, answered: 0, correct: 0, reviews: 0 };
    const log = { ...s.log, [d]: { ...cur, [k]: cur[k] + n } };
    const keys = Object.keys(log).sort();
    if (keys.length > 180) for (const x of keys.slice(0, keys.length - 180)) delete log[x];
    return log;
  };

  const markSection = useCallback((lectureId, sectionId) => {
    setState((s) => {
      const cur = s.lectures[lectureId] || { visited: [] };
      if (cur.last === sectionId && cur.visited.includes(sectionId) && cur.lastVisit > Date.now() - 60_000) return s;
      const isNew = !cur.visited.includes(sectionId);
      const visited = isNew ? [...cur.visited, sectionId] : cur.visited;
      return {
        ...s,
        days: touchDay(s),
        log: isNew ? bump(s, "sections") : s.log,
        lectures: { ...s.lectures, [lectureId]: { visited, last: sectionId, lastVisit: Date.now() } },
      };
    });
  }, []);

  const recordAnswer = useCallback((mcqId, correct) => {
    setState((s) => {
      let log = bump(s, "answered");
      if (correct) log = bump({ ...s, log }, "correct");
      return { ...s, days: touchDay(s), log, answers: { ...s.answers, [mcqId]: { correct, at: Date.now() } } };
    });
  }, []);

  const recordSession = useCallback((scope, score, total) => {
    setState((s) => ({ ...s, sessions: [...s.sessions, { scope, score, total, at: Date.now() }].slice(-200) }));
  }, []);

  // rating: 0 = again, 1 = good, 2 = easy
  const rateCard = useCallback((cardId, rating) => {
    setState((s) => {
      const cur = s.cards[cardId] || { box: 1, reviews: 0 };
      const box = rating === 0 ? 1 : Math.min(5, cur.box + rating);
      const due = Date.now() + (rating === 0 ? 10 * 60_000 : INTERVALS[box] * DAY);
      return {
        ...s,
        days: touchDay(s),
        log: bump(s, "reviews"),
        cards: { ...s.cards, [cardId]: { box, due, reviews: cur.reviews + 1 } },
      };
    });
  }, []);

  /* ---------- Qbank ---------- */

  // One answer in the Qbank. Counted in the day log (it is real study) but kept out of
  // `answers`, so lecture-quiz accuracy and Qbank accuracy stay separate figures.
  const qbankAnswer = useCallback((qId, correct, pick) => {
    setState((s) => {
      let log = bump(s, "answered");
      if (correct) log = bump({ ...s, log }, "correct");
      return {
        ...s,
        days: touchDay(s),
        log,
        qbank: { ...s.qbank, answers: { ...s.qbank.answers, [qId]: { correct, pick, at: Date.now() } } },
      };
    });
  }, []);

  /** Toggle a per-question mark: "bookmarks" (save for later) or "flagged" (come back to it). */
  const qbankMark = useCallback((kind, qId) => {
    setState((s) => {
      const cur = { ...s.qbank[kind] };
      if (cur[qId]) delete cur[qId];
      else cur[qId] = Date.now();
      return { ...s, qbank: { ...s.qbank, [kind]: cur } };
    });
  }, []);

  const qbankSession = useCallback((entry) => {
    setState((s) => ({
      ...s,
      qbank: { ...s.qbank, sessions: [...s.qbank.sessions, { ...entry, at: Date.now() }].slice(-200) },
    }));
  }, []);

  /** Clear Qbank attempts only; bookmarks, flags and the rest of the app are untouched. */
  const qbankResetAnswers = useCallback(() => {
    setState((s) => ({ ...s, qbank: { ...s.qbank, answers: {}, sessions: [] } }));
  }, []);

  /* ---------- Survival Mode ---------- */

  /** Tick a revision step off (or untick it): `lectureId` + one of SURVIVAL_STEPS. */
  const survivalStep = useCallback((lectureId, step, done) => {
    setState((s) => {
      const key = `${lectureId}:${step}`;
      const steps = { ...s.survival.steps };
      const want = done ?? !steps[key];
      if (!want) delete steps[key];
      else steps[key] = Date.now();
      // Ticking a step is study, so it keeps the streak honest; unticking is just a correction.
      return { ...s, days: want ? touchDay(s) : s.days, survival: { ...s.survival, steps } };
    });
  }, []);

  /** Record a Final Sprint result, keeping the best score for the lecture. */
  const survivalSprint = useCallback((lectureId, score, total) => {
    setState((s) => {
      const prev = s.survival.sprints[lectureId];
      const best = prev && prev.score / prev.total >= score / total ? prev : { score, total, at: Date.now() };
      return { ...s, survival: { ...s.survival, sprints: { ...s.survival.sprints, [lectureId]: best } } };
    });
  }, []);

  const setSetting = useCallback((k, v) => {
    setState((s) => ({ ...s, settings: { ...s.settings, [k]: v } }));
  }, []);

  const resetProgress = useCallback(() => {
    setState((s) => ({ ...empty, settings: s.settings }));
  }, []);

  // Planner
  const setPlan = useCallback((patch) => {
    setState((s) => ({ ...s, plan: { ...s.plan, ...(typeof patch === "function" ? patch(s.plan) : patch) } }));
  }, []);

  // Replace everything with an exported backup (validated by the caller).
  const importData = useCallback((data) => {
    setState(() => sanitizeState(data, empty));
  }, []);

  const value = useMemo(
    () => ({ state, markSection, recordAnswer, recordSession, rateCard, setSetting, resetProgress, setPlan, importData, qbankAnswer, qbankMark, qbankSession, qbankResetAnswers, survivalStep, survivalSprint }),
    [state, markSection, recordAnswer, recordSession, rateCard, setSetting, resetProgress, setPlan, importData, qbankAnswer, qbankMark, qbankSession, qbankResetAnswers, survivalStep, survivalSprint],
  );
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  return useContext(StoreContext);
}

// ---------- Derived selectors ----------

export function lectureProgress(state, id) {
  const l = lectureById[id];
  const visited = state.lectures[id]?.visited?.length || 0;
  return Math.round((visited / l.sections.length) * 100);
}

export function lectureAccuracy(state, id) {
  const qs = allMcqs.filter((m) => m.lectureId === id);
  const answered = qs.filter((m) => state.answers[m.id]);
  if (!answered.length) return null;
  const correct = answered.filter((m) => state.answers[m.id].correct).length;
  return { pct: Math.round((correct / answered.length) * 100), answered: answered.length, total: qs.length };
}

export function overallStats(state) {
  const sectionsTotal = lectures.reduce((n, l) => n + l.sections.length, 0);
  const sectionsRead = lectures.reduce((n, l) => n + (state.lectures[l.id]?.visited?.length || 0), 0);
  const answers = Object.values(state.answers);
  const correct = answers.filter((a) => a.correct).length;
  const cardsSeen = Object.keys(state.cards).length;
  const mastered = Object.values(state.cards).filter((c) => c.box >= 4).length;
  return {
    sectionsRead,
    sectionsTotal,
    readPct: Math.round((sectionsRead / sectionsTotal) * 100),
    answered: answers.length,
    accuracy: answers.length ? Math.round((correct / answers.length) * 100) : null,
    cardsSeen,
    mastered,
    cardsTotal: allFlashcards.length,
    streak: streak(state.days),
    studyDays: state.days.length,
  };
}

function streak(days) {
  const set = new Set(days);
  let n = 0;
  const d = new Date();
  // Today counts if studied; otherwise the streak may still be alive from yesterday.
  if (!set.has(d.toISOString().slice(0, 10))) d.setDate(d.getDate() - 1);
  while (set.has(d.toISOString().slice(0, 10))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

export function dueCards(state, lectureId) {
  const now = Date.now();
  return allFlashcards.filter(
    (c) => (!lectureId || c.lectureId === lectureId) && (!state.cards[c.id] || state.cards[c.id].due <= now),
  );
}

export function reviewedDueCards(state) {
  const now = Date.now();
  return allFlashcards.filter((c) => state.cards[c.id] && state.cards[c.id].due <= now);
}

export function upcomingReviews(state, horizonDays = 7) {
  const now = Date.now();
  const buckets = Array.from({ length: horizonDays }, (_, i) => ({ day: i, count: 0 }));
  for (const c of Object.values(state.cards)) {
    const d = Math.max(0, Math.floor((c.due - now) / DAY) + (c.due <= now ? 0 : 1));
    if (d < horizonDays) buckets[d].count++;
  }
  return buckets;
}

export { today };

export function todayLog(state) {
  return state.log[today()] || { sections: 0, answered: 0, correct: 0, reviews: 0 };
}

/** Last n days of activity, oldest first, for charts. */
export function activitySeries(state, n = 14) {
  // Days before the daily log existed are rebuilt from answer timestamps.
  const fromAnswers = {};
  for (const a of Object.values(state.answers)) {
    if (!a.at) continue;
    const iso = new Date(a.at).toISOString().slice(0, 10);
    const cur = (fromAnswers[iso] ||= { answered: 0, correct: 0 });
    cur.answered++;
    if (a.correct) cur.correct++;
  }
  const out = [];
  const d = new Date();
  d.setDate(d.getDate() - (n - 1));
  for (let i = 0; i < n; i++) {
    const iso = d.toISOString().slice(0, 10);
    const v = state.log[iso] || { sections: 0, reviews: 0, ...(fromAnswers[iso] || { answered: 0, correct: 0 }) };
    out.push({ iso, label: d.toLocaleDateString(undefined, { weekday: "short" }), day: d.getDate(), active: state.days.includes(iso), ...v });
    d.setDate(d.getDate() + 1);
  }
  return out;
}

/** Status of a lecture for chips: done, active or todo. */
export function lectureStatus(state, id) {
  const pct = lectureProgress(state, id);
  return pct >= 100 ? "done" : pct > 0 ? "active" : "todo";
}

export function subjectProgress(state, cat) {
  const ls = lectures.filter((l) => l.category === cat);
  const tot = ls.reduce((n, l) => n + l.sections.length, 0);
  const read = ls.reduce((n, l) => n + (state.lectures[l.id]?.visited?.length || 0), 0);
  return { lectures: ls, pct: tot ? Math.round((read / tot) * 100) : 0, read, total: tot, done: ls.filter((l) => lectureProgress(state, l.id) >= 100).length };
}

/** Card memory strength: unseen plus Leitner boxes 1..5. */
export function cardBoxes(state) {
  const b = [0, 0, 0, 0, 0, 0];
  for (const c of allFlashcards) b[state.cards[c.id]?.box || 0]++;
  return b;
}
