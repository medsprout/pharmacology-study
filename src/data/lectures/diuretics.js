export default {
  id: "diuretics",
  title: "Diuretics",
  short: "Diuretics",
  category: "cardio",
  lecturer: "Dr. Reyadh Al-Rashidi",
  source: "Lecture 3.pdf",
  slides: { prefix: "diuretics", count: 14 },
  summary:
    "Nephron sites of action, loop, thiazide, potassium-sparing, carbonic anhydrase and osmotic diuretics: mechanisms, indications and adverse effects.",
  sections: [
    {
      id: "outcomes",
      title: "Learning outcomes and classification",
      slide: 2,
      blocks: [
        {
          type: "list",
          items: [
            "Identify the nephron sites of action of diuretics.",
            "Explain the mechanisms of the major diuretic classes.",
            "Select diuretics according to clinical indications.",
            "Recognise important adverse effects and safety precautions.",
          ],
        },
        { type: "diagram", name: "nephron" },
        {
          type: "table",
          headers: ["Class", "Representative drugs", "Main site"],
          rows: [
            ["Loop", "Furosemide, bumetanide, torsemide, ethacrynic acid", "Thick ascending limb"],
            ["Thiazide / thiazide-like", "Hydrochlorothiazide, chlorthalidone, indapamide, metolazone", "Distal convoluted tubule"],
            ["Potassium-sparing", "Spironolactone, eplerenone, amiloride, triamterene", "Collecting tubule"],
            ["Carbonic anhydrase inhibitors", "Acetazolamide", "Proximal tubule"],
            ["Osmotic", "Mannitol, urea", "Proximal tubule / descending limb"],
          ],
        },
      ],
    },
    {
      id: "loop",
      title: "1. Loop diuretics",
      slide: 5,
      blocks: [
        { type: "chips", items: ["Furosemide", "Torsemide", "Ethacrynic acid", "Bumetanide"] },
        {
          type: "list",
          items: [
            "Inhibit the luminal **Na⁺/K⁺/2Cl⁻ co-transporter (NKCC2)** in the **thick ascending limb**.",
            "The **most efficacious** diuretic class.",
            "↑ Excretion of Na⁺, Cl⁻, K⁺, **Ca²⁺ and Mg²⁺**; ↑ urine output; ↓ medullary concentration gradient (↓ urine-concentrating ability).",
          ],
        },
        { type: "h", text: "Indications" },
        {
          type: "list",
          items: [
            "Hypertension",
            "Acute pulmonary oedema and other oedematous conditions",
            "Hyperkalaemia",
            "Acute kidney injury (selected clinical situations)",
          ],
        },
        { type: "h", text: "Adverse effects" },
        {
          type: "table",
          headers: ["Adverse effect", "Note"],
          rows: [
            ["Hypokalaemic metabolic alkalosis", "Potassium and acid-base disturbance"],
            ["Hypomagnesaemia", "Magnesium depletion"],
            ["Ototoxicity", "Usually reversible"],
            ["Hyperuricaemia", "May precipitate gout"],
            ["Sulfonamide-related allergy", "Ethacrynic acid is the exception"],
          ],
        },
      ],
    },
    {
      id: "thiazide",
      title: "2. Thiazide diuretics",
      slide: 8,
      blocks: [
        { type: "chips", items: ["Hydrochlorothiazide", "Chlorthalidone", "Metolazone", "Indapamide"] },
        {
          type: "list",
          items: [
            "Block the **Na⁺/Cl⁻ cotransporter (NCC)** in the **distal convoluted tubule**.",
            "↑ Sodium and water excretion (natriuresis and diuresis).",
            "**Enhance calcium reabsorption** (↓ urinary Ca²⁺).",
          ],
        },
        { type: "h", text: "Indications" },
        {
          type: "list",
          items: ["Hypertension", "Heart failure (volume management)", "Nephrolithiasis due to **hypercalciuria**"],
        },
        { type: "h", text: "Adverse effects" },
        {
          type: "table",
          headers: ["Adverse effect", "Clinical consequence"],
          rows: [
            ["Hyponatraemia", "Low serum sodium"],
            ["Hypokalaemia", "Low serum potassium"],
            ["Hypomagnesaemia", "Low serum magnesium"],
            ["Hyperuricaemia", "May trigger an acute gout attack"],
            ["Hyperglycaemia", "Impaired glucose regulation"],
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Loop vs thiazide calcium",
          text: "Loop diuretics **increase** urinary Ca²⁺; thiazides **decrease** it. That is why thiazides treat hypercalciuric stones.",
        },
      ],
    },
    {
      id: "k-sparing",
      title: "3. Potassium-sparing diuretics",
      slide: 11,
      blocks: [
        {
          type: "compare",
          columns: [
            {
              title: "Aldosterone antagonists (MRAs)",
              tone: "primary",
              note: "Spironolactone, eplerenone: block the mineralocorticoid receptor.",
              items: [
                "**Spironolactone:** primary hyperaldosteronism; HFrEF and resistant hypertension; cirrhosis with ascites; hypokalaemia; hirsutism/acne",
                "**Eplerenone:** HFrEF; post-MI with LV systolic dysfunction; resistant hypertension",
              ],
            },
            {
              title: "Non-aldosterone antagonists (ENaC blockers)",
              tone: "secondary",
              note: "Amiloride, triamterene: block epithelial Na⁺ channels independently of aldosterone.",
              items: [
                "**Amiloride:** prevent diuretic-induced hypokalaemia; adjunct for hypertension/oedema",
                "**Triamterene:** prevent thiazide-induced hypokalaemia; adjunct for hypertension/oedema",
              ],
            },
          ],
        },
        { type: "h", text: "Adverse effects: aldosterone antagonists" },
        {
          type: "table",
          headers: ["Adverse effect", "Clinical relevance"],
          rows: [
            ["Hyperkalaemia", "Monitor K⁺ and renal function; risk ↑ with ACEi/ARBs"],
            ["Gynaecomastia", "Antiandrogen effect; mainly spironolactone (less with eplerenone)"],
            ["Menstrual irregularities", "Hormonal receptor effects; more with spironolactone"],
            ["GI upset / nausea", "May reduce tolerability"],
            ["Lethargy / confusion", "Nonspecific; check electrolytes and clinical status"],
          ],
        },
        { type: "h", text: "Adverse effects: amiloride and triamterene" },
        {
          type: "table",
          headers: ["Adverse effect", "Clinical relevance"],
          rows: [
            ["Hyperkalaemia (K⁺ retention)", "Monitor K⁺, especially in CKD or with ACEi/ARBs"],
            ["↑ Blood urea nitrogen", "May indicate volume depletion or reduced renal function"],
            ["↑ Uric acid", "May aggravate gout"],
            ["Leg cramps", "Assess hydration and electrolytes"],
          ],
        },
      ],
    },
    {
      id: "other",
      title: "4. Other diuretics",
      slide: 14,
      blocks: [
        {
          type: "compare",
          columns: [
            {
              title: "Carbonic anhydrase inhibitors",
              tone: "primary",
              note: "Acetazolamide: ↑ urinary Na⁺ and water excretion.",
              items: ["Open-angle glaucoma", "Increased intracranial pressure"],
            },
            {
              title: "Osmotic diuretics",
              tone: "secondary",
              note: "Mannitol, urea.",
              items: ["Increased intracranial pressure"],
            },
          ],
        },
      ],
    },
  ],
  keyPoints: [
    "Loop: NKCC2 in the thick ascending limb, most efficacious; hypokalaemic alkalosis, ototoxicity.",
    "Thiazide: NCC in the DCT; ↓ urinary Ca²⁺; hyponatraemia, hypokalaemia, hyperglycaemia, hyperuricaemia.",
    "MRAs (spironolactone, eplerenone) and ENaC blockers (amiloride, triamterene) spare K⁺; risk hyperkalaemia with ACEi/ARBs.",
    "Spironolactone causes gynaecomastia; eplerenone much less.",
    "Acetazolamide: glaucoma, raised ICP. Mannitol: raised ICP.",
  ],
  flashcards: [
    { q: "Transporter blocked by loop diuretics?", a: "NKCC2 (Na⁺/K⁺/2Cl⁻) in the thick ascending limb." },
    { q: "Transporter blocked by thiazides?", a: "NCC (Na⁺/Cl⁻) in the distal convoluted tubule." },
    { q: "Most efficacious diuretic class?", a: "Loop diuretics." },
    { q: "Acid-base disturbance with loop diuretics?", a: "Hypokalaemic metabolic alkalosis." },
    { q: "Loop diuretic without sulfonamide allergy risk?", a: "Ethacrynic acid." },
    { q: "Indications for loop diuretics?", a: "Hypertension, acute pulmonary oedema/oedema, hyperkalaemia, selected AKI." },
    { q: "Thiazide effect on calcium?", a: "↑ Ca²⁺ reabsorption (↓ urinary Ca²⁺); used for hypercalciuric stones." },
    { q: "Metabolic adverse effects of thiazides?", a: "Hyperglycaemia and hyperuricaemia (plus ↓ Na⁺, K⁺, Mg²⁺)." },
    { q: "Spironolactone indications?", a: "Primary hyperaldosteronism, HFrEF, resistant HTN, cirrhotic ascites, hypokalaemia, hirsutism/acne." },
    { q: "Eplerenone indications?", a: "HFrEF, post-MI LV dysfunction, resistant hypertension." },
    { q: "Why less gynaecomastia with eplerenone?", a: "Less antiandrogen effect than spironolactone." },
    { q: "Amiloride/triamterene mechanism?", a: "Block epithelial Na⁺ channels (ENaC), independent of aldosterone." },
    { q: "Acetazolamide uses?", a: "Open-angle glaucoma, increased intracranial pressure." },
    { q: "Mannitol use?", a: "Increased intracranial pressure." },
  ],
  mcqs: [
    {
      q: "Which diuretic is most appropriate for acute pulmonary oedema?",
      options: ["Hydrochlorothiazide", "Furosemide", "Spironolactone", "Acetazolamide"],
      answer: 1,
      explanation: "Loop diuretics are the most efficacious and are used for acute pulmonary oedema.",
    },
    {
      q: "A patient with recurrent calcium kidney stones and hypercalciuria should receive:",
      options: ["Furosemide", "A thiazide", "Mannitol", "Acetazolamide"],
      answer: 1,
      explanation: "Thiazides enhance Ca²⁺ reabsorption and reduce urinary calcium.",
    },
    {
      q: "Hearing loss after high-dose IV diuretic suggests:",
      options: ["Thiazide", "Loop diuretic ototoxicity", "Amiloride", "Mannitol"],
      answer: 1,
      explanation: "Ototoxicity (usually reversible) is a loop diuretic adverse effect.",
    },
    {
      q: "A patient with sulfonamide allergy needs a loop diuretic. Choose:",
      options: ["Furosemide", "Bumetanide", "Ethacrynic acid", "Torsemide"],
      answer: 2,
      explanation: "Ethacrynic acid is the exception to sulfonamide-related allergy.",
    },
    {
      q: "A man on spironolactone develops breast enlargement. Switch to:",
      options: ["Amiloride", "Eplerenone", "Triamterene", "Furosemide"],
      answer: 1,
      explanation: "Eplerenone is an MRA with much less antiandrogen effect.",
    },
    {
      q: "Hyperkalaemia risk with spironolactone is greatest when combined with:",
      options: ["Furosemide", "ACE inhibitors or ARBs", "Thiazides", "Calcium supplements"],
      answer: 1,
      explanation: "ACEi/ARBs also raise K⁺.",
    },
    {
      q: "Which diuretic causes hyperglycaemia?",
      options: ["Hydrochlorothiazide", "Amiloride", "Mannitol", "Acetazolamide"],
      answer: 0,
      explanation: "Thiazides impair glucose regulation.",
    },
    {
      q: "Acetazolamide acts mainly at the:",
      options: ["Proximal tubule", "Thick ascending limb", "Distal convoluted tubule", "Collecting tubule"],
      answer: 0,
      explanation: "Carbonic anhydrase inhibitors act in the proximal tubule.",
    },
  ],
};
