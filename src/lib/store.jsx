import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { allFlashcards, allMcqs, lectureById, lectures } from "../data/index.js";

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
  settings: { theme: "system", fontScale: 1, sidebarCollapsed: false },
};

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty;
    const data = JSON.parse(raw);
    return { ...empty, ...data, settings: { ...empty.settings, ...data.settings } };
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

  const markSection = useCallback((lectureId, sectionId) => {
    setState((s) => {
      const cur = s.lectures[lectureId] || { visited: [] };
      if (cur.last === sectionId && cur.visited.includes(sectionId) && cur.lastVisit > Date.now() - 60_000) return s;
      const visited = cur.visited.includes(sectionId) ? cur.visited : [...cur.visited, sectionId];
      return {
        ...s,
        days: touchDay(s),
        lectures: { ...s.lectures, [lectureId]: { visited, last: sectionId, lastVisit: Date.now() } },
      };
    });
  }, []);

  const recordAnswer = useCallback((mcqId, correct) => {
    setState((s) => ({ ...s, days: touchDay(s), answers: { ...s.answers, [mcqId]: { correct, at: Date.now() } } }));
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
        cards: { ...s.cards, [cardId]: { box, due, reviews: cur.reviews + 1 } },
      };
    });
  }, []);

  const setSetting = useCallback((k, v) => {
    setState((s) => ({ ...s, settings: { ...s.settings, [k]: v } }));
  }, []);

  const resetProgress = useCallback(() => {
    setState((s) => ({ ...empty, settings: s.settings }));
  }, []);

  const value = useMemo(
    () => ({ state, markSection, recordAnswer, recordSession, rateCard, setSetting, resetProgress }),
    [state, markSection, recordAnswer, recordSession, rateCard, setSetting, resetProgress],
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
