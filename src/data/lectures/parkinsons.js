export default {
  id: "parkinsons",
  title: "Parkinson's Disease",
  short: "Parkinson's",
  category: "cns",
  lecturer: "Dr. Hayder AlMoosawy",
  source: "Lecture 4.pdf",
  slides: { prefix: "parkinsons", count: 26 },
  summary:
    "Clinical overview and pathophysiology of Parkinson disease, the four drug strategies, levodopa/carbidopa, motor complications, MAO-B and COMT inhibitors, dopamine agonists, amantadine, antimuscarinics and prescribing safety.",
  sections: [
    {
      id: "overview",
      title: "Clinical overview",
      slide: 2,
      blocks: [
        {
          type: "list",
          items: [
            "A **progressive neurodegenerative movement disorder**, often asymmetric at onset.",
            "**Parkinsonism** requires **bradykinesia** plus **resting tremor or rigidity**; gait problems may develop later.",
            "**Non-motor** symptoms: constipation, hyposmia, sleep disturbance and depression.",
            "Diagnosis is **clinical**; exclude mimics such as drug-induced parkinsonism.",
          ],
        },
        {
          type: "chips",
          items: ["Resting tremor", "Bradykinesia", "Muscular rigidity", "Postural instability", "Shuffling gait", "Masked facies"],
        },
      ],
    },
    {
      id: "pathophysiology",
      title: "Pathophysiology",
      slide: 4,
      blocks: [
        { type: "h", text: "Primary parkinsonism" },
        {
          type: "list",
          items: [
            "The cause is unknown for most patients.",
            "Correlated with **destruction of dopaminergic neurons in the [[substantia nigra]]**, reducing dopamine action in the **corpus striatum** (basal ganglia motor control).",
            "The substantia nigra, part of the extrapyramidal system, supplies dopaminergic neurons ending in the neostriatum (**nigrostriatal pathway**): ↓ striatal dopamine → impaired motor output.",
          ],
        },
        { type: "h", text: "Secondary parkinsonism (pseudoparkinsonism)" },
        {
          type: "p",
          text: "Dopamine-receptor blockers such as **phenothiazines, metoclopramide and haloperidol** can cause parkinsonian symptoms. Use them with caution in Parkinson disease.",
        },
      ],
    },
    {
      id: "strategy",
      title: "Treatment strategy: four drug approaches",
      slide: 6,
      blocks: [
        {
          type: "table",
          headers: ["Approach", "Drugs"],
          rows: [
            ["Replace the precursor", "Levodopa + carbidopa or benserazide"],
            ["Stimulate dopamine receptors", "Pramipexole, ropinirole, rotigotine, apomorphine"],
            ["Reduce breakdown", "MAO-B inhibitors, COMT inhibitors"],
            ["Selected adjuncts", "Amantadine (dyskinesia); antimuscarinics (limited use)"],
          ],
        },
        { type: "h", text: "Choosing the first treatment" },
        {
          type: "list",
          items: [
            "Motor symptoms **affect quality of life** → offer **levodopa**.",
            "Symptoms **do not affect** quality of life → consider levodopa, a dopamine agonist or an MAO-B inhibitor.",
            "Levodopa gives the **greatest motor improvement**; fluctuations may develop with longer treatment.",
            "**Do not use ergot-derived dopamine agonists** first-line.",
          ],
        },
      ],
    },
    {
      id: "levodopa",
      title: "Levodopa",
      slide: 8,
      blocks: [
        { type: "h", text: "Mechanism and benefits" },
        {
          type: "list",
          items: [
            "Dopamine **cannot cross the blood-brain barrier**; levodopa enters the CNS via amino-acid transport.",
            "**Aromatic L-amino-acid decarboxylase** converts levodopa into dopamine in the brain.",
            "Improves **bradykinesia and rigidity**; tremor response is variable.",
            "Benefit is symptomatic, so response becomes less predictable as the disease progresses.",
          ],
        },
        { type: "diagram", name: "levodopa-pathway" },
        { type: "h", text: "Why combine with carbidopa or benserazide?" },
        {
          type: "list",
          items: [
            "They **inhibit peripheral levodopa decarboxylation**.",
            "They do not substantially enter the CNS, so central dopamine synthesis continues.",
            "More levodopa reaches the brain and **peripheral adverse effects fall**.",
            "**Co-careldopa** = levodopa/carbidopa; **co-beneldopa** = levodopa/benserazide.",
          ],
        },
        { type: "h", text: "Absorption and dose timing" },
        {
          type: "list",
          items: [
            "Absorbed mainly in the **small intestine**; delayed gastric emptying slows onset.",
            "**High-protein meals** may reduce the effect, especially with motor fluctuations; separate doses from meals if needed. A low-protein snack can reduce nausea.",
            "**Oral iron** reduces absorption: separate by about **2-3 hours**.",
          ],
        },
        { type: "h", text: "Adverse effects" },
        {
          type: "table",
          headers: ["Phase", "Effects"],
          rows: [
            ["Early", "Nausea, vomiting, dizziness, orthostatic hypotension"],
            ["Central", "Hallucinations, confusion, sleepiness (especially in vulnerable patients)"],
            ["Long-term", "Involuntary dyskinesia and motor response fluctuations"],
          ],
        },
        { type: "p", text: "Monitor function and adverse effects and use the lowest effective regimen." },
      ],
    },
    {
      id: "motor-complications",
      title: "Motor complications",
      slide: 13,
      blocks: [
        {
          type: "table",
          headers: ["Pattern", "Description"],
          rows: [
            ["Wearing-off", "Predictable return of symptoms before the next levodopa dose"],
            ["On-off fluctuations", "More abrupt or less predictable changes in mobility"],
            ["Peak-dose dyskinesia", "Involuntary movements during peak dopaminergic benefit"],
          ],
        },
        { type: "p", text: "A **symptom diary** helps guide specialist dose adjustment and add-on therapy." },
        { type: "h", text: "Managing wearing-off" },
        {
          type: "list",
          ordered: true,
          items: [
            "First check adherence, dose timing, constipation, gastric emptying and meal interactions.",
            "Optimise the levodopa schedule with a Parkinson specialist.",
            "Consider an adjunct: MAO-B inhibitor, COMT inhibitor or non-ergot dopamine agonist.",
            "For persistent dyskinesia despite adjustment, consider **amantadine**.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Note",
          text: "Diarrhoea shortens intestinal transit time of medicines. Some patients need admission for parenteral treatment such as **SC apomorphine**; **inhaled levodopa** or a **rotigotine patch** are other options.",
        },
      ],
    },
    {
      id: "interactions",
      title: "Levodopa interactions and safety rules",
      slide: 14,
      blocks: [
        {
          type: "list",
          items: [
            "Avoid combining levodopa with **non-selective MAO inhibitors** such as phenelzine.",
            "**Haloperidol and metoclopramide** block dopamine pathways and may worsen parkinsonism.",
            "**Pyridoxine (B₆)** reduces the action of unprotected levodopa, but not usually when carbidopa is present.",
          ],
        },
        {
          type: "callout",
          tone: "error",
          title: "No drug holidays",
          text: "Never stop or substantially delay Parkinson medicines: **acute akinesia** may occur.",
        },
      ],
    },
    {
      id: "maob",
      title: "MAO-B inhibitors",
      slide: 15,
      blocks: [
        { type: "chips", items: ["Selegiline", "Rasagiline", "Safinamide"] },
        {
          type: "list",
          items: [
            "Selectively inhibit **MAO-B in the brain** → ↓ dopamine breakdown → ↑ dopamine in the striatum.",
            "Used in **early disease** or added to levodopa to reduce wearing-off.",
            "**Safinamide** is an adjunct to levodopa in fluctuating disease.",
            "Risks: insomnia, nausea, hallucinations and serious drug interactions.",
          ],
        },
      ],
    },
    {
      id: "comt",
      title: "COMT inhibitors",
      slide: 17,
      blocks: [
        {
          type: "list",
          items: [
            "**Entacapone and opicapone** block peripheral COMT metabolism of levodopa, so more levodopa reaches the CNS and end-of-dose OFF time falls.",
            "Entacapone is given **with levodopa doses**.",
            "They are **adjuncts to levodopa**, not useful as monotherapy.",
          ],
        },
        { type: "h", text: "Adverse effects and cautions" },
        {
          type: "list",
          items: [
            "More levodopa effect → dyskinesia, hallucinations, postural hypotension.",
            "**Entacapone:** diarrhoea and **orange-brown urine**.",
            "**Tolcapone** blocks COMT peripherally and centrally but can cause **severe liver injury**: seldom used, liver monitoring mandatory.",
          ],
        },
      ],
    },
    {
      id: "agonists",
      title: "Dopamine agonists",
      slide: 19,
      blocks: [
        {
          type: "list",
          items: [
            "**Pramipexole, ropinirole and rotigotine** directly activate dopamine receptors.",
            "Pramipexole and ropinirole are oral; **rotigotine is a transdermal patch**.",
            "Treat mild early symptoms or add to levodopa for OFF periods.",
            "**Apomorphine** injection or infusion is a specialist option for advanced OFF episodes.",
          ],
        },
        { type: "h", text: "Adverse effects that matter" },
        {
          type: "list",
          items: [
            "Common: nausea, orthostatic hypotension, somnolence, hallucinations.",
            "**Sudden-onset sleep**: discuss driving and occupational hazards.",
            "**Impulse-control disorders**: gambling, shopping, binge eating, hypersexuality.",
            "Ask patients and family about behaviour; **do not stop suddenly**.",
          ],
        },
      ],
    },
    {
      id: "amantadine",
      title: "Amantadine and antimuscarinics",
      slide: 21,
      blocks: [
        {
          type: "compare",
          columns: [
            {
              title: "Amantadine",
              tone: "primary",
              items: [
                "**NMDA-receptor antagonism** plus modest dopaminergic actions.",
                "Main role: reducing troublesome **levodopa-induced dyskinesia**.",
                "Adverse: confusion, hallucinations, insomnia, oedema, **livedo reticularis**.",
                "Levodopa improves bradykinesia and rigidity; amantadine manages involuntary movements from chronic levodopa.",
              ],
            },
            {
              title: "Antimuscarinics",
              tone: "secondary",
              items: [
                "**Trihexyphenidyl, benztropine** reduce central muscarinic signalling.",
                "May help selected **tremor-predominant** patients; little effect on bradykinesia.",
                "Adverse: cognitive impairment, dry mouth, constipation, urinary retention.",
                "Avoid in most older adults and in dementia, glaucoma or prostatic obstruction.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "safety",
      title: "Prescribing safety",
      slide: 25,
      blocks: [
        {
          type: "list",
          items: [
            "Parkinson medicines are **time-critical**: do not omit, delay or abruptly stop doses (**no drug holidays**).",
            "Avoid **metoclopramide, prochlorperazine** and most dopamine-blocking antipsychotics.",
            "For hallucinations, first assess delirium triggers and review dopaminergic drugs.",
          ],
        },
      ],
    },
  ],
  keyPoints: [
    "Levodopa plus carbidopa or benserazide is the most effective symptomatic motor treatment.",
    "MAO-B and COMT inhibitors prolong dopaminergic benefit; COMT drugs need levodopa.",
    "Dopamine agonists can cause impulse-control disorders, hallucinations and sleep attacks.",
    "Amantadine helps dyskinesia; antimuscarinics have a limited, selective role.",
    "No drug holidays: abrupt withdrawal risks acute akinesia.",
  ],
  flashcards: [
    { q: "Definition of parkinsonism?", a: "Bradykinesia plus resting tremor or rigidity." },
    { q: "Pathology of primary Parkinson disease?", a: "Loss of dopaminergic neurons in the substantia nigra → ↓ dopamine in the corpus striatum (nigrostriatal pathway)." },
    { q: "Drugs causing secondary parkinsonism?", a: "Phenothiazines, metoclopramide, haloperidol (D₂ blockers)." },
    { q: "Why give carbidopa with levodopa?", a: "Inhibits peripheral decarboxylation: more levodopa reaches the brain and fewer peripheral side effects." },
    { q: "Co-careldopa vs co-beneldopa?", a: "Levodopa/carbidopa vs levodopa/benserazide." },
    { q: "Food and drug factors reducing levodopa absorption?", a: "High-protein meals and oral iron (separate by 2-3 h)." },
    { q: "Wearing-off vs peak-dose dyskinesia?", a: "Wearing-off: predictable return of symptoms before next dose. Peak-dose dyskinesia: involuntary movements at peak benefit." },
    { q: "Vitamin interaction with levodopa?", a: "Pyridoxine (B₆) reduces unprotected levodopa action; not usually with carbidopa." },
    { q: "Risk of abruptly stopping Parkinson drugs?", a: "Acute akinesia (no drug holidays)." },
    { q: "Name three MAO-B inhibitors.", a: "Selegiline, rasagiline, safinamide." },
    { q: "Entacapone side effects?", a: "Diarrhoea and orange-brown urine (plus levodopa-type effects)." },
    { q: "Why is tolcapone seldom used?", a: "Severe liver injury; mandatory liver monitoring." },
    { q: "Which dopamine agonist is a patch?", a: "Rotigotine." },
    { q: "Behavioural adverse effects of dopamine agonists?", a: "Impulse-control disorders: gambling, shopping, binge eating, hypersexuality; plus sudden sleep onset." },
    { q: "Main role of amantadine in PD?", a: "Reducing levodopa-induced dyskinesia (NMDA antagonism)." },
    { q: "Skin sign with amantadine?", a: "Livedo reticularis." },
    { q: "Which PD patients may benefit from antimuscarinics?", a: "Selected tremor-predominant patients; avoid in elderly, dementia, glaucoma, prostatism." },
  ],
  mcqs: [
    {
      q: "Carbidopa improves levodopa therapy because it:",
      options: ["Crosses the BBB and converts levodopa", "Inhibits peripheral dopa decarboxylase", "Inhibits COMT centrally", "Stimulates D₂ receptors"],
      answer: 1,
      explanation: "Carbidopa blocks peripheral decarboxylation and does not substantially enter the CNS.",
    },
    {
      q: "A PD patient's symptoms return predictably before each levodopa dose. This is:",
      options: ["On-off fluctuation", "Wearing-off", "Peak-dose dyskinesia", "Akathisia"],
      answer: 1,
      explanation: "Wearing-off is a predictable return of symptoms before the next dose.",
    },
    {
      q: "Which antiemetic should be avoided in Parkinson disease?",
      options: ["Domperidone", "Metoclopramide", "Ondansetron", "Cyclizine"],
      answer: 1,
      explanation: "Metoclopramide (and prochlorperazine) block dopamine and worsen parkinsonism.",
    },
    {
      q: "A patient on pramipexole develops compulsive gambling. The cause is:",
      options: ["Serotonin syndrome", "Impulse-control disorder from a dopamine agonist", "Levodopa toxicity", "Anticholinergic delirium"],
      answer: 1,
      explanation: "Dopamine agonists cause impulse-control disorders; ask about behaviour and do not stop suddenly.",
    },
    {
      q: "Orange-brown urine in a PD patient most likely comes from:",
      options: ["Selegiline", "Entacapone", "Amantadine", "Ropinirole"],
      answer: 1,
      explanation: "Entacapone causes urine discolouration and diarrhoea.",
    },
    {
      q: "The best drug for troublesome levodopa-induced dyskinesia is:",
      options: ["Amantadine", "Trihexyphenidyl", "Tolcapone", "Haloperidol"],
      answer: 0,
      explanation: "Amantadine (NMDA antagonist) is mainly used to reduce dyskinesia.",
    },
    {
      q: "COMT inhibitors are:",
      options: ["Useful as monotherapy", "Adjuncts that require levodopa", "First-line in early disease", "Ergot-derived"],
      answer: 1,
      explanation: "COMT inhibitors only prolong levodopa action; they are not useful alone.",
    },
    {
      q: "Which should NOT be used first-line in Parkinson disease?",
      options: ["Levodopa", "MAO-B inhibitor", "Non-ergot dopamine agonist", "Ergot-derived dopamine agonist"],
      answer: 3,
      explanation: "Ergot-derived dopamine agonists are not used first-line.",
    },
    {
      q: "Levodopa should be separated from oral iron by about:",
      options: ["10 minutes", "2-3 hours", "12 hours", "No separation needed"],
      answer: 1,
      explanation: "Oral iron reduces levodopa absorption; separate by about 2-3 hours.",
    },
  ],
};
