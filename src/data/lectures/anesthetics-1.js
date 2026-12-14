export default {
  id: "anesthetics-1",
  title: "General Anesthetics (Anesthetics I)",
  short: "General Anesthetics",
  category: "anesthesia",
  lecturer: "Ph. Murtadha Abdulameer",
  source: "Lecture 3 1.pdf",
  slides: { prefix: "anesthetics-1", count: 24 },
  summary:
    "Goals and phases of general anaesthesia, classification, mechanisms, Guedel stages, inhaled anaesthetics (pharmacokinetics, MAC, malignant hyperthermia) and IV agents: propofol, thiopental, etomidate, ketamine, midazolam.",
  sections: [
    {
      id: "intro",
      title: "Anesthetics and balanced anesthesia",
      slide: 2,
      arabic: ["التخدير العام (General anaesthesia) حالة قابلة للعكس من تثبيط CNS تؤدي إلى فقدان الوعي والاستجابة للمؤثرات، بينما التخدير الموضعي يمنع الإحساس في منطقة محددة دون فقدان الوعي. الهدف أثناء الجراحة ليس مجرد النوم، بل تحقيق فقدان الوعي والذاكرة والألم مع ارتخاء العضلات وكبح المنعكسات غير المرغوبة.","Balanced anaesthesia تعني استخدام أكثر من دواء بجرعات متكاملة؛ دواء للتنويم، وآخر لتسكين الألم، وقد نضيف مرخياً عضلياً. بهذه الطريقة لا نحتاج جرعة عالية من دواء واحد وما يصاحبها من آثار جانبية."],
      blocks: [
        {
          type: "p",
          text: "Anaesthetics cause complete or partial **loss of sensation**. They are **general** or **local** by site of action. General anaesthetics depress the CNS to remove pain sensation and consciousness.",
        },
        { type: "h", text: "Five desired effects of general anaesthesia" },
        {
          type: "chips",
          items: ["Unconsciousness", "Lack of awareness and amnesia", "Analgesia", "Skeletal muscle relaxation", "Suppression of undesirable reflexes"],
        },
        { type: "p", text: "Purpose: **loss of response to surgical incision**." },
        {
          type: "callout",
          tone: "info",
          as: "definition",
          title: "Balanced anaesthesia",
          text: "Using **multiple drugs** (IV and inhaled anaesthetics, sedative-hypnotics, opioids, neuromuscular blockers) to minimise the adverse effects of a single agent.",
        },
        {
          type: "p",
          text: "**History:** Hanaoka Seishū, a Japanese surgeon of the Edo period who combined Chinese herbal medicine with Western techniques learned through Rangaku, is said to be the first to operate under general anaesthesia.",
        },
      ],
    },
    {
      id: "phases",
      title: "Phases of general anaesthesia",
      slide: 5,
      arabic: ["تمر عملية التخدير العام بثلاث مراحل عملية: Induction للوصول إلى فقدان الوعي، Maintenance للحفاظ على مستوى التخدير طوال العملية، ثم Emergence لإيقاف الأدوية وعودة الوعي والمنعكسات الوقائية.","Propofol شائع للاستحثاث السريع، بينما يمكن استخدام عوامل استنشاقية أو TIVA بالـ propofol للصيانة، وتُضاف opioids لتسكين الألم. في مرحلة الإفاقة تُراقب التهوية والأكسجة والضغط والنبض وعودة منعكسات حماية مجرى الهواء."],
      blocks: [
        {
          type: "p",
          text: "General anaesthesia is a **reversible** state of CNS depression with loss of response to and perception of stimuli.",
        },
        {
          type: "table",
          headers: ["Phase", "Definition", "Typical drugs / actions"],
          rows: [
            ["1. Induction", "From giving a potent anaesthetic to unconsciousness", "IV propofol (unconscious in 30-40 s); IV neuromuscular blocker (rocuronium or succinylcholine) to allow endotracheal intubation"],
            ["2. Maintenance", "The sustained period of anaesthesia", "Inhaled agents (e.g. isoflurane); or TIVA with propofol; opioids (fentanyl) for analgesia"],
            ["3. Emergence (recovery)", "From stopping the anaesthetic to return of consciousness and protective reflexes", "Monitor spontaneous respiration, BP, heart rate and all protective reflexes"],
          ],
        },
      ],
    },
    {
      id: "classification",
      title: "Classification and mechanisms",
      slide: 9,
      arabic: ["تصنف أدوية التخدير العام إلى أدوية وريدية مثل Propofol وThiopental وEtomidate وKetamine، وأدوية استنشاقية متطايرة مثل Isoflurane وSevoflurane وDesflurane، وغازات مثل Nitrous oxide. تختلف في سرعة البدء والإنهاء والتأثيرات القلبية والتنفسية.","كثير من الأدوية يعزز النقل المثبط عبر GABA-A، ما يزيد دخول Cl⁻ ويجعل الخلية أقل قابلية لإطلاق جهد الفعل. Ketamine يختلف لأنه يحجب NMDA ويعطي تخديراً انفصالياً (Dissociative anaesthesia). لذلك لا تفترض أن جميع المخدرات تعمل على المستقبل نفسه."],
      blocks: [
        {
          type: "table",
          headers: ["Intravenous", "Inhalation: volatile liquids", "Inhalation: gases"],
          rows: [
            ["Propofol", "Isoflurane", "Nitrous oxide"],
            ["Thiopental", "Sevoflurane", "Xenon"],
            ["Etomidate", "Desflurane", ""],
            ["Ketamine", "Enflurane", ""],
            ["Midazolam", "Halothane", ""],
          ],
        },
        { type: "h", text: "Mechanisms" },
        {
          type: "p",
          text: "**I. Classical theory (Meyer-Overton rule):** anaesthetic potency correlates with **lipid solubility**; molecules may interact with neuronal membrane components and alter membrane function.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Enhanced inhibitory transmission:** ↑ [[GABA-A receptors]] activity → Cl⁻ influx → hyperpolarisation.",
            "**Inhibited excitatory transmission:** ketamine blocks **NMDA** receptors, reducing glutamate signalling.",
            "**Activation of K⁺ channels (K2P):** ↑ K⁺ efflux stabilises hyperpolarised membranes.",
          ],
        },
      ],
    },
    {
      id: "stages",
      title: "Stages of anaesthesia (historical Guedel classification)",
      slide: 12,
      arabic: ["تصنيف Guedel التاريخي يقسم عمق التخدير إلى أربع مراحل: Stage I analgesia، ثم Stage II excitement مع اضطراب التنفس والحركة والمنعكسات، ثم Stage III surgical anaesthesia وهو العمق المطلوب للجراحة، وأخيراً Stage IV medullary depression وهي جرعة زائدة خطرة.","العلامة الامتحانية الأهم أن Stage III هي المرحلة الجراحية المرغوبة، بينما Stage IV تعني تثبيطاً شديداً لمراكز التنفس والدورة الدموية وقد تكون قاتلة دون تدخل فوري. هذا التصنيف تاريخي ويُفهم ضمن سياقه."],
      blocks: [
        {
          type: "table",
          headers: ["Stage", "Features"],
          rows: [
            ["I. Analgesia", "Analgesia develops, followed by amnesia"],
            ["II. Excitement", "Agitation or confusion, irregular respiration and heart rate, nausea, vomiting, involuntary movement"],
            ["III. Surgical anaesthesia", "Regular respiration, progressive depression of reflexes and muscle tone; the desired plane"],
            ["IV. Medullary depression", "Profound overdose with severe respiratory and cardiovascular depression; potentially fatal without immediate intervention"],
          ],
        },
      ],
    },
    {
      id: "inhaled",
      title: "Inhalation anaesthetics",
      slide: 13,
      arabic: ["تُستخدم المخدرات الاستنشاقية غالباً للمحافظة على التخدير بعد الاستحثاث الوريدي. ينتقل الغاز من الحويصلات إلى الدم ثم الدماغ وفق تدرج الضغط الجزئي؛ ويتأثر ذلك بالذوبانية في الدم والأنسجة وبالنتاج القلبي.","MAC هو التركيز السنخي الذي يمنع الحركة استجابة للشق الجراحي لدى 50% من الأشخاص؛ كلما انخفض MAC زادت قوة المخدر. تُطرح معظم العوامل الاستنشاقية عبر الزفير، وتؤثر سرعة ارتفاع الضغط السنخي على سرعة induction وrecovery."],
      blocks: [
        {
          type: "p",
          text: "Mainly used for **maintenance** after an IV induction agent. Absorbed through the lungs into the circulation, causing dose-dependent CNS depression.",
        },
        { type: "h", text: "Pharmacokinetics" },
        {
          type: "p",
          text: "Diffusion from alveoli to blood depends on:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "The **partial pressure** gradient between alveoli and blood.",
            "The **partition coefficient** between tissues.",
            "**Cardiac output**: pulmonary and cerebral blood flow.",
          ],
        },
        {
          type: "p",
          text: "Eliminated mainly by **expiration**; metabolism is not a major route.",
        },
        {
          type: "callout",
          tone: "info",
          as: "definition",
          title: "Minimum alveolar concentration (MAC)",
          text: "The alveolar concentration that abolishes response to surgical incision in **50%** of subjects. **High MAC = low potency.**",
        },
        { type: "h", text: "Adverse effects" },
        {
          type: "callout",
          tone: "error",
          title: "Malignant hyperthermia",
          text: "Rare (**1:20,000**) but life-threatening, with inhaled anaesthetics and NMBs such as **succinylcholine**. A genetic defect in **Ca²⁺ release channels of the sarcoplasmic reticulum** causes massive Ca²⁺ release. Signs: muscle spasm, hyperthermia, hypertension, tachycardia, hyperkalaemia. Treat with **dantrolene** (blocks Ca²⁺ release) + supportive care.",
        },
        {
          type: "table",
          headers: ["System", "Effect"],
          rows: [
            ["CNS", "↑ Intracranial pressure from cerebral vasodilation"],
            ["CVS", "Hypotension (myocardial depression, peripheral vasodilation); arrhythmias, especially halothane"],
            ["Respiratory", "Desflurane is a pulmonary irritant (bronchospasm); inhibits mucociliary function"],
            ["Liver", "Halothane hepatitis (acute liver injury)"],
            ["Uterus", "Relaxation: helpful for intrauterine manipulation or retained placenta, but ↑ bleeding after delivery"],
          ],
        },
      ],
    },
    {
      id: "iv",
      title: "Intravenous anaesthetics",
      slide: 18,
      arabic: ["الأدوية الوريدية سريعة التأثير لأن كثيراً منها شديد الذوبان في الدهون ويصل سريعاً إلى الدماغ. انتهاء جرعة bolus قصيرة غالباً سببه Redistribution من الدماغ إلى العضلات والأنسجة الأخرى، وليس بالضرورة استقلاب الدواء فوراً.","Propofol سريع الاستحثاث وقد يسبب هبوط الضغط وألم الحقن، ومع التسريب الطويل قد يحدث Propofol infusion syndrome. Thiopental باربيتورات سريع لكنه قد يسبب تثبيطاً قلبياً وتنفسياً. Etomidate أقل تأثيراً على الدورة الدموية لكنه قد يثبط تصنيع الكورتيزول، وKetamine يسبب dissociative anaesthesia وقد يحافظ نسبياً على التنفس والمنعكسات مع زيادة النبض والضغط."],
      blocks: [
        {
          type: "list",
          items: [
            "Used for **rapid induction**.",
            "Highly **lipophilic**: distribute quickly to vascular tissues including the brain.",
            "Effect ends by **redistribution** to muscle, viscera and fat.",
            "Prolonged use saturates fat and slows redistribution → **prolonged anaesthesia**.",
          ],
        },
        {
          type: "table",
          headers: ["Drug", "Key features", "Adverse effects"],
          rows: [
            [
              "Propofol",
              "Most common induction agent; continuous infusion for TIVA; oil-in-water emulsion",
              "Injection-site pain; propofol infusion syndrome with prolonged infusion: severe metabolic acidosis, rhabdomyolysis, hyperkalaemia, lipaemia, renal failure, arrhythmia, CV collapse",
            ],
            [
              "Thiopental",
              "Only barbiturate still in common use; induction only; unconscious in ~20 s, lasts 5-15 min before redistribution to fat",
              "High dose: hypotension, respiratory and myocardial depression. Highly alkaline: SC/IM injection → necrosis, ulceration, gangrene",
            ],
            [
              "Etomidate",
              "Like thiopental but faster metabolism, less hypotension and myocardial depression; chosen for unstable BP, shock, trauma, heart disease",
              "Adrenal suppression; associated with ↑ mortality in severe illness (e.g. sepsis)",
            ],
            [
              "Ketamine",
              "Dissociative anaesthesia (eyes open, slow nystagmus); NMDA antagonist; strong analgesia; raises BP; does not depress respiration; preferred in children",
              "↑ Intracranial pressure; hallucinations and psychiatric disturbances on recovery",
            ],
            [
              "Midazolam",
              "Short-acting benzodiazepine; anxiolysis, sedation, amnesia; premedication and procedural sedation (endoscopy, cardiac catheterisation)",
              "No analgesia (not a sole anaesthetic for painful procedures); respiratory depression, especially with opioids; reversible with flumazenil (watch for resedation)",
            ],
          ],
        },
      ],
    },
  ],
  keyPoints: [
    "Balanced anaesthesia combines drugs to limit each agent's adverse effects.",
    "Phases: induction (IV propofol + NMB) → maintenance (inhaled agent or TIVA + opioid) → emergence.",
    "Mechanisms: ↑ GABA-A, NMDA block (ketamine), K2P activation; classically Meyer-Overton lipid solubility.",
    "MAC = alveolar concentration preventing response to incision in 50%; high MAC = low potency.",
    "Malignant hyperthermia: SR Ca²⁺ channel defect; treat with dantrolene.",
    "Etomidate for haemodynamic instability (adrenal suppression); ketamine raises BP and spares breathing.",
  ],
  flashcards: [
    { q: "Five desired effects of general anaesthesia?", a: "Unconsciousness, amnesia/lack of awareness, analgesia, muscle relaxation, suppression of reflexes." },
    { q: "What is balanced anaesthesia?", a: "Using multiple drugs to minimise adverse effects of a single anaesthetic." },
    { q: "Typical induction sequence in adults?", a: "IV propofol (30-40 s) plus an NMB such as rocuronium or succinylcholine for intubation." },
    { q: "What is TIVA?", a: "Total intravenous anaesthesia, e.g. propofol infusion for maintenance." },
    { q: "Meyer-Overton rule?", a: "Anaesthetic potency correlates with lipid solubility." },
    { q: "Guedel stage III?", a: "Surgical anaesthesia: regular respiration, progressive loss of reflexes and tone." },
    { q: "Three factors controlling alveolar-to-blood uptake of inhaled agents?", a: "Partial pressure gradient, partition coefficient, cardiac output." },
    { q: "Define MAC.", a: "Alveolar concentration preventing response to surgical incision in 50% of subjects; high MAC = low potency." },
    { q: "Malignant hyperthermia mechanism and treatment?", a: "Genetic SR Ca²⁺ release-channel defect → massive Ca²⁺ release; dantrolene." },
    { q: "Inhaled agent that irritates airways?", a: "Desflurane (bronchospasm)." },
    { q: "Inhaled agent causing hepatitis and arrhythmias?", a: "Halothane." },
    { q: "How does an IV induction dose wear off?", a: "Redistribution from brain to muscle, viscera and fat." },
    { q: "Propofol infusion syndrome features?", a: "Metabolic acidosis, rhabdomyolysis, hyperkalaemia, lipaemia, renal failure, arrhythmia, CV collapse." },
    { q: "Danger of SC thiopental?", a: "Highly alkaline: tissue necrosis, ulceration, gangrene." },
    { q: "Induction agent for haemodynamically unstable patients and its risk?", a: "Etomidate; adrenal suppression." },
    { q: "Ketamine's distinctive properties?", a: "NMDA antagonist; dissociative anaesthesia, analgesia, ↑ BP, spares respiration; ↑ ICP, emergence hallucinations." },
    { q: "Midazolam reversal agent?", a: "Flumazenil (monitor for resedation)." },
  ],
  mcqs: [
    {
      q: "The minimum alveolar concentration (MAC) is inversely related to:",
      options: ["Speed of induction", "Potency", "Cardiac output", "Duration of action"],
      answer: 1,
      explanation: "High MAC = low potency.",
    },
    {
      q: "Malignant hyperthermia after succinylcholine is treated with:",
      options: ["Bromocriptine", "Dantrolene", "Neostigmine", "Sodium bicarbonate only"],
      answer: 1,
      explanation: "Dantrolene blocks SR Ca²⁺ release channels.",
    },
    {
      q: "A hypotensive trauma patient needs induction with minimal cardiovascular depression. Which agent?",
      options: ["Thiopental", "Propofol", "Etomidate", "Halothane"],
      answer: 2,
      explanation: "Etomidate causes minimal drops in BP and heart rate (but suppresses adrenal steroids).",
    },
    {
      q: "Which IV anaesthetic raises blood pressure and provides strong analgesia?",
      options: ["Propofol", "Ketamine", "Midazolam", "Thiopental"],
      answer: 1,
      explanation: "Ketamine (NMDA antagonist) raises BP, is analgesic and spares respiration.",
    },
    {
      q: "Termination of a single IV induction dose is mainly due to:",
      options: ["Hepatic metabolism", "Renal excretion", "Redistribution", "Exhalation"],
      answer: 2,
      explanation: "IV agents redistribute from brain to muscle, viscera and fat.",
    },
    {
      q: "Which inhaled anaesthetic is a pulmonary irritant?",
      options: ["Sevoflurane", "Desflurane", "Nitrous oxide", "Xenon"],
      answer: 1,
      explanation: "Desflurane can cause bronchospasm.",
    },
    {
      q: "Severe metabolic acidosis, rhabdomyolysis and hyperkalaemia during a prolonged ICU infusion suggests:",
      options: ["Malignant hyperthermia", "Propofol infusion syndrome", "Serotonin syndrome", "Neuroleptic malignant syndrome"],
      answer: 1,
      explanation: "Propofol infusion syndrome occurs with prolonged infusion.",
    },
    {
      q: "In the Guedel classification, irregular respiration and involuntary movement occur in:",
      options: ["Stage I", "Stage II", "Stage III", "Stage IV"],
      answer: 1,
      explanation: "Stage II = excitement.",
    },
    {
      q: "Inhaled anaesthetics can increase bleeding after delivery because they:",
      options: ["Inhibit platelets", "Relax uterine muscle", "Cause thrombocytopenia", "Increase BP"],
      answer: 1,
      explanation: "Uterine relaxation helps manipulation but increases postpartum bleeding.",
    },
  ],
};
