import { useState } from "react";
import { Monitor, Moon, Sun, Trash2 } from "lucide-react";
import { useStore } from "../lib/store.jsx";
import { Modal, Segmented } from "./ui.jsx";

export default function SettingsModal({ open, onClose }) {
  const { state, setSetting, resetProgress } = useStore();
  const [confirm, setConfirm] = useState(false);
  const s = state.settings;

  return (
    <Modal open={open} onClose={onClose} title="Settings">
      <div className="space-y-5 p-5">
        <div className="flex items-center gap-3">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-secondary text-lg font-semibold text-white">
            {(s.name || "Student").slice(0, 1).toUpperCase()}
          </span>
          <label className="flex-1">
            <span className="text-xs font-medium text-muted">Display name</span>
            <input className="input input-sm mt-1 w-full" value={s.name || ""} placeholder="Student" maxLength={30} onChange={(e) => setSetting("name", e.target.value)} />
          </label>
        </div>

        <div>
          <p className="mb-2 text-sm font-medium">Appearance</p>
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
        </div>

        <label className="block">
          <span className="mb-2 flex justify-between text-sm font-medium">
            Text size <span className="text-muted tabular-nums">{Math.round(s.fontScale * 100)}%</span>
          </span>
          <input type="range" min="0.9" max="1.2" step="0.05" value={s.fontScale} onChange={(e) => setSetting("fontScale", +e.target.value)} className="range range-primary range-xs w-full" />
          <span className="mt-1 flex justify-between text-xs text-faint">
            <span>A</span>
            <span className="text-base">A</span>
          </span>
        </label>

        <div className="rounded-xl bg-base-content/4 p-3.5">
          <p className="text-sm font-medium">Study data</p>
          <p className="mt-0.5 text-[0.8rem] text-muted">Progress, quiz answers and flashcard schedules are stored only in this browser.</p>
          {!confirm ? (
            <button type="button" className="btn btn-sm mt-3 rounded-full border-0 bg-error/10 text-error hover:bg-error/18" onClick={() => setConfirm(true)}>
              <Trash2 size={14} /> Reset progress
            </button>
          ) : (
            <div className="animate-rise mt-3 flex flex-wrap items-center gap-2">
              <span className="text-[0.8rem] font-medium text-error">This permanently erases all progress. Continue?</span>
              <button
                type="button"
                className="btn btn-error btn-sm rounded-full"
                onClick={() => {
                  resetProgress();
                  setConfirm(false);
                }}
              >
                Erase
              </button>
              <button type="button" className="btn btn-ghost btn-sm rounded-full" onClick={() => setConfirm(false)}>
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
