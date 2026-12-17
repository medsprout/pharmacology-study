// Strict sanitiser for everything that enters the store from outside the app's own code:
// localStorage (which any script or extension on the origin can edit) and restored backups
// (files a student may have been sent by someone else).
//
// It rebuilds the state from scratch: only known keys, only the expected types and ranges,
// only ids that exist in the course. Anything else is dropped. That way a malformed or
// malicious file cannot crash the app on every load, smuggle unexpected values into styles
// or links, or grow storage without bound.
import { allFlashcards, allMcqs, lectures } from "../data/index.js";

const LECTURE_IDS = new Set(lectures.map((l) => l.id));
const SECTION_IDS = Object.fromEntries(lectures.map((l) => [l.id, new Set(l.sections.map((s) => s.id))]));
const MCQ_IDS = new Set(allMcqs.map((q) => q.id));
const CARD_IDS = new Set(allFlashcards.map((c) => c.id));
const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;
// Qbank ids are checked by shape, not against the question list: importing 300+ imported
// exam questions here would pull the whole Qbank into the first download, and this file is
// loaded on every visit. An id that no longer exists is simply ignored when it is read.
const QBANK_ID = /^(murtadha|reyadh|kamal|hayder)-q\d{3}$/;
const QBANK_MODES = ["practice", "exam"];
const MAX_QBANK = 2000;
// Survival Mode steps, kept in step with SURVIVAL_STEPS in src/data/survival/index.js. Listed
// here rather than imported so this file stays free of the survival plans on first load.
const SURVIVAL_STEPS = new Set(["rapid", "mustKnow", "compare", "traps", "recall", "mcq", "sprint"]);
const MAX_SURVIVAL = 500;
const THEMES = new Set(["light", "dark", "system"]);
const KINDS = new Set(["read", "cards", "quiz"]);
const READER_SCALES = [0.9, 1, 1.1, 1.2];
const MAX_TS = 4102444800000; // 2100-01-01

const isObj = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
const own = (o) => (isObj(o) ? Object.keys(o).filter((k) => k !== "__proto__" && k !== "constructor" && k !== "prototype") : []);
const ts = (v) => (Number.isFinite(v) && v > 0 && v < MAX_TS ? Math.round(v) : null);
const int = (v, min, max, dflt) => (Number.isInteger(v) && v >= min && v <= max ? v : dflt);
const str = (v, max) => (typeof v === "string" ? v.slice(0, max) : "");
const oneOf = (v, list, dflt) => (list.includes(v) ? v : dflt);

