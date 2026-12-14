const rhythm = (id, name, slide, mechanism, ecg, note) => ({ id, name, slide, mechanism, ecg, note });

export const rhythms = [
  rhythm("nsr", "Normal sinus rhythm", 15, "SA node initiates impulses; AV node delays conduction; His-Purkinje system activates ventricles.", "P before every QRS; regular rhythm; 60-100 bpm.", "Reference rhythm."),
  rhythm("brady", "Sinus bradycardia", 16, "Reduced SA-node automaticity → fewer impulses per minute.", "Regular P-QRS relationship; rate < 60 bpm.", "β-blockers, non-DHP CCBs (verapamil, diltiazem) and digoxin can slow nodal activity."),
  rhythm("avb1", "First-degree AV block", 17, "Delayed AV conduction; every atrial impulse reaches the ventricles.", "PR > 200 ms; no dropped QRS.", "β-blockers, non-DHP CCBs and digoxin may contribute."),
  rhythm("mobitz1", "Second-degree AV block: Mobitz I", 18, "Progressive AV nodal conduction delay until one impulse fails to conduct.", "PR progressively lengthens, then a P wave is not followed by a QRS.", "β-blockers, non-DHP CCBs and digoxin may contribute."),
  rhythm("mobitz2", "Second-degree AV block: Mobitz II", 19, "Intermittent conduction failure, usually in the His-Purkinje system.", "Constant PR in conducted beats; sudden dropped QRS.", "Often structural disease."),
  rhythm("avb3", "Third-degree AV block", 20, "No atrial impulses conduct; an escape pacemaker maintains ventricular rhythm.", "Independent P waves and QRS complexes (AV dissociation).", "High-grade block may need pacing; review nodal-blocking drugs."),
  rhythm("stach", "Sinus tachycardia", 21, "Increased SA-node automaticity from sympathetic stimulation or demand.", "Regular rhythm > 100 bpm; P before each QRS.", "Fever, anaemia, hypovolaemia, hyperthyroidism; salbutamol and catecholamines. Treat the cause."),
  rhythm("mat", "Multifocal atrial tachycardia", 22, "Multiple atrial pacemaker foci fire at different rates.", "Irregular rhythm > 100 bpm; ≥ 3 distinct P-wave morphologies.", "Associated with COPD, hypoxaemia and theophylline."),
  rhythm("avrt", "AV re-entrant tachycardia (AVRT)", 23, "An accessory pathway connects atria and ventricles, completing a re-entry circuit.", "Orthodromic AVRT usually gives a regular narrow-QRS tachycardia.", "Avoid AV nodal blockers in pre-excited atrial fibrillation."),
  rhythm("flutter", "Atrial flutter", 24, "Typical flutter is macro-re-entry around the tricuspid annulus.", "Sawtooth flutter waves; often 2:1 conduction: atrial rate ~300, ventricular ~150 bpm.", ""),
  rhythm("af", "Atrial fibrillation", 25, "Abnormal ectopic impulses or multiple re-entry circuits; disorganised atrial activity.", "No discrete P waves; irregularly irregular ventricular rhythm; atrial rate 350-600 bpm, ventricular rate variable.", "Add anticoagulation."),
  rhythm("mvt", "Monomorphic ventricular tachycardia", 26, "Often scar-related ventricular re-entry after myocardial infarction.", "Regular wide-QRS tachycardia with uniform morphology.", ""),
  rhythm("pvt", "Polymorphic ventricular tachycardia", 27, "Changing ventricular activation; may occur with acute ischaemia or other substrates.", "Wide complexes with changing morphology and axis.", "Management depends on QT interval and cause."),
  rhythm("vf", "Ventricular fibrillation", 28, "Chaotic ventricular electrical activity prevents coordinated contraction.", "Disorganised waveform; no identifiable P, QRS or T waves.", "Cardiac arrest rhythm: immediate CPR and defibrillation."),
];

