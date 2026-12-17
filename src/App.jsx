import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Shell from "./components/Shell.jsx";
import Dashboard from "./pages/Dashboard.jsx";

// Only the home page ships in the first download; every other page is fetched when first
// opened (and prefetched while the browser is idle, so later navigation stays instant).
const pages = {
  Library: () => import("./pages/Library.jsx"),
  Lecture: () => import("./pages/Lecture.jsx"),
  FlashcardsPage: () => import("./pages/FlashcardsPage.jsx"),
  ExamPage: () => import("./pages/ExamPage.jsx"),
  Subjects: () => import("./pages/Subjects.jsx"),
  Subject: () => import("./pages/Subject.jsx"),
  QuestionBank: () => import("./pages/QuestionBank.jsx"),
  Planner: () => import("./pages/Planner.jsx"),
  Survival: () => import("./pages/Survival.jsx"),
  SurvivalSubject: () => import("./pages/SurvivalSubject.jsx"),
  Profile: () => import("./pages/Profile.jsx"),
  Plans: () => import("./pages/Plans.jsx"),
};
const Library = lazy(pages.Library);
const Lecture = lazy(pages.Lecture);
const FlashcardsPage = lazy(pages.FlashcardsPage);
const ExamPage = lazy(pages.ExamPage);
const Subjects = lazy(pages.Subjects);
const Subject = lazy(pages.Subject);
const QuestionBank = lazy(pages.QuestionBank);
const Planner = lazy(pages.Planner);
const Survival = lazy(pages.Survival);
const SurvivalSubject = lazy(pages.SurvivalSubject);
const Profile = lazy(pages.Profile);
const Plans = lazy(pages.Plans);
if (typeof window !== "undefined") {
  // A failed prefetch (flaky network) is ignored: the page loads again when it is opened.
  const warm = () => Object.values(pages).forEach((load) => load().catch(() => {}));
  if ("requestIdleCallback" in window) requestIdleCallback(warm, { timeout: 4000 });
  else setTimeout(warm, 2500);
}
// The Qbank carries ~300 kB of imported exam questions, so it is deliberately left out of
// the idle prefetch above: it loads when a student opens it, not on every visit.
const Qbank = lazy(() => import("./pages/Qbank.jsx"));
const QbankDoctor = lazy(() => import("./pages/QbankDoctor.jsx"));
const ProgressPage = lazy(() => import("./pages/ProgressPage.jsx"));
const Admin = lazy(() => import("./pages/Admin.jsx"));
const Legal = lazy(() => import("./pages/Legal.jsx"));

function Loading() {
  return (
    <div className="space-y-4" aria-busy="true" aria-label="Loading">
      <div className="skeleton-line h-9 w-56" />
      <div className="skeleton-line h-4 w-80 max-w-full" />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="skeleton-line h-56" />
        <div className="skeleton-line h-56" />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Shell>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/subjects" element={<Subjects />} />
          <Route path="/subjects/:cat" element={<Subject />} />
          <Route path="/library" element={<Library />} />
          <Route path="/lecture/:id" element={<Lecture />} />
          <Route path="/lecture/:id/:tab" element={<Lecture />} />
          <Route path="/survival" element={<Survival />} />
          <Route path="/survival/:slug" element={<SurvivalSubject />} />
          <Route path="/flashcards" element={<FlashcardsPage />} />
          <Route path="/questions" element={<QuestionBank />} />
          <Route path="/qbank" element={<Qbank />} />
          <Route path="/qbank/:doctorId" element={<QbankDoctor />} />
          <Route path="/exam" element={<ExamPage />} />
          <Route path="/planner" element={<Planner />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/plans" element={<Plans />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/legal" element={<Navigate to="/legal/terms" replace />} />
          <Route path="/legal/:doc" element={<Legal />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Shell>
  );
}
