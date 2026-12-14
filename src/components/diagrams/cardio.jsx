import { useState } from "react";
import Frame, { Pills } from "./Frame.jsx";

/* ---------------- Cardiac action potentials ---------------- */

const VENT = [
  { phase: "4", pts: [[0, -90], [40, -90]], ch: "I_K1 (inward rectifier K⁺)", text: "Resting membrane potential ≈ −90 mV, stabilised by I_K1." },
  { phase: "0", pts: [[40, -90], [46, 25]], ch: "I_Na (fast Na⁺ channels)", text: "Rapid Na⁺ influx: upstroke from −90 to about +25 mV. Corresponds to the QRS complex. Class I antiarrhythmics act here." },
  { phase: "1", pts: [[46, 25], [60, 6]], ch: "I_to (transient outward K⁺)", text: "Brief K⁺ efflux: initial repolarisation (the notch)." },
  { phase: "2", pts: [[60, 6], [110, 2], [170, -6], [205, -18]], ch: "I_Ca,L in · I_Kr / I_Ks out", text: "Plateau: L-type Ca²⁺ influx balanced by K⁺ efflux. Ca²⁺ entry triggers contraction. Corresponds to the ST segment." },
  { phase: "3", pts: [[205, -18], [230, -50], [255, -82], [275, -90]], ch: "I_Kr / I_Ks (delayed rectifier K⁺)", text: "K⁺ efflux repolarises the cell to −90 mV. Corresponds to the T wave. Prolonging this phase prolongs QT (risk of EADs)." },
  { phase: "4", pts: [[275, -90], [360, -90]], ch: "I_K1", text: "Back to rest. The QT interval approximates the whole ventricular AP duration." },
];

const SA = [
  { phase: "4", pts: [[0, -60], [60, -52], [110, -40]], ch: "I_f (HCN 'funny' Na⁺) · late I_Ca,T", text: "Slow diastolic depolarisation (pacemaker potential). Its slope sets the heart rate: sympathetic stimulation steepens it; β-blockers and vagal tone flatten it." },
  { phase: "0", pts: [[110, -40], [128, 10]], ch: "I_Ca,L (L-type Ca²⁺)", text: "Upstroke is Ca²⁺-mediated (threshold ≈ −40 mV), so it is slower than in ventricular muscle. Non-DHP CCBs slow it." },
  { phase: "3", pts: [[128, 10], [150, -20], [180, -60]], ch: "I_K (K⁺ efflux)", text: "Repolarisation back to about −60 mV. There is no phase 1 or 2 in nodal cells." },
  { phase: "4", pts: [[180, -60], [240, -52], [290, -40]], ch: "I_f · I_Ca,T", text: "The next pacemaker potential begins immediately: automaticity." },
  { phase: "0", pts: [[290, -40], [308, 10]], ch: "I_Ca,L", text: "Next upstroke." },
  { phase: "3", pts: [[308, 10], [330, -20], [360, -60]], ch: "I_K", text: "Repolarisation." },
];