export default {
  id: "arrhythmias",
  title: "Arrhythmias: Part 1",
  short: "Arrhythmias",
  category: "cardio",
  lecturer: "Dr. Reyadh Al-Rashidi",
  source: "Lecture 5 1.pdf",
  slides: { prefix: "arrhythmias", count: 28 },
  summary:
    "Cardiac conduction system, ventricular and pacemaker action potentials, mechanisms of arrhythmia (automaticity, triggered activity, re-entry, block), refractory periods, the ECG and the characteristic rhythms.",
  sections: [
    {
      id: "objectives",
      title: "Learning objectives",
      slide: 2,
      blocks: [
        {
          type: "list",
          items: [
            "Distinguish bradyarrhythmias from tachyarrhythmias.",
            "Explain automaticity, re-entry and triggered activity.",
            "Recognise characteristic ECG patterns.",
            "Relate selected drugs, mechanisms, indications and side effects.",
          ],
        },
      ],
    },
    {
      id: "conduction",
      title: "Cardiac conduction system",
      slide: 3,
      blocks: [
        {
          type: "table",
          headers: ["Step", "Structure", "Role"],
          rows: [
            ["1", "SA node (pacemaker)", "Initiates impulse (≈ 60-100 bpm)"],
            ["2", "Internodal fibres", "Rapid conduction through atria"],
            ["3", "AV node", "Slows conduction (≈ 0.1 s delay); intrinsic ≈ 40-60 bpm"],
            ["4", "Bundle of His", "Conducts impulse to ventricles"],
            ["5", "Right & left bundle branches", "Carry impulse down the septum"],
            ["6", "Purkinje fibres", "Rapid ventricular conduction; intrinsic ≈ 20-40 bpm"],
            ["7", "Ventricular cardiomyocytes", "Depolarise and contract (systole); coupled by gap junctions (connexin-43)"],
          ],
        },
      ],
    },
    {
      id: "ap",
      title: "Ventricular cardiomyocyte action potential",
      slide: 4,
      blocks: [
        { type: "diagram", name: "action-potential" },
        {
          type: "table",
          headers: ["Phase", "Channel", "Ion movement", "Result"],
          rows: [
            ["0", "I_Na (fast Na⁺)", "Rapid Na⁺ influx", "Upstroke (−90 → +20-30 mV)"],
            ["1", "I_to (transient K⁺)", "Transient K⁺ efflux", "Initial repolarisation (notch)"],
            ["2", "I_Ca,L with I_Kr / I_Ks", "Ca²⁺ influx (major), K⁺ efflux (minor)", "Plateau; Ca²⁺ entry for contraction"],
            ["3", "I_Kr / I_Ks (delayed rectifiers)", "K⁺ efflux increases", "Repolarisation to −90 mV"],
            ["4", "I_K1 (inward rectifier)", "K⁺ (stabilising)", "Resting potential ≈ −90 mV"],
          ],
        },
      ],
    },
    {
      id: "pacemaker",
      title: "Automaticity and the SA node",
      slide: 5,
      blocks: [
        {
          type: "p",
          text: "[[Automaticity]] is the intrinsic ability of specific cells to generate impulses spontaneously.",
        },
        {
          type: "list",
          items: [
            "SA node is the dominant pacemaker (≈ 75 impulses/min); AV node is a backup (≈ 45/min).",
            "Pacemaker AP has **only phases 4, 0 and 3** (no phase 1 or 2).",
            "The **phase 4 slope** (diastolic depolarisation) sets the heart rate.",
            "Gap junctions spread the impulse cell to cell.",
          ],
        },
        {
          type: "table",
          headers: ["Phase", "Process", "Main channels"],
          rows: [
            ["4", "Slow diastolic depolarisation (pacemaker potential)", "I_f (HCN, 'funny' channel): slow Na⁺ influx; I_Ca,T: transient Ca²⁺ influx (late phase 4)"],
            ["0", "Upstroke (threshold ≈ −40 mV)", "I_Ca,L: Ca²⁺ influx (main depolarising current)"],
            ["3", "Repolarisation", "I_K: K⁺ efflux"],
          ],
        },
      ],
    },
    {
      id: "mechanisms",
      title: "Mechanisms of arrhythmia",
      slide: 6,
      blocks: [
        {
          type: "compare",
          columns: [
            {
              title: "1. Abnormal impulse formation",
              tone: "primary",
              items: [
                "**Abnormal automaticity:** spontaneous firing of an ectopic focus without an external trigger.",
                "**Triggered activity:** early or delayed afterdepolarisations (EADs / DADs).",
              ],
            },
            {
              title: "2. Abnormal impulse conduction",
              tone: "secondary",
              items: [
                "**Re-entry:** an impulse circulates repeatedly in a closed loop.",
                "**Conduction block:** delayed or interrupted transmission.",
              ],
            },
          ],
        },
        { type: "h", text: "Triggered activity" },
        {
          type: "table",
          headers: ["", "EAD (early)", "DAD (delayed)"],
          rows: [
            ["Timing", "During repolarisation (phase 2 or 3)", "After full repolarisation (phase 4)"],
            ["Mechanism", "Prolonged AP (e.g. ↑ QT) reactivates inward currents", "Intracellular Ca²⁺ overload (↑ entry or SR release)"],
            ["Key channels", "L-type Ca²⁺ (I_Ca,L) ± late Na⁺ (I_Na,L)", "Na⁺/Ca²⁺ exchanger (3 Na⁺ in / 1 Ca²⁺ out) → transient inward current"],
            ["Result", "Premature AP → tachyarrhythmia", "Premature AP → tachyarrhythmia"],
          ],
        },
        { type: "h", text: "Re-entry and conduction block" },
        {
          type: "p",
          text: "**Re-entry** needs a **one-way block** plus different conduction velocities and refractory periods, so the impulse recirculates in a closed loop and becomes self-sustaining.",
        },
        {
          type: "p",
          text: "**Conduction block** is failure or delay of propagation: **partial** (delayed) or **complete** (interrupted), leading to bradyarrhythmias or heart block.",
        },
      ],
    },
    {
      id: "refractory-ecg",
      title: "Refractory periods and the ECG",
      slide: 12,
      blocks: [
        {
          type: "table",
          headers: ["Period", "Definition", "Timing"],
          rows: [
            ["Absolute (ARP)", "No new AP regardless of stimulus strength", "Phase 0 through most of phase 3"],
            ["Relative (RRP)", "New AP only with a stronger-than-normal stimulus", "Late phase 3, as excitability recovers"],
          ],
        },
        {
          type: "table",
          headers: ["ECG component", "Meaning"],
          rows: [
            ["P wave", "Atrial depolarisation"],
            ["QRS", "Ventricular depolarisation (phase 0)"],
            ["ST segment", "Plateau (phase 2)"],
            ["T wave", "Ventricular repolarisation (phase 3)"],
            ["QT interval", "≈ Ventricular AP duration"],
          ],
        },
      ],
    },
    {
      id: "classification",
      title: "Classification of arrhythmias",
      slide: 14,
      blocks: [
        {
          type: "table",
          headers: ["Bradyarrhythmias & conduction", "Supraventricular tachyarrhythmias", "Ventricular tachyarrhythmias"],
          rows: [
            ["Sinus bradycardia", "Sinus tachycardia", "VT: monomorphic"],
            ["Sinus arrest and exit block", "Multifocal atrial tachycardia", "VT: polymorphic"],
            ["AV block: 1st, 2nd, 3rd degree", "AV re-entrant tachycardia", "Ventricular fibrillation"],
            ["", "Atrial flutter", ""],
            ["", "Atrial fibrillation", ""],
          ],
        },
      ],
    },
    {
      id: "rhythms",
      title: "Rhythm atlas: interactive ECG",
      slide: 15,
      blocks: [
        {
          type: "callout",
          tone: "info",
          title: "How to use",
          text: "Pick a rhythm to see an animated illustrative strip with its mechanism, ECG features and drug notes. Strips are teaching illustrations, not patient ECGs.",
        },
        { type: "diagram", name: "ecg-atlas" },
      ],
    },
  ],
  keyPoints: [
    "Conduction: SA → internodal → AV (0.1 s delay) → His → bundle branches → Purkinje → myocytes.",
    "Ventricular AP: 0 Na⁺ in, 1 K⁺ out (I_to), 2 Ca²⁺ in plateau, 3 K⁺ out, 4 rest −90 mV.",
    "Pacemaker AP: phases 4 (I_f, I_Ca,T), 0 (I_Ca,L), 3 (I_K); phase 4 slope sets rate.",
    "EAD: prolonged AP/QT, phase 2-3. DAD: Ca²⁺ overload via NCX, phase 4.",
    "Re-entry requires a one-way block.",
    "β-blockers, non-DHP CCBs and digoxin slow the SA/AV node.",
    "AF needs anticoagulation; VF needs CPR and defibrillation.",
  ],
  flashcards: [
    { q: "Intrinsic rates of SA node, AV node and Purkinje fibres?", a: "≈ 60-100, ≈ 40-60, ≈ 20-40 bpm." },
    { q: "AV nodal delay?", a: "≈ 0.1 s." },
    { q: "Phase 0 of the ventricular AP?", a: "Rapid Na⁺ influx (I_Na)." },
    { q: "Phase 2 of the ventricular AP?", a: "Plateau: L-type Ca²⁺ influx balanced by K⁺ efflux." },
    { q: "Resting membrane potential and its channel?", a: "≈ −90 mV; I_K1 inward rectifier." },
    { q: "Which phases does the pacemaker AP have?", a: "4, 0 and 3 only." },
    { q: "Main current of SA node phase 4?", a: "I_f (HCN 'funny' channel): slow Na⁺ influx." },
    { q: "Main depolarising current of the SA node?", a: "I_Ca,L (L-type Ca²⁺)." },
    { q: "EAD vs DAD timing?", a: "EAD: phase 2-3 (repolarisation). DAD: phase 4 (after repolarisation)." },
    { q: "Mechanism of DAD?", a: "Ca²⁺ overload activating the Na⁺/Ca²⁺ exchanger → transient inward current." },
    { q: "Requirement for re-entry?", a: "One-way block plus different conduction velocities and refractory periods." },
    { q: "ARP vs RRP?", a: "ARP: no AP possible. RRP: AP only with a stronger stimulus (late phase 3)." },
    { q: "QT interval approximates?", a: "Ventricular AP duration." },
    { q: "PR > 200 ms with no dropped beats?", a: "First-degree AV block." },
    { q: "Mobitz I vs Mobitz II?", a: "I: progressive PR lengthening then dropped QRS (AV node). II: constant PR, sudden dropped QRS (His-Purkinje)." },
    { q: "Rhythm with ≥ 3 P-wave morphologies?", a: "Multifocal atrial tachycardia (COPD, hypoxaemia, theophylline)." },
    { q: "Atrial flutter rates with 2:1 block?", a: "Atrial ≈ 300, ventricular ≈ 150 bpm." },
    { q: "ECG of atrial fibrillation?", a: "No P waves, irregularly irregular rhythm; atrial rate 350-600." },
    { q: "What to avoid in pre-excited AF?", a: "AV nodal blockers." },
  ],
  mcqs: [
    {
      q: "The plateau of the ventricular action potential is mainly due to:",
      options: ["Fast Na⁺ influx", "L-type Ca²⁺ influx", "I_f current", "I_K1 efflux"],
      answer: 1,
      explanation: "Phase 2 is maintained by L-type Ca²⁺ influx balanced by K⁺ efflux.",
    },
    {
      q: "Which current mainly produces the SA node upstroke?",
      options: ["I_Na", "I_Ca,L", "I_f", "I_to"],
      answer: 1,
      explanation: "SA node phase 0 is Ca²⁺-mediated through L-type channels.",
    },
    {
      q: "Heart rate is mainly determined by:",
      options: ["Phase 0 amplitude", "Phase 4 slope of the SA node", "Plateau length", "QRS width"],
      answer: 1,
      explanation: "The slope of diastolic depolarisation sets the rate.",
    },
    {
      q: "Delayed afterdepolarisations are typically caused by:",
      options: ["QT prolongation", "Intracellular Ca²⁺ overload", "Hypokalaemia alone", "Fast Na⁺ channel block"],
      answer: 1,
      explanation: "Ca²⁺ overload drives the Na⁺/Ca²⁺ exchanger in phase 4.",
    },
    {
      q: "An ECG shows progressively lengthening PR intervals followed by a dropped QRS. Diagnosis?",
      options: ["First-degree block", "Mobitz I", "Mobitz II", "Third-degree block"],
      answer: 1,
      explanation: "Mobitz I (Wenckebach) shows progressive PR prolongation.",
    },
    {
      q: "A COPD patient on theophylline has an irregular tachycardia with 3 P-wave shapes. Diagnosis?",
      options: ["Atrial fibrillation", "Multifocal atrial tachycardia", "Atrial flutter", "Sinus tachycardia"],
      answer: 1,
      explanation: "MAT is associated with COPD, hypoxaemia and theophylline.",
    },
    {
      q: "Sawtooth waves with a ventricular rate of 150 bpm suggest:",
      options: ["Atrial flutter with 2:1 conduction", "AVRT", "VF", "MAT"],
      answer: 0,
      explanation: "Typical flutter: atrial ~300, ventricular ~150 with 2:1 conduction.",
    },
    {
      q: "Which drug class does NOT typically slow AV nodal conduction?",
      options: ["β-blockers", "Verapamil", "Digoxin", "Dihydropyridine CCBs"],
      answer: 3,
      explanation: "The slides list β-blockers, non-DHP CCBs and digoxin as nodal-slowing drugs.",
    },
    {
      q: "Re-entry requires:",
      options: ["A one-way block", "Increased automaticity", "Ca²⁺ overload", "QT prolongation"],
      answer: 0,
      explanation: "A unidirectional block and differing conduction/refractoriness allow recirculation.",
    },
    {
      q: "The immediate management of ventricular fibrillation is:",
      options: ["Adenosine", "CPR and defibrillation", "Digoxin", "Anticoagulation"],
      answer: 1,
      explanation: "VF is a cardiac arrest rhythm.",
    },
  ],
};
