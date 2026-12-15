import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Shell from "./components/Shell.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Library from "./pages/Library.jsx";
import Lecture from "./pages/Lecture.jsx";
import FlashcardsPage from "./pages/FlashcardsPage.jsx";
import ExamPage from "./pages/ExamPage.jsx";
import Subjects from "./pages/Subjects.jsx";
import Subject from "./pages/Subject.jsx";
import QuestionBank from "./pages/QuestionBank.jsx";
import Planner from "./pages/Planner.jsx";
import Profile from "./pages/Profile.jsx";
import Plans from "./pages/Plans.jsx";

// Chart-heavy and rarely visited pages load on demand, keeping Recharts out of the first paint.
const ProgressPage = lazy(() => import("./pages/ProgressPage.jsx"));
const Admin = lazy(() => import("./pages/Admin.jsx"));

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
          <Route path="/flashcards" element={<FlashcardsPage />} />
          <Route path="/questions" element={<QuestionBank />} />
          <Route path="/exam" element={<ExamPage />} />
          <Route path="/planner" element={<Planner />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/plans" element={<Plans />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Shell>
  );
}
