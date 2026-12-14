export default {
  id: "opioids",
  title: "Opioid Pharmacology",
  short: "Opioids",
  category: "cns",
  lecturer: "Dr. Hayder AlMoosawy",
  source: "Lecture 6.pdf",
  slides: { prefix: "opioids", count: 33 },
  summary:
    "Choosing analgesics by pain type, opioid receptors and morphine's mechanism, CNS and peripheral effects, renal impairment, individual opioids, partial agonists and antagonists, overdose and opioid use disorder.",
  sections: [
    {
      id: "pain",
      title: "Which pain needs an opioid?",
      slide: 3,
      blocks: [
        {
          type: "list",
          items: [
            "**Mild nociceptive pain:** paracetamol or an NSAID, if suitable.",
            "**Neuropathic pain:** usually starts with antidepressants or gabapentinoids, not opioids.",
            "**Severe acute pain** (trauma, surgery) or **cancer pain**: an opioid may be appropriate.",
            "**Chronic primary pain:** do not start opioids.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Core rule",
          text: "Match the drug to the pain type and individual risk. [[Nociceptive pain]] comes from actual or potential tissue damage activating nociceptors.",
        },
        {
          type: "table",
          headers: ["", "Nociceptive pain", "Neuropathic pain"],
          rows: [
            ["Cause", "Tissue injury or inflammation", "Lesion or disease of the somatosensory nervous system"],
            ["Examples", "Fracture, burn, arthritis", "Diabetic neuropathy, postherpetic neuralgia"],
            ["Quality", "Aching, sharp or throbbing", "Burning, shooting, electric-shock-like"],
            ["Treatment", "NSAIDs and sometimes opioids", "Gabapentinoids, SNRIs or TCAs often preferred"],
          ],
        },
      ],
    },
    {
      id: "classification",
      title: "Definition, origin and receptors",
      slide: 5,
      blocks: [
        {
          type: "p",
          text: "Opioids bind opioid receptors and produce morphine-like effects. **Endogenous opioid peptides** (endorphins, enkephalins, dynorphins) modulate nociception, stress and reward.",
        },
        {
          type: "table",
          headers: ["Natural", "Semisynthetic", "Synthetic"],
          rows: [
            ["Morphine", "Buprenorphine", "Fentanyl"],
            ["Codeine", "Hydromorphone", "Meperidine (pethidine)"],
            ["", "Hydrocodone", "Methadone"],
            ["", "Oxycodone", "Tapentadol"],
            ["", "Oxymorphone", "Tramadol"],
          ],
        },
        { type: "h", text: "Opioid receptors" },
        {
          type: "table",
          headers: ["Receptor", "Main effects"],
          rows: [
            ["μ (mu)", "Main target for analgesia, euphoria, respiratory depression and constipation"],
            ["κ (kappa)", "Spinal analgesia, sedation; dysphoria may occur"],
            ["δ (delta)", "Contributes to pain modulation"],
          ],
        },
        {
          type: "p",
          text: "Most clinically important opioids act mainly on **μ receptors**. All three are **Gi-coupled GPCRs** that inhibit adenylyl cyclase.",
        },
      ],
    },
    {
      id: "mechanism",
      title: "Morphine: mechanism of action",
      slide: 7,
      blocks: [
        { type: "diagram", name: "opioid-synapse" },
        {
          type: "compare",
          columns: [
            {
              title: "Presynaptic terminal",
              tone: "primary",
              items: ["μ activation (Gi/o) → ↓ Ca²⁺ influx through voltage-gated channels", "↓ Release of glutamate and substance P"],
            },
            {
              title: "Postsynaptic neuron",
              tone: "secondary",
              items: ["↑ K⁺ efflux (K⁺ channels open)", "Hyperpolarisation → ↓ neuronal firing"],
            },
          ],
        },
        {
          type: "p",
          text: "Also inhibits adenylyl cyclase (↓ cAMP). Net result: ↓ spinal pain transmission → **analgesia**.",
        },
        { type: "h", text: "How analgesia occurs" },
        {
          type: "list",
          items: [
            "Morphine is the **prototype strong μ agonist**.",
            "Acts in the **spinal dorsal horn** to reduce pain-signal transmission.",
            "Acts in brain pathways to change the **emotional perception** of pain.",
            "Causes analgesia **without reducing inflammation** at the injury site: opioid analgesia is central, not NSAID-like.",
          ],
        },
      ],
    },
    {
      id: "effects",
      title: "Effects of morphine",
      slide: 10,
      blocks: [
        { type: "h", text: "Major CNS effects" },
        {
          type: "table",
          headers: ["Effect", "Explanation"],
          rows: [
            ["Analgesia and sedation", "Expected CNS effects"],
            ["Euphoria", "Disinhibition of dopamine reward pathways (VTA → nucleus accumbens)"],
            ["Respiratory depression", "Medullary centres respond less to CO₂"],
            ["Miosis", "Characteristic pinpoint pupils; little tolerance develops"],
          ],
        },
        {
          type: "callout",
          tone: "error",
          title: "Highest-risk effect",
          text: "**Hypoventilation**, especially with overdose.",
        },
        { type: "h", text: "Gut and histamine effects" },
        {
          type: "list",
          items: [
            "Gut μ receptors: ↓ peristalsis and ↑ sphincter tone → **constipation**; little tolerance develops.",
            "Morphine can **release histamine** → itching, flushing, hypotension.",
            "Nausea, vomiting, urinary retention and biliary discomfort can occur.",
          ],
        },
      ],
    },
    {
      id: "uses",
      title: "Clinical uses",
      slide: 13,
      blocks: [
        {
          type: "table",
          headers: ["Use", "Notes"],
          rows: [
            ["Severe acute pain", "Postoperative pain, major trauma, some emergencies"],
            ["Cancer pain and palliative care", "Important therapy for moderate-severe pain"],
            ["Anaesthesia", "Fentanyl and related agents provide analgesia"],
            ["Cough", "Codeine is antitussive; non-opioid options are usually preferred"],
            ["Diarrhoea", "Loperamide acts mainly on peripheral intestinal μ receptors"],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Codeine and CYP2D6",
          text: "Codeine is a weak opioid whose analgesia depends on hepatic **CYP2D6** conversion to morphine. The same dose can give poor analgesia in one patient and serious toxicity in another.",
        },
      ],
    },
    {
      id: "safety",
      title: "Adverse effects, interactions and safer prescribing",
      slide: 14,
      blocks: [
        {
          type: "compare",
          columns: [
            {
              title: "Common",
              tone: "warning",
              items: ["Constipation", "Nausea", "Sedation", "Itching", "Urinary retention"],
            },
            {
              title: "Serious",
              tone: "error",
              items: ["Respiratory depression", "Overdose", "Falls", "Dependence and OUD"],
            },
          ],
        },
        {
          type: "list",
          items: [
            "**Higher risk:** older age, sleep apnoea/COPD, renal or liver impairment.",
            "**Benzodiazepines, alcohol, sedatives and gabapentinoids** increase respiratory risk.",
            "**Tramadol + serotonergic drugs** may cause serotonin syndrome or seizures.",
            "**Start safely:** immediate-release, lowest effective dose, short course.",
          ],
        },
        { type: "h", text: "Safer prescribing checklist" },
        {
          type: "table",
          headers: ["Step", "Action"],
          rows: [
            ["When to consider", "Selected severe acute or cancer pain when benefit outweighs risk"],
            ["Check before prescribing", "Previous opioid use, COPD/sleep apnoea, kidney or liver disease, sedatives, alcohol. Opioid-naïve: immediate-release at lowest effective dose"],
            ["Monitor and counsel", "Reassess pain relief, function, sedation, breathing and need to continue. Explain overdose signs, safe storage, avoiding benzodiazepines/alcohol; offer naloxone if high risk"],
          ],
        },
      ],
    },
    {
      id: "renal",
      title: "Pharmacokinetics and renal impairment",
      slide: 17,
      blocks: [
        {
          type: "list",
          items: [
            "Oral morphine has substantial **first-pass** hepatic metabolism.",
            "Glucuronidated to **M6G (analgesic)** and **M3G (not analgesic, neuroexcitatory)**.",
            "Metabolites are cleared mainly by the **kidneys**; ↓ GFR → accumulation and toxicity (sedation, respiratory depression, confusion, myoclonus).",
          ],
        },
        {
          type: "table",
          headers: ["Opioid", "In renal impairment"],
          rows: [
            ["Morphine", "M6G and M3G accumulate in CKD"],
            ["Codeine", "Partly becomes morphine"],
            ["Hydromorphone", "H3G metabolite can accumulate"],
            ["Fentanyl", "No major active renal metabolites; route and monitoring still matter"],
            ["Methadone", "Less renal clearance, but long half-life and QT risk need specialist use"],
          ],
        },
      ],
    },
    {
      id: "agents",
      title: "Individual opioids",
      slide: 19,
      blocks: [
        {
          type: "table",
          headers: ["Drug", "Key features"],
          rows: [
            ["Morphine", "Prototype full μ agonist; active renally cleared metabolites"],
            ["Hydromorphone", "More potent per mg than morphine; still needs renal caution"],
            ["Oxycodone", "Potent oral opioid; CYP3A4 interactions alter exposure"],
            ["Fentanyl", "Highly lipophilic, rapid IV onset; specialist patches"],
            ["Methadone", "Long, variable half-life; additional NMDA antagonism"],
            ["Codeine", "CYP2D6 converts part to morphine; effect varies by genotype"],
            ["Tramadol", "Weak μ agonism + inhibits 5-HT and NE reuptake; seizures and serotonin syndrome"],
            ["Tapentadol", "μ agonism + NE reuptake inhibition"],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Important",
          text: "Potency ≠ safety: doses are **not interchangeable mg-for-mg**. Codeine and tramadol have important paediatric restrictions.",
        },
        { type: "h", text: "Fentanyl: route changes its role" },
        {
          type: "list",
          items: [
            "IV: rapid onset; anaesthesia and acute care.",
            "Transmucosal: selected **breakthrough cancer pain** in opioid-tolerant patients.",
            "**Patch: severe persistent pain only in opioid-tolerant patients.**",
            "Why it suits anaesthesia: **50-100× more potent** than morphine; IV onset **1-2 min** (lipid solubility); single bolus lasts **30-60 min**; cardiovascular stability (little histamine release or myocardial depression); suppresses pain and sympathetic responses.",
          ],
        },
        { type: "h", text: "Methadone in opioid use disorder" },
        {
          type: "list",
          ordered: true,
          items: [
            "Long-acting oral full μ agonist with NMDA-antagonist activity; once-daily steady receptor stimulation avoids highs and lows.",
            "Suppresses withdrawal and craving, reducing illicit use.",
            "Cross-tolerance may reduce effects of short-acting opioids.",
          ],
        },
        {
          type: "p",
          text: "**Safety:** careful titration: accumulation, respiratory depression, **QT prolongation**, interactions.",
        },
        { type: "h", text: "Older / less-used opioids" },
        {
          type: "p",
          text: "**Pethidine (meperidine):** mainly a μ agonist. **Normeperidine** accumulates (especially in renal failure) → tremor and seizures. Avoid routine use in older adults; dangerous interactions with **MAOIs**. Can cause dysphoria, hallucinations or precipitated withdrawal. Largely displaced by safer options.",
        },
      ],
    },
    {
      id: "agonism",
      title: "Full agonists, partial agonists and antagonists",
      slide: 25,
      blocks: [
        { type: "diagram", name: "agonist-curves" },
        {
          type: "table",
          headers: ["Type", "Example", "Description"],
          rows: [
            ["Full agonist", "Morphine", "High μ intrinsic activity"],
            ["Partial agonist", "Buprenorphine", "Lower maximal receptor activation"],
            ["Antagonist", "Naloxone", "Binds without activating receptors"],
          ],
        },
        {
          type: "p",
          text: "A high-affinity partial agonist can displace full agonists, so **precipitated withdrawal** is possible.",
        },
        { type: "h", text: "Buprenorphine" },
        {
          type: "list",
          items: [
            "High-affinity, slow-dissociating **partial μ agonist** with κ antagonism.",
            "Used for **OUD**; some formulations treat pain.",
            "**Ceiling effect on respiratory depression**, but not zero overdose risk.",
            "Starting too soon after a full agonist can **precipitate withdrawal**.",
            "Often combined with **naloxone** in sublingual OUD products.",
          ],
        },
      ],
    },
    {
      id: "oud",
      title: "Tolerance, dependence, overdose and OUD",
      slide: 28,
      blocks: [
        {
          type: "table",
          headers: ["Term", "Meaning"],
          rows: [
            ["Tolerance", "A dose gives less effect after repeated exposure"],
            ["Physical dependence", "Adaptation causes withdrawal if the drug stops suddenly"],
            ["OUD (addiction)", "Compulsive use despite harm, impaired control and craving"],
          ],
        },
        {
          type: "list",
          items: [
            "Tolerance develops to analgesia and sedation; much less to **constipation and miosis**.",
            "**Withdrawal:** yawning, sweating, abdominal cramps, diarrhoea, **mydriasis**, anxiety.",
            "Physical dependence alone does **not** diagnose OUD.",
          ],
        },
        { type: "h", text: "Recognising overdose" },
        {
          type: "list",
          items: [
            "**Marked respiratory depression**: slow or absent breathing (most urgent).",
            "Reduced consciousness / unresponsiveness.",
            "Pinpoint pupils often present, but can be absent.",
            "Cyanosis and hypoxaemia may follow.",
          ],
        },
        {
          type: "callout",
          tone: "error",
          title: "Naloxone: emergency reversal",
          text: "Competitive opioid antagonist (mainly μ). Restores breathing; give **intranasal, IM or IV**. Call for help and support the airway. **Repeat doses** may be needed because opioids can outlast naloxone. Goal: adequate ventilation, not necessarily full wakefulness.",
        },
        {
          type: "table",
          headers: ["", "Naloxone", "Naltrexone"],
          rows: [
            ["Duration", "Short acting", "Longer acting"],
            ["Use", "Reverses acute overdose", "Prevents opioid effects in OUD relapse prevention"],
            ["Route", "Intranasal / IM / IV; may need repeat dosing or infusion", "Oral or extended-release IM; start only once opioid-free"],
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Remember",
          text: "Overdose = **naloxone**; relapse prevention = **naltrexone**. Neither is an analgesic.",
        },
        { type: "h", text: "Medicines for opioid use disorder" },
        {
          type: "table",
          headers: ["Drug", "Role"],
          rows: [
            ["Methadone", "Full μ agonist; long-acting supervised maintenance"],
            ["Buprenorphine", "Partial μ agonist; reduces craving and withdrawal"],
            ["Naltrexone", "Antagonist; relapse prevention after detoxification"],
          ],
        },
        {
          type: "p",
          text: "Medication plus psychosocial support improves outcomes. **Withdrawal management alone is not recommended** as definitive OUD treatment.",
        },
      ],
    },
  ],
  keyPoints: [
    "Opioids activate Gi/o receptors: ↓ Ca²⁺ influx presynaptically and ↑ K⁺ efflux postsynaptically.",
    "μ agonism gives analgesia but can cause respiratory depression.",
    "Morphine metabolites accumulate in renal failure; fentanyl patch only for opioid-tolerant patients; methadone has a long half-life and QT risk.",
    "Buprenorphine is a partial agonist; naloxone reverses acute overdose.",
    "OUD treatment: methadone, buprenorphine, naltrexone.",
    "Use the lowest effective dose and watch for sedative interactions.",
  ],
  flashcards: [
    { q: "First-line drugs for neuropathic pain?", a: "Antidepressants (SNRIs, TCAs) or gabapentinoids, not opioids." },
    { q: "Which opioid receptor mediates analgesia, euphoria, respiratory depression and constipation?", a: "μ (mu)." },
    { q: "Presynaptic effect of μ activation?", a: "↓ Ca²⁺ influx → ↓ glutamate and substance P release." },
    { q: "Postsynaptic effect of μ activation?", a: "↑ K⁺ efflux → hyperpolarisation → ↓ firing." },
    { q: "Two opioid effects with little tolerance?", a: "Constipation and miosis." },
    { q: "Which morphine metabolite is analgesic?", a: "M6G (M3G is not analgesic, neuroexcitatory)." },
    { q: "Opioid with no major active renal metabolites?", a: "Fentanyl." },
    { q: "Why does codeine response vary?", a: "Analgesia depends on CYP2D6 conversion to morphine (genotype-dependent)." },
    { q: "Tramadol mechanism?", a: "Weak μ agonism + 5-HT and NE reuptake inhibition (risk of seizures, serotonin syndrome)." },
    { q: "Fentanyl potency vs morphine?", a: "About 50-100 times more potent." },
    { q: "Who can receive a fentanyl patch?", a: "Only opioid-tolerant patients with severe persistent pain." },
    { q: "Methadone's extra mechanism and main risk?", a: "NMDA antagonism; QT prolongation (and accumulation)." },
    { q: "Toxic pethidine metabolite?", a: "Normeperidine → tremor and seizures (renal failure)." },
    { q: "Buprenorphine pharmacology?", a: "High-affinity partial μ agonist, κ antagonist; ceiling on respiratory depression." },
    { q: "Signs of opioid withdrawal?", a: "Yawning, sweating, abdominal cramps, diarrhoea, mydriasis, anxiety." },
    { q: "Why repeat naloxone doses?", a: "Many opioids outlast naloxone." },
    { q: "Naloxone vs naltrexone?", a: "Naloxone: short-acting, acute overdose. Naltrexone: long-acting, relapse prevention." },
  ],
  mcqs: [
    {
      q: "A patient has burning, electric-shock-like pain from diabetic neuropathy. First-line treatment is:",
      options: ["Morphine", "An SNRI or gabapentinoid", "Ibuprofen", "Fentanyl patch"],
      answer: 1,
      explanation: "Neuropathic pain usually starts with antidepressants or gabapentinoids.",
    },
    {
      q: "Opioid analgesia at the postsynaptic neuron results from:",
      options: ["↑ Ca²⁺ influx", "↑ K⁺ efflux and hyperpolarisation", "↑ cAMP", "Na⁺ channel blockade"],
      answer: 1,
      explanation: "μ activation opens K⁺ channels, hyperpolarising the neuron.",
    },
    {
      q: "A patient with CKD on morphine develops myoclonus and confusion. The cause is:",
      options: ["Accumulation of M3G/M6G", "Histamine release", "Serotonin syndrome", "Naloxone withdrawal"],
      answer: 0,
      explanation: "Renally cleared morphine metabolites accumulate when GFR falls.",
    },
    {
      q: "Which opioid is preferred where renal metabolite accumulation is a concern?",
      options: ["Morphine", "Codeine", "Fentanyl", "Pethidine"],
      answer: 2,
      explanation: "Fentanyl has no major active renal metabolites.",
    },
    {
      q: "A child given codeine develops severe respiratory depression. The likely explanation is:",
      options: ["CYP2D6 ultra-rapid metabolism to morphine", "CYP3A4 inhibition", "Histamine release", "κ receptor agonism"],
      answer: 0,
      explanation: "Codeine's effect depends on CYP2D6 conversion; fast metabolisers can get toxic morphine levels.",
    },
    {
      q: "Starting buprenorphine soon after heroin use can cause:",
      options: ["Serotonin syndrome", "Precipitated withdrawal", "Malignant hyperthermia", "Hypertensive crisis"],
      answer: 1,
      explanation: "A high-affinity partial agonist displaces the full agonist, precipitating withdrawal.",
    },
    {
      q: "The most urgent sign of opioid overdose is:",
      options: ["Pinpoint pupils", "Respiratory depression", "Constipation", "Itching"],
      answer: 1,
      explanation: "Overdose is a breathing emergency; pinpoint pupils may be absent.",
    },
    {
      q: "Which drug is used for relapse prevention after detoxification?",
      options: ["Naloxone", "Naltrexone", "Fentanyl", "Tramadol"],
      answer: 1,
      explanation: "Naltrexone is long-acting and prevents opioid effects; start only when opioid-free.",
    },
    {
      q: "Seizures and serotonin syndrome are particular risks of:",
      options: ["Fentanyl", "Tramadol", "Buprenorphine", "Hydromorphone"],
      answer: 1,
      explanation: "Tramadol inhibits 5-HT and NE reuptake.",
    },
    {
      q: "Fentanyl is favoured in anaesthesia because of:",
      options: ["Long duration after a single bolus", "Rapid onset and cardiovascular stability", "Strong histamine release", "Weak potency"],
      answer: 1,
      explanation: "IV onset 1-2 min, 30-60 min duration, little histamine release or myocardial depression.",
    },
  ],
};
