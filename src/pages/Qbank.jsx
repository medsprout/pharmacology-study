import { useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Bookmark, ChevronRight, CircleAlert, Copy, FileText, Flag, TrendingDown } from "lucide-react";
import {
  QBANK_REVIEW_COUNT,
  QBANK_TOTAL,
  qbankById,
  qbankDoctors,
  qbankVariantGroups,
} from "../data/qbank/index.js";
import { doctorBreakdown, overall, untouchedLectures, weakLectures } from "../lib/qbank.js";
import { useStore } from "../lib/store.jsx";
import { Bar, TONE } from "../components/ui.jsx";
import { PageHeader, SectionHeader } from "../components/campus.jsx";

/** The four figures that actually answer "where am I?" — kept as one quiet strip rather
 *  than four competing tiles. */
function Figures({ o }) {
  const items = [
    { label: "Questions", value: QBANK_TOTAL },
    { label: "Attempted", value: o.answered },
    { label: "Correct", value: o.correct },
    { label: "Accuracy", value: o.accuracy == null ? "—" : `${o.accuracy}%` },
  ];
  return (
    <dl className="surface grid grid-cols-2 divide-base-content/8 sm:grid-cols-4 sm:divide-x">
      {items.map((it, i) => (
        <div key={it.label} className={`px-5 py-4 ${i < 2 ? "border-b border-base-content/8 sm:border-b-0" : ""} ${i % 2 ? "border-l border-base-content/8 sm:border-l-0" : ""}`}>
          <dd className="text-[1.75rem] leading-none font-bold tracking-[-0.03em] tabular-nums">{it.value}</dd>
          <dt className="mt-1.5 text-[0.78rem] font-medium text-muted">{it.label}</dt>
        </div>
      ))}
    </dl>
  );
}

function DoctorRow({ row }) {
  const d = row.doctor;
  const t = TONE[d.tone];
  return (
    <li>
      <Link
        to={`/qbank/${d.id}`}
        className="surface surface-hover group flex items-center gap-4 p-4 sm:gap-5 sm:p-5"
      >
        <span className={`grid size-12 shrink-0 place-items-center rounded-2xl text-[0.95rem] font-bold tracking-tight sm:size-14 sm:text-[1.05rem] ${t.tile}`}>
          {d.initials}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <span className="text-[1.02rem] font-bold tracking-[-0.02em]">{d.name}</span>
            <span className="text-[0.78rem] font-medium text-muted">{d.subject}</span>
          </span>
          <span className="mt-0.5 block truncate text-[0.8rem] text-faint">
            {d.lectures.map((l) => l.title).join(" · ")}
          </span>
          <span className="mt-2.5 flex items-center gap-2.5">
            <Bar value={row.coverage} tone={d.tone} className="max-w-[16rem]" />
            <span className="text-[0.76rem] font-semibold tabular-nums text-muted">
              {row.answered}/{row.total}
            </span>
            {row.accuracy != null && (
              <span className={`chip ${row.accuracy >= 70 ? "chip-done" : row.accuracy >= 50 ? "chip-active" : "chip-locked"} !py-0.5`}>{row.accuracy}%</span>
            )}
          </span>
        </span>
        <ChevronRight size={18} className="shrink-0 text-faint transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </Link>
    </li>
  );
}

