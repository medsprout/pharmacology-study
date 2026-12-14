export default {
  id: "heart-failure",
  title: "Heart Failure",
  short: "Heart Failure",
  category: "cardio",
  lecturer: "Dr. Reyadh Al-Rashidi",
  source: "Lecture 4 1.pdf",
  slides: { prefix: "heart-failure", count: 19 },
  summary:
    "Determinants of blood pressure and cardiac output, HF mechanism, diagnosis and classification, goals of therapy, the four pillars of GDMT (ARNI/ACEi/ARB, β-blocker, MRA, SGLT2i), inotropes and digoxin.",
  sections: [
    {
      id: "objectives",
      title: "Learning objectives",
      slide: 2,
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "Define heart failure and explain the factors affecting cardiac output.",
            "Classify the major drugs used in heart failure.",
            "Explain the mechanisms of ACE inhibitors, ARBs, vasodilators, diuretics and β-blockers in HF.",
            "Discuss the mechanisms and benefits of ARNIs and SGLT2 inhibitors.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Key definition",
          text: "**Ejection fraction (EF)** is the percentage of blood ejected from a ventricle in each beat (normal **55-70%**).",
        },
      ],
    },
    {
      id: "physiology",
      title: "How blood pressure is determined",
      slide: 3,
      blocks: [
        { type: "formula", text: "BP = CO × SVR     CO = HR × SV     SV = EDV − ESV" },
        {
          type: "table",
          headers: ["Determinant of SV", "Meaning", "Effect"],
          rows: [
            ["Preload", "Ventricular filling / end-diastolic volume", "↑ Preload → ↑ SV"],
            ["Contractility", "Force of contraction", "↑ Contractility → ↑ SV"],
            ["Afterload", "Resistance to ejection / arterial pressure", "↑ Afterload → ↓ SV"],
          ],
        },
        {
          type: "compare",
          columns: [
            {
              title: "Factors raising SVR",
              tone: "primary",
              items: [
                "Arteriolar vasoconstriction",
                "Angiotensin II",
                "Norepinephrine, epinephrine",
                "Vasopressin (ADH)",
                "Endothelin-1",
                "↑ Sympathetic activity",
                "↑ Blood viscosity",
                "↓ Nitric oxide",
              ],
            },
            {
              title: "Factors affecting preload",
              tone: "secondary",
              items: [
                "Venous return (↑ fluid retention or venoconstriction; ↓ diuretics/venodilation)",
                "Renal Na⁺/water retention (RAAS, aldosterone, ADH)",
                "Venous tone (SNS venoconstriction ↑ return)",
                "Body position (supine/leg raise ↑; standing ↓)",
                "IV fluids ↑ preload",
              ],
            },
          ],
        },
        {
          type: "p",
          text: "BP is regulated by rapid neural reflexes and slower hormonal and renal mechanisms.",
        },
      ],
    },
    {
      id: "mechanism",
      title: "Mechanism and clinical presentation",
      slide: 4,
      blocks: [
        {
          type: "flow",
          title: "Pathophysiology",
          steps: [
            "Low cardiac output → fatigue, dizziness",
            "Neurohormonal activation (SNS + RAAS) → vasoconstriction, Na⁺/water retention",
            "Pulmonary congestion → breathlessness, orthopnoea, PND",
            "Systemic venous congestion → peripheral oedema, abdominal distension",
            "Fluid retention → rapid weight gain",
          ],
        },
        {
          type: "chips",
          items: [
            "Dyspnoea",
            "Orthopnoea",
            "Paroxysmal nocturnal dyspnoea",
            "Fatigue",
            "Rapid weight gain (≥ 2-3 kg in a few days)",
            "Peripheral oedema",
            "Abdominal distension ± ascites",
          ],
        },
      ],
    },
    {
      id: "diagnosis",
      title: "Diagnosis",
      slide: 5,
      blocks: [
        {
          type: "p",
          text: "**Suspect HF with:** exertional dyspnoea, orthopnoea, PND; peripheral oedema; weight gain ≥ 2 kg in 3 days; fatigue and reduced exercise tolerance; lung crackles; raised JVP or hepatomegaly.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Definition",
          text: "HF is a clinical syndrome from structural and/or functional cardiac abnormality that causes ↑ filling pressures and/or ↓ cardiac output with typical symptoms and signs. Diagnosis requires **all of**: typical symptoms/signs **+** objective evidence of cardiac dysfunction (usually echo) **+** supportive evidence (BNP/NT-proBNP, chest X-ray, ECG).",
        },
        {
          type: "table",
          headers: ["Investigation", "Role"],
          rows: [
            ["Echocardiography", "Key test: LVEF, chamber size, function, valves, structural disease"],
            ["BNP / NT-proBNP", "Supports diagnosis; severity and prognosis (especially when unsure)"],
            ["Chest X-ray", "Pulmonary congestion, cardiomegaly, pleural effusion"],
            ["ECG", "Underlying cause (ischaemia, arrhythmia), chamber enlargement"],
            ["Routine labs", "Renal function, electrolytes, TSH, Hb: precipitating causes and comorbidities"],
          ],
        },
        {
          type: "p",
          text: "**Echocardiography is the best initial and most informative test**: confirms the abnormality, measures LVEF, assesses chamber size, diastolic function and filling pressures, and finds valvular or structural causes.",
        },
      ],
    },
    {
      id: "classification",
      title: "Classification",
      slide: 6,
      blocks: [
        {
          type: "table",
          headers: ["Basis", "Categories"],
          rows: [
            ["Ejection fraction", "HFrEF ≤ 40% · HFmrEF 41-49% · HFpEF ≥ 50% · HFimpEF previously ≤ 40%, now > 40%"],
            ["Clinical stability", "Compensated (stable, controlled) · Decompensated (acute or subacute worsening)"],
            ["Congestion", "Congestive (fluid overload: pulmonary congestion, oedema, ↑ JVP) · Non-congestive"],
            ["Side affected", "Left (pulmonary congestion) · Right (systemic: oedema, hepatomegaly) · Biventricular"],
            ["Course", "Acute (sudden, e.g. acute pulmonary oedema) · Chronic"],
          ],
        },
        { type: "diagram", name: "ef-classes" },
        {
          type: "table",
          headers: ["Type", "LVEF", "Features"],
          rows: [
            ["HFrEF", "≤ 40%", "Dilated LV, ↓ systolic function, ↓ SV and CO; causes: ischaemic heart disease, dilated cardiomyopathy"],
            ["HFmrEF", "41-49%", "Mildly reduced contraction ± filling abnormalities; overlaps HFrEF and HFpEF"],
            ["HFpEF", "≥ 50%", "Thick, stiff LV; impaired relaxation (diastolic dysfunction); older age, hypertension, obesity, diabetes"],
            ["HFimpEF", "Previous ≤ 40%, now > 40%", "Response to treatment; continue GDMT (not a cure)"],
          ],
        },
        { type: "formula", text: "EF = SV ÷ EDV × 100%     e.g. 72 mL ÷ 120 mL × 100% = 60%" },
        {
          type: "callout",
          tone: "warning",
          title: "Key points",
          text: "A normal EF does not exclude HF. HFmrEF and HFpEF need evidence of elevated filling pressures (echo, natriuretic peptides or haemodynamics). Reference: AHA/ACC/HFSA 2022.",
        },
        { type: "h", text: "Compensated vs decompensated" },
        {
          type: "table",
          headers: ["Feature", "Compensated", "Decompensated"],
          rows: [
            ["Clinical status", "Stable", "Worsening / unstable"],
            ["Symptoms", "None or mild", "Increased / severe"],
            ["Congestion", "Absent or minimal", "Present (lungs and/or peripheral)"],
            ["Management", "Continue and optimise GDMT", "Escalate (often inpatient: IV diuretics, oxygen, vasodilators)"],
          ],
        },
      ],
    },
    {
      id: "goals",
      title: "Therapeutic targets",
      slide: 9,
      blocks: [
        {
          type: "chips",
          items: [
            "Reduce afterload",
            "Reduce preload",
            "Relieve congestion",
            "Prevent or reverse remodelling",
            "Inhibit neurohormonal overactivation",
            "Improve clinical outcomes",
          ],
        },
      ],
    },
    {
      id: "gdmt",
      title: "GDMT: the four pillars for HFrEF",
      slide: 10,
      blocks: [
        {
          type: "p",
          text: "**Guideline-directed medical therapy** improves symptoms, reduces hospitalisations and prolongs survival (AHA/ACC/HFSA 2022; ESC 2026).",
        },
        {
          type: "table",
          headers: ["Pillar", "Examples", "Mechanism", "Benefit"],
          rows: [
            ["1. ARNI / ACEi / ARB", "Sacubitril/valsartan, enalapril, valsartan", "Inhibit the RAAS", "↓ Mortality, ↓ HF hospitalisation, slows progression"],
            ["2. β-blocker", "Bisoprolol, carvedilol, metoprolol succinate", "Block sympathetic β stimulation", "↓ Mortality and hospitalisation; improves function and remodelling"],
            ["3. MRA", "Spironolactone, eplerenone", "Block aldosterone (mineralocorticoid) receptors", "↓ Mortality and hospitalisation; ↓ fluid retention and remodelling"],
            ["4. SGLT2 inhibitor", "Dapagliflozin, empagliflozin", "Inhibit renal SGLT2 → natriuresis and osmotic diuresis", "↓ HF hospitalisation and CV death; renal protection"],
          ],
        },
        {
          type: "callout",
          tone: "success",
          title: "Key takeaway",
          text: "Use **all four pillars together** (as tolerated) for the best outcomes in HFrEF.",
        },
      ],
    },
    {
      id: "raas",
      title: "ACE inhibitors and ARBs",
      slide: 11,
      blocks: [
        {
          type: "p",
          text: "**ACEi:** enalapril, lisinopril, captopril. **ARBs:** valsartan, losartan, candesartan.",
        },
        { type: "diagram", name: "raas" },
        {
          type: "table",
          headers: ["Effect", "Result"],
          rows: [
            ["↓ Afterload", "Arterial dilation (↓ resistance to LV ejection)"],
            ["↓ Aldosterone", "Natriuresis; ↓ Na⁺/H₂O retention"],
            ["↓ Preload", "↓ Circulating volume and filling pressures"],
            ["↓ Cardiac remodelling", "↓ Fibrosis and hypertrophy; preserves LV function"],
          ],
        },
        {
          type: "p",
          text: "**Benefits in HFrEF:** ↑ LVEF, ↓ pulmonary congestion, ↓ HF hospitalisation, ↑ survival.",
        },
      ],
    },
    {
      id: "arni",
      title: "Natriuretic peptides and sacubitril/valsartan (ARNI)",
      slide: 12,
      blocks: [
        {
          type: "flow",
          title: "Natriuretic peptide system",
          steps: [
            "Trigger: ↑ atrial stretch (volume) and ↑ ventricular wall stress",
            "Release of ANP, BNP, CNP",
            "NPR-A (guanylyl cyclase receptor) → ↑ cGMP → ↑ protein kinase G",
            "Kidney: ↑ natriuresis, ↑ diuresis, ↓ renin · Vessels: vasodilation · Adrenal: ↓ aldosterone · Heart: ↓ hypertrophy, fibrosis, remodelling",
            "Net: ↓ preload, ↓ afterload, ↓ wall stress (counter-regulates RAAS)",
          ],
        },
        {
          type: "p",
          text: "**Neprilysin (NEP)** degrades ANP/BNP/CNP. **Sacubitril** inhibits neprilysin, raising natriuretic peptide levels and effects.",
        },
        {
          type: "compare",
          columns: [
            {
              title: "Valsartan (ARB)",
              tone: "primary",
              items: ["Blocks Ang II at AT₁", "↓ Vasoconstriction", "↓ Aldosterone release", "↓ Na⁺/H₂O retention"],
            },
            {
              title: "Sacubitril (neprilysin inhibitor)",
              tone: "secondary",
              items: ["↑ Natriuretic peptides", "↑ Vasodilation", "↑ Natriuresis/diuresis", "↓ Remodelling (fibrosis)"],
            },
          ],
        },
        {
          type: "table",
          headers: ["Benefit vs ACEi (enalapril)", "Size"],
          rows: [
            ["↓ Cardiovascular death", "≈ 20%"],
            ["↓ HF hospitalisation", "≈ 21%"],
            ["↑ Ejection fraction", "≈ +4-6%"],
            ["↑ Symptoms and function", "↑ Exercise tolerance and quality of life"],
          ],
        },
        {
          type: "callout",
          tone: "error",
          title: "Key take-home",
          text: "First-line for HFrEF (LVEF ≤ 40%); superior to ACEi. Use **instead of** an ACEi or ARB (do not combine). When switching from an ACEi, allow a **36-hour washout** to reduce angioedema risk. Example brand: Entresto.",
        },
      ],
    },
    {
      id: "beta-blockers",
      title: "β-blockers",
      slide: 14,
      blocks: [
        {
          type: "list",
          items: [
            "Block cardiac **β₁ receptors**: ↓ heart rate, ↓ contractility, ↓ myocardial O₂ demand.",
            "Benefits: ↓ sympathetic overactivation (key driver of progression), ↓ remodelling (hypertrophy, fibrosis), ↓ hospitalisations, ↑ survival.",
            "Evidence-based agents: **bisoprolol, carvedilol, metoprolol succinate**.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Use",
          text: "In **stable, compensated** HF: **start low, titrate gradually**.",
        },
      ],
    },
    {
      id: "mra-sglt2",
      title: "MRAs and SGLT2 inhibitors",
      slide: 15,
      blocks: [
        {
          type: "compare",
          columns: [
            {
              title: "MRAs: spironolactone, eplerenone",
              tone: "primary",
              items: [
                "Block aldosterone at MR in collecting duct principal cells",
                "↓ Na⁺/water reabsorption; ↓ K⁺ and H⁺ loss (K⁺-sparing)",
                "↓ Fluid retention and congestion; ↓ fibrosis and hypertrophy; modest ↓ BP",
                "↓ HF hospitalisation, ↑ survival; indicated in HFrEF (≤ 40%)",
              ],
            },
            {
              title: "SGLT2 inhibitors: dapagliflozin, empagliflozin",
              tone: "secondary",
              items: [
                "Block SGLT2 in the proximal tubule: ↓ glucose and Na⁺ reabsorption",
                "Osmotic diuresis and natriuresis: mild decongestion",
                "↓ HF hospitalisation and CV death; ↓ remodelling",
                "Benefit in HFrEF **with and without diabetes**",
              ],
            },
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Loop diuretics",
          text: "If congestion persists despite GDMT (including MRA), **add a loop diuretic** such as furosemide and titrate to relieve congestion.",
        },
      ],
    },
    {
      id: "inotropes",
      title: "Positive inotropes and why CCBs are contraindicated",
      slide: 17,
      blocks: [
        {
          type: "table",
          headers: ["Drug", "Mechanism"],
          rows: [
            ["Digoxin", "Inhibits Na⁺/K⁺-ATPase → ↑ intracellular Na⁺ → ↓ Na⁺/Ca²⁺ exchanger → ↑ intracellular Ca²⁺"],
            ["Milrinone", "PDE3 inhibition → ↑ cAMP → ↑ Ca²⁺ entry and release"],
            ["Dopamine", "Dose-dependent adrenergic stimulation: β₁ activation (moderate-high dose) → ↑ cAMP (Gs) → ↑ Ca²⁺"],
          ],
        },
        {
          type: "p",
          text: "All lead to ↑ intracellular Ca²⁺ → actin-myosin interaction → **↑ contractile force**. Used in selected patients, e.g. acute decompensated HF or cardiogenic shock.",
        },
        {
          type: "callout",
          tone: "error",
          title: "Avoid non-DHP calcium-channel blockers",
          text: "**Verapamil and diltiazem** block L-type Ca²⁺ channels → ↓ Ca²⁺ influx → **negative inotropy**, which can worsen HF and precipitate decompensation.",
        },
      ],
    },
    {
      id: "digoxin",
      title: "Digoxin",
      slide: 18,
      blocks: [
        {
          type: "flow",
          title: "Cellular mechanism",
          steps: [
            "Inhibits Na⁺/K⁺-ATPase on the sarcolemma",
            "↑ Intracellular Na⁺",
            "↓ Na⁺/Ca²⁺ exchanger activity (less Ca²⁺ out)",
            "↑ Intracellular Ca²⁺ (↑ SR storage and release) → ↑ contractility",
          ],
        },
        {
          type: "p",
          text: "**Vagal effect:** central action and sensitised baroreceptor reflexes ↑ parasympathetic outflow: ↓ SA firing (negative chronotropy), ↓ AV conduction (negative dromotropy), ↑ AV refractory period → **rate control in AF**.",
        },
        {
          type: "table",
          headers: ["Indication", "Role"],
          rows: [
            ["HFrEF (symptomatic)", "Adjunct to relieve symptoms and ↓ hospitalisations (**no mortality benefit**)"],
            ["Atrial fibrillation", "Ventricular rate control, especially with HF or sedentary patients"],
          ],
        },
        { type: "h", text: "Adverse effects and toxicity" },
        {
          type: "table",
          headers: ["Type", "Features"],
          rows: [
            ["GI", "Nausea, vomiting, anorexia"],
            ["Visual", "Yellow-green vision (xanthopsia), halos, blurred vision"],
            ["Cardiac", "Bradycardia, AV block, ventricular arrhythmias (PVCs, VT/VF)"],
            ["CNS (toxicity)", "Confusion, delirium"],
          ],
        },
        {
          type: "p",
          text: "**Risk factors for toxicity:** renal impairment (↓ clearance), **hypokalaemia** (↑ binding to Na⁺/K⁺-ATPase), hypomagnesaemia, hypercalcaemia, interactions (amiodarone, verapamil, quinidine, macrolides).",
        },
        {
          type: "flow",
          title: "Managing digoxin toxicity",
          steps: [
            "Stop digoxin",
            "ECG monitoring; check K⁺, Mg²⁺, Ca²⁺ and renal function",
            "Correct: replete K⁺ (if low) and Mg²⁺; treat hypercalcaemia",
            "Digoxin immune Fab (DigiFab) for life-threatening toxicity",
            "Arrhythmias: atropine for symptomatic bradycardia; lidocaine or phenytoin for ventricular arrhythmias (avoid amiodarone)",
          ],
        },
      ],
    },
  ],
  keyPoints: [
    "BP = CO × SVR; CO = HR × SV; SV depends on preload, contractility and afterload.",
    "Echo is the best test; HFrEF ≤ 40%, HFmrEF 41-49%, HFpEF ≥ 50%.",
    "Four pillars for HFrEF: ARNI/ACEi/ARB + β-blocker + MRA + SGLT2i.",
    "ARNI replaces ACEi/ARB; 36-hour washout after an ACEi (angioedema).",
    "Avoid verapamil and diltiazem in HF (negative inotropy).",
    "Digoxin: no mortality benefit; toxicity worse with hypokalaemia; antidote DigiFab.",
  ],
  flashcards: [
    { q: "Normal ejection fraction?", a: "55-70%." },
    { q: "Formula for stroke volume?", a: "SV = EDV − ESV." },
    { q: "Formula for ejection fraction?", a: "EF = SV ÷ EDV × 100%." },
    { q: "LVEF cut-offs for HFrEF, HFmrEF, HFpEF?", a: "≤ 40%, 41-49%, ≥ 50%." },
    { q: "What is HFimpEF?", a: "Previous LVEF ≤ 40% now > 40%; continue GDMT." },
    { q: "Best initial test for HF?", a: "Echocardiography." },
    { q: "Biomarker supporting HF diagnosis?", a: "BNP / NT-proBNP." },
    { q: "Four pillars of GDMT?", a: "ARNI/ACEi/ARB, β-blocker, MRA, SGLT2 inhibitor." },
    { q: "Three evidence-based β-blockers in HF?", a: "Bisoprolol, carvedilol, metoprolol succinate." },
    { q: "Sacubitril mechanism?", a: "Neprilysin inhibitor: ↑ natriuretic peptides." },
    { q: "Washout from ACEi before ARNI?", a: "36 hours (angioedema risk)." },
    { q: "SGLT2 inhibitors used in HF?", a: "Dapagliflozin, empagliflozin (with or without diabetes)." },
    { q: "Why avoid verapamil/diltiazem in HF?", a: "Negative inotropy can worsen HF." },
    { q: "Milrinone mechanism?", a: "PDE3 inhibition → ↑ cAMP → ↑ Ca²⁺." },
    { q: "Digoxin's mechanism?", a: "Na⁺/K⁺-ATPase inhibition → ↑ intracellular Ca²⁺; plus ↑ vagal tone." },
    { q: "Visual sign of digoxin toxicity?", a: "Yellow-green vision (xanthopsia), halos." },
    { q: "Electrolyte that most increases digoxin toxicity?", a: "Hypokalaemia (also hypomagnesaemia, hypercalcaemia)." },
    { q: "Antidote for life-threatening digoxin toxicity?", a: "Digoxin immune Fab (DigiFab)." },
  ],
  mcqs: [
    {
      q: "A patient has LVEF 45%. This is classified as:",
      options: ["HFrEF", "HFmrEF", "HFpEF", "HFimpEF"],
      answer: 1,
      explanation: "HFmrEF = LVEF 41-49%.",
    },
    {
      q: "Which is NOT one of the four pillars of GDMT for HFrEF?",
      options: ["SGLT2 inhibitor", "MRA", "Digoxin", "β-blocker"],
      answer: 2,
      explanation: "Digoxin is an adjunct with no mortality benefit.",
    },
    {
      q: "A patient on enalapril is switched to sacubitril/valsartan. The required washout is:",
      options: ["None", "12 hours", "36 hours", "7 days"],
      answer: 2,
      explanation: "A 36-hour washout reduces the risk of angioedema.",
    },
    {
      q: "Sacubitril increases natriuretic peptide levels by inhibiting:",
      options: ["ACE", "Neprilysin", "Renin", "PDE3"],
      answer: 1,
      explanation: "Neprilysin degrades ANP, BNP and CNP.",
    },
    {
      q: "Which drug should be avoided in HFrEF because of negative inotropy?",
      options: ["Amlodipine", "Verapamil", "Bisoprolol", "Dapagliflozin"],
      answer: 1,
      explanation: "Non-DHP CCBs (verapamil, diltiazem) block L-type Ca²⁺ channels.",
    },
    {
      q: "A patient on digoxin and furosemide has nausea and yellow vision. Which lab abnormality most likely contributed?",
      options: ["Hyperkalaemia", "Hypokalaemia", "Hypocalcaemia", "Hypernatraemia"],
      answer: 1,
      explanation: "Hypokalaemia increases digoxin binding to Na⁺/K⁺-ATPase.",
    },
    {
      q: "Ventricular arrhythmia from digoxin toxicity is treated with:",
      options: ["Amiodarone", "Lidocaine or phenytoin", "Verapamil", "Calcium chloride"],
      answer: 1,
      explanation: "Use lidocaine or phenytoin; avoid amiodarone. Give DigiFab if life-threatening.",
    },
    {
      q: "Milrinone increases contractility through:",
      options: ["Na⁺/K⁺-ATPase inhibition", "PDE3 inhibition and ↑ cAMP", "β₂ blockade", "L-type Ca²⁺ blockade"],
      answer: 1,
      explanation: "PDE3 inhibition raises cAMP and Ca²⁺.",
    },
    {
      q: "Persistent congestion despite full GDMT is best managed by adding:",
      options: ["A loop diuretic", "A non-DHP CCB", "A second ACEi", "An NSAID"],
      answer: 0,
      explanation: "Add a loop diuretic such as furosemide and titrate.",
    },
    {
      q: "The best initial and most informative test for diagnosing HF is:",
      options: ["Chest X-ray", "ECG", "Echocardiography", "BNP"],
      answer: 2,
      explanation: "Echo confirms the abnormality and measures LVEF.",
    },
  ],
};
