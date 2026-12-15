import { Link } from "react-router-dom";
import { ArrowLeft, Crown, Lock } from "lucide-react";
import { categories } from "../data/index.js";
import { CategoryIcon, TONE } from "./ui.jsx";

/** Shown instead of a lecture that requires Premium (see src/data/plans.js). */
export function LockedLecture({ lecture }) {
  const c = categories[lecture.category];
  return (
    <div className="mx-auto max-w-2xl py-6">
      <Link to={`/subjects/${lecture.category}`} className="btn btn-ghost btn-sm mb-6">
        <ArrowLeft size={16} aria-hidden="true" /> {c.label}
      </Link>
      <section className="surface overflow-hidden" aria-labelledby="locked-h">
        <div className={`flex items-center gap-4 p-6 ${TONE[c.tone].tile}`}>
          <span className="grid size-12 place-items-center rounded-full bg-base-100/75">
            <CategoryIcon category={lecture.category} size={22} />
          </span>
          <div className="min-w-0">
            <p className="text-[0.8rem] font-semibold">{c.label}</p>
            <h1 id="locked-h" className="text-[1.45rem] leading-tight font-bold tracking-[-0.025em] text-base-content">
              {lecture.title}
            </h1>
          </div>
        </div>
        <div className="p-6">
          <p className="flex items-center gap-2 font-semibold">
            <Lock size={16} className="text-butter-ink" aria-hidden="true" /> This lecture is part of Premium
          </p>
          <p className="mt-1.5 text-[0.92rem] text-muted">{lecture.summary}</p>
          <p className="mt-3 text-[0.85rem] text-muted">
            {lecture.sections.length} sections · {lecture.flashcards.length} flashcards · {lecture.mcqs.length} questions
          </p>
          <Link to="/plans" className="btn btn-ink mt-5">
            <Crown size={15} aria-hidden="true" /> See plans
          </Link>
        </div>
      </section>
    </div>
  );
}
