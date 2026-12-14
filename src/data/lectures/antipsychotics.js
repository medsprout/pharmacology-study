export default {
  id: "antipsychotics",
  title: "Antipsychotic Drugs",
  short: "Antipsychotics",
  category: "cns",
  lecturer: "Ph. Murtadha Abdulameer",
  source: "Lecture 2.pdf",
  slides: { prefix: "antipsychotics", count: 22 },
  summary:
    "Schizophrenia and dopamine, first- versus second-generation antipsychotics, D₂ occupancy and EPS, therapeutic uses, adverse effects, clozapine for refractory disease and neuroleptic malignant syndrome.",
  sections: [
    {
      id: "schizophrenia",
      title: "Schizophrenia",
      slide: 2,
      blocks: [
        {
          type: "p",
          text: "A **chronic psychiatric disorder** with disturbances in thought, perception and behaviour. The neurotransmitter most strongly linked to psychotic disorders is [[dopamine]].",
        },
        {
          type: "callout",
          tone: "info",
          title: "Key concept",
          text: "**Positive symptoms** are believed to be caused by **excess dopamine in the mesolimbic tract**.",
        },
        {
          type: "compare",
          columns: [
            {
              title: "Positive symptoms",
              tone: "primary",
              note: "Deviant symptoms: present but should be absent; loss of touch with reality.",
              items: ["Hallucinations", "Delusions", "Disorganized behaviour & speech"],
            },
            {
              title: "Negative symptoms",
              tone: "secondary",
              note: "Deficit symptoms: absence of normal characteristics.",
              items: ["Apathy", "Anhedonia", "Blunted affect", "Poverty of speech"],
            },
            {
              title: "Cognitive symptoms",
              tone: "accent",
              note: "Abnormal thinking, poor decision-making and problem-solving, communication problems, strange behaviour.",
              items: ["Thought disorders", "Bizarre behaviour"],
            },
          ],
        },
      ],
    },
    {
      id: "role",
      title: "What antipsychotics do",
      slide: 4,
      blocks: [
        {
          type: "p",
          text: "Used primarily for **schizophrenia**, but also effective in other psychotic and manic states. They are **not curative** and do not eliminate chronic thought disorders, but they:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Decrease the intensity of hallucinations and delusions.",
            "Permit the person with schizophrenia to function in a supportive environment.",
          ],
        },
      ],
    },
    {
      id: "classification",
      title: "Classification",
      slide: 5,
      blocks: [
        {
          type: "table",
          headers: ["", "First generation (typical)", "Second generation (atypical)"],
          rows: [
            ["Examples", "Low potency: chlorpromazine · High potency: haloperidol, fluphenazine, trifluoperazine", "Risperidone, olanzapine, aripiprazole"],
            ["Mechanism", "D₂ antagonism", "5-HT₂A / D₂ antagonism · rapid D₂ dissociation · 5-HT₁A agonism (some)"],
            ["Other effects", "Antagonism of M₁, H₁ and α₁ receptors, among others", "Antagonism of M₁, H₁, 5-HT₂C and α₁ receptors, among others"],
            ["EPS risk", "High D₂ occupancy → high EPS risk", "Lower (lower D₂ affinity than haloperidol)"],
          ],
        },
        { type: "h", text: "First-generation antipsychotics" },
        {
          type: "p",
          text: "Also called **typical** antipsychotics. They act mainly as **antagonists at brain dopamine D₂ receptors**, and also block muscarinic, histamine H₁ and α-adrenergic receptors.",
        },
        { type: "diagram", name: "d2-occupancy" },
        { type: "h", text: "Second-generation antipsychotics" },
        {
          type: "list",
          items: [
            "SGAs are **5-HT₂A antagonists** (very high affinity).",
            "SGAs **dissociate rapidly from D₂ receptors**, letting endogenous dopamine reoccupy the receptor.",
            "Some SGAs are **5-HT₁A agonists**.",
          ],
        },
      ],
    },
    {
      id: "actions",
      title: "III. Actions: choosing between drugs",
      slide: 11,
      blocks: [
        {
          type: "list",
          items: [
            "Choice is based mainly on differences in **adverse effects** and possible differences in efficacy.",
            "For about **70%** of patients, first- and second-generation drugs are equally effective for **positive symptoms**.",
            "Evidence favours SGAs for **negative symptoms and cognition**, lower risk of **tardive dyskinesia** and other EPS, and smaller **prolactin** rises.",
            "Some SGAs cause more **weight gain and lipid rises**. A small percentage develop **diabetes mellitus**, most often with **clozapine and olanzapine**.",
          ],
        },
      ],
    },
    {
      id: "uses",
      title: "IV. Therapeutic uses",
      slide: 12,
      blocks: [
        {
          type: "table",
          headers: ["Use", "Drug(s)"],
          rows: [
            ["Schizophrenia", "All antipsychotics"],
            ["Nausea and vomiting", "Older agents (most commonly prochlorperazine); olanzapine for acute and delayed chemotherapy-induced nausea"],
            ["Disruptive behaviour and irritability in autism", "Risperidone, aripiprazole"],
            ["Tic disorder", "Risperidone, haloperidol"],
            ["Bipolar depression", "Quetiapine"],
            ["Intractable hiccups", "Chlorpromazine"],
          ],
        },
      ],
    },
    {
      id: "adverse",
      title: "V. Adverse effects",
      slide: 13,
      blocks: [
        {
          type: "chips",
          tone: "warning",
          items: [
            "Urinary retention",
            "Weight gain",
            "Seizure",
            "Sedation",
            "Extrapyramidal symptoms",
            "Postural hypotension",
            "Sexual dysfunction",
            "Arrhythmias and sudden cardiac death",
            "Dry mouth",
          ],
        },
        { type: "h", text: "Extrapyramidal effects: timeline after starting treatment" },
        {
          type: "table",
          headers: ["Onset", "Effect", "Features"],
          rows: [
            ["Hours to days", "Acute dystonia", "Oculogyric crisis, tongue protrusion, torticollis"],
            ["Days to weeks", "Pseudoparkinsonism", "Tremor, cogwheel rigidity, shuffling gait"],
            ["Days to weeks", "Akathisia", "Restlessness, e.g. compelling urge to tap one's feet"],
            ["Months to years", "Tardive dyskinesia", "Grimacing, excessive blinking, lip smacking"],
          ],
        },
      ],
    },
    {
      id: "adherence",
      title: "Adherence, cautions and maintenance",
      slide: 15,
      blocks: [
        { type: "h", text: "Challenges to adherence" },
        {
          type: "p",
          text: "Poor insight, denial of illness, cognitive impairment (e.g. memory), adverse effects and stigma. **Long-acting injectables (LAIs)** may not prevent all non-adherence, but they show the clinician whether doses were received, so missed appointments can be acted on.",
        },
        { type: "h", text: "Cautions and contraindications" },
        {
          type: "list",
          items: [
            "All antipsychotics may **lower the seizure threshold**: use cautiously with seizure disorders or increased risk (e.g. alcohol withdrawal).",
            "**Increased mortality** in elderly patients with dementia-related behavioural disturbances and psychosis.",
            "In mood disorders, monitor for worsening mood and **suicidal ideation**.",
          ],
        },
        { type: "h", text: "Maintenance treatment" },
        {
          type: "list",
          items: [
            "Two or more psychotic episodes → maintenance for **at least 5 years**; some experts prefer indefinite therapy.",
            "Relapse may be lower with SGAs than FGAs, and lower with LAIs than oral agents.",
          ],
        },
      ],
    },
    {
      id: "clozapine",
      title: "Refractory patients: clozapine",
      slide: 18,
      blocks: [
        {
          type: "list",
          items: [
            "**10-20%** of patients respond insufficiently to first- and second-generation antipsychotics.",
            "**Advantage:** minimal risk of EPS.",
            "**Uses:** treatment-resistant schizophrenia (TRS) and patients at high risk of suicide.",
            "Because of serious adverse effects, use is **limited to refractory patients** or those with substantial suicide risk or previous attempts.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Consensus definition of TRS",
          text: "Persistent positive symptoms despite **≥ 2 trials** of antipsychotics at adequate dose and duration with documented adherence.",
        },
        {
          type: "flow",
          title: "Clinical path to confirmed TRS",
          steps: [
            "Trial 1: first-line antipsychotic (adequate dose, duration, adherence)",
            "Inadequate response → possible TRS → trial 2 with a second first-line antipsychotic",
            "Still resistant → confirmed TRS → start clozapine",
            "Clozapine-resistant → trial of ECT",
            "ECT-resistant TRS",
          ],
        },
      ],
    },
    {
      id: "nms",
      title: "Neuroleptic malignant syndrome (NMS)",
      slide: 21,
      blocks: [
        {
          type: "p",
          text: "A rare but potentially fatal reaction: **muscle rigidity, fever, altered mental status and stupor, autonomic instability** (unstable BP, tachycardia, tachypnoea, diaphoresis) and **myoglobinaemia**.",
        },
        {
          type: "callout",
          tone: "error",
          title: "Management",
          text: "Stop the antipsychotic and give supportive therapy. **Dantrolene** (skeletal muscle relaxant) or **bromocriptine** (dopamine agonist) may help.",
        },
      ],
    },
  ],
  keyPoints: [
    "Positive symptoms come from excess mesolimbic dopamine.",
    "FGAs are D₂ antagonists; efficacy at 60-75% D₂ occupancy, EPS above about 78%.",
    "SGAs: 5-HT₂A antagonism, rapid D₂ dissociation, some 5-HT₁A agonism.",
    "SGAs are better for negative symptoms and TD risk but cause more metabolic effects (clozapine, olanzapine).",
    "EPS timeline: dystonia (hours-days) → parkinsonism and akathisia (days-weeks) → tardive dyskinesia (months-years).",
    "Clozapine is for TRS (≥ 2 failed adequate trials) and high suicide risk.",
    "NMS: rigidity, fever, autonomic instability; treat with dantrolene or bromocriptine.",
  ],
  flashcards: [
    { q: "Positive symptoms of schizophrenia are due to?", a: "Excess dopamine in the mesolimbic tract." },
    { q: "List the negative symptoms.", a: "Apathy, anhedonia, blunted affect, poverty of speech." },
    { q: "Low- vs high-potency FGAs?", a: "Low: chlorpromazine. High: haloperidol, fluphenazine, trifluoperazine." },
    { q: "D₂ occupancy for efficacy vs EPS?", a: "Efficacy about 60-75%; EPS above about 78%." },
    { q: "Four pharmacological features of SGAs?", a: "5-HT₂A antagonism, rapid D₂ dissociation, 5-HT₁A agonism (some), other receptor effects." },
    { q: "Which SGAs most often cause diabetes?", a: "Clozapine and olanzapine." },
    { q: "Antipsychotic for intractable hiccups?", a: "Chlorpromazine." },
    { q: "Antipsychotic for bipolar depression?", a: "Quetiapine." },
    { q: "Antipsychotics for irritability in autism?", a: "Risperidone and aripiprazole." },
    { q: "Earliest EPS and its features?", a: "Acute dystonia (hours-days): oculogyric crisis, tongue protrusion, torticollis." },
    { q: "Latest-onset EPS?", a: "Tardive dyskinesia (months-years): grimacing, blinking, lip smacking." },
    { q: "Duration of maintenance after ≥ 2 psychotic episodes?", a: "At least 5 years; some prefer indefinite therapy." },
    { q: "Definition of treatment-resistant schizophrenia?", a: "Persistent positive symptoms despite ≥ 2 adequate antipsychotic trials with documented adherence." },
    { q: "Treatment of NMS?", a: "Stop the antipsychotic, supportive care, dantrolene or bromocriptine." },
  ],
  mcqs: [
    {
      q: "Antipsychotic efficacy is typically achieved at which D₂ receptor occupancy?",
      options: ["20-40%", "60-75%", "Above 90%", "Below 10%"],
      answer: 1,
      explanation: "Efficacy is seen at about 60-75% occupancy; EPS risk rises beyond about 78%.",
    },
    {
      q: "Which feature is characteristic of second-generation antipsychotics?",
      options: ["Pure D₂ antagonism", "Rapid dissociation from D₂ receptors", "Irreversible D₂ binding", "MAO inhibition"],
      answer: 1,
      explanation: "SGAs dissociate rapidly from D₂, and also block 5-HT₂A.",
    },
    {
      q: "A patient started haloperidol yesterday and now has torticollis and an oculogyric crisis. This is:",
      options: ["Tardive dyskinesia", "Acute dystonia", "Akathisia", "Neuroleptic malignant syndrome"],
      answer: 1,
      explanation: "Acute dystonia occurs within hours to days of starting treatment.",
    },
    {
      q: "Which antipsychotic is used for intractable hiccups?",
      options: ["Risperidone", "Chlorpromazine", "Quetiapine", "Aripiprazole"],
      answer: 1,
      explanation: "Chlorpromazine has long been used for intractable hiccups.",
    },
    {
      q: "Clozapine is reserved for refractory patients mainly because of:",
      options: ["High EPS risk", "Serious adverse effects", "Low efficacy", "High cost"],
      answer: 1,
      explanation: "Clozapine has minimal EPS risk but serious adverse effects limit it to refractory or high-suicide-risk patients.",
    },
    {
      q: "Treatment-resistant schizophrenia requires failure of at least:",
      options: ["1 adequate trial", "2 adequate trials", "3 trials including clozapine", "ECT"],
      answer: 1,
      explanation: "TRS = persistent positive symptoms despite ≥ 2 adequate antipsychotic trials with documented adherence.",
    },
    {
      q: "Fever, lead-pipe rigidity, confusion and labile BP after an antipsychotic suggest NMS. Which drug may help?",
      options: ["Cyproheptadine", "Dantrolene", "Haloperidol", "Physostigmine"],
      answer: 1,
      explanation: "Dantrolene (or bromocriptine) may help along with stopping the drug and supportive care.",
    },
    {
      q: "Evidence favours SGAs over FGAs for:",
      options: ["Positive symptoms in most patients", "Negative symptoms and lower tardive dyskinesia risk", "Less weight gain", "Lower diabetes risk"],
      answer: 1,
      explanation: "For ~70% both are equally effective on positive symptoms; SGAs are better for negative symptoms, cognition and TD risk.",
    },
    {
      q: "All antipsychotics carry a warning of increased mortality in:",
      options: ["Adolescents", "Elderly patients with dementia-related psychosis", "Pregnant women", "Patients with asthma"],
      answer: 1,
      explanation: "Increased mortality in elderly dementia-related behavioural disturbances and psychosis.",
    },
  ],
};