export function ActionPotential() {
  const [kind, setKind] = useState("vent");
  const [sel, setSel] = useState(1);
  const segs = kind === "vent" ? VENT : SA;
  const W = 600,
    H = 240,
    pad = { l: 46, r: 12, t: 14, b: 26 };
  const x = (t) => pad.l + (t / 360) * (W - pad.l - pad.r);
  const y = (v) => pad.t + ((40 - v) / 140) * (H - pad.t - pad.b);
  const d = (pts) => "M" + pts.map(([t, v]) => `${x(t).toFixed(1)},${y(v).toFixed(1)}`).join(" L");
  const cur = segs[Math.min(sel, segs.length - 1)];

  return (
    <Frame
      title="Cardiac action potentials: tap a phase"
      controls={
        <Pills
          label="Cell type"
          value={kind}
          onChange={(k) => {
            setKind(k);
            setSel(1);
          }}
          options={[
            { value: "vent", label: "Ventricular myocyte" },
            { value: "sa", label: "SA node pacemaker" },
          ]}
        />
      }
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`${kind === "vent" ? "Ventricular" : "SA node"} action potential`}>
        {[20, 0, -40, -90].map((v) => (
          <g key={v}>
            <line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} className={v === -40 && kind === "sa" ? "stroke-warning/50" : "stroke-base-content/8"} strokeDasharray={v === -40 && kind === "sa" ? "4 4" : "0"} />
            <text x={pad.l - 6} y={y(v) + 4} textAnchor="end" className="fill-current text-[10px] opacity-55">
              {v} mV
            </text>
          </g>
        ))}
        {kind === "sa" && (
          <text x={W - pad.r} y={y(-40) - 5} textAnchor="end" className="fill-warning text-[10px] font-medium">
            threshold ≈ −40 mV
          </text>
        )}
        {segs.map((s, i) => (
          <g key={`${kind}-${i}`} className="cursor-pointer" onClick={() => setSel(i)}>
            <path d={d(s.pts)} className="fill-none stroke-transparent" strokeWidth="22" />
            <path
              d={d(s.pts)}
              className={`fill-none transition-all duration-300 ${i === sel ? "stroke-primary" : "stroke-base-content/35"}`}
              strokeWidth={i === sel ? 4.5 : 3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x={x((s.pts[0][0] + s.pts[s.pts.length - 1][0]) / 2) + (s.phase === "0" ? -12 : 0)}
              y={y(Math.max(...s.pts.map((p) => p[1]))) - 9}
              textAnchor="middle"
              className={`text-[12px] font-bold ${i === sel ? "fill-primary" : "fill-current opacity-45"}`}
            >
              {s.phase}
            </text>
          </g>
        ))}
      </svg>
      <div className="mt-2 flex flex-wrap gap-1.5" role="tablist" aria-label="Phases">
        {segs.map((s, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === sel}
            onClick={() => setSel(i)}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${i === sel ? "bg-primary text-primary-content" : "bg-base-content/6 hover:bg-base-content/10"}`}
          >
            Phase {s.phase}
          </button>
        ))}
      </div>
      <div key={`${kind}-${sel}`} className="animate-rise mt-3 rounded-xl bg-primary/6 p-3.5">
        <p className="text-sm font-semibold text-primary">
          Phase {cur.phase} · {cur.ch}
        </p>
        <p className="mt-1 text-[0.92rem] leading-relaxed">{cur.text}</p>
      </div>
    </Frame>
  );
}

/* ---------------- Nephron sites of diuretics ---------------- */

const SEGMENTS = {
  pct: { d: "M118 70 C 140 36, 160 112, 180 70 S 214 34, 232 84", label: "Proximal tubule", lx: 150, ly: 26 },
  dl: { d: "M232 84 L232 300", label: "Descending limb", lx: 192, ly: 205, vertical: true },
  loop: { d: "M232 300 C 232 336, 286 336, 286 300", label: "", lx: 0, ly: 0 },
  tal: { d: "M286 300 L286 112", label: "Thick ascending limb", lx: 300, ly: 205, vertical: true },
  dct: { d: "M286 112 C 296 58, 336 104, 356 70 S 396 48, 410 82", label: "Distal convoluted tubule", lx: 300, ly: 40 },
  cd: { d: "M410 82 L470 82 L470 344", label: "Collecting duct", lx: 482, ly: 220, vertical: true },
};

const DIURETICS = {
  loop: {
    label: "Loop",
    segs: ["tal"],
    tone: "primary",
    target: "NKCC2 (Na⁺/K⁺/2Cl⁻)",
    drugs: "Furosemide, bumetanide, torsemide, ethacrynic acid",
    effect: "Most efficacious. ↑ Na⁺, Cl⁻, K⁺, Ca²⁺, Mg²⁺ excretion. Hypokalaemic alkalosis, ototoxicity, hyperuricaemia.",
  },
  thiazide: {
    label: "Thiazide",
    segs: ["dct"],
    tone: "accent",
    target: "NCC (Na⁺/Cl⁻)",
    drugs: "Hydrochlorothiazide, chlorthalidone, indapamide, metolazone",
    effect: "↑ Ca²⁺ reabsorption (useful for hypercalciuric stones). Hyponatraemia, hypokalaemia, hyperglycaemia, hyperuricaemia.",
  },
  ksparing: {
    label: "K⁺-sparing",
    segs: ["cd"],
    tone: "success",
    target: "Mineralocorticoid receptor (MRAs) or ENaC",
    drugs: "Spironolactone, eplerenone · amiloride, triamterene",
    effect: "Weak natriuresis, K⁺ retained. Hyperkalaemia (especially with ACEi/ARB); gynaecomastia with spironolactone.",
  },
  cai: {
    label: "CA inhibitor",
    segs: ["pct"],
    tone: "secondary",
    target: "Carbonic anhydrase",
    drugs: "Acetazolamide",
    effect: "↑ Urinary Na⁺ and water. Used for open-angle glaucoma and raised ICP.",
  },
  osmotic: {
    label: "Osmotic",
    segs: ["pct", "dl"],
    tone: "warning",
    target: "Osmotic retention of water in the lumen",
    drugs: "Mannitol, urea",
    effect: "Used for raised intracranial pressure.",
  },
};
const STROKE = { primary: "stroke-primary", accent: "stroke-accent", success: "stroke-success", secondary: "stroke-secondary", warning: "stroke-warning" };
const TEXT = { primary: "text-primary", accent: "text-accent", success: "text-success", secondary: "text-secondary", warning: "text-warning" };

export function Nephron() {
  const [cls, setCls] = useState("loop");
  const c = DIURETICS[cls];
  return (
    <Frame
      title="Where diuretics act along the nephron"
      controls={<Pills label="Diuretic class" value={cls} onChange={setCls} options={Object.entries(DIURETICS).map(([value, o]) => ({ value, label: o.label }))} />}
    >
      <div className="grid items-center gap-4 md:grid-cols-[1.25fr_1fr]">
        <svg viewBox="0 0 560 360" className="w-full" role="img" aria-label={`Nephron diagram highlighting the ${c.segs.join(" and ")} for ${c.label} diuretics`}>
          <rect x="0" y="0" width="560" height="170" className="fill-base-content/3" rx="12" />
          <rect x="0" y="170" width="560" height="190" className="fill-primary/5" rx="12" />
          <text x="12" y="160" className="fill-current text-[11px] font-semibold opacity-45">CORTEX</text>
          <text x="12" y="188" className="fill-current text-[11px] font-semibold opacity-45">MEDULLA</text>
          <circle cx="90" cy="70" r="30" className="fill-error/10 stroke-error/40" strokeWidth="1.5" />
          <path d="M74 60 q8 -12 16 0 t16 0 M72 76 q8 12 18 0 t16 0" className="fill-none stroke-error/60" strokeWidth="2" />
          <text x="90" y="122" textAnchor="middle" className="fill-current text-[11px] opacity-60">Glomerulus</text>
          {Object.entries(SEGMENTS).map(([k, s]) => (
            <path key={k} d={s.d} className="fill-none stroke-base-content/15" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
          ))}
          {c.segs.map((k) => (
            <path key={`${cls}-${k}`} d={SEGMENTS[k].d} className={`animate-fade fill-none ${STROKE[c.tone]}`} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
          ))}
          {Object.entries(SEGMENTS).map(([k, s]) =>
            s.label ? (
              <text
                key={k}
                x={s.lx}
                y={s.ly}
                textAnchor={s.vertical && k === "dl" ? "end" : "start"}
                className={`text-[11.5px] font-semibold transition-opacity ${c.segs.includes(k) ? "fill-current opacity-100" : "fill-current opacity-45"}`}
              >
                {s.label}
              </text>
            ) : null,
          )}
          <path d="M470 344 l-6 -10 h12 z" className="fill-base-content/30" />
          <text x="470" y="356" textAnchor="middle" className="fill-current text-[10px] opacity-50">urine</text>
        </svg>
        <div key={cls} className="animate-rise space-y-2.5">
          <p className={`text-lg font-semibold ${TEXT[c.tone]}`}>{c.label} diuretics</p>
          <dl className="space-y-2 text-[0.92rem]">
            <div>
              <dt className="text-xs font-semibold tracking-wide text-muted uppercase">Target</dt>
              <dd>{c.target}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-wide text-muted uppercase">Drugs</dt>
              <dd>{c.drugs}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-wide text-muted uppercase">Key points</dt>
              <dd className="leading-relaxed">{c.effect}</dd>
            </div>
          </dl>
        </div>
      </div>
    </Frame>
  );
}

/* ---------------- Ejection fraction ---------------- */

export function EfClasses() {
  const [edv, setEdv] = useState(120);
  const [esv, setEsv] = useState(48);
  const e = Math.min(esv, edv - 5);
  const sv = edv - e;
  const ef = Math.round((sv / edv) * 100);
  const cls =
    ef <= 40
      ? { label: "HFrEF range (≤ 40%)", cls: "text-error" }
      : ef < 50
        ? { label: "HFmrEF range (41-49%)", cls: "text-warning" }
        : ef <= 70
          ? { label: "Preserved (≥ 50%): normal is 55-70%. With HF symptoms and raised filling pressures this is HFpEF.", cls: "text-success" }
          : { label: "Above the usual normal range (> 70%)", cls: "text-info" };
  const scale = Math.sqrt(e / edv);

  return (
    <Frame title="Ejection fraction calculator" caption="EF = SV ÷ EDV × 100%, where SV = EDV − ESV. Example from the lecture: 72 ÷ 120 × 100 = 60%. A normal EF does not exclude heart failure.">
      <div className="grid items-center gap-5 sm:grid-cols-[150px_1fr]">
        <div className="mx-auto grid size-[150px] place-items-center">
          <svg viewBox="0 0 150 150" className="size-full" aria-hidden="true">
            <ellipse cx="75" cy="75" rx={40 + edv / 6} ry={30 + edv / 9} className="fill-error/10 stroke-error/40" strokeWidth="2" />
            <ellipse
              cx="75"
              cy="75"
              rx={40 + edv / 6}
              ry={30 + edv / 9}
              className="fill-error/25"
              style={{ transformOrigin: "75px 75px", animation: "beat 1s var(--ease-spring) infinite alternate", "--s": scale }}
            />
          </svg>
          <style>{`@keyframes beat { from { transform: scale(1) } to { transform: scale(var(--s)) } }`}</style>
        </div>
        <div className="space-y-3">
          <label className="block">
            <span className="flex justify-between text-sm">
              <span>End-diastolic volume (EDV)</span>
              <span className="font-semibold tabular-nums">{edv} mL</span>
            </span>
            <input type="range" min="70" max="260" value={edv} onChange={(ev) => setEdv(+ev.target.value)} className="range range-primary range-xs w-full" />
          </label>
          <label className="block">
            <span className="flex justify-between text-sm">
              <span>End-systolic volume (ESV)</span>
              <span className="font-semibold tabular-nums">{e} mL</span>
            </span>
            <input type="range" min="15" max="240" value={esv} onChange={(ev) => setEsv(+ev.target.value)} className="range range-secondary range-xs w-full" />
          </label>
          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
            <p>
              <span className="text-sm text-muted">SV </span>
              <span className="text-lg font-semibold tabular-nums">{sv} mL</span>
            </p>
            <p>
              <span className="text-sm text-muted">EF </span>
              <span className="text-3xl font-semibold tracking-tight tabular-nums">{ef}%</span>
            </p>
          </div>
          <p className={`text-sm font-semibold ${cls.cls}`} aria-live="polite">
            {cls.label}
          </p>
        </div>
      </div>
    </Frame>
  );
}

/* ---------------- RAAS & natriuretic peptides ---------------- */

const RAAS_DRUGS = {
  none: { label: "No drug", ace: false, at1: false, nep: false },
  acei: { label: "ACE inhibitor", ace: true, at1: false, nep: false },
  arb: { label: "ARB", ace: false, at1: true, nep: false },
  arni: { label: "ARNI", ace: false, at1: true, nep: true },
};

function Step({ children, tone = "base", dim }) {
  const cls = {
    base: "bg-base-content/5 ring-base-content/10",
    bad: "bg-error/10 ring-error/25 text-error",
    good: "bg-success/12 ring-success/25 text-success",
  }[tone];
  return <div className={`rounded-xl px-3 py-2 text-center text-[0.8rem] font-medium ring-1 ring-inset transition-opacity duration-300 ${cls} ${dim ? "opacity-35" : ""}`}>{children}</div>;
}
function Arrow({ enzyme, blocked, by }) {
  return (
    <div className="flex flex-col items-center py-0.5 text-[0.72rem]">
      <span className="text-faint" aria-hidden="true">
        ↓
      </span>
      {enzyme && (
        <span className={`rounded-full px-2 py-0.5 font-semibold ${blocked ? "bg-error/15 text-error" : "bg-warning/12 text-warning"}`}>
          {enzyme}
          {blocked && <span className="ml-1">✕ {by}</span>}
        </span>
      )}
      <span className="text-faint" aria-hidden="true">
        ↓
      </span>
    </div>
  );
}

export function Raas() {
  const [drug, setDrug] = useState("none");
  const d = RAAS_DRUGS[drug];
  const angBlocked = d.ace || d.at1;
  const by = { acei: "enalapril", arb: "valsartan", arni: "sacubitril/valsartan" }[drug];
  return (
    <Frame
      title="RAAS, bradykinin and natriuretic peptides"
      controls={<Pills label="Drug" value={drug} onChange={setDrug} options={Object.entries(RAAS_DRUGS).map(([value, o]) => ({ value, label: o.label }))} />}
      caption={
        {
          none: "Angiotensin II acting on AT₁ receptors causes vasoconstriction, aldosterone release, Na⁺/water retention and cardiac remodelling.",
          acei: "ACE inhibitors stop Ang I → Ang II conversion. ACE (kininase II) also degrades bradykinin, so bradykinin accumulates: dry cough and angioedema.",
          arb: "ARBs block Ang II at AT₁ receptors; bradykinin breakdown is unaffected, so less cough.",
          arni: "Sacubitril inhibits neprilysin → ↑ natriuretic peptides (vasodilation, natriuresis, ↓ remodelling); valsartan blocks AT₁. Never combine with an ACEi: 36-hour washout (angioedema).",
        }[drug]
      }
    >
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="flex flex-col items-stretch">
          <p className="mb-2 text-center text-xs font-semibold tracking-wide text-muted uppercase">Angiotensin</p>
          <Step>Angiotensinogen</Step>
          <Arrow enzyme="Renin" />
          <Step>Angiotensin I</Step>
          <Arrow enzyme="ACE" blocked={d.ace} by={d.ace ? by : ""} />
          <Step dim={d.ace}>Angiotensin II</Step>
          <Arrow enzyme="AT₁ receptor" blocked={d.at1} by={d.at1 ? "valsartan" : ""} />
          <Step tone="bad" dim={angBlocked}>
            Vasoconstriction · aldosterone · Na⁺/H₂O retention · remodelling
          </Step>
        </div>
        <div className="flex flex-col items-stretch">
          <p className="mb-2 text-center text-xs font-semibold tracking-wide text-muted uppercase">Bradykinin</p>
          <Step tone={d.ace ? "bad" : "base"}>Bradykinin {d.ace && "↑↑"}</Step>
          <Arrow enzyme="ACE (kininase II)" blocked={d.ace} by={d.ace ? "ACEi" : ""} />
          <Step dim={d.ace}>Inactive peptides</Step>
          {d.ace && <p className="animate-rise mt-2 text-center text-[0.8rem] font-medium text-error">Cough, angioedema</p>}
        </div>
        <div className="flex flex-col items-stretch">
          <p className="mb-2 text-center text-xs font-semibold tracking-wide text-muted uppercase">Natriuretic peptides</p>
          <Step tone="good">ANP · BNP · CNP {d.nep && "↑↑"}</Step>
          <Arrow enzyme="Neprilysin" blocked={d.nep} by={d.nep ? "sacubitril" : ""} />
          <Step dim={d.nep}>Inactive fragments</Step>
          {d.nep && <p className="animate-rise mt-2 text-center text-[0.8rem] font-medium text-success">Vasodilation, natriuresis, ↓ remodelling</p>}
        </div>
      </div>
    </Frame>
  );
}

/* ---------------- Iron deficit calculator ---------------- */

export function IronCalculator() {
  const [w, setW] = useState(70);
  const [hb, setHb] = useState(9);
  const [stores, setStores] = useState(1000);
  const deficit = Math.max(0, w * 2.3 * (15 - hb));
  const total = Math.round(deficit + stores);
  return (
    <Frame
      title="Parenteral iron requirement"
      caption="Teaching calculator for the lecture formula. Always confirm real doses against current prescribing information and local protocols."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-3">
          <label className="block">
            <span className="text-sm text-muted">Body weight (kg)</span>
            <input type="number" min="3" max="250" value={w} onChange={(e) => setW(Math.max(0, +e.target.value))} className="input input-sm mt-1 w-full" />
          </label>
          <label className="block">
            <span className="text-sm text-muted">Patient Hb (g/dL)</span>
            <input type="number" step="0.1" min="2" max="20" value={hb} onChange={(e) => setHb(+e.target.value)} className="input input-sm mt-1 w-full" />
          </label>
          <div>
            <span className="text-sm text-muted">Iron for stores</span>
            <div className="mt-1">
              <Pills label="Iron for stores" value={stores} onChange={setStores} options={[{ value: 500, label: "500 mg" }, { value: 1000, label: "1000 mg" }]} />
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center rounded-xl bg-accent/8 p-4">
          <p className="font-mono text-[0.8rem] text-muted">
            {w} × 2.3 × (15 − {hb}) + {stores}
          </p>
          <p className="mt-1 text-sm text-muted">
            Hb deficit iron: <span className="font-semibold text-base-content tabular-nums">{Math.round(deficit)} mg</span>
          </p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-accent tabular-nums" aria-live="polite">
            {total.toLocaleString()} mg
          </p>
          <p className="text-sm text-muted">total elemental iron</p>
          <p className="mt-2 text-[0.8rem] text-muted">
            As iron dextran (50 mg/mL): ≈ <span className="font-semibold tabular-nums">{(total / 50).toFixed(1)} mL</span>
          </p>
        </div>
      </div>
    </Frame>
  );
}
