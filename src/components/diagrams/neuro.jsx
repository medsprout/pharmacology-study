import { useMemo, useState } from "react";
import Frame, { Pills, Toggle } from "./Frame.jsx";

/* Deterministic pseudo-random so dots don't jump on every render */
function rng(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/* ---------------- Monoamine synapse & reuptake ---------------- */

const SYNAPSE_DRUGS = {
  none: { label: "No drug", sert: false, net: false, mao: false, text: "Released 5-HT and NE are cleared from the cleft by the serotonin (SERT) and norepinephrine (NET) transporters, then degraded by MAO in the terminal." },
  ssri: { label: "SSRI", sert: true, net: false, mao: false, text: "SSRIs (e.g. fluoxetine, sertraline) selectively block SERT → 5-HT accumulates in the cleft. NE handling is unchanged." },
  snri: { label: "SNRI", sert: true, net: true, mao: false, text: "SNRIs (venlafaxine, duloxetine) block both SERT and NET → ↑ 5-HT and ↑ NE in the cleft, without the receptor blockade of TCAs." },
  tca: { label: "TCA", sert: true, net: true, mao: false, text: "TCAs (amitriptyline, imipramine) block SERT and NET, and also block muscarinic, H₁ and α₁ receptors, causing anticholinergic effects, sedation and postural hypotension." },
  maoi: { label: "MAOI", sert: false, net: false, mao: true, text: "MAOIs (phenelzine, tranylcypromine) inhibit monoamine oxidase → more 5-HT and NE stored and released. Tyramine-rich foods can trigger a hypertensive crisis." },
};

export function SynapseReuptake() {
  const [drug, setDrug] = useState("none");
  const d = SYNAPSE_DRUGS[drug];
  const dots = useMemo(() => {
    const r = rng(7);
    const n5 = d.sert || d.mao ? 15 : 6;
    const nNE = d.net || d.mao ? 13 : 5;
    const pts = [];
    for (let i = 0; i < n5 + nNE; i++) pts.push({ x: 150 + r() * 340, y: 132 + r() * 44, ne: i >= n5, delay: r() * 3 });
    return pts;
  }, [d]);
  const vesicleFill = d.mao ? 1 : 0.55;

  return (
    <Frame
      title="Monoamine synapse: where antidepressants act"
      controls={<Pills label="Drug class" value={drug} onChange={setDrug} options={Object.entries(SYNAPSE_DRUGS).map(([value, o]) => ({ value, label: o.label }))} />}
      caption={d.text}
    >
      <svg viewBox="0 0 640 300" className="w-full" role="img" aria-label={`Synapse diagram: ${d.label}. ${d.text}`}>
        {/* presynaptic terminal */}
        <path d="M110 0 L530 0 L530 92 Q530 120 500 120 L140 120 Q110 120 110 92 Z" className="fill-primary/8 stroke-primary/35" strokeWidth="1.5" />
        <text x="125" y="22" className="fill-current text-[13px] font-semibold opacity-70">Presynaptic neuron</text>
        {/* vesicles */}
        {[200, 255, 310, 365, 420].map((x, i) => (
          <g key={x}>
            <circle cx={x} cy={i % 2 ? 62 : 72} r="17" className="fill-base-100 stroke-primary/40" strokeWidth="1.2" />
            {[[-6, -4], [5, -6], [0, 5], [7, 5], [-6, 7]].map(([dx, dy], k) => (
              <circle key={k} cx={x + dx} cy={(i % 2 ? 62 : 72) + dy} r="2.6" className={k % 2 ? "fill-accent" : "fill-secondary"} opacity={vesicleFill} />
            ))}
          </g>
        ))}
        {/* MAO */}
        <g>
          <ellipse cx="478" cy="48" rx="28" ry="16" className={d.mao ? "fill-error/15 stroke-error" : "fill-warning/15 stroke-warning/60"} strokeWidth="1.3" />
          <text x="478" y="52" textAnchor="middle" className="fill-current text-[11px] font-semibold">MAO</text>
          {d.mao && <path d="M462 34 L494 62 M494 34 L462 62" className="stroke-error" strokeWidth="2.5" strokeLinecap="round" />}
        </g>
        {/* transporters */}
        {[
          { x: 190, label: "SERT", blocked: d.sert, cls: "fill-secondary" },
          { x: 440, label: "NET", blocked: d.net, cls: "fill-accent" },
        ].map((t) => (
          <g key={t.label}>
            <rect x={t.x - 18} y="108" width="36" height="24" rx="7" className={`${t.cls} opacity-80`} />
            <text x={t.x} y="102" textAnchor="middle" className="fill-current text-[11px] font-semibold">
              {t.label}
            </text>
            {!t.blocked && <path d={`M${t.x} 140 L${t.x} 116`} className="stroke-base-content/50" strokeWidth="1.5" markerEnd="url(#arr)" />}
            {t.blocked && (
              <g className="animate-pop">
                <rect x={t.x - 22} y="104" width="44" height="32" rx="9" className="fill-error/20 stroke-error" strokeWidth="1.5" />
                <path d={`M${t.x - 9} 111 L${t.x + 9} 129 M${t.x + 9} 111 L${t.x - 9} 129`} className="stroke-error" strokeWidth="2.5" strokeLinecap="round" />
              </g>
            )}
          </g>
        ))}
        {/* cleft dots */}
        {dots.map((p, i) => (
          <circle key={`${drug}-${i}`} cx={p.x} cy={p.y} r="4" className={`animate-pop ${p.ne ? "fill-accent" : "fill-secondary"}`} style={{ animationDelay: `${p.delay * 0.15}s` }} />
        ))}
        <text x="555" y="158" className="fill-current text-[11px] opacity-60">synaptic</text>
        <text x="555" y="172" className="fill-current text-[11px] opacity-60">cleft</text>
        {/* postsynaptic */}
        <path d="M110 300 L110 205 Q110 188 135 188 L505 188 Q530 188 530 205 L530 300 Z" className="fill-secondary/7 stroke-secondary/30" strokeWidth="1.5" />
        {[180, 250, 320, 390, 460].map((x, i) => (
          <path key={x} d={`M${x - 10} 186 L${x - 10} 200 Q${x} 208 ${x + 10} 200 L${x + 10} 186`} className={i % 2 ? "fill-accent/30 stroke-accent" : "fill-secondary/30 stroke-secondary"} strokeWidth="1.5" />
        ))}
        <text x="125" y="285" className="fill-current text-[13px] font-semibold opacity-70">Postsynaptic neuron</text>
        <g transform="translate(330 262)" className="text-[11px]">
          <circle r="4" cx="0" cy="0" className="fill-secondary" />
          <text x="8" y="4" className="fill-current">5-HT</text>
          <circle r="4" cx="62" cy="0" className="fill-accent" />
          <text x="70" y="4" className="fill-current">NE</text>
        </g>
        <defs>
          <marker id="arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" className="fill-base-content/50" />
          </marker>
        </defs>
      </svg>
    </Frame>
  );
}

/* ---------------- D2 occupancy ---------------- */

export function D2Occupancy() {
  const [occ, setOcc] = useState(50);
  const zone =
    occ < 60
      ? { label: "Below the antipsychotic threshold", cls: "text-muted" }
      : occ <= 75
        ? { label: "Antipsychotic efficacy window (≈ 60-75%)", cls: "text-success" }
        : occ < 78
          ? { label: "Narrow margin: approaching EPS threshold", cls: "text-warning" }
          : { label: "EPS risk rises (≈ above 78%)", cls: "text-error" };
  const receptors = 20;
  const blocked = Math.round((occ / 100) * receptors);

  return (
    <Frame
      title="D₂ receptor occupancy: efficacy versus EPS"
      caption="Antipsychotic efficacy is seen at about 60-75% striatal D₂ occupancy; extrapyramidal symptoms become likely above about 78%. High-potency FGAs reach high occupancy easily; SGAs dissociate quickly from D₂."
    >
      <div className="space-y-4">
        <div className="grid grid-cols-10 gap-1.5 sm:gap-2" aria-hidden="true">
          {Array.from({ length: receptors }, (_, i) => (
            <div
              key={i}
              className={`grid aspect-square place-items-center rounded-lg text-[0.6875rem] font-semibold transition-all duration-300 ${
                i < blocked ? "bg-primary text-primary-content scale-95" : "bg-base-content/7 text-base-content/40"
              }`}
            >
              D₂
            </div>
          ))}
        </div>
        <div>
          <div className="relative h-3 overflow-hidden rounded-full bg-base-content/8">
            <div className="absolute inset-y-0 bg-success/45" style={{ left: "60%", width: "15%" }} />
            <div className="absolute inset-y-0 bg-warning/45" style={{ left: "75%", width: "3%" }} />
            <div className="absolute inset-y-0 bg-error/40" style={{ left: "78%", right: 0 }} />
            <div className="absolute inset-y-0 w-1 -translate-x-1/2 rounded-full bg-base-content shadow transition-all duration-300" style={{ left: `${occ}%` }} />
          </div>
          <div className="mt-1 flex justify-between text-[0.7rem] text-faint tabular-nums">
            <span>0%</span>
            <span style={{ marginLeft: "50%" }}>60</span>
            <span>78</span>
            <span>100%</span>
          </div>
        </div>
        <label className="block">
          <span className="mb-1 flex items-baseline justify-between text-sm">
            <span className="font-medium">Occupancy</span>
            <span className="text-xl font-semibold tabular-nums">{occ}%</span>
          </span>
          <input type="range" min="0" max="100" value={occ} onChange={(e) => setOcc(+e.target.value)} className="range range-primary range-sm w-full" aria-valuetext={`${occ}%, ${zone.label}`} />
        </label>
        <p className={`text-sm font-semibold ${zone.cls}`} aria-live="polite">
          {zone.label}
        </p>
      </div>
    </Frame>
  );
}

/* ---------------- Levodopa pathway ---------------- */

function Node({ children, cls = "" }) {
  return <div className={`rounded-xl px-3 py-2 text-center text-[0.8rem] font-medium ring-1 ring-inset ${cls}`}>{children}</div>;
}

function Enzyme({ name, blocked, by }) {
  return (
    <div className="flex flex-col items-center gap-0.5 py-1 text-[0.72rem]">
      <span className="text-faint" aria-hidden="true">
        ↓
      </span>
      <span className={`rounded-full px-2 py-0.5 font-semibold transition-colors ${blocked ? "bg-error/15 text-error line-through decoration-2" : "bg-warning/15 text-warning"}`}>{name}</span>
      {blocked && <span className="animate-pop text-[0.6875rem] font-medium text-error">blocked by {by}</span>}
      <span className="text-faint" aria-hidden="true">
        ↓
      </span>
    </div>
  );
}

export function LevodopaPathway() {
  const [carbidopa, setCarbidopa] = useState(true);
  const [comt, setComt] = useState(false);
  const [maob, setMaob] = useState(false);

  // Illustrative relative model, not pharmacokinetic data.
  const ddcLoss = carbidopa ? 0.15 : 0.9;
  const afterDdc = 1 - ddcLoss;
  const comtLoss = comt ? 0.1 : carbidopa ? 0.45 : 0.3;
  const toBrain = afterDdc * (1 - comtLoss);
  const brainPct = Math.round((toBrain / 0.77) * 100);
  const peripheralDA = Math.round((ddcLoss / 0.9) * 100);

  return (
    <Frame
      title="Levodopa: getting dopamine into the brain"
      controls={
        <div className="flex flex-wrap gap-2">
          <Toggle checked={carbidopa} onChange={setCarbidopa} label="Carbidopa / benserazide" />
          <Toggle checked={comt} onChange={setComt} label="COMT inhibitor (entacapone)" />
          <Toggle checked={maob} onChange={setMaob} label="MAO-B inhibitor (rasagiline)" />
        </div>
      }
      caption="Relative, illustrative model. Peripheral decarboxylase inhibitors stop levodopa → dopamine conversion outside the CNS (less nausea and hypotension, more levodopa to the brain). COMT inhibitors reduce peripheral breakdown to 3-O-methyldopa. MAO-B inhibitors slow breakdown of dopamine inside the brain."
    >
      <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr]">
        <div className="rounded-xl bg-base-content/4 p-3">
          <p className="mb-2 text-xs font-semibold tracking-wide text-muted uppercase">Periphery (gut, blood)</p>
          <div className="grid grid-cols-2 gap-2">
            <div className="flex flex-col items-center">
              <Node cls="bg-primary/10 ring-primary/25 text-primary">Levodopa</Node>
              <Enzyme name="DDC" blocked={carbidopa} by="carbidopa" />
              <Node cls="bg-error/8 ring-error/20">Dopamine → nausea, hypotension</Node>
            </div>
            <div className="flex flex-col items-center">
              <Node cls="bg-primary/10 ring-primary/25 text-primary">Levodopa</Node>
              <Enzyme name="COMT" blocked={comt} by="entacapone" />
              <Node cls="bg-base-content/5 ring-base-content/10">3-O-methyldopa</Node>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center md:flex-col">
          <div className="rounded-lg border-2 border-dashed border-secondary/40 px-2 py-1 text-center text-[0.7rem] font-semibold text-secondary md:h-full md:py-6 md:[writing-mode:vertical-rl]">
            Blood-brain barrier · amino-acid transporter
          </div>
        </div>
        <div className="rounded-xl bg-secondary/6 p-3">
          <p className="mb-2 text-xs font-semibold tracking-wide text-muted uppercase">Brain (striatum)</p>
          <div className="flex flex-col items-center">
            <Node cls="bg-primary/10 ring-primary/25 text-primary">Levodopa</Node>
            <Enzyme name="AADC" blocked={false} />
            <Node cls="bg-success/12 ring-success/25 text-success">Dopamine → D₁/D₂ receptors</Node>
            <Enzyme name="MAO-B" blocked={maob} by="rasagiline" />
            <Node cls="bg-base-content/5 ring-base-content/10">DOPAC (inactive)</Node>
          </div>
        </div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {[
          { label: "Levodopa reaching brain", v: brainPct, tone: "bg-success" },
          { label: "Peripheral dopamine (adverse effects)", v: peripheralDA, tone: "bg-error" },
          { label: "Duration of dopamine action", v: maob ? 85 : 50, tone: "bg-primary" },
        ].map((m) => (
          <div key={m.label}>
            <p className="mb-1 text-[0.78rem] text-muted">{m.label}</p>
            <div className="h-2 overflow-hidden rounded-full bg-base-content/8">
              <div className={`h-full rounded-full ${m.tone}`} style={{ width: `${Math.max(4, Math.min(100, m.v))}%`, transition: "width .6s var(--ease-spring)" }} />
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* ---------------- Opioid synapse ---------------- */

export function OpioidSynapse() {
  const [on, setOn] = useState(false);
  return (
    <Frame
      title="μ-opioid receptor at a pain synapse"
      controls={<Toggle checked={on} onChange={setOn} label="Add morphine (μ agonist)" />}
      caption={
        on
          ? "Morphine activates Gi/o-coupled μ receptors: ↓ adenylyl cyclase and cAMP. Presynaptically, voltage-gated Ca²⁺ channels close, so less glutamate and substance P are released. Postsynaptically, K⁺ channels open → hyperpolarisation. Pain transmission falls."
          : "Without opioid: Ca²⁺ influx triggers release of glutamate and substance P, which excite the second-order pain neuron."
      }
    >
      <svg viewBox="0 0 640 280" className="w-full" role="img" aria-label="Opioid synapse diagram">
        <path d="M120 0 L520 0 L520 95 Q520 118 495 118 L145 118 Q120 118 120 95 Z" className="fill-primary/8 stroke-primary/35" strokeWidth="1.5" />
        <text x="135" y="22" className="fill-current text-[13px] font-semibold opacity-70">Primary afferent (presynaptic)</text>
        {/* Ca channel */}
        <g>
          <rect x="175" y="88" width="14" height="34" rx="3" className="fill-warning/70" />
          <rect x="195" y="88" width="14" height="34" rx="3" className="fill-warning/70" style={{ transform: on ? "translateX(-6px)" : "none", transition: "transform .5s var(--ease-spring)" }} />
          <text x="192" y="80" textAnchor="middle" className="fill-current text-[11px] font-semibold">Ca²⁺ channel</text>
          {!on && <text x="192" y="142" textAnchor="middle" className="fill-warning text-[12px] font-semibold">Ca²⁺ ↓ in</text>}
          {on && <text x="192" y="142" textAnchor="middle" className="fill-error text-[12px] font-semibold">closed</text>}
        </g>
        {/* presynaptic mu receptor */}
        <g>
          <path d="M440 120 L440 104 Q452 92 464 104 L464 120" className={on ? "fill-secondary stroke-secondary" : "fill-secondary/25 stroke-secondary"} strokeWidth="1.5" />
          <text x="452" y="80" textAnchor="middle" className="fill-current text-[11px] font-semibold">μ receptor</text>
          {on && <text x="452" y="62" textAnchor="middle" className="fill-secondary text-[11px] font-medium">Gi: ↓ cAMP</text>}
        </g>
        {/* vesicles */}
        {[260, 310, 360].map((x, i) => (
          <circle key={x} cx={x} cy={i % 2 ? 55 : 65} r="16" className="fill-base-100 stroke-primary/40" strokeWidth="1.2" />
        ))}
        {/* transmitter */}
        {Array.from({ length: on ? 3 : 12 }, (_, i) => (
          <circle key={`${on}-${i}`} cx={250 + ((i * 37) % 150)} cy={140 + ((i * 13) % 28)} r="4" className="animate-pop fill-primary" style={{ animationDelay: `${i * 0.04}s` }} />
        ))}
        <text x="415" y="160" className="fill-current text-[11px] opacity-70">glutamate,</text>
        <text x="415" y="174" className="fill-current text-[11px] opacity-70">substance P</text>
        {/* postsynaptic */}
        <path d="M120 280 L120 205 Q120 185 145 185 L495 185 Q520 185 520 205 L520 280 Z" className={`stroke-secondary/30 ${on ? "fill-secondary/14" : "fill-secondary/6"}`} strokeWidth="1.5" style={{ transition: "fill .5s" }} />
        {[250, 300, 350].map((x) => (
          <path key={x} d={`M${x - 10} 183 L${x - 10} 197 Q${x} 205 ${x + 10} 197 L${x + 10} 183`} className="fill-primary/25 stroke-primary" strokeWidth="1.5" />
        ))}
        <g>
          <path d="M440 183 L440 199 Q452 211 464 199 L464 183" className={on ? "fill-secondary stroke-secondary" : "fill-secondary/25 stroke-secondary"} strokeWidth="1.5" />
          <rect x="175" y="182" width="14" height="34" rx="3" className="fill-accent/70" />
          <rect x="195" y="182" width="14" height="34" rx="3" className="fill-accent/70" style={{ transform: on ? "translateX(8px)" : "none", transition: "transform .5s var(--ease-spring)" }} />
          <text x="196" y="236" textAnchor="middle" className="fill-current text-[11px] font-semibold">K⁺ channel</text>
          {on && (
            <text x="196" y="174" textAnchor="middle" className="animate-pop fill-accent text-[12px] font-semibold">
              K⁺ ↑ out
            </text>
          )}
        </g>
        <text x="135" y="266" className="fill-current text-[13px] font-semibold opacity-70">Dorsal horn neuron (postsynaptic)</text>
        <text x="505" y="266" textAnchor="end" className={`text-[12px] font-semibold ${on ? "fill-secondary" : "fill-current opacity-60"}`}>
          {on ? "Hyperpolarised · less firing" : "Depolarised · pain signal"}
        </text>
      </svg>
    </Frame>
  );
}

/* ---------------- Agonist curves ---------------- */

export function AgonistCurves() {
  const [naloxone, setNaloxone] = useState(false);
  const W = 560,
    H = 250,
    pad = { l: 44, r: 14, t: 14, b: 34 };
  const x = (v) => pad.l + (v / 10) * (W - pad.l - pad.r);
  const y = (v) => pad.t + (1 - v / 100) * (H - pad.t - pad.b);
  const curve = (emax, ec50) => {
    const pts = [];
    for (let i = 0; i <= 100; i++) {
      const d = i / 10;
      const r = emax / (1 + Math.exp(-(d - ec50) * 1.4));
      pts.push(`${x(d).toFixed(1)},${y(r).toFixed(1)}`);
    }
    return "M" + pts.join(" L");
  };
  return (
    <Frame
      title="Dose-response: full agonist, partial agonist, antagonist"
      controls={<Toggle checked={naloxone} onChange={setNaloxone} label="Add naloxone (competitive antagonist)" tone="error" />}
      caption="Morphine (full agonist) reaches maximal effect. Buprenorphine (partial agonist, high affinity) has a ceiling: lower maximal respiratory depression, but it can displace full agonists and precipitate withdrawal. Naloxone occupies receptors without activating them, shifting the agonist curve to the right."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Dose-response curves">
        {[0, 25, 50, 75, 100].map((v) => (
          <g key={v}>
            <line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} className="stroke-base-content/8" />
            <text x={pad.l - 8} y={y(v) + 4} textAnchor="end" className="fill-current text-[10px] opacity-55">
              {v}
            </text>
          </g>
        ))}
        <text x={pad.l} y={H - 8} className="fill-current text-[11px] opacity-60">
          log dose →
        </text>
        <text transform={`translate(12 ${H / 2}) rotate(-90)`} textAnchor="middle" className="fill-current text-[11px] opacity-60">
          Response (%)
        </text>
        <path d={curve(100, 4)} className="fill-none stroke-primary/25" strokeWidth="2" strokeDasharray={naloxone ? "5 5" : "0"} style={{ opacity: naloxone ? 1 : 0 }} />
        <path d={curve(100, naloxone ? 6.5 : 4)} className="fill-none stroke-primary" strokeWidth="3" style={{ transition: "d .6s var(--ease-spring)" }} />
        <path d={curve(45, 2.6)} className="fill-none stroke-secondary" strokeWidth="3" />
        <path d={`M${x(0)} ${y(0)} L${x(10)} ${y(0)}`} className="stroke-error" strokeWidth="3" />
        <line x1={x(5.6)} x2={x(10)} y1={y(45)} y2={y(45)} className="stroke-secondary/50" strokeDasharray="3 4" />
        <text x={x(9.9)} y={y(45) - 6} textAnchor="end" className="fill-secondary text-[11px] font-semibold">
          ceiling effect
        </text>
        <g className="text-[11.5px] font-semibold">
          <text x={x(naloxone ? 8.2 : 6.2)} y={y(92)} className="fill-primary" style={{ transition: "x .6s" }}>
            Morphine{naloxone ? " + naloxone" : ""}
          </text>
          <text x={x(3.3)} y={y(36)} className="fill-secondary">
            Buprenorphine
          </text>
          <text x={x(7.2)} y={y(0) - 7} className="fill-error">
            Naloxone alone
          </text>
        </g>
      </svg>
    </Frame>
  );
}
