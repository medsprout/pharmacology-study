export default {
  id: "anxiolytics",
  title: "Anxiolytic and Hypnotic Drugs II",
  short: "Anxiolytics & Hypnotics",
  category: "cns",
  lecturer: "Prof. Dr. Haidar Al-Muthaffar",
  source: "Lecture 9.pdf",
  slides: { prefix: "anxiolytics-hypnotics", count: 33 },
  summary:
    "Non-benzodiazepine anxiolytics and hypnotics: antidepressants for anxiety, buspirone, barbiturates, the Z-drugs, melatonin receptor agonists, sedating antihistamines and antidepressants, and suvorexant.",
  sections: [
    {
      id: "antidepressants-anxiety",
      title: "Antidepressants for anxiety",
      slide: 2,
      blocks: [
        {
          type: "list",
          items: [
            "Many antidepressants work in **chronic anxiety disorders** and should be **first-line**, especially in patients at risk of dependence.",
            "**SSRIs** (escitalopram, paroxetine) or **SNRIs** (venlafaxine, duloxetine) can be used alone or with a benzodiazepine.",
            "After **4 to 6 weeks**, when the antidepressant starts its anxiolytic effect, the benzodiazepine dose can be **tapered**.",
            "Long-term use is often needed to maintain benefit and prevent relapse.",
          ],
        },
      ],
    },
    {
      id: "buspirone",
      title: "Buspirone",
      slide: 4,
      blocks: [
        {
          type: "list",
          items: [
            "For **chronic treatment of generalized anxiety disorder (GAD)**; efficacy comparable to benzodiazepines.",
            "**Slow onset**: not effective for short-term or as-needed treatment of acute anxiety.",
            "Acts as a **partial agonist at 5-HT₁A receptors**; some affinity for D₂ and 5-HT₂A receptors.",
            "**No anticonvulsant or muscle-relaxant** properties.",
            "Few adverse effects: headache, dizziness, nervousness, nausea, light-headedness.",
            "Minimal sedation and psychomotor or cognitive dysfunction; **dependence is unlikely**.",
            "**Does not potentiate** the CNS depression of alcohol.",
          ],
        },
        { type: "h", text: "Side effects: buspirone vs alprazolam (% of patients)" },
        {
          type: "bars",
          series: ["Buspirone", "Alprazolam"],
          rows: [
            ["Nausea", 8, 0],
            ["Dizziness", 17, 10],
            ["Headache", 13, 7],
            ["Decreased concentration", 10, 33],
            ["Drowsiness", 10, 30],
            ["Fatigue", 10, 27],
          ],
          note: "Buspirone interferes less with motor functions, which matters especially in elderly patients.",
        },
      ],
    },
    {
      id: "barbiturates",
      title: "Barbiturates",
      slide: 7,
      blocks: [
        {
          type: "p",
          text: "Formerly the mainstay for sedation and sleep, now largely **replaced by benzodiazepines** because barbiturates:",
        },
        {
          type: "list",
          items: [
            "Induce more **tolerance and physical dependence**.",
            "Are **lethal in overdose**.",
            "Cause **severe withdrawal** symptoms.",
            "All barbiturates are controlled substances.",
          ],
        },
        { type: "h", text: "Mechanism of action" },
        {
          type: "list",
          items: [
            "Act on [[GABA-A receptors]], enhancing GABAergic transmission, at a binding site **distinct from benzodiazepines**.",
            "Potentiate GABA by **prolonging the duration** of chloride channel opening.",
            "Can also **block excitatory glutamate** receptors.",
            "Net effect: decreased neuronal activity.",
          ],
        },
        { type: "h", text: "Duration of action" },
        {
          type: "table",
          headers: ["Class", "Duration", "Drugs"],
          rows: [
            ["Long-acting", "1-2 days (> 1 day)", "Phenobarbital (phenobarbitone)"],
            ["Short-acting", "3-8 hours", "Pentobarbital, secobarbital, amobarbital, butalbital"],
          ],
        },
        { type: "h", text: "Pharmacological effects" },
        {
          type: "list",
          ordered: true,
          items: [
            "**CNS depression:** low dose → sedation; higher doses → hypnosis → anaesthesia → coma → death. **No analgesia**; may even worsen pain. Chronic use → tolerance and dependence.",
            "**Respiratory depression:** suppress the hypoxic and chemoreceptor response to CO₂; overdose → respiratory depression and death.",
          ],
        },
        { type: "diagram", name: "gaba-barbiturate" },
        { type: "h", text: "Therapeutic uses" },
        {
          type: "table",
          headers: ["Use", "Details"],
          rows: [
            ["Anaesthesia", "Ultra-short-acting thiopental was used IV for induction; now replaced by other agents"],
            ["Anticonvulsant", "Phenobarbital has specific anticonvulsant activity; for seizures only if other therapies failed, and for refractory status epilepticus. May impair cognition in children and adults"],
            ["Sedative / hypnotic", "Suppress REM sleep more than other stages; no longer accepted for insomnia"],
            ["Headache", "Butalbital in combinations (with acetaminophen + caffeine, or aspirin + caffeine) for tension or migraine headache"],
          ],
        },
        { type: "h", text: "Pharmacokinetics" },
        {
          type: "list",
          items: [
            "Well absorbed orally; widely distributed.",
            "Redistribute from brain → splanchnic areas → skeletal muscle → adipose tissue.",
            "**Cross the placenta** and can depress the fetus.",
            "Hepatic metabolism; inactive metabolites excreted in urine.",
          ],
        },
        { type: "h", text: "Adverse effects" },
        {
          type: "list",
          items: [
            "Drowsiness, impaired concentration, mental and psychomotor impairment; occasional nausea and dizziness.",
            "**Synergise with ethanol**.",
            "Hypnotic doses cause a **hangover** lasting many hours after waking.",
            "**Contraindicated in acute intermittent porphyria**.",
            "**Induce CYP450** enzymes, reducing the effect of many drugs.",
            "Abrupt withdrawal: tremor, anxiety, weakness, restlessness, nausea and vomiting, seizures, delirium, cardiac arrest. **More severe than opioid withdrawal** and can be fatal.",
          ],
        },
        {
          type: "callout",
          tone: "error",
          title: "Barbiturate overdose",
          text: "Severe respiratory and central cardiovascular depression → shock-like state with shallow, infrequent breathing. Treat with supportive care and gastric decontamination for recent ingestion. **Unlike benzodiazepines, there is no specific antidote.**",
        },
      ],
    },
    {
      id: "z-drugs",
      title: "Non-benzodiazepine hypnotics (Z-drugs)",
      slide: 18,
      blocks: [
        {
          type: "compare",
          columns: [
            {
              title: "Zolpidem",
              tone: "primary",
              items: [
                "Not a benzodiazepine, but binds **GABA-A receptors with α₁ subunit selectivity**.",
                "No anticonvulsant or muscle-relaxing effect at hypnotic doses.",
                "Few withdrawal effects, minimal rebound insomnia, little tolerance.",
                "Rapid onset; **t½ about 2-3 h**; hypnotic effect about **5 h**.",
                "Lingual spray, extended-release and sublingual (middle-of-the-night) forms.",
                "CYP450 oxidation: **rifampin** shortens t½; **CYP3A4 inhibitors** prolong it.",
                "Adverse: headache, dizziness, anterograde amnesia, next-morning impairment, **sleep-walking and sleep-driving**.",
              ],
            },
            {
              title: "Zaleplon",
              tone: "secondary",
              items: [
                "Oral, similar to zolpidem.",
                "**Fewer residual** psychomotor and cognitive effects than zolpidem or benzodiazepines.",
                "Due to rapid elimination: **t½ about 1 h**.",
                "Metabolised by CYP3A4.",
              ],
            },
            {
              title: "Eszopiclone",
              tone: "accent",
              items: [
                "Effective for insomnia for **up to 6 months**.",
                "Rapid absorption (peak 1 h); CYP450 oxidation and demethylation; urinary excretion.",
                "**t½ about 6 h**.",
                "Adverse: anxiety, dry mouth, headache, peripheral oedema, somnolence, **unpleasant taste**.",
              ],
            },
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Why Z-drugs are often preferred",
          text: "Unlike benzodiazepines, at usual doses zolpidem, zaleplon and eszopiclone **do not significantly alter sleep stages**. All three are controlled substances.",
        },
        { type: "h", text: "Onset and duration" },
        {
          type: "table",
          headers: ["Drug", "Onset", "Duration"],
          rows: [
            ["Zolpidem", "30 min", "5 h"],
            ["Zaleplon", "30 min", "3 h"],
            ["Eszopiclone", "20 min", "7 h"],
            ["Ramelteon", "30 min", "7 h"],
          ],
        },
      ],
    },
    {
      id: "melatonin",
      title: "Melatonin receptor agonists",
      slide: 24,
      blocks: [
        {
          type: "list",
          items: [
            "**Ramelteon and tasimelteon** are selective agonists at **MT₁ and MT₂** melatonin receptors.",
            "Melatonin (pineal hormone) maintains the circadian sleep-wake rhythm; MT₁/MT₂ stimulation induces and promotes sleep.",
            "**Minimal abuse potential**, no dependence or withdrawal, so they can be used long-term.",
            "Metabolised by **CYP1A2 and CYP3A4**: interactions with inducers or inhibitors are possible.",
          ],
        },
        {
          type: "table",
          headers: ["", "Ramelteon", "Tasimelteon"],
          rows: [
            ["Indication", "Insomnia with difficulty falling asleep (increased sleep latency)", "Non-24-hour sleep-wake disorder (often in blind patients)"],
            ["Adverse effects", "Dizziness, fatigue, somnolence; may increase prolactin", "Headache, abnormal dreams, raised liver function tests, possible upper respiratory infections"],
          ],
        },
      ],
    },
    {
      id: "others",
      title: "Antihistamines, sedating antidepressants and suvorexant",
      slide: 27,
      blocks: [
        { type: "h", text: "Antihistamines" },
        {
          type: "p",
          text: "Sedating antihistamines (**diphenhydramine, hydroxyzine, doxylamine**) work for **mild situational insomnia**, but anticholinergic adverse effects make them less useful than benzodiazepines and Z-drugs. Many are sold over the counter.",
        },
        { type: "h", text: "Sedating antidepressants" },
        {
          type: "list",
          items: [
            "**Doxepin** (older TCA) is approved at **low doses for insomnia**.",
            "**Trazodone, mirtazapine** and other TCAs with strong antihistamine properties are used **off-label**.",
          ],
        },
        { type: "h", text: "Suvorexant" },
        {
          type: "list",
          items: [
            "**Orexin receptor antagonist**. Orexin is a neuropeptide that promotes wakefulness; blocking it suppresses the wake drive.",
            "Adverse effects resemble **narcolepsy and cataplexy** (loss of orexin neurons underlies narcolepsy).",
            "Also daytime somnolence and **increased suicidal ideation**.",
            "Metabolised by **CYP3A4**: interactions with inducers and inhibitors.",
          ],
        },
      ],
    },
    {
      id: "comparison",
      title: "Advantages and disadvantages at a glance",
      slide: 31,
      blocks: [
        { type: "h", text: "Benzodiazepines" },
        {
          type: "table",
          headers: ["Drug(s)", "Note"],
          rows: [
            ["Clonazepam, clorazepate", "Potential chronic therapy for seizures"],
            ["Flurazepam, quazepam", "Less potent and slowly eliminated: no rebound insomnia on stopping"],
            ["Alprazolam", "Agent of choice for panic disorders"],
            ["Lorazepam, temazepam", "No phase I metabolism: fewer interactions; safer in hepatic impairment"],
            ["Triazolam", "Withdrawal often causes rebound insomnia"],
            ["All benzodiazepines", "May impair intellectual function and motor dexterity; dependence; withdrawal seizures"],
          ],
        },
        { type: "h", text: "Other agents" },
        {
          type: "table",
          headers: ["Drug(s)", "Advantages", "Disadvantages"],
          rows: [
            ["Buspirone", "Long-term chronic anxiety with irritability and hostility; no alcohol potentiation; low addiction potential", "Slower onset than benzodiazepines; no muscle relaxation or anticonvulsant activity"],
            ["Eszopiclone", "Effective for up to 6 months", ""],
            ["Zaleplon, zolpidem", "Minimal withdrawal, minimal rebound insomnia, little or no tolerance", "No anticonvulsant or muscle-relaxing properties"],
            ["Ramelteon, tasimelteon", "Minimal abuse potential, minimal dependence or withdrawal; long-term use possible", "Ramelteon has only marginal effects on objective sleep efficacy"],
            ["Barbiturates", "", "Induce tolerance, drug-metabolising enzymes and physical dependence; severe withdrawal"],
          ],
        },
      ],
    },
  ],
  keyPoints: [
    "SSRIs/SNRIs are first-line for chronic anxiety; taper the benzodiazepine after 4-6 weeks.",
    "Buspirone: 5-HT₁A partial agonist, slow onset, no sedation, no dependence, no alcohol potentiation.",
    "Barbiturates prolong Cl⁻ channel opening, induce CYP450, are lethal in overdose and have no antidote.",
    "Barbiturates are contraindicated in acute intermittent porphyria.",
    "Z-drugs act at α₁-containing GABA-A receptors; t½: zaleplon 1 h < zolpidem 2-3 h < eszopiclone 6 h.",
    "Ramelteon (insomnia, sleep latency) and tasimelteon (non-24-h disorder in the blind) are MT₁/MT₂ agonists.",
    "Suvorexant blocks orexin; can cause narcolepsy-like effects and suicidal ideation.",
  ],
  flashcards: [
    { q: "When can the benzodiazepine be tapered after starting an SSRI for anxiety?", a: "After 4-6 weeks, once the antidepressant's anxiolytic effect begins." },
    { q: "Buspirone mechanism?", a: "Partial agonist at 5-HT₁A receptors (some D₂ and 5-HT₂A affinity)." },
    { q: "Why is buspirone useless for acute anxiety?", a: "Slow onset of action." },
    { q: "Does buspirone potentiate alcohol?", a: "No." },
    { q: "How do barbiturates differ from benzodiazepines at the GABA-A receptor?", a: "Distinct binding site; they prolong the duration of Cl⁻ channel opening (and also block glutamate receptors)." },
    { q: "Long-acting vs short-acting barbiturates?", a: "Long: phenobarbital (1-2 days). Short (3-8 h): pentobarbital, secobarbital, amobarbital." },
    { q: "Absolute contraindication for barbiturates?", a: "Acute intermittent porphyria." },
    { q: "Barbiturate effect on drug metabolism?", a: "Induce CYP450, reducing the action of many drugs." },
    { q: "Antidote for barbiturate poisoning?", a: "None; supportive care and gastric decontamination for recent ingestion." },
    { q: "Zolpidem receptor selectivity?", a: "GABA-A receptors containing the α₁ subunit." },
    { q: "Half-lives of the Z-drugs?", a: "Zaleplon ~1 h, zolpidem ~2-3 h, eszopiclone ~6 h." },
    { q: "Distinctive complex behaviours with zolpidem?", a: "Sleep-walking, sleep-driving and other activities while not fully awake." },
    { q: "Tasimelteon indication?", a: "Non-24-hour sleep-wake disorder, often in blind patients." },
    { q: "Ramelteon indication and an endocrine effect?", a: "Insomnia with difficulty falling asleep; may increase prolactin." },
    { q: "Suvorexant mechanism?", a: "Orexin receptor antagonist (suppresses the wake drive)." },
    { q: "Benzodiazepine of choice for panic disorder?", a: "Alprazolam." },
    { q: "Which benzodiazepines are safer in hepatic impairment and why?", a: "Lorazepam and temazepam: no phase I metabolism." },
  ],
  mcqs: [
    {
      q: "A patient with GAD and a history of alcohol misuse needs long-term anxiolysis without dependence. The best choice is:",
      options: ["Alprazolam", "Buspirone", "Phenobarbital", "Zolpidem"],
      answer: 1,
      explanation: "Buspirone has low dependence potential and does not potentiate alcohol; it suits chronic GAD.",
    },
    {
      q: "Barbiturates enhance GABA action by:",
      options: ["Increasing channel opening frequency", "Prolonging chloride channel opening duration", "Blocking GABA reuptake", "Inhibiting GABA transaminase"],
      answer: 1,
      explanation: "Barbiturates prolong the duration of Cl⁻ channel openings, at a site distinct from benzodiazepines.",
    },
    {
      q: "Barbiturates are contraindicated in:",
      options: ["Epilepsy", "Acute intermittent porphyria", "Migraine", "Hypertension"],
      answer: 1,
      explanation: "Barbiturates are contraindicated in acute intermittent porphyria.",
    },
    {
      q: "Which hypnotic has the shortest half-life and fewest residual effects?",
      options: ["Eszopiclone", "Zolpidem", "Zaleplon", "Phenobarbital"],
      answer: 2,
      explanation: "Zaleplon (t½ ~1 h) causes fewer residual psychomotor and cognitive effects.",
    },
    {
      q: "Rifampin given with zolpidem will:",
      options: ["Prolong its half-life", "Shorten its half-life", "Have no effect", "Cause serotonin syndrome"],
      answer: 1,
      explanation: "Rifampin induces CYP450, shortening zolpidem's half-life; CYP3A4 inhibitors prolong it.",
    },
    {
      q: "A blind patient has a non-24-hour sleep-wake disorder. Which drug is indicated?",
      options: ["Ramelteon", "Tasimelteon", "Suvorexant", "Diphenhydramine"],
      answer: 1,
      explanation: "Tasimelteon is indicated for non-24-hour sleep-wake disorder.",
    },
    {
      q: "Adverse effects resembling narcolepsy and cataplexy are expected with:",
      options: ["Suvorexant", "Ramelteon", "Buspirone", "Doxepin"],
      answer: 0,
      explanation: "Suvorexant blocks orexin; loss of orexin neurons underlies narcolepsy.",
    },
    {
      q: "Which statement about barbiturate withdrawal is correct?",
      options: ["Milder than opioid withdrawal", "More severe than opioid withdrawal and can be fatal", "Never causes seizures", "Reversed by flumazenil"],
      answer: 1,
      explanation: "Barbiturate withdrawal can cause seizures, delirium and cardiac arrest and is more severe than opioid withdrawal.",
    },
    {
      q: "Which drug is approved at low doses for insomnia?",
      options: ["Trazodone", "Doxepin", "Mirtazapine", "Amitriptyline"],
      answer: 1,
      explanation: "Doxepin is approved at low doses; trazodone and mirtazapine are used off-label.",
    },
  ],
};