export function sanitizeState(raw, empty) {
  const d = isObj(raw) ? raw : {};
  const out = structuredClone(empty);

  for (const id of own(d.lectures)) {
    if (!LECTURE_IDS.has(id) || !isObj(d.lectures[id])) continue;
    const l = d.lectures[id];
    const secs = SECTION_IDS[id];
    const visited = Array.isArray(l.visited) ? [...new Set(l.visited.filter((s) => typeof s === "string" && secs.has(s)))] : [];
    const entry = { visited };
    if (typeof l.last === "string" && secs.has(l.last)) entry.last = l.last;
    if (ts(l.lastVisit)) entry.lastVisit = ts(l.lastVisit);
    out.lectures[id] = entry;
  }

  for (const id of own(d.answers)) {
    const a = d.answers[id];
    if (MCQ_IDS.has(id) && isObj(a) && typeof a.correct === "boolean") out.answers[id] = { correct: a.correct, at: ts(a.at) || 0 };
  }

  for (const id of own(d.cards)) {
    const c = d.cards[id];
    if (CARD_IDS.has(id) && isObj(c)) out.cards[id] = { box: int(c.box, 1, 5, 1), due: ts(c.due) || 0, reviews: int(c.reviews, 0, 1e6, 0) };
  }

  if (Array.isArray(d.sessions))
    out.sessions = d.sessions
      .filter(isObj)
      .map((s) => ({ scope: str(s.scope, 120), score: int(s.score, 0, 10000, 0), total: int(s.total, 0, 10000, 0), at: ts(s.at) || 0 }))
      .filter((s) => s.total > 0 && s.score <= s.total)
      .slice(-200);

  if (Array.isArray(d.days)) out.days = [...new Set(d.days.filter((x) => typeof x === "string" && ISO_DAY.test(x)))].sort().slice(-120);

  const logDays = own(d.log).filter((k) => ISO_DAY.test(k) && isObj(d.log[k])).sort().slice(-180);
  for (const k of logDays) {
    const e = d.log[k];
    out.log[k] = { sections: int(e.sections, 0, 1e5, 0), answered: int(e.answered, 0, 1e5, 0), correct: int(e.correct, 0, 1e5, 0), reviews: int(e.reviews, 0, 1e5, 0) };
  }

  if (isObj(d.plan)) {
    out.plan.examDate = typeof d.plan.examDate === "string" && ISO_DAY.test(d.plan.examDate) ? d.plan.examDate : "";
    if (Array.isArray(d.plan.items))
      out.plan.items = d.plan.items
        .filter((i) => isObj(i) && LECTURE_IDS.has(i.lectureId) && KINDS.has(i.kind) && typeof i.date === "string" && ISO_DAY.test(i.date))
        .map((i) => ({ id: str(i.id, 40) || Math.random().toString(36).slice(2), lectureId: i.lectureId, kind: i.kind, date: i.date, done: i.done === true }))
        .slice(0, 500);
  }

  if (isObj(d.qbank)) {
    for (const id of own(d.qbank.answers).slice(0, MAX_QBANK)) {
      const a = d.qbank.answers[id];
      if (QBANK_ID.test(id) && isObj(a) && typeof a.correct === "boolean")
        out.qbank.answers[id] = { correct: a.correct, pick: int(a.pick, 0, 15, null), at: ts(a.at) || 0 };
    }
    for (const kind of ["bookmarks", "flagged"]) {
      for (const id of own(d.qbank[kind]).slice(0, MAX_QBANK))
        if (QBANK_ID.test(id)) out.qbank[kind][id] = ts(d.qbank[kind][id]) || 0;
    }
    if (Array.isArray(d.qbank.sessions))
      out.qbank.sessions = d.qbank.sessions
        .filter(isObj)
        .map((x) => ({
          mode: oneOf(x.mode, QBANK_MODES, "practice"),
          doctorId: str(x.doctorId, 20),
          label: str(x.label, 120),
          score: int(x.score, 0, 10000, 0),
          total: int(x.total, 0, 10000, 0),
          seconds: int(x.seconds, 0, 86400, 0),
          at: ts(x.at) || 0,
        }))
        .filter((x) => x.total > 0 && x.score <= x.total)
        .slice(-200);
  }

  if (isObj(d.survival)) {
    // Step keys are "<lectureId>:<step>"; both halves are checked against the real course,
    // so a hand-edited key cannot create a lecture or a step that does not exist.
    for (const key of own(d.survival.steps).slice(0, MAX_SURVIVAL)) {
      const [lectureId, step] = key.split(":");
      if (LECTURE_IDS.has(lectureId) && SURVIVAL_STEPS.has(step)) out.survival.steps[key] = ts(d.survival.steps[key]) || 0;
    }
    for (const id of own(d.survival.sprints).slice(0, MAX_SURVIVAL)) {
      const r = d.survival.sprints[id];
      if (!LECTURE_IDS.has(id) || !isObj(r)) continue;
      const total = int(r.total, 1, 100, 0);
      const score = int(r.score, 0, 100, 0);
      if (total && score <= total) out.survival.sprints[id] = { score, total, at: ts(r.at) || 0 };
    }
  }

  const s = isObj(d.settings) ? d.settings : {};
  const g = isObj(s.goals) ? s.goals : {};
  out.settings = {
    ...out.settings,
    theme: THEMES.has(s.theme) ? s.theme : "system",
    fontScale: Number.isFinite(s.fontScale) && s.fontScale >= 0.9 && s.fontScale <= 1.2 ? Math.round(s.fontScale * 100) / 100 : 1,
    readerScale: oneOf(s.readerScale, READER_SCALES, 1),
    sidebarCollapsed: s.sidebarCollapsed === true,
    showArabic: s.showArabic === true,
    year: oneOf(s.year, ["", "1", "2", "3", "4", "5", "6"], ""),
    name: str(s.name, 30),
    goals: {
      sections: int(g.sections, 1, 50, out.settings.goals.sections),
      questions: int(g.questions, 1, 200, out.settings.goals.questions),
      cards: int(g.cards, 1, 500, out.settings.goals.cards),
    },
  };
  return out;
}
