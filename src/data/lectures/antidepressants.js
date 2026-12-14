export default {
  id: "antidepressants",
  title: "Antidepressant Agents",
  short: "Antidepressants",
  category: "cns",
  lecturer: "Ph. Murtadha Abdulameer",
  source: "Lecture 1.pdf",
  slides: { prefix: "antidepressants", count: 23 },
  summary:
    "Biological basis of mood, the five antidepressant classes (SSRIs, SNRIs, TCAs, MAOIs, atypicals), choosing a first-line agent, treatment strategies and serotonin syndrome.",
  sections: [
    {
      id: "mood",
      title: "The biological basis of mood",
      slide: 2,
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "**Neurotransmitters:** [[serotonin (5-HT)]], [[norepinephrine (NE)]] and [[dopamine]] play key roles in regulating mood, motivation and emotions.",
            "**Brain structures:** the prefrontal cortex, amygdala and hippocampus are involved in emotional regulation and mood processing.",
            "**Hormonal & genetic factors:** stress hormones (particularly [[cortisol]]) and genetic variations can influence mood and susceptibility to depression.",
          ],
        },
        { type: "diagram", name: "synapse-reuptake" },
      ],
    },
    {
      id: "ssri",
      title: "I. Selective serotonin reuptake inhibitors (SSRIs)",
      slide: 3,
      blocks: [
        { type: "h", text: "A. Mechanism of action" },
        {
          type: "p",
          text: "SSRIs inhibit the [[serotonin transporter]] at the presynaptic axon terminal. More serotonin (5-hydroxytryptamine, 5-HT) remains in the synaptic cleft and stimulates postsynaptic receptors for a more extended period.",
        },
        { type: "h", text: "B. Drugs and therapeutic uses" },
        {
          type: "chips",
          items: ["Citalopram", "Escitalopram", "Fluoxetine", "Fluvoxamine", "Paroxetine", "Sertraline"],
        },
        {
          type: "p",
          text: "The primary indication is **depression**. Other psychiatric disorders that respond: obsessive-compulsive disorder, panic disorder, generalized anxiety disorder, posttraumatic stress disorder, social anxiety disorder, premenstrual dysphoric disorder and bulimia nervosa.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Exam point",
          text: "Only **fluoxetine** is approved for bulimia nervosa.",
        },
        { type: "h", text: "C. Onset of therapeutic effects" },
        {
          type: "p",
          text: "Antidepressants, including SSRIs, typically take **at least 2 weeks** to produce significant improvement in mood; maximum benefit may require **up to 12 weeks or more**.",
        },
        { type: "h", text: "E. Adverse effects" },
        {
          type: "chips",
          tone: "warning",
          items: ["Nausea", "Anxiety", "Drowsiness", "Insomnia", "Sexual dysfunction", "Drug interactions"],
        },
      ],
    },
    {
      id: "snri",
      title: "II. Serotonin-norepinephrine reuptake inhibitors (SNRIs)",
      slide: 7,
      blocks: [
        {
          type: "p",
          text: "**Venlafaxine, desvenlafaxine, levomilnacipran and duloxetine** inhibit the reuptake of both serotonin and norepinephrine, hence the name SNRIs.",
        },
        { type: "h", text: "Therapeutic uses" },
        {
          type: "list",
          items: [
            "Depression is often accompanied by chronic pain (backache, muscle aches) for which SSRIs are relatively ineffective.",
            "This pain is partly modulated by serotonin and norepinephrine pathways in the CNS; dual reuptake inhibition means SNRIs may relieve pain.",
            "Also used for pain syndromes: **diabetic peripheral neuropathy, postherpetic neuralgia, fibromyalgia and low back pain**.",
          ],
        },
        { type: "h", text: "Adverse effects by drug" },
        {
          type: "table",
          headers: ["Venlafaxine", "Duloxetine", "Milnacipran", "Desvenlafaxine"],
          rows: [
            ["Nausea", "Nausea", "Anxiety", "Nausea"],
            ["Sweating", "Increased sweating", "Excessive sweating", "Hyperhidrosis"],
            ["Somnolence", "Somnolence", "Vertigo", "Somnolence"],
            ["Anorexia", "Decreased appetite", "Hot flush", "Decreased appetite"],
            ["Tremor", "Constipation", "Dysuria", "Constipation"],
            ["Nervousness", "Fatigue", "", "Anxiety"],
            ["Dry mouth", "Dry mouth", "", "Insomnia"],
            ["Dizziness", "", "", "Dizziness"],
            ["Abnormal dreams", "", "", "Specific male sexual function disorders"],
            ["Abnormal ejaculation", "", "", ""],
          ],
        },
      ],
    },
    {
      id: "tca",
      title: "III. Tricyclic antidepressants (TCAs)",
      slide: 10,
      blocks: [
        { type: "h", text: "A. Mechanism of action" },
        {
          type: "list",
          ordered: true,
          items: [
            "**Inhibition of neurotransmitter reuptake:** potent inhibitors of neuronal reuptake of norepinephrine and serotonin into presynaptic nerve terminals.",
            "**Blocking of receptors:** also block serotonergic, α-adrenergic, muscarinic and histamine H₁ receptors (this explains most adverse effects).",
          ],
        },
        { type: "h", text: "B. Therapeutic uses" },
        {
          type: "list",
          items: [
            "Moderate to severe depression; some patients with panic disorder also respond.",
            "**Imipramine:** alternative to desmopressin or enuresis alarms for bed-wetting in children.",
            "**Amitriptyline:** prevention of migraine and chronic pain syndromes (e.g. neuropathic pain).",
            "**Low-dose doxepin:** insomnia.",
          ],
        },
        { type: "h", text: "C. Adverse effects" },
        {
          type: "chips",
          tone: "warning",
          items: [
            "Weight gain",
            "Dry mouth",
            "Constipation",
            "Urinary retention",
            "Blurred vision",
            "Tachycardia",
            "Arrhythmias",
            "Nausea",
            "Drowsiness",
          ],
        },
        {
          type: "callout",
          tone: "error",
          title: "TCA overdose treatment",
          text: "Cardiac monitoring, airway support and gastric lavage. **Sodium bicarbonate** is often given to displace the TCA from cardiac sodium channels.",
        },
      ],
    },
    {
      id: "maoi",
      title: "IV. Monoamine oxidase inhibitors (MAOIs)",
      slide: 13,
      blocks: [
        { type: "h", text: "A. Mechanism of action" },
        {
          type: "p",
          text: "Most MAOIs, such as **phenelzine**, form stable complexes with the enzyme, causing **irreversible inactivation**. Stores of norepinephrine, serotonin and dopamine within the neuron rise, excess transmitter diffuses into the synaptic space, and drug-food interactions follow.",
        },
        {
          type: "p",
          text: "**Transdermal selegiline** may produce less inhibition of gut and hepatic MAO at low doses because it avoids first-pass metabolism.",
        },
        { type: "h", text: "B. Therapeutic uses and interactions" },
        {
          type: "list",
          items: [
            "For depressed patients **unresponsive or intolerant** of other antidepressants. Because of drug-drug and drug-food interactions they are **last-line agents**.",
            "Avoid tyramine-rich foods and drinks: [[tyramine]] builds up when proteins age, ferment, cure or spoil.",
            "Dangerous interactions with **decongestants, stimulants and serotonergic drugs**, risking hypertensive crisis or serotonin syndrome.",
          ],
        },
      ],
    },
    {
      id: "atypical",
      title: "V. Atypical antidepressants",
      slide: 15,
      blocks: [
        {
          type: "compare",
          columns: [
            {
              title: "A. Bupropion",
              tone: "primary",
              items: [
                "Weak **dopamine and norepinephrine reuptake inhibitor**.",
                "Helps **smoking cessation**: decreases cravings and nicotine withdrawal (possibly by reducing nicotine's stimulant effect on nicotinic receptors).",
                "Side effects: dry mouth, sweating, nervousness, tremor.",
                "**Very low incidence of sexual dysfunction**.",
                "Avoid in patients at **risk for seizures**: electrolyte abnormalities, history of anorexia or bulimia.",
              ],
            },
            {
              title: "B. Mirtazapine",
              tone: "secondary",
              items: [
                "**Antagonist at central presynaptic α₂ receptors**, enhancing serotonin and norepinephrine transmission.",
                "Some activity from **5-HT₂ antagonism**.",
                "**Sedating** because of potent antihistaminic activity.",
                "No TCA-like antimuscarinic effects; does not impair sexual function like SSRIs.",
                "Frequent: sedation, dry mouth, increased appetite, weight gain.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "choosing",
      title: "Choosing an antidepressant",
      slide: 17,
      blocks: [
        { type: "h", text: "1. Factors affecting selection" },
        {
          type: "list",
          items: [
            "**Indication:** different conditions respond better to specific antidepressants.",
            "**Efficacy:** no antidepressant is consistently superior to others in MDD.",
            "**Patient factors:** age, gender, medical history and previous treatment response.",
            "**Practical factors:** cost, availability, adverse effects, drug interactions and patient preference.",
          ],
        },
        { type: "h", text: "2. First-line antidepressants" },
        {
          type: "table",
          headers: ["Agent", "First-line role / reason"],
          rows: [
            ["SSRIs", "Most commonly prescribed for MDD and anxiety disorders; good tolerability; safe in overdose; minimal dose titration"],
            ["SNRIs", "MDD and certain pain conditions"],
            ["Bupropion", "MDD, seasonal depression, smoking cessation"],
            ["Mirtazapine", "MDD; sometimes for insomnia (antihistaminic effect)"],
          ],
        },
        { type: "h", text: "Treatment strategies" },
        {
          type: "table",
          headers: ["Strategy", "Meaning"],
          rows: [
            ["Optimization", "Ensuring adequate drug doses for the individual"],
            ["Augmentation", "Adding a drug that is not an antidepressant (e.g. thyroid hormone, lithium, atypical antipsychotics)"],
            ["Combination", "Adding another antidepressant (e.g. bupropion added to an SSRI or SNRI)"],
            ["Substitute", "Changing the primary antidepressant, within or outside a class"],
          ],
        },
        {
          type: "flow",
          title: "Treatment algorithm",
          steps: [
            "Start SSRI or other first-line agent",
            "Reassess every 1-2 weeks for 3-4 weeks",
            "Full response → continue. No or partial response → optimize dose",
            "Reassess regularly for 4-8 weeks",
            "Full response → continue · Partial → combine or augment · None → switch",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Note",
          text: "Fully treating the symptoms of depression decreases the rate and severity of relapses.",
        },
      ],
    },
    {
      id: "serotonin-syndrome",
      title: "Serotonin syndrome",
      slide: 20,
      blocks: [
        {
          type: "p",
          text: "A **potentially lethal** condition, most often caused when certain antidepressants are taken together with other drugs that modulate synaptic serotonin levels.",
        },
        {
          type: "table",
          headers: ["System", "Mild", "Full-blown", "Severe"],
          rows: [
            ["Temperature / autonomic", "Sweating, fever", "Hyperthermia, shivering, diaphoresis", "Hyperthermia > 40 °C"],
            ["Mental status", "Agitation, confusion, akathisia, anxiety", "Hypomania, hypervigilance", "Seizures, coma, death"],
            ["Cardiovascular", "Tachycardia", "Hypertension", ""],
            ["GI", "Diarrhea", "", ""],
            ["Neuromuscular", "Tremors, poor coordination", "Hyperreflexia, clonus, myoclonus", "Rigidity"],
          ],
        },
        { type: "h", text: "Hunter serotonin toxicity criteria" },
        {
          type: "list",
          items: [
            "Spontaneous clonus",
            "Inducible clonus with agitation or diaphoresis",
            "Ocular clonus with agitation or diaphoresis",
            "Tremor and hyperreflexia, or hypertonia, temperature > 100.4 °F (38 °C) and ocular or inducible clonus",
          ],
        },
        {
          type: "expand",
          title: "Drugs that can cause serotonin syndrome",
          blocks: [
            {
              type: "table",
              headers: ["Group", "Drugs"],
              rows: [
                ["SSRIs", "Citalopram, fluoxetine, fluvoxamine, olanzapine/fluoxetine, paroxetine"],
                ["SNRIs", "Duloxetine, sibutramine, venlafaxine"],
                ["Triptans", "Almotriptan, eletriptan, frovatriptan, naratriptan, rizatriptan, sumatriptan, zolmitriptan"],
                [
                  "Miscellaneous",
                  "Buspirone, carbamazepine, cocaine, cyclobenzaprine, dextromethorphan, ergot alkaloids, fentanyl, 5-hydroxytryptophan, linezolid, lithium, L-tryptophan, meperidine, methadone, methamphetamine, methylene blue, metoclopramide, mirtazapine, ondansetron, phenelzine, selegiline, St John's wort, tramadol, tranylcypromine, trazodone, tricyclic antidepressants, valproic acid",
                ],
              ],
            },
          ],
        },
        { type: "h", text: "Treatment" },
        {
          type: "list",
          ordered: true,
          items: [
            "**Discontinue** the offending drugs.",
            "**Supportive care:** mild-moderate cases usually resolve within 24-72 hours; severe cases may need longer.",
            "**Pharmacological:** diazepam 5 mg IV (reduces hypertonicity and neurological excitability); **cyproheptadine 4 mg orally** (the most widely used serotonin antagonist/antidote); chlorpromazine may also be used.",
            "**Severe cases** may require deep sedation, neuromuscular paralysis and endotracheal intubation.",
          ],
        },
      ],
    },
  ],
  keyPoints: [
    "SSRIs block the serotonin transporter; onset ≥ 2 weeks, maximum benefit up to 12 weeks.",
    "SNRIs add NE reuptake inhibition, so they also help neuropathic and chronic pain.",
    "TCAs block reuptake plus α₁, muscarinic and H₁ receptors; treat overdose with sodium bicarbonate.",
    "MAOIs are last-line because of tyramine (hypertensive crisis) and serotonergic interactions.",
    "Bupropion: smoking cessation, little sexual dysfunction, avoid with seizure risk.",
    "Mirtazapine: α₂ antagonist, sedating, weight gain.",
    "Serotonin syndrome: stop the drugs, supportive care, cyproheptadine.",
  ],
  flashcards: [
    { q: "Mechanism of SSRIs?", a: "Inhibit the serotonin transporter at the presynaptic terminal, so more 5-HT stays in the synaptic cleft." },
    { q: "Which SSRI is approved for bulimia nervosa?", a: "Fluoxetine (the only one)." },
    { q: "How long until antidepressants show significant mood improvement?", a: "At least 2 weeks; maximum benefit may take up to 12 weeks or more." },
    { q: "Name four SNRIs.", a: "Venlafaxine, desvenlafaxine, levomilnacipran, duloxetine." },
    { q: "Why are SNRIs preferred when depression comes with chronic pain?", a: "Dual 5-HT and NE reuptake inhibition modulates CNS pain pathways; SSRIs are relatively ineffective for pain." },
    { q: "Which receptors do TCAs block besides reuptake transporters?", a: "Serotonergic, α-adrenergic, muscarinic and histamine H₁ receptors." },
    { q: "Treatment of TCA overdose?", a: "Cardiac monitoring, airway support, gastric lavage, and sodium bicarbonate to displace the TCA from cardiac Na⁺ channels." },
    { q: "Which TCA treats childhood bed-wetting?", a: "Imipramine (alternative to desmopressin or enuresis alarms)." },
    { q: "Which TCA is used at low dose for insomnia?", a: "Doxepin." },
    { q: "Why are MAOIs last-line?", a: "Risk of drug-drug and drug-food (tyramine) interactions, causing hypertensive crisis or serotonin syndrome." },
    { q: "Why does transdermal selegiline cause less gut MAO inhibition?", a: "It avoids first-pass metabolism, so at low doses gut and hepatic MAO are less inhibited." },
    { q: "Bupropion mechanism and key uses?", a: "Weak DA and NE reuptake inhibitor; depression and smoking cessation." },
    { q: "Contraindication theme for bupropion?", a: "Seizure risk: electrolyte abnormalities, history of anorexia or bulimia." },
    { q: "Mirtazapine mechanism?", a: "Central presynaptic α₂ antagonist (↑5-HT and NE), plus 5-HT₂ antagonism; antihistaminic, so sedating." },
    { q: "Antidote most used for serotonin syndrome?", a: "Cyproheptadine 4 mg orally (serotonin antagonist)." },
    { q: "Augmentation vs combination?", a: "Augmentation adds a non-antidepressant (lithium, thyroid hormone, atypical antipsychotic); combination adds another antidepressant." },
  ],
  mcqs: [
    {
      q: "A patient with major depression also has diabetic peripheral neuropathy. Which class best addresses both?",
      options: ["SSRI", "SNRI", "MAOI", "Benzodiazepine"],
      answer: 1,
      explanation: "SNRIs (e.g. duloxetine) inhibit both 5-HT and NE reuptake and are used for pain syndromes such as diabetic neuropathy.",
    },
    {
      q: "Which antidepressant is approved for bulimia nervosa?",
      options: ["Sertraline", "Paroxetine", "Fluoxetine", "Citalopram"],
      answer: 2,
      explanation: "Only fluoxetine is approved for bulimia nervosa.",
    },
    {
      q: "Sodium bicarbonate is given in TCA overdose to:",
      options: [
        "Enhance renal excretion of the TCA",
        "Displace the TCA from cardiac sodium channels",
        "Reverse muscarinic blockade",
        "Neutralise gastric acid",
      ],
      answer: 1,
      explanation: "Bicarbonate displaces the TCA from cardiac Na⁺ channels, reducing conduction toxicity.",
    },
    {
      q: "A patient wants to quit smoking and is worried about sexual side effects. Which antidepressant fits?",
      options: ["Paroxetine", "Bupropion", "Venlafaxine", "Phenelzine"],
      answer: 1,
      explanation: "Bupropion helps smoking cessation and has a very low incidence of sexual dysfunction.",
    },
    {
      q: "Bupropion should be avoided in a patient with:",
      options: ["Hypertension", "A history of bulimia", "Obesity", "Insomnia"],
      answer: 1,
      explanation: "Seizure risk is increased with electrolyte abnormalities or a history of anorexia or bulimia.",
    },
    {
      q: "Mirtazapine increases serotonin and norepinephrine transmission by:",
      options: [
        "Blocking the serotonin transporter",
        "Antagonising central presynaptic α₂ receptors",
        "Inhibiting MAO irreversibly",
        "Stimulating 5-HT₁A receptors",
      ],
      answer: 1,
      explanation: "Mirtazapine is an α₂ antagonist; it is also sedating because of potent H₁ blockade.",
    },
    {
      q: "The most widely used antidote for serotonin syndrome is:",
      options: ["Flumazenil", "Naloxone", "Cyproheptadine", "Dantrolene"],
      answer: 2,
      explanation: "Cyproheptadine 4 mg orally is the most widely used serotonin antagonist.",
    },
    {
      q: "Which is a Hunter criterion for serotonin toxicity?",
      options: ["Bradycardia", "Spontaneous clonus", "Lead-pipe rigidity alone", "Miosis"],
      answer: 1,
      explanation: "Spontaneous clonus alone satisfies the Hunter criteria.",
    },
    {
      q: "Adding lithium to an SSRI regimen is an example of:",
      options: ["Optimization", "Augmentation", "Combination", "Substitution"],
      answer: 1,
      explanation: "Augmentation is adding a drug that is not itself an antidepressant.",
    },
    {
      q: "A patient on an SSRI has a partial response after dose optimisation and 4-8 weeks. The algorithm suggests:",
      options: ["Stop all treatment", "Combine or augment", "Switch immediately to an MAOI", "Continue unchanged"],
      answer: 1,
      explanation: "Partial response → combine or augment; no response → switch.",
    },
  ],
};
