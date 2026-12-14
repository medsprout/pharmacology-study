import { useMemo, useState } from "react";
import { rhythms } from "../../data/lectures/arrhythmias.js";
import Frame from "./Frame.jsx";

/*
 * Illustrative ECG generator: each rhythm is a list of Gaussian waves
 * (P, Q, R, S, T) placed on a 6-second timeline, plus an optional
 * baseline function for flutter / fibrillation. Teaching strips only.
 */

const DUR = 6; // seconds
const PX = 150; // px per second: one small square (0.04 s) = 6 px
const SQ = PX * 0.04;

function rand(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const g = (t, c, a, w) => a * Math.exp(-((t - c) ** 2) / (2 * w * w));

function beat(waves, tQrs, { pr = 0.16, p = true, pAmp = 0.12, wide = false, tAmp = 0.28 } = {}) {
  if (p) waves.push([tQrs - pr, pAmp, 0.028]);
  if (wide) {
    waves.push([tQrs, 1.05, 0.045], [tQrs + 0.09, -0.35, 0.04], [tQrs + 0.32, -0.32, 0.07]);
  } else {
    waves.push([tQrs - 0.025, -0.1, 0.009], [tQrs, 1, 0.011], [tQrs + 0.028, -0.24, 0.011], [tQrs + 0.27, tAmp, 0.05]);
  }
}

const GEN = {
  nsr() {
    const w = [];
    for (let t = 0.3; t < DUR; t += 0.8) beat(w, t);
    return { waves: w, rate: "75 bpm" };
  },
  brady() {
    const w = [];
    for (let t = 0.5; t < DUR; t += 1.4) beat(w, t);
    return { waves: w, rate: "≈ 43 bpm" };
  },
  avb1() {
    const w = [];
    for (let t = 0.45; t < DUR; t += 0.85) beat(w, t, { pr: 0.3 });
    return { waves: w, rate: "≈ 70 bpm · PR 300 ms" };
  },
  mobitz1() {
    const w = [];
    const prs = [0.16, 0.25, 0.32, null];
    let i = 0;
    for (let tp = 0.15; tp < DUR; tp += 0.75, i++) {
      const pr = prs[i % 4];
      if (pr === null) w.push([tp, 0.12, 0.028]);
      else beat(w, tp + pr, { pr });
    }
    return { waves: w, rate: "PR lengthens, then a dropped beat" };
  },
  mobitz2() {
    const w = [];
    let i = 0;
    for (let tp = 0.15; tp < DUR; tp += 0.75, i++) {
      if (i % 3 === 2) w.push([tp, 0.12, 0.028]);
      else beat(w, tp + 0.16);
    }
    return { waves: w, rate: "Constant PR · sudden dropped QRS" };
  },
  avb3() {
    const w = [];
    for (let tp = 0.1; tp < DUR; tp += 0.68) w.push([tp, 0.12, 0.028]);
    for (let t = 0.7; t < DUR; t += 1.65) beat(w, t, { p: false, wide: true });
    return { waves: w, rate: "Atria ≈ 88 · ventricles ≈ 36 bpm (dissociated)" };
  },
  stach() {
    const w = [];
    for (let t = 0.25; t < DUR; t += 0.5) beat(w, t, { pr: 0.13, tAmp: 0.24 });
    return { waves: w, rate: "120 bpm" };
  },
  mat() {
    const w = [];
    const r = rand(11);
    let t = 0.3;
    while (t < DUR) {
      const shape = Math.floor(r() * 3);
      beat(w, t, { pr: 0.11 + r() * 0.08, pAmp: [0.14, -0.09, 0.2][shape] });
      if (shape === 2) w.push([t - 0.12, -0.06, 0.012]);
      t += 0.42 + r() * 0.26;
    }
    return { waves: w, rate: "≈ 110-140 bpm · irregular · ≥ 3 P-wave shapes" };
  },
  avrt() {
    const w = [];
    for (let t = 0.2; t < DUR; t += 0.33) {
      beat(w, t, { p: false, tAmp: 0.2 });
      w.push([t + 0.12, -0.08, 0.02]);
    }
    return { waves: w, rate: "≈ 180 bpm · regular narrow QRS" };
  },
  flutter() {
    const w = [];
    for (let t = 0.3; t < DUR; t += 0.4) beat(w, t, { p: false, tAmp: 0.05 });
    const base = (t) => {
      const ph = (t % 0.2) / 0.2;
      return ph < 0.75 ? 0.12 - (ph / 0.75) * 0.3 : -0.18 + ((ph - 0.75) / 0.25) * 0.3;
    };
    return { waves: w, base, rate: "Atria ≈ 300 · ventricles ≈ 150 bpm (2:1)" };
  },
  af() {
    const w = [];
    const r = rand(5);
    let t = 0.25;
    while (t < DUR) {
      beat(w, t, { p: false, tAmp: 0.18 });
      t += 0.38 + r() * 0.6;
    }
    const base = (t) => 0.045 * Math.sin(2 * Math.PI * 6.3 * t) + 0.035 * Math.sin(2 * Math.PI * 8.9 * t + 1) + 0.025 * Math.sin(2 * Math.PI * 11.7 * t + 2);
    return { waves: w, base, rate: "Irregularly irregular · no P waves" };
  },
  mvt() {
    const base = (t) => 0.95 * Math.sin(2 * Math.PI * 3 * t) + 0.18 * Math.sin(2 * Math.PI * 6 * t + 0.6);
    return { waves: [], base, rate: "≈ 180 bpm · wide, uniform complexes" };
  },
  pvt() {
    const base = (t) => (0.25 + 0.85 * Math.abs(Math.sin((Math.PI * t) / 1.6))) * Math.sin(2 * Math.PI * 4 * t);
    return { waves: [], base, rate: "≈ 240 bpm · changing amplitude and axis" };
  },
  vf() {
    const base = (t) =>
      0.38 * Math.sin(2 * Math.PI * 5.1 * t) + 0.26 * Math.sin(2 * Math.PI * 7.3 * t + 1.3) + 0.2 * Math.sin(2 * Math.PI * 3.7 * t + 0.4) + 0.12 * Math.sin(2 * Math.PI * 11.1 * t + 2.2);
    return { waves: [], base, rate: "No organised rate" };
  },
};

const GROUPS = [
  { title: "Reference", ids: ["nsr"] },
  { title: "Bradyarrhythmias & conduction", ids: ["brady", "avb1", "mobitz1", "mobitz2", "avb3"] },
  { title: "Supraventricular", ids: ["stach", "mat", "avrt", "flutter", "af"] },
  { title: "Ventricular", ids: ["mvt", "pvt", "vf"] },
];

// Vertical calibration as on ECG paper: 1 mV = 10 small squares.
const H = SQ * 27;
const MID = SQ * 16;
const AMP = SQ * 10;

function trace(id) {
  const { waves, base, rate } = GEN[id]();
  const pts = [];
  for (let px = 0; px <= DUR * PX; px += 1) {
    const t = px / PX;
    let v = base ? base(t) : 0;
    for (const [c, a, w] of waves) if (Math.abs(t - c) < w * 5) v += g(t, c, a, w);
    pts.push(`${px},${(MID - v * AMP).toFixed(1)}`);
  }
  return { d: "M" + pts.join(" L"), rate };
}

export function EcgAtlas() {
  const [id, setId] = useState("nsr");
  const r = rhythms.find((x) => x.id === id);
  const { d, rate } = useMemo(() => trace(id), [id]);

  return (
    <Frame title="Rhythm atlas" caption="Strips are generated illustrations on standard ECG paper (small square 0.04 s, large square 0.2 s, 1 mV = 10 small squares) to show the defining pattern of each rhythm. They are not recordings.">
      <div className="space-y-3">
        {GROUPS.map((gr) => (
          <div key={gr.title}>
            <p className="mb-1.5 text-[0.7rem] font-semibold tracking-wide text-muted uppercase">{gr.title}</p>
            <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={gr.title}>
              {gr.ids.map((rid) => {
                const on = rid === id;
                return (
                  <button
                    key={rid}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => setId(rid)}
                    className={`rounded-full px-3 py-1 text-[0.8rem] font-medium transition-all duration-200 ${
                      on ? "bg-primary text-primary-content shadow-sm" : "bg-base-content/6 text-base-content/75 hover:bg-base-content/10"
                    }`}
                  >
                    {rhythms.find((x) => x.id === rid).name}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 overflow-x-auto rounded-xl bg-base-100 ring-1 ring-error/15">
        <svg viewBox={`0 0 ${DUR * PX} ${H}`} className="block h-auto w-full min-w-[620px]" role="img" aria-label={`Illustrative ECG strip: ${r.name}. ${r.ecg}`}>
          <defs>
            <pattern id="ecg-small" width={SQ} height={SQ} patternUnits="userSpaceOnUse">
              <path d={`M${SQ} 0 L0 0 0 ${SQ}`} className="fill-none stroke-error/12" strokeWidth="0.5" />
            </pattern>
            <pattern id="ecg-big" width={SQ * 5} height={SQ * 5} patternUnits="userSpaceOnUse">
              <rect width={SQ * 5} height={SQ * 5} fill="url(#ecg-small)" />
              <path d={`M${SQ * 5} 0 L0 0 0 ${SQ * 5}`} className="fill-none stroke-error/25" strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width={DUR * PX} height={H} fill="url(#ecg-big)" />
          <path key={id} d={d} pathLength="1" className="ecg-trace fill-none stroke-base-content" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      </div>
      <style>{`
        .ecg-trace { stroke-dasharray: 1; stroke-dashoffset: 0; animation: ecg-draw 4.5s linear infinite; }
        @keyframes ecg-draw { 0% { stroke-dashoffset: 1 } 80% { stroke-dashoffset: 0 } 100% { stroke-dashoffset: 0 } }
      `}</style>

      <div key={id} className="animate-rise mt-4 grid gap-3 sm:grid-cols-2">
        <div className="sm:col-span-2 flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="text-lg font-semibold tracking-tight">{r.name}</h4>
          <span className="rounded-full bg-base-content/6 px-2.5 py-0.5 text-xs font-medium tabular-nums">{rate}</span>
        </div>
        <div className="rounded-xl bg-primary/6 p-3">
          <p className="text-xs font-semibold tracking-wide text-primary uppercase">Mechanism</p>
          <p className="mt-1 text-[0.92rem] leading-relaxed">{r.mechanism}</p>
        </div>
        <div className="rounded-xl bg-secondary/6 p-3">
          <p className="text-xs font-semibold tracking-wide text-secondary uppercase">ECG features</p>
          <p className="mt-1 text-[0.92rem] leading-relaxed">{r.ecg}</p>
        </div>
        {r.note && (
          <div className={`sm:col-span-2 rounded-xl p-3 ${id === "vf" ? "bg-error/10" : "bg-warning/8"}`}>
            <p className={`text-xs font-semibold tracking-wide uppercase ${id === "vf" ? "text-error" : "text-warning"}`}>Clinical / drug note</p>
            <p className="mt-1 text-[0.92rem] leading-relaxed">{r.note}</p>
          </div>
        )}
      </div>
    </Frame>
  );
}
