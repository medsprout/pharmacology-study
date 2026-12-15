import { useRef, useState } from "react";
import { Download, Minus, Monitor, Moon, Plus, Sun, Trash2, Upload } from "lucide-react";
import { overallStats, useStore } from "../lib/store.jsx";
import { downloadBackup, readBackup } from "../lib/backup.js";
import { currentPlan } from "../data/plans.js";
import { Segmented } from "../components/ui.jsx";
import { PageHeader, TextLink } from "../components/campus.jsx";

function Row({ label, hint, children, htmlFor }) {
  return (
    <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <label htmlFor={htmlFor} className="block font-semibold">
          {label}
        </label>
        {hint && <p className="mt-0.5 text-[0.82rem] text-muted">{hint}</p>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

function Stepper({ value, onChange, min, max, step = 1, label }) {
  return (
    <div className="flex items-center gap-1 rounded-full bg-base-content/5 p-1" role="group" aria-label={label}>
      <button type="button" className="grid size-8 place-items-center rounded-full transition-colors hover:bg-base-100 disabled:opacity-35" onClick={() => onChange(Math.max(min, value - step))} disabled={value <= min} aria-label={`Fewer ${label}`}>
        <Minus size={14} />
      </button>
      <output className="w-10 text-center font-bold tabular-nums" aria-live="polite">
        {value}
      </output>
      <button type="button" className="grid size-8 place-items-center rounded-full transition-colors hover:bg-base-100 disabled:opacity-35" onClick={() => onChange(Math.min(max, value + step))} disabled={value >= max} aria-label={`More ${label}`}>
        <Plus size={14} />
      </button>
    </div>
  );
}

export default function Profile() {
  const { state, setSetting, resetProgress, importData } = useStore();
  const s = state.settings;
  const stats = overallStats(state);
  const [confirm, setConfirm] = useState(false);
  const [msg, setMsg] = useState(null);
  const file = useRef(null);
  const name = s.name?.trim() || "Student";
  const plan = currentPlan();
  const setGoal = (k, v) => setSetting("goals", { ...s.goals, [k]: v });

  const onImport = async (e) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    try {
      importData(await readBackup(f));
      setMsg({ ok: true, text: "Backup restored." });
    } catch (err) {
      setMsg({ ok: false, text: err.message });
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader kicker="Account" title="Profile and settings" />

      <section className="surface animate-rise flex flex-col gap-5 p-6 sm:flex-row sm:items-center" aria-label="Profile">
        <span className="grid size-16 shrink-0 place-items-center rounded-full bg-mint text-2xl font-bold text-mint-ink">{name.slice(0, 1).toUpperCase()}</span>
        <div className="min-w-0 flex-1">
          <p className="text-[1.3rem] font-bold tracking-[-0.02em]">{name}</p>
          <p className="text-[0.88rem] text-muted">
            {s.year ? `Year ${s.year} · ` : ""}
            {plan.label} plan · {stats.studyDays} study {stats.studyDays === 1 ? "day" : "days"}
          </p>
        </div>
        <TextLink to="/plans">Plans</TextLink>
      </section>

      <section className="surface animate-rise divide-y divide-base-content/6 px-6 py-2" aria-labelledby="about-you">
        <h2 id="about-you" className="h-section pt-4 pb-2">
          About you
        </h2>
        <Row label="Display name" hint="Shown in your greeting. Stays on this device." htmlFor="name">
          <input id="name" className="input h-10 w-full rounded-full border-base-content/10 bg-base-200/60 sm:w-60" value={s.name || ""} placeholder="Student" maxLength={30} onChange={(e) => setSetting("name", e.target.value)} />
        </Row>
        <Row label="Academic year" hint="Used for your profile. Content is the same in every year." htmlFor="year">
          <select id="year" value={s.year || ""} onChange={(e) => setSetting("year", e.target.value)} className="select h-10 w-full rounded-full border-base-content/10 bg-base-200/60 sm:w-60">
            <option value="">Not set</option>
            {["1", "2", "3", "4", "5", "6"].map((y) => (
              <option key={y} value={y}>
                Year {y}
              </option>
            ))}
          </select>
        </Row>
      </section>

      <section id="goals" className="surface animate-rise divide-y divide-base-content/6 px-6 py-2" aria-labelledby="goals-h">
        <h2 id="goals-h" className="h-section pt-4 pb-2">
          Daily goals
        </h2>
        <Row label="Sections to read" hint="Counts new sections you open.">
          <Stepper label="sections" value={s.goals.sections} min={1} max={20} onChange={(v) => setGoal("sections", v)} />
        </Row>
        <Row label="Questions to answer">
          <Stepper label="questions" value={s.goals.questions} min={5} max={100} step={5} onChange={(v) => setGoal("questions", v)} />
        </Row>
        <Row label="Flashcards to review">
          <Stepper label="flashcards" value={s.goals.cards} min={5} max={200} step={5} onChange={(v) => setGoal("cards", v)} />
        </Row>
      </section>

      <section className="surface animate-rise divide-y divide-base-content/6 px-6 py-2" aria-labelledby="reading">
        <h2 id="reading" className="h-section pt-4 pb-2">
          Reading and appearance
        </h2>
        <Row label="Appearance">
          <Segmented
            label="Appearance"
            value={s.theme}
            onChange={(v) => setSetting("theme", v)}
            options={[
              { value: "light", label: "Light", icon: Sun },
              { value: "dark", label: "Dark", icon: Moon },
              { value: "system", label: "Auto", icon: Monitor },
            ]}
          />
        </Row>
        <Row label="Interface text size" hint={`${Math.round(s.fontScale * 100)}%`} htmlFor="scale">
          <input id="scale" type="range" min="0.9" max="1.2" step="0.05" value={s.fontScale} onChange={(e) => setSetting("fontScale", +e.target.value)} className="range range-primary range-xs w-full sm:w-60" />
        </Row>
        <Row label="Arabic explanations" hint="Open under every section, or only when you tap.">
          <Segmented
            label="Arabic explanations"
            value={s.showArabic ? "open" : "tap"}
            onChange={(v) => setSetting("showArabic", v === "open")}
            options={[
              { value: "tap", label: "On tap" },
              { value: "open", label: "Always open" },
            ]}
          />
        </Row>
      </section>

      <section className="surface animate-rise px-6 py-5" aria-labelledby="data">
        <h2 id="data" className="h-section">
          Your data
        </h2>
        <p className="mt-1 text-[0.86rem] text-muted">Progress, answers, flashcard schedules and your plan are stored only in this browser. Back them up to move to another device.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" className="btn btn-sm" onClick={() => downloadBackup(state)}>
            <Download size={15} aria-hidden="true" /> Export backup
          </button>
          <button type="button" className="btn btn-sm" onClick={() => file.current?.click()}>
            <Upload size={15} aria-hidden="true" /> Restore backup
          </button>
          <input ref={file} type="file" accept="application/json,.json" className="hidden" onChange={onImport} />
          {!confirm ? (
            <button type="button" className="btn btn-sm border-0 bg-error/10 text-error hover:bg-error/16 sm:ml-auto" onClick={() => setConfirm(true)}>
              <Trash2 size={15} aria-hidden="true" /> Reset progress
            </button>
          ) : (
            <span className="animate-rise flex flex-wrap items-center gap-2 sm:ml-auto">
              <span className="text-[0.82rem] font-semibold text-error">Erase all progress for good?</span>
              <button type="button" className="btn btn-error btn-sm" onClick={() => (resetProgress(), setConfirm(false), setMsg({ ok: true, text: "Progress erased." }))}>
                Erase
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setConfirm(false)}>
                Cancel
              </button>
            </span>
          )}
        </div>
        {msg && (
          <p role="status" className={`mt-3 text-[0.85rem] font-semibold ${msg.ok ? "text-success" : "text-error"}`}>
            {msg.text}
          </p>
        )}
      </section>
    </div>
  );
}