export default function Qbank() {
  const { state } = useStore();
  const o = useMemo(() => overall(state), [state]);
  const rows = useMemo(() => doctorBreakdown(state), [state]);
  const weak = useMemo(() => weakLectures(state).slice(0, 5), [state]);
  const untouched = useMemo(() => untouchedLectures(state), [state]);

  return (
    <div className="space-y-8">
      <PageHeader
        kicker="Qbank"
        title="Previous exam questions"
        sub={`${QBANK_TOTAL} questions imported from four exam banks, kept separate by doctor and lecture. Question wording, options and option order are the banks' own.`}
      />

      <Figures o={o} />

      <section className="rounded-[1.5rem] bg-butter px-5 py-4 text-butter-ink" aria-labelledby="qbank-caveat">
        <h2 id="qbank-caveat" className="flex items-center gap-1.5 text-[0.9rem] font-bold">
          <CircleAlert size={16} strokeWidth={2.3} aria-hidden="true" /> These banks are review drafts
        </h2>
        <p className="mt-1.5 max-w-3xl text-[0.85rem] leading-relaxed">
          Every bank states that its audit is unfinished: coverage is partial, duplicates are
          not fully reconciled and some answer keys are inferred rather than confirmed. None of
          this is a complete or verified question set. {QBANK_REVIEW_COUNT} questions carry a
          review flag and say so on the question itself.
        </p>
      </section>

      <section aria-labelledby="qbank-doctors">
        <SectionHeader id="qbank-doctors" title="By doctor" sub="Each bank stands on its own — questions are never mixed between doctors." />
        <ul className="space-y-2.5">
          {rows.map((r) => (
            <DoctorRow key={r.doctor.id} row={r} />
          ))}
        </ul>
      </section>

      <section aria-labelledby="qbank-saved">
        <SectionHeader id="qbank-saved" title="Saved and marked" />
        <div className="grid gap-2.5 sm:grid-cols-3">
          <Link to="/qbank/all?view=bookmarked" className="surface surface-hover flex items-center gap-3 p-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mint text-mint-ink">
              <Bookmark size={18} aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-[0.95rem] font-semibold">Bookmarked</span>
              <span className="block text-[0.8rem] text-muted">{o.bookmarks} saved for later</span>
            </span>
          </Link>
          <Link to="/qbank/all?view=flagged" className="surface surface-hover flex items-center gap-3 p-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-rose text-rose-ink">
              <Flag size={18} aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-[0.95rem] font-semibold">Flagged by you</span>
              <span className="block text-[0.8rem] text-muted">{o.flagged} to come back to</span>
            </span>
          </Link>
          <Link to="/qbank/all?view=incorrect" className="surface surface-hover flex items-center gap-3 p-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-butter text-butter-ink">
              <TrendingDown size={18} aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-[0.95rem] font-semibold">Got wrong</span>
              <span className="block text-[0.8rem] text-muted">{o.incorrect} to try again</span>
            </span>
          </Link>
        </div>
      </section>

      <section aria-labelledby="qbank-weak">
        <SectionHeader id="qbank-weak" title="Worth revising" sub="Lectures where your accuracy is under 70% after at least three questions." />
        {weak.length ? (
          <ul className="surface divide-y divide-base-content/8">
            {weak.map((r) => (
              <li key={r.lecture.id}>
                <Link to={`/qbank/${r.lecture.doctorId}?lecture=${r.lecture.id}`} className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-base-content/3 sm:px-5">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[0.92rem] font-semibold">{r.lecture.title}</span>
                    <span className="block text-[0.76rem] text-faint">{r.correct} of {r.answered} correct</span>
                  </span>
                  <span className="w-20 shrink-0">
                    <Bar value={r.accuracy} tone={r.accuracy >= 50 ? "warning" : "error"} />
                  </span>
                  <span className="w-10 shrink-0 text-right text-[0.82rem] font-bold tabular-nums">{r.accuracy}%</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-[1.5rem] border border-dashed border-base-content/15 px-5 py-6 text-center text-[0.88rem] text-muted">
            {o.answered < 3
              ? "Answer a few questions and the weaker lectures will be listed here."
              : `Nothing under 70% yet. ${untouched.length} of the ${untouched.length + rows.length} lectures are still untouched.`}
          </p>
        )}
      </section>

      <section aria-labelledby="qbank-repeats">
        <SectionHeader
          id="qbank-repeats"
          title="Repeated questions"
          sub="Questions that turn up more than once across the four banks. Nothing is removed — compare them yourself."
        />
        <ul className="space-y-2.5">
          {qbankVariantGroups.map((g) => {
            const qs = g.questionIds.map((id) => qbankById[id]).filter(Boolean);
            return (
              <li key={g.id} className="surface p-4 sm:p-5">
                <p className="flex flex-wrap items-center gap-2 text-[0.74rem] font-semibold tracking-wide text-faint uppercase">
                  <Copy size={13} aria-hidden="true" />
                  <span className={`chip ${g.identical ? "chip-active" : "chip-todo"} !py-0.5 !text-[0.68rem] normal-case`}>
                    {g.identical ? "Same wording" : "Close wording — compare"}
                  </span>
                  {g.crossDoctor && <span className="chip chip-locked !py-0.5 !text-[0.68rem] normal-case">across doctors</span>}
                </p>
                <p className="mt-2 text-[0.92rem] leading-snug font-medium">{qs[0]?.stem}</p>
                <ul className="mt-2.5 flex flex-wrap gap-1.5">
                  {qs.map((q) => (
                    <li key={q.id}>
                      <Link
                        to={`/qbank/${q.doctorId}?q=${q.id}`}
                        className={`chip ${TONE[qbankDoctors.find((d) => d.id === q.doctorId)?.tone || "mint"].tile} transition-transform hover:-translate-y-px`}
                      >
                        <FileText size={12} aria-hidden="true" />
                        {qbankDoctors.find((d) => d.id === q.doctorId)?.initials} · {q.bankQid}
                        <ArrowRight size={11} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
