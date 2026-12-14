import { Navigate, Route, Routes } from "react-router-dom";
import Shell from "./components/Shell.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Library from "./pages/Library.jsx";
import Lecture from "./pages/Lecture.jsx";
import FlashcardsPage from "./pages/FlashcardsPage.jsx";
import ExamPage from "./pages/ExamPage.jsx";
import ProgressPage from "./pages/ProgressPage.jsx";

export default function App() {
  return (
    <Shell>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/library" element={<Library />} />
        <Route path="/lecture/:id" element={<Lecture />} />
        <Route path="/lecture/:id/:tab" element={<Lecture />} />
        <Route path="/flashcards" element={<FlashcardsPage />} />
        <Route path="/exam" element={<ExamPage />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Shell>
  );
}
