import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, Database, Download, FileText, Info, Languages, Layers, ListChecks } from "lucide-react";
import { allFlashcards, allMcqs, categories, lectures } from "../data/index.js";
import { loadArabic } from "../data/arabic/index.js";
import { PREMIUM_LECTURES } from "../data/plans.js";
import { useStore } from "../lib/store.jsx";
import { downloadBackup } from "../lib/backup.js";
import { CategoryIcon, TONE } from "../components/ui.jsx";
import { PageHeader, SectionHeader } from "../components/campus.jsx";

/** Content admin: an inventory of what the platform contains, built from the data files themselves. */
export default function Admin() {
  const { state } = useStore();
  const [ar, setAr] = useState(null);
  useEffect(() => {
    let live = true;
    Promise.all(lectures.map((l) => loadArabic(l.id).then((d) => [l.id, d]))).then((rows) => live && setAr(Object.fromEntries(rows)));
    return () => {
      live = false;
    };
  }, []);

  const rows = lectures.map((l) => {
    const d = ar?.[l.id];
    const covered = d ? l.sections.filter((s) => d[s.id]?.body).length : null;
    const flags = d ? Object.values(d).reduce((n, e) => n + (e.review?.length || 0), 0) : null;
    return { l, covered, flags };
  });
  const sections = lectures.reduce((n, l) => n + l.sections.length, 0);
  const slides = lectures.reduce((n, l) => n + (l.slides?.count || 0), 0);
  const arCovered = ar ? rows.reduce((n, r) => n + r.covered, 0) : null;
  const flags = ar ? rows.reduce((n, r) => n + r.flags, 0) : null;
  const figures = [
    { label: "Lectures", value: lectures.length, icon: FileText, tile: "bg-sky text-sky-ink" },
    { label: "Sections", value: sections, icon: FileText, tile: "bg-mint text-mint-ink" },
    { label: "Slides", value: slides, icon: FileText, tile: "bg-lav text-lav-ink" },
    { label: "Flashcards", value: allFlashcards.length, icon: Layers, tile: "bg-butter text-butter-ink" },
    { label: "Questions", value: allMcqs.length, icon: ListChecks, tile: "bg-rose text-rose-ink" },
    { label: "Arabic sections", value: arCovered == null ? "…" : `${arCovered}/${sections}`, icon: Languages, tile: "bg-mint text-mint-ink" },
  ];

  return (
    <div className="space-y-7">
      <PageHeader kicker="Admin" title="Content admin" sub="An inventory of the course, read from the content files. Edit content in src/data and redeploy.">
        <button type="button" className="btn btn-sm" onClick={() => downloadBackup(state)}>
          <Download size={15} aria-hidden="true" /> Export this browser's data
        </button>
      </PageHeader>

      <p className="surface flex items-start gap-3 p-4 text-[0.88rem]">
        <Info size={18} className="mt-0.5 shrink-0 text-secondary" aria-hidden="true" />
        MedSprout is a static site with no server or accounts, so there are no student records to manage here. Each student's progress lives in their own browser.
      </p>

      <dl className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {figures.map((f) => (
          <div key={f.label} className={`tile ${f.tile}`}>
            <dt className="flex items-center gap-1.5 text-[0.76rem] font-semibold">
              <f.icon size={13} aria-hidden="true" /> {f.label}
            </dt>
            <dd className="mt-2 text-[1.6rem] leading-none font-bold tracking-[-0.03em] tabular-nums">{f.value}</dd>
          </div>
        ))}
      </dl>

      <section aria-labelledby="inv">
        <SectionHeader id="inv" title="Lectures" sub={flags == null ? "Checking Arabic files…" : `${flags} Arabic review ${flags === 1 ? "note" : "notes"} flagged for an editor`} />
        <div className="surface overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[46rem] text-[0.86rem]">
              <thead className="bg-base-content/3 text-left text-[0.72rem] font-semibold tracking-wide text-muted uppercase">
                <tr>
                  <th scope="col" className="px-5 py-3">Lecture</th>
                  <th scope="col" className="px-3 py-3 text-right">Sections</th>
                  <th scope="col" className="px-3 py-3 text-right">Slides</th>
                  <th scope="col" className="px-3 py-3 text-right">Cards</th>
                  <th scope="col" className="px-3 py-3 text-right">MCQs</th>
                  <th scope="col" className="px-3 py-3 text-right">Arabic</th>
                  <th scope="col" className="px-3 py-3 text-right">Review notes</th>
                  <th scope="col" className="px-5 py-3">Access</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-base-content/6">
                {rows.map(({ l, covered, flags: f }) => (
                  <tr key={l.id} className="hover:bg-base-content/2">
                    <th scope="row" className="px-5 py-3 text-left font-semibold">
                      <Link to={`/lecture/${l.id}`} className="flex items-center gap-2.5 hover:text-primary">
                        <span className={`grid size-7 shrink-0 place-items-center rounded-full ${TONE[categories[l.category].tone].tile}`}>
                          <CategoryIcon category={l.category} size={13} />
                        </span>
                        {l.short}
                      </Link>
                    </th>
                    <td className="px-3 py-3 text-right tabular-nums">{l.sections.length}</td>
                    <td className="px-3 py-3 text-right tabular-nums">{l.slides?.count ?? "–"}</td>
                    <td className="px-3 py-3 text-right tabular-nums">{l.flashcards.length}</td>
                    <td className="px-3 py-3 text-right tabular-nums">{l.mcqs.length}</td>
                    <td className={`px-3 py-3 text-right tabular-nums ${covered != null && covered < l.sections.length ? "font-semibold text-warning" : ""}`}>{covered == null ? "…" : `${covered}/${l.sections.length}`}</td>
                    <td className="px-3 py-3 text-right tabular-nums">
                      {f == null ? "…" : f ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-warning">
                          <AlertTriangle size={13} aria-hidden="true" /> {f}
                        </span>
                      ) : (
                        "0"
                      )}
                    </td>
                    <td className="px-5 py-3">{PREMIUM_LECTURES.includes(l.id) ? <span className="chip chip-locked">Premium</span> : <span className="chip chip-done">Free</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-[0.78rem] text-faint">
          <Database size={12} aria-hidden="true" /> Premium access is set in src/data/plans.js.
        </p>
      </section>
    </div>
  );
}
