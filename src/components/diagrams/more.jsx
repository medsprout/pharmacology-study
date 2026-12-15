import { useMemo, useState } from "react";
import Frame, { Pills, Toggle } from "./Frame.jsx";

/* Interactive figures for Anesthesia, the anxiolytics and Alzheimer's lectures, and Hematology.
   Every label and caption restates the lecture; nothing here adds facts the slides don't teach.
   Drawings use narrow viewBoxes (≈ 300-400 units) so labels stay legible on a phone. */

function rng(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function Status({ tone = "muted", children }) {
  const cls = {
    success: "bg-success/12 text-success",
    warning: "bg-warning/15 text-warning-content",
    error: "bg-error/12 text-error",
    info: "bg-info/12 text-info",
    muted: "bg-base-content/6 text-base-content/70",
  }[tone];
  return <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[0.75rem] font-semibold ${cls}`}>{children}</span>;
}

function Steps({ value, onChange, steps, label, tone = "primary" }) {
  return (
    <label className="block">
      <span className="sr-only">{label}</span>
      <input
        type="range"
        min="0"
        max={steps.length - 1}
        step="1"
        value={value}
        onChange={(e) => onChange(+e.target.value)}
        className={`range range-sm w-full ${tone === "error" ? "range-error" : "range-primary"}`}
        aria-valuetext={steps[value]}
      />
      <span className="mt-1.5 grid text-[0.7rem] leading-tight text-faint" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }} aria-hidden="true">
        {steps.map((s, i) => (
          <span key={s} className={`${i === 0 ? "text-left" : i === steps.length - 1 ? "text-right" : "text-center"} ${i === value ? "font-semibold text-base-content" : i === 0 || i === steps.length - 1 ? "" : "invisible sm:visible"}`}>
            {s}
          </span>
        ))}
      </span>
    </label>
  );
}

/* ---------------- Anesthetics I: depth of anaesthesia (Guedel) ---------------- */

const STAGES = [
  { n: "I", name: "Analgesia", tone: "info", text: "Analgesia develops, followed by amnesia." },
  { n: "II", name: "Excitement", tone: "warning", text: "Agitation or confusion, irregular respiration and heart rate, nausea, vomiting, involuntary movement." },
  { n: "III", name: "Surgical anaesthesia", tone: "success", text: "Regular respiration, progressive depression of reflexes and muscle tone; the desired plane." },
  { n: "IV", name: "Medullary depression", tone: "error", text: "Profound overdose with severe respiratory and cardiovascular depression; potentially fatal without immediate intervention." },
];

function breathPath(stage) {
  const r = rng(stage * 31 + 5);
  let phase = 0;
  let amp = 14;
  let freq = 0.05;
  let d = "";
  for (let x = 0; x <= 400; x += 3) {
    if (stage === 1 && x % 45 === 0) {
      amp = 6 + r() * 20;
      freq = 0.035 + r() * 0.08;
    }
    if (stage === 0) [amp, freq] = [15, 0.05];
    if (stage === 2) [amp, freq] = [12, 0.045];
    if (stage === 3) [amp, freq] = [2.5, 0.022];
    phase += freq * 3;
    const y = 36 - amp * Math.sin(phase);
    d += `${x ? "L" : "M"}${x} ${y.toFixed(1)} `;
  }
  return d;
}

export function AnaesthesiaDepth() {
  const [i, setI] = useState(0);
  const s = STAGES[i];
  const path = useMemo(() => breathPath(i), [i]);
  const stroke = { info: "stroke-info", warning: "stroke-warning", success: "stroke-success", error: "stroke-error" }[s.tone];
  return (
    <Frame
      title="Stages of anaesthesia: deepening CNS depression"
      caption="Guedel's historical classification. Stage III is the plane wanted for surgery; stage IV is a profound overdose."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-[1.05rem] font-semibold tracking-tight">
            Stage {s.n} · {s.name}
          </p>
          {i === 2 && <Status tone="success">Desired plane</Status>}
          {i === 3 && <Status tone="error">Overdose</Status>}
        </div>
        <div className="rounded-lg bg-base-content/4 px-2 py-1">
          <p className="px-1 pt-1 text-[0.7rem] font-medium tracking-wide text-faint uppercase">Respiration</p>
          <svg viewBox="0 0 400 72" className="w-full" role="img" aria-label={`Respiration trace, stage ${s.n}: ${i === 1 ? "irregular" : i === 2 ? "regular" : i === 3 ? "severely depressed" : "breathing"}`}>
            <line x1="0" x2="400" y1="36" y2="36" className="stroke-base-content/10" strokeDasharray="3 4" />
            <path key={i} d={path} fill="none" className={`${stroke} animate-fade`} strokeWidth="2.2" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="min-h-[3em] text-[0.92rem] leading-relaxed" aria-live="polite">
          {s.text}
        </p>
        <Steps label="Depth of anaesthesia" value={i} onChange={setI} steps={STAGES.map((x) => `${x.n} ${x.name.split(" ")[0]}`)} tone={i === 3 ? "error" : "primary"} />
      </div>
    </Frame>
  );
}

/* ---------------- Anesthetics II: which fibres block first ---------------- */

const FIBRES = [
  { id: "C", size: "Very small", myelin: false, fn: "Slow pain", sens: "High", at: 1, w: 3 },
  { id: "Aδ", size: "Small", myelin: true, fn: "Fast pain, temperature", sens: "High", at: 1, w: 5 },
  { id: "Aβ", size: "Large", myelin: true, fn: "Touch, pressure", sens: "Intermediate", at: 2, w: 8 },
  { id: "Aα", size: "Very large", myelin: true, fn: "Motor function", sens: "Relatively low", at: 3, w: 11 },
];
const SPREAD = ["Before the block", "Block starts", "Block deepens", "Full block"];

function Fibre({ f, blocked, row }) {
  const h = 34;
  const cy = h / 2;
  return (
    <svg viewBox={`0 0 400 ${h}`} className="w-full" aria-hidden="true">
      <rect x="168" y="0" width="64" height={h} rx="6" className="fill-primary/10" />
      {f.myelin ? (
        <>
          <line x1="4" x2="396" y1={cy} y2={cy} className="stroke-base-content/45" strokeWidth={Math.max(1.5, f.w / 3)} />
          {Array.from({ length: 10 }, (_, k) => (
            <rect key={k} x={6 + k * 39.5} y={cy - f.w / 2 - 2} width="33" height={f.w + 4} rx={(f.w + 4) / 2} className="fill-warning/25 stroke-warning/55" strokeWidth="1" />
          ))}
        </>
      ) : (
        <line x1="4" x2="396" y1={cy} y2={cy} className="stroke-base-content/45" strokeWidth={f.w} strokeLinecap="round" />
      )}
      <circle
        key={`${blocked}`}
        cx="10"
        cy={cy}
        r={Math.max(3.5, f.w / 2 + 1.5)}
        className={`fig-travel ${blocked ? "fill-base-content/40" : "fill-primary"}`}
        style={{ "--d": blocked ? "155px" : "380px", animationDelay: `${row * 0.25}s` }}
      />
      {blocked && <path d={`M192 ${cy - 7} L208 ${cy + 7} M208 ${cy - 7} L192 ${cy + 7}`} className="animate-pop stroke-error" strokeWidth="2.6" strokeLinecap="round" />}
    </svg>
  );
}

export function FibreBlock() {
  const [step, setStep] = useState(0);
  return (
    <Frame
      title="Nerve fibres: which block first"
      caption="Small pain and temperature fibres are blocked first; motor function is blocked last. The shaded band is where the local anaesthetic acts."
    >
      <div className="space-y-3.5">
        <ul className="space-y-3">
          {FIBRES.map((f, row) => {
            const blocked = step >= f.at;
            return (
              <li key={f.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 text-[0.85rem]">
                  <span className="min-w-0">
                    <span className="font-semibold">{f.id}</span>
                    <span className="text-muted">
                      {" "}
                      · {f.size}, {f.myelin ? "myelinated" : "unmyelinated"}
                    </span>
                  </span>
                  <span className={`text-[0.8rem] ${blocked ? "text-error line-through decoration-1" : "text-base-content/80"}`}>{f.fn}</span>
                </div>
                <Fibre f={f} blocked={blocked} row={row} />
              </li>
            );
          })}
        </ul>
        <p className="text-[0.88rem] font-medium" aria-live="polite">
          {step === 0
            ? "Impulses conduct along every fibre."
            : `Blocked: ${FIBRES.filter((f) => step >= f.at)
                .map((f) => `${f.id} (${f.sens.toLowerCase()} sensitivity)`)
                .join(", ")}.`}
        </p>
        <Steps label="Spread of the local anaesthetic block" value={step} onChange={setStep} steps={SPREAD} />
      </div>
    </Frame>
  );
}

/* ---------------- Anesthetics II: pH, the charged form and epinephrine ---------------- */

const TISSUE = {
  normal: { label: "Normal · pH 7.4", b: 4, bh: 6, cross: 2, blocked: 3, tone: "success", verdict: "Na⁺ channels blocked: conduction stops", text: "Normal tissue (pH 7.4): standard absorption and penetration." },
  inflamed: { label: "Inflamed · pH 6.4", b: 1, bh: 9, cross: 1, blocked: 1, tone: "error", verdict: "Few channels blocked: the block is weak", text: "Inflamed tissue (pH 6.4): low pH favours the charged (ionised) form, which cannot cross membranes, so the anaesthetic is less effective." },
  bicarb: { label: "+ Bicarbonate · pH 8.4", b: 7, bh: 3, cross: 4, blocked: 3, tone: "success", verdict: "More drug crosses: better penetration", text: "Bicarbonate added (pH 8.4): NaHCO₃ keeps the drug non-ionised, so it is more lipid-soluble and penetrates better." },
};

function Mol({ x, y, charged, r = 9, faded }) {
  return (
    <g opacity={faded ? 0.45 : 1}>
      <circle cx={x} cy={y} r={r} className={charged ? "fill-secondary/25 stroke-secondary" : "fill-base-100 stroke-primary"} strokeWidth="1.4" />
      <text x={x} y={y + 3.2} textAnchor="middle" className="fill-current text-[8.5px] font-semibold">
        {charged ? "BH⁺" : "B"}
      </text>
    </g>
  );
}

export function LocalAnaesthetic() {
  const [tissue, setTissue] = useState("normal");
  const [epi, setEpi] = useState(false);
  const t = TISSUE[tissue];
  const outside = useMemo(() => {
    const r = rng(tissue.length * 97 + 3);
    const spots = [];
    for (let k = 0; k < t.b + t.bh; k++) spots.push({ x: 26 + ((k * 37 + r() * 14) % 350), y: 70 + r() * 36, charged: k >= t.b });
    return spots;
  }, [tissue, t.b, t.bh]);
  const channels = [120, 205, 290];

  return (
    <Frame
      title="Local anaesthetic: from tissue to the Na⁺ channel"
      controls={
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <Pills label="Tissue" value={tissue} onChange={setTissue} options={Object.entries(TISSUE).map(([value, o]) => ({ value, label: o.label }))} />
          <Toggle checked={epi} onChange={setEpi} label="Add epinephrine" tone="error" />
        </div>
      }
      caption={
        <>
          {t.text}
          {epi && (
            <>
              {" "}
              Epinephrine (a vasoconstrictor) reduces local blood flow and systemic absorption, decreases systemic toxicity and prolongs the duration of action.{" "}
              <strong className="font-semibold text-error">Use cautiously in end-artery areas (fingers, toes): risk of ischaemia and necrosis.</strong>
            </>
          )}
        </>
      }
    >
      <svg viewBox="0 0 400 300" className="mx-auto w-full max-w-xl" role="img" aria-label={`${t.label}${epi ? " with epinephrine" : ""}. ${t.verdict}.`}>
        {/* blood vessel */}
        <rect x="8" y={epi ? 14 : 6} width="384" height={epi ? 12 : 28} rx={epi ? 6 : 14} className="fill-error/12 stroke-error/40 transition-all duration-500" strokeWidth="1.2" />
        <text x="18" y={epi ? 23.5 : 24} className="fill-current text-[10px] font-semibold opacity-70">
          {epi ? "Blood vessel: constricted" : "Blood vessel"}
        </text>
        {(epi ? [330] : [250, 300, 350]).map((x) => (
          <path key={x} d={`M${x} 60 L${x} ${epi ? 32 : 40}`} className="stroke-error/55" strokeWidth="1.5" markerEnd="url(#la-arr)" />
        ))}
        <text x="392" y="56" textAnchor="end" className="fill-current text-[9px] opacity-60">
          {epi ? "less absorbed" : "absorbed"}
        </text>
        <text x="10" y="56" className="fill-current text-[10.5px] font-semibold opacity-70">
          Tissue fluid
        </text>
        {outside.map((m, k) => (
          <g key={`${tissue}-${k}`} className="animate-pop" style={{ animationDelay: `${k * 0.03}s` }}>
            <Mol x={m.x} y={m.y} charged={m.charged} />
          </g>
        ))}

        {/* membrane */}
        <rect x="0" y="122" width="400" height="30" className="fill-warning/10" />
        {Array.from({ length: 34 }, (_, k) => (
          <g key={k}>
            <circle cx={6 + k * 12} cy="126" r="3.2" className="fill-warning/45" />
            <circle cx={6 + k * 12} cy="148" r="3.2" className="fill-warning/45" />
          </g>
        ))}
        {/* B crossing the membrane */}
        {[60, 162, 248, 345].slice(0, t.cross).map((x, k) => (
          <g key={`${tissue}-c${k}`} className="animate-pop" style={{ animationDelay: `${0.2 + k * 0.08}s` }}>
            <Mol x={x} y={137} r={8} faded={tissue === "inflamed"} />
          </g>
        ))}
        <text x="396" y="118" textAnchor="end" className="fill-current text-[9px] opacity-60">
          ① only B crosses
        </text>

        {/* Na channels */}
        {channels.map((x, k) => {
          const blocked = k < t.blocked;
          return (
            <g key={x}>
              <rect x={x - 15} y="114" width="11" height="46" rx="4" className="fill-base-content/15 stroke-base-content/35" />
              <rect x={x + 4} y="114" width="11" height="46" rx="4" className="fill-base-content/15 stroke-base-content/35" />
              {blocked ? (
                <g key={`${tissue}-b`} className="animate-pop" style={{ animationDelay: `${0.35 + k * 0.1}s` }}>
                  <Mol x={x} y={172} charged r={9} />
                </g>
              ) : (
                <>
                  <path d={`M${x} 92 L${x} 196`} className="stroke-primary" strokeWidth="2" markerEnd="url(#la-arr-p)" />
                  <text x={x + 6} y="100" className="fill-primary text-[9.5px] font-semibold">
                    Na⁺
                  </text>
                </>
              )}
            </g>
          );
        })}
        <text x="205" y="210" textAnchor="middle" className="fill-current text-[9px] opacity-60">
          ③ BH⁺ binds the inner vestibule of the Na⁺ channel
        </text>

        {/* inside */}
        <g transform="translate(30 236)">
          <Mol x={0} y={0} r={9} />
          <path d="M14 0 L40 0" className="stroke-base-content/50" strokeWidth="1.5" markerEnd="url(#la-arr)" />
          <Mol x={54} y={0} charged r={9} />
          <text x="72" y="3.5" className="fill-current text-[9.5px] opacity-70">
            ② inside, B becomes the active charged form
          </text>
        </g>
        <text x="10" y="290" className="fill-current text-[10.5px] font-semibold opacity-70">
          Inside the nerve
        </text>
        <g transform="translate(248 284)" className="text-[9.5px]">
          <Mol x={0} y={0} r={7} />
          <text x="11" y="3" className="fill-current opacity-70">uncharged</text>
          <Mol x={78} y={0} r={7} charged />
          <text x="89" y="3" className="fill-current opacity-70">charged</text>
        </g>
        <defs>
          <marker id="la-arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" className="fill-base-content/50" />
          </marker>
          <marker id="la-arr-p" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" className="fill-primary" />
          </marker>
        </defs>
      </svg>
      <p className="mt-2 text-center" aria-live="polite">
        <Status tone={t.tone}>{t.verdict}</Status>
      </p>
    </Frame>
  );
}

/* ---------------- Anxiolytics II: barbiturates at the GABA-A receptor ---------------- */

const BARB_DOSE = [
  { name: "Sedation", resp: 0.9 },
  { name: "Hypnosis", resp: 0.75 },
  { name: "Anaesthesia", resp: 0.5 },
  { name: "Coma", resp: 0.25 },
  { name: "Death", resp: 0.05 },
];

export function GabaBarbiturate() {
  const [barb, setBarb] = useState(false);
  const [dose, setDose] = useState(0);
  const d = BARB_DOSE[dose];
  const cl = barb ? 8 : 3;
  // channel openings: same events, longer with a barbiturate
  const openings = [20, 110, 205, 300];
  const len = barb ? 62 : 22;

  return (
    <Frame
      title="Barbiturates at the GABA-A receptor"
      controls={<Pills label="Drug" value={barb ? "barb" : "gaba"} onChange={(v) => setBarb(v === "barb")} options={[{ value: "gaba", label: "GABA alone" }, { value: "barb", label: "+ Barbiturate" }]} />}
      caption={
        barb
          ? "Barbiturates bind GABA-A receptors at a site distinct from benzodiazepines and potentiate GABA by prolonging the duration of Cl⁻ channel opening. They can also block excitatory glutamate receptors. Net effect: decreased neuronal activity."
          : "GABA opens the GABA-A chloride channel: Cl⁻ enters and the neuron is inhibited."
      }
    >
      <div className="space-y-4">
        <svg viewBox="0 0 400 200" className="mx-auto w-full max-w-xl overflow-visible" role="img" aria-label={barb ? "With a barbiturate the Cl⁻ channel stays open longer and more Cl⁻ enters; the glutamate receptor is blocked." : "GABA alone: brief Cl⁻ channel openings."}>
          <text x="8" y="16" className="fill-current text-[10.5px] font-semibold opacity-70">
            Outside
          </text>
          <rect x="0" y="70" width="400" height="44" className="fill-warning/10" />
          {Array.from({ length: 34 }, (_, k) => (
            <g key={k}>
              <circle cx={6 + k * 12} cy="74" r="3.4" className="fill-warning/45" />
              <circle cx={6 + k * 12} cy="110" r="3.4" className="fill-warning/45" />
            </g>
          ))}
          {/* GABA-A channel */}
          <rect x="96" y="52" width="26" height="80" rx="9" className="fill-primary/20 stroke-primary/60" strokeWidth="1.3" />
          <rect x={barb ? 150 : 140} y="52" width="26" height="80" rx="9" className="fill-primary/20 stroke-primary/60 transition-all duration-500" strokeWidth="1.3" />
          <text x="82" y="148" textAnchor="end" className="fill-current text-[10.5px] font-semibold">
            GABA-A
          </text>
          <circle cx="96" cy="58" r="6" className="fill-success" />
          <text x="86" y="44" textAnchor="middle" className="fill-success text-[9.5px] font-semibold">
            GABA
          </text>
          {barb && (
            <g className="animate-pop">
              <rect x={170} y="80" width="18" height="18" rx="4" className="fill-secondary" />
              <text x="196" y="93" className="fill-secondary text-[9.5px] font-semibold">
                barbiturate site
              </text>
            </g>
          )}
          {/* Cl- ions passing */}
          {Array.from({ length: cl }, (_, k) => {
            const cx = barb ? 136 + ((k % 2) * 10 - 5) : 131;
            const cy = 30 + k * (barb ? 15 : 45);
            return (
              <g key={`${barb}-${k}`} className="animate-pop" style={{ animationDelay: `${k * 0.06}s` }}>
                <circle cx={cx} cy={cy} r="7" className="fill-info" />
                <text x={cx} y={cy + 3} textAnchor="middle" className="fill-info-content text-[7.5px] font-bold">
                  Cl⁻
                </text>
              </g>
            );
          })}
          {/* glutamate receptor */}
          <rect x="282" y="56" width="22" height="72" rx="8" className="fill-base-content/12 stroke-base-content/35" />
          <rect x="314" y="56" width="22" height="72" rx="8" className="fill-base-content/12 stroke-base-content/35" />
          <text x="309" y="148" textAnchor="middle" className="fill-current text-[10.5px] font-semibold">
            Glutamate receptor
          </text>
          {barb ? (
            <path d="M298 76 L320 98 M320 76 L298 98" className="animate-pop stroke-error" strokeWidth="2.8" strokeLinecap="round" />
          ) : (
            <path d="M309 34 L309 152" className="stroke-base-content/40" strokeWidth="1.5" strokeDasharray="3 3" />
          )}
          <text x="8" y="190" className="fill-current text-[10.5px] font-semibold opacity-70">
            Inside the neuron
          </text>
          <text x="392" y="190" textAnchor="end" className={`text-[10px] font-semibold ${barb ? "fill-success" : "fill-current opacity-60"}`}>
            {barb ? "more Cl⁻ in, less excitation" : "Cl⁻ in: inhibition"}
          </text>
        </svg>

        <div>
          <p className="mb-1 text-[0.7rem] font-medium tracking-wide text-faint uppercase">Cl⁻ channel opening</p>
          <svg viewBox="0 0 400 44" className="w-full" role="img" aria-label={barb ? "Openings last longer" : "Brief openings"}>
            <line x1="0" x2="400" y1="34" y2="34" className="stroke-base-content/25" />
            {openings.map((x) => (
              <rect key={`${barb}-${x}`} x={x} y="10" width={len} height="24" rx="2" className={`animate-pop ${barb ? "fill-secondary/45" : "fill-primary/35"}`} />
            ))}
            <text x="398" y="8" textAnchor="end" className="fill-current text-[9px] opacity-60">
              {barb ? "duration prolonged" : "open"}
            </text>
          </svg>
        </div>

        {barb && (
          <div className="animate-fade space-y-3 rounded-lg bg-base-content/4 p-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-[0.92rem] font-semibold">Rising dose: {d.name}</p>
              <span className="text-[0.75rem] text-muted">No analgesia at any dose</span>
            </div>
            <div>
              <div className="mb-1 flex justify-between text-[0.75rem] text-muted">
                <span>Respiratory drive</span>
                <span>{dose >= 3 ? "severely depressed" : "falls as the dose rises"}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-base-content/8">
                <div className={`h-full rounded-full transition-all duration-500 ${dose >= 3 ? "bg-error" : dose >= 2 ? "bg-warning" : "bg-success"}`} style={{ width: `${d.resp * 100}%` }} />
              </div>
            </div>
            <Steps label="Barbiturate dose" value={dose} onChange={setDose} steps={BARB_DOSE.map((x) => x.name)} tone={dose >= 3 ? "error" : "primary"} />
            {dose >= 3 && (
              <p className="text-[0.85rem] leading-relaxed text-error">
                Overdose: respiratory depression and death. Barbiturates are lethal in overdose, which is why benzodiazepines replaced them.
              </p>
            )}
          </div>
        )}
      </div>
    </Frame>
  );
}

/* ---------------- Alzheimer's: ACh and NMDA targets ---------------- */

const AD = {
  healthy: {
    label: "Healthy",
    ach: 10,
    loss: false,
    ache: false,
    nmda: "normal",
    text: "Basal forebrain cholinergic neurons release ACh for attention, learning and memory; AChE breaks it down in the cleft. NMDA receptors open briefly when depolarisation removes the Mg²⁺ block: physiological Ca²⁺ signalling supports plasticity and memory.",
  },
  ad: {
    label: "Alzheimer's",
    ach: 4,
    loss: true,
    ache: false,
    nmda: "excess",
    text: "Cholinergic neuron loss → ↓ ACh, which worsens memory. Sustained excess NMDA activation → ↑ Ca²⁺ → excitotoxic stress and neuronal injury.",
  },
  achei: {
    label: "+ AChE inhibitor",
    ach: 9,
    loss: true,
    ache: true,
    nmda: "excess",
    text: "Donepezil, rivastigmine and galantamine inhibit AChE, so ACh is broken down more slowly and stimulates the surviving postsynaptic receptors. Symptomatic, for mild-moderate AD. The NMDA side is unchanged.",
  },
  memantine: {
    label: "+ Memantine",
    ach: 4,
    loss: true,
    ache: false,
    nmda: "blocked",
    text: "Memantine is a low-affinity, uncompetitive open-channel blocker: it sits in the open NMDA channel, reducing pathological Ca²⁺ influx while relatively sparing brief normal signalling. Modest symptomatic benefit in moderate-severe AD.",
  },
};

function Panel({ title, children, status }) {
  return (
    <div className="min-w-0 rounded-lg bg-base-content/3 p-2.5">
      <div className="mb-1 flex flex-wrap items-baseline justify-between gap-1 px-0.5">
        <p className="text-[0.8rem] font-semibold">{title}</p>
        {status}
      </div>
      {children}
    </div>
  );
}

export function AdSynapse() {
  const [k, setK] = useState("healthy");
  const s = AD[k];
  const ach = useMemo(() => {
    const r = rng(s.ach * 11 + 1);
    return Array.from({ length: s.ach }, () => ({ x: 50 + r() * 190, y: 92 + r() * 34 }));
  }, [s.ach]);
  const ca = s.nmda === "excess" ? 10 : s.nmda === "blocked" ? 3 : 2;

  return (
    <Frame
      title="Alzheimer's disease: the two symptomatic drug targets"
      controls={<Pills label="State" value={k} onChange={setK} options={Object.entries(AD).map(([value, o]) => ({ value, label: o.label }))} />}
      caption={s.text}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <Panel title="Cholinergic synapse" status={<Status tone={s.ach >= 8 ? "success" : "warning"}>{s.ach >= 8 ? "ACh available" : "↓ ACh"}</Status>}>
          <svg viewBox="0 0 300 210" className="w-full" role="img" aria-label={`Cholinergic synapse, ${s.label}: ${s.ach >= 8 ? "plenty of" : "less"} ACh${s.ache ? ", AChE inhibited" : ""}.`}>
            <path d="M40 0 L260 0 L260 54 Q260 76 236 76 L64 76 Q40 76 40 54 Z" className={`fill-primary/10 stroke-primary/40 transition-opacity duration-500`} strokeWidth="1.4" opacity={s.loss ? 0.45 : 1} strokeDasharray={s.loss ? "4 3" : undefined} />
            <text x="52" y="20" className="fill-current text-[10.5px] font-semibold opacity-70">
              {s.loss ? "Cholinergic neuron loss" : "Cholinergic neuron"}
            </text>
            {ach.map((p, i) => (
              <circle key={`${k}-${i}`} cx={p.x} cy={p.y} r="4.5" className="animate-pop fill-primary" style={{ animationDelay: `${i * 0.03}s` }} />
            ))}
            <g>
              <ellipse cx="262" cy="110" rx="26" ry="14" className={s.ache ? "fill-error/12 stroke-error" : "fill-warning/20 stroke-warning/70"} strokeWidth="1.3" />
              <text x="262" y="114" textAnchor="middle" className="fill-current text-[10px] font-semibold">
                AChE
              </text>
              {s.ache && <path d="M247 98 L277 122 M277 98 L247 122" className="animate-pop stroke-error" strokeWidth="2.6" strokeLinecap="round" />}
            </g>
            <path d="M40 210 L40 162 Q40 146 60 146 L240 146 Q260 146 260 162 L260 210 Z" className="fill-secondary/8 stroke-secondary/35" strokeWidth="1.4" />
            {[80, 130, 180, 230].map((x) => (
              <path key={x} d={`M${x - 9} 144 L${x - 9} 156 Q${x} 163 ${x + 9} 156 L${x + 9} 144`} className="fill-secondary/30 stroke-secondary" strokeWidth="1.3" />
            ))}
            <text x="52" y="198" className="fill-current text-[10.5px] font-semibold opacity-70">
              Postsynaptic receptors
            </text>
          </svg>
        </Panel>

        <Panel
          title="NMDA receptor (glutamate)"
          status={<Status tone={s.nmda === "excess" ? "error" : "success"}>{s.nmda === "excess" ? "Ca²⁺ overload" : s.nmda === "blocked" ? "Less Ca²⁺ influx" : "Normal Ca²⁺ signal"}</Status>}
        >
          <svg viewBox="0 0 300 210" className="w-full" role="img" aria-label={`NMDA receptor, ${s.label}: ${s.nmda === "excess" ? "channel held open, Ca²⁺ overload" : s.nmda === "blocked" ? "memantine in the open channel, less Ca²⁺" : "brief opening, normal Ca²⁺"}.`}>
            <text x="10" y="18" className="fill-current text-[10.5px] font-semibold opacity-70">
              Outside
            </text>
            <rect x="0" y="78" width="300" height="44" className="fill-warning/10" />
            {Array.from({ length: 26 }, (_, i) => (
              <g key={i}>
                <circle cx={6 + i * 12} cy="82" r="3.4" className="fill-warning/45" />
                <circle cx={6 + i * 12} cy="118" r="3.4" className="fill-warning/45" />
              </g>
            ))}
            <rect x="112" y="60" width="28" height="80" rx="9" className="fill-accent/20 stroke-accent/60" strokeWidth="1.3" />
            <rect x={s.nmda === "normal" ? 154 : 160} y="60" width="28" height="80" rx="9" className="fill-accent/20 stroke-accent/60 transition-all duration-500" strokeWidth="1.3" />
            <circle cx="112" cy="66" r="6" className="fill-secondary" />
            <text x="104" y="50" textAnchor="middle" className="fill-secondary text-[9.5px] font-semibold">
              Glutamate
            </text>
            {s.nmda === "normal" && (
              <g>
                <circle cx="148" cy="100" r="8" className="fill-base-content/70" />
                <text x="148" y="103" textAnchor="middle" className="fill-base-100 text-[7px] font-bold">
                  Mg²⁺
                </text>
              </g>
            )}
            {s.nmda === "blocked" && (
              <g className="animate-pop">
                <rect x="140" y="90" width="20" height="20" rx="5" className="fill-primary" />
                <text x="150" y="104" textAnchor="middle" className="fill-primary-content text-[10px] font-bold">
                  M
                </text>
                <text x="196" y="104" className="fill-primary text-[9.5px] font-semibold">
                  memantine
                </text>
              </g>
            )}
            {Array.from({ length: ca }, (_, i) => (
              <g key={`${k}-${i}`} className="animate-pop" style={{ animationDelay: `${i * 0.05}s` }}>
                <circle cx={ca <= 3 ? 115 + i * 35 : 78 + (i % 5) * 36 + (i >= 5 ? 18 : 0)} cy={ca <= 3 ? 160 : 150 + Math.floor(i / 5) * 24} r="7.5" className="fill-error" />
                <text x={ca <= 3 ? 115 + i * 35 : 78 + (i % 5) * 36 + (i >= 5 ? 18 : 0)} y={(ca <= 3 ? 160 : 150 + Math.floor(i / 5) * 24) + 2.8} textAnchor="middle" className="fill-error-content text-[7px] font-bold">
                  Ca²⁺
                </text>
              </g>
            ))}
            <text x="10" y="202" className="fill-current text-[10.5px] font-semibold opacity-70">
              Inside the neuron
            </text>
          </svg>
        </Panel>
      </div>
    </Frame>
  );
}

/* ---------------- Anaemia: folate versus B12 ---------------- */

const B12 = {
  healthy: { label: "Healthy", blood: "normal", nerve: 0, hcy: false, text: "Normal red cells and intact myelinated nerves." },
  folate: { label: "Folate deficiency", blood: "mega", nerve: 0, hcy: false, text: "Folic acid deficiency causes megaloblastic anaemia. Causes: increased demand (pregnancy, lactation), poor absorption, alcoholism, and drugs such as methotrexate, pyrimethamine and trimethoprim. Usually 1 mg/day orally (up to 5 mg/day)." },
  b12: { label: "B₁₂ deficiency", blood: "mega", nerve: 1, hcy: true, text: "B₁₂ deficiency causes megaloblastic anaemia and neurological abnormalities. Homocysteine accumulates, raising atherosclerotic cardiovascular risk. Stores take about 5 years to run out (daily need only about 2 mcg)." },
  folicAlone: { label: "B₁₂ deficiency + folic acid alone", blood: "normal", nerve: 2, hcy: true, text: "Danger: folic acid alone reverses the haematological abnormality and so masks B₁₂ deficiency, which can progress to severe neurological dysfunction." },
  hydroxo: { label: "B₁₂ deficiency + hydroxocobalamin", blood: "normal", nerve: 0, hcy: false, treated: true, text: "Give B₁₂ itself. Hydroxocobalamin is preferred: highly protein-bound, so it stays longer in the circulation. Initial 100-1000 mcg IM daily or every other day for 1-2 weeks; maintenance 100-1000 mcg IM once a month for life." },
};

function BloodFilm({ mega }) {
  const cells = [
    [40, 30], [100, 24], [160, 34], [222, 26], [274, 40],
    [70, 80], [132, 86], [196, 78], [254, 92],
  ];
  return (
    <svg viewBox="0 0 300 116" className="w-full" aria-hidden="true">
      {cells.map(([x, y], i) => (
        <g key={`${mega}-${i}`} className="animate-pop" style={{ animationDelay: `${i * 0.03}s` }}>
          <ellipse cx={x} cy={y} rx={mega ? 21 : 13} ry={mega ? 17 : 13} className="fill-error/55 stroke-error/70 transition-all duration-500" strokeWidth="1" />
          {!mega && <circle cx={x} cy={y} r="5" className="fill-error/20" />}
        </g>
      ))}
    </svg>
  );
}

function NerveStrip({ damage }) {
  const broken = damage === 2 ? [1, 3, 4, 6] : damage === 1 ? [2, 5] : [];
  return (
    <svg viewBox="0 0 300 50" className="w-full" aria-hidden="true">
      <line x1="4" x2="296" y1="25" y2="25" className="stroke-base-content/45" strokeWidth="3" />
      {Array.from({ length: 8 }, (_, i) => {
        const bad = broken.includes(i);
        return (
          <rect
            key={`${damage}-${i}`}
            x={8 + i * 36}
            y={bad ? 19 : 15}
            width="30"
            height={bad ? 12 : 20}
            rx={bad ? 4 : 10}
            className={`transition-all duration-500 ${bad ? "fill-error/15 stroke-error/60" : "fill-warning/30 stroke-warning/60"}`}
            strokeDasharray={bad ? "3 2" : undefined}
            strokeWidth="1.2"
          />
        );
      })}
    </svg>
  );
}

export function B12Folate() {
  const [k, setK] = useState("healthy");
  const s = B12[k];
  const mega = s.blood === "mega";
  return (
    <Frame
      title="Folate versus B₁₂: why folic acid alone is dangerous"
      controls={<Pills label="Patient" value={k} onChange={setK} options={Object.entries(B12).map(([value, o]) => ({ value, label: o.label }))} />}
      caption={s.text}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <Panel title="Blood" status={<Status tone={mega ? "error" : "success"}>{mega ? "Megaloblastic anaemia" : k === "folicAlone" ? "Looks normal" : "Normal"}</Status>}>
          <BloodFilm mega={mega} />
        </Panel>
        <Panel
          title="Nerves (myelin)"
          status={
            <Status tone={s.nerve === 2 ? "error" : s.nerve === 1 ? "warning" : "success"}>
              {s.nerve === 2 ? "Progresses, masked" : s.nerve === 1 ? "Neurological abnormalities" : s.treated ? "B₁₂ replaced" : "Normal"}
            </Status>
          }
        >
          <NerveStrip damage={s.nerve} />
          <p className="mt-1 px-0.5 text-[0.75rem] text-muted">{s.hcy ? "↑ Homocysteine" : "Homocysteine not raised"}</p>
        </Panel>
      </div>
    </Frame>
  );
}
