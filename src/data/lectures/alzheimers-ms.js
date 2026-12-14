export default {
  id: "alzheimers-ms",
  title: "Alzheimer's Disease & Multiple Sclerosis",
  short: "Alzheimer's & MS",
  category: "cns",
  lecturer: "Dr. Hayder AlMoosawy",
  source: "Lecture 5.pdf",
  slides: { prefix: "alzheimers-ms", count: 25 },
  summary:
    "Alzheimer pathology and neurotransmitters, AChE inhibitors, memantine, anti-amyloid antibodies and ARIA, then multiple sclerosis: pathophysiology, relapse treatment, disease-modifying drugs and their risks.",
  sections: [
    {
      id: "ad-overview",
      title: "Alzheimer's disease: clinical overview",
      slide: 3,
      arabic: ["مرض Alzheimer يسبب تدهوراً تدريجياً في الذاكرة العرضية (Episodic memory) والقدرة على أداء النشاطات اليومية، وغالباً تبدأ المشكلة بصعوبة تعلم معلومات جديدة وتذكر الأحداث القريبة. الفرق المهم أن Mild Cognitive Impairment لا يعني تلقائياً وجود dementia؛ في الخرف تتأثر الاستقلالية والوظائف اليومية.","قبل تثبيت التشخيص يجب البحث عن أسباب قابلة للعلاج أو حالات تشبهه مثل Delirium والاكتئاب واضطرابات الأدوية. التصوير MRI ومؤشرات Amyloid تُستخدم عندما تكون هناك حاجة سريرية، والعلاج المضاد للأميلويد يتطلب تأكيد وجود amyloid وتقييماً اختصاصياً."],
      blocks: [
        {
          type: "list",
          items: [
            "**Progressive decline in episodic memory** and other cognitive functions.",
            "Affects independent function: finances, medication use, orientation and daily tasks.",
            "Diagnosis needs clinical assessment; review **delirium, depression** and reversible causes.",
            "Brain MRI and amyloid biomarkers are considered when clinically indicated.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Practical clues",
          text: "Typical first presentation is difficulty with **new learning and short-term memory**. **Mild cognitive impairment (MCI) is not dementia.** Anti-amyloid treatment requires specialist confirmation of amyloid pathology.",
        },
      ],
    },
    {
      id: "ad-pathology",
      title: "Pathology and neurotransmitters",
      slide: 4,
      arabic: ["توجد علامتان مرضيتان أساسيتان: Amyloid-β plaques تتجمع خارج الخلايا العصبية، بينما Hyperphosphorylated tau يتجمع داخلها على شكل neurofibrillary tangles ويعطل microtubules والنقل المحوري. مع تقدم المرض تفقد مناطق مثل Hippocampus والقشرة الترابطية المشابك والخلايا العصبية.","فقدان Basal forebrain cholinergic neurons يقلل Acetylcholine، وهذا يفسر استخدام AChE inhibitors لزيادة بقاء ACh. أما Glutamate فينشط مستقبل NMDA؛ وفرط تنشيطه قد يسبب دخول Ca²⁺ بشكل مؤذٍ، وهو الهدف الذي يعدله Memantine. تذكّر أن NMDA مستقبل للغلوتاميت وليس ناقلاً عصبياً مستقلاً."],
      blocks: [
        {
          type: "list",
          items: [
            "**Amyloid-β (Aβ)** accumulates **outside** neurons; plaques are linked to synaptic stress and inflammation.",
            "**Hyperphosphorylated tau** forms tangles **inside** neurons, disrupting microtubules and axonal transport.",
            "Synapses and neurons are progressively lost in the **hippocampus** and association cortex.",
            "Degeneration of **basal forebrain cholinergic neurons** reduces ACh transmission and worsens memory.",
          ],
        },
        {
          type: "table",
          headers: ["Transmitter", "Normal role", "Change in AD / drug target"],
          rows: [
            ["Acetylcholine (ACh)", "Basal forebrain → cortex/hippocampus; attention, learning, memory encoding", "Cholinergic neuron loss → ↓ ACh. Donepezil, rivastigmine, galantamine inhibit AChE so ACh lasts longer"],
            ["Glutamate", "Main excitatory transmitter; NMDA receptors support long-term synaptic plasticity", "Sustained excess NMDA activation → ↑ Ca²⁺ → excitotoxic stress. Memantine blocks abnormal NMDA channel activity"],
            ["GABA & monoamines", "GABA = main inhibitory transmitter; NA arousal and attention; 5-HT mood and sleep", "Change in AD and add non-memory symptoms, but are NOT the main targets of standard AD drugs"],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Common confusion",
          text: "[[NMDA]] (N-methyl-D-aspartate) is a **subtype of glutamate receptor**, not a separate neurotransmitter.",
        },
      ],
    },
    {
      id: "ad-targets",
      title: "Treatment targets",
      slide: 6,
      arabic: ["العلاجات هنا لا تعمل كلها بالطريقة نفسها: Donepezil وRivastigmine وGalantamine ترفع توفر ACh وتُحسن الأعراض بشكل متواضع؛ Memantine يعدل نشاط NMDA لتقليل التنبيه السمي؛ أما Lecanemab وDonanemab فيستهدفان Amyloid وقد يبطئان التدهور لدى مرضى مختارين في المراحل المبكرة.","فرّق بين Symptomatic treatment الذي يحسن الأعراض دون إيقاف المرض، وDisease-modifying treatment الذي يستهدف مسار المرض وقد يبطئ التدهور لكنه لا يعيد الذاكرة المفقودة ولا يمثل علاجاً شافياً."],
      blocks: [
        {
          type: "table",
          headers: ["Target", "How", "Drugs", "Effect type"],
          rows: [
            ["Increase ACh", "AChE blockade → slower ACh breakdown", "Donepezil, rivastigmine, galantamine", "Symptomatic"],
            ["Modulate glutamate", "Open NMDA-channel blockade → less Ca²⁺ overload", "Memantine", "Symptomatic"],
            ["Remove amyloid", "Bind abnormal Aβ → plaque clearance", "Lecanemab, donanemab", "Disease-modifying in selected early AD"],
          ],
        },
      ],
    },
    {
      id: "ache",
      title: "Acetylcholinesterase inhibitors",
      slide: 7,
      arabic: ["إنزيم Acetylcholinesterase يكسر ACh داخل Synaptic cleft. تثبيطه يجعل ACh يبقى مدة أطول وينبه المستقبلات المتبقية، لذلك يكون التحسن المعرفي عادة محدوداً وليس استعادة كاملة للوظيفة.","Donepezil مثبط عكوس لـ AChE ويؤخذ غالباً مرة يومياً؛ Rivastigmine يثبط AChE وButyrylcholinesterase ويتوفر كلاصقة؛ Galantamine يثبط AChE وله تأثير تعديلي على nicotinic receptors. لأن زيادة ACh تؤثر أيضاً على الجهاز المحيطي قد تحدث غثياناً وإسهالاً ونقص وزن وبطء قلب أو إغماء؛ راقب النبض والتداخل مع أدوية إبطاء القلب."],
      blocks: [
        {
          type: "flow",
          title: "Mechanism",
          steps: [
            "ACh released from presynaptic cholinergic neuron",
            "AChE normally breaks down ACh in the cleft",
            "Inhibitor slows breakdown",
            "More ACh stimulates surviving postsynaptic receptors",
          ],
        },
        {
          type: "table",
          headers: ["", "Donepezil", "Rivastigmine", "Galantamine"],
          rows: [
            ["Action", "Reversible AChE inhibition", "Inhibits AChE + butyrylcholinesterase", "Reversible AChE inhibitor + nicotinic allosteric modulation"],
            ["Form / interactions", "Once daily; CYP2D6/3A4 interactions", "Oral or 24-hour patch; avoids CYP interactions", "Oral IR or ER; CYP2D6/3A4 interactions"],
            ["Notes", "Mild-moderate AD; monitor pulse and GI tolerance", "Also used in Parkinson disease dementia", "Similar modest cognitive benefit"],
          ],
        },
        { type: "h", text: "Adverse effects and precautions" },
        {
          type: "compare",
          columns: [
            {
              title: "Common adverse effects",
              tone: "warning",
              items: [
                "Nausea, vomiting, diarrhoea, anorexia",
                "Weight loss, muscle cramps",
                "Vivid dreams / insomnia, especially donepezil",
                "Slow dose escalation improves tolerability",
              ],
            },
            {
              title: "Important precautions",
              tone: "error",
              items: [
                "Bradycardia, AV block, syncope",
                "Review pulse, falls and conduction disease",
                "Beware β-blockers and other rate-slowing drugs",
                "Antimuscarinics may oppose cognitive benefit",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "memantine",
      title: "Memantine and the NMDA receptor",
      slide: 10,
      arabic: ["مستقبل NMDA قناة أيونية للـ Glutamate. في الحالة الطبيعية يرتبط glutamate وglycine وتسمح إزالة Mg²⁺ block بدخول Ca²⁺ الضروري للـ synaptic plasticity والذاكرة. استمرار فتح القناة بصورة مفرطة يؤدي إلى Ca²⁺ overload وإجهاد وأذية عصبية.","Memantine هو low-affinity uncompetitive open-channel blocker؛ يدخل القناة المفتوحة ويقلل النشاط المرضي المفرط مع حفاظ نسبي على الإشارات الطبيعية القصيرة. فائدته العرضية تكون عادة في Alzheimer المتوسط إلى الشديد، منفرداً أو مضافاً إلى AChE inhibitor بحسب المرحلة والتحمل."],
      blocks: [
        {
          type: "list",
          items: [
            "NMDA receptor: an **ionotropic glutamate receptor**.",
            "Normally glutamate + glycine bind; depolarisation removes the **Mg²⁺ block** → Ca²⁺ entry. Physiological Ca²⁺ signalling supports plasticity and memory.",
            "Excess or prolonged opening → **Ca²⁺ overload** → oxidative stress and neuronal injury.",
            "**Memantine** is a **low-affinity, uncompetitive open-channel blocker**: it binds within the open channel, reducing pathological Ca²⁺ influx while relatively sparing brief normal signalling.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Clinical role",
          text: "Modest symptomatic benefit in **moderate-severe** Alzheimer's disease; not a proven cure.",
        },
        { type: "h", text: "Drug choice by stage" },
        {
          type: "table",
          headers: ["Stage", "Treatment"],
          rows: [
            ["Mild-moderate", "AChE inhibitor: donepezil, galantamine or rivastigmine"],
            ["Moderate", "Consider memantine add-on if already on an AChE inhibitor; or memantine alone if AChE inhibitor unsuitable"],
            ["Severe", "Offer / continue memantine; add on if already on an AChE inhibitor; review tolerability"],
          ],
        },
      ],
    },
    {
      id: "anti-amyloid",
      title: "Anti-amyloid monoclonal antibodies",
      slide: 12,
      arabic: ["Lecanemab يرتبط بتجمعات Amyloid-β الذائبة ومنها protofibrils، بينما Donanemab يستهدف amyloid المعدل الموجود في اللويحات. ارتباط الجسم المضاد بالأميلويد يساعد على إزالته من الدماغ؛ النتيجة المتوقعة إبطاء معدل التدهور لا استرجاع الذاكرة.","الاستخدام يقتصر على مرضى مختارين لديهم amyloid مؤكد وMCI بسبب Alzheimer أو mild Alzheimer dementia، مع متابعة اختصاصية وتصوير MRI. الخطر الأهم هو ARIA: النوع E يعني oedema والوذمة، والنوع H يعني microhaemorrhages/نزفاً دقيقاً؛ لذلك تُناقش مخاطر APOE ε4 ومضادات التخثر وتُجرى متابعة MRI."],
      blocks: [
        {
          type: "list",
          items: [
            "**Lecanemab** binds soluble aggregated Aβ, including protofibrils.",
            "**Donanemab** binds modified Aβ in deposited plaques.",
            "Antibody-Aβ complexes promote immune-mediated amyloid clearance.",
            "Brain amyloid falls; the clinical effect is **slower decline, not memory restoration**.",
          ],
        },
        { type: "h", text: "Who may benefit" },
        {
          type: "list",
          items: [
            "**Amyloid-confirmed MCI due to AD or mild AD dementia only**.",
            "Specialist infusion schedules and scheduled MRI surveillance.",
            "Discuss modest benefit versus ARIA oedema/bleeding risk; access depends on regulator, centre and patient.",
          ],
        },
        { type: "h", text: "ARIA: the key risk" },
        {
          type: "table",
          headers: ["Type", "Meaning"],
          rows: [
            ["ARIA-E", "Cerebral oedema"],
            ["ARIA-H", "Cerebral micro-haemorrhage"],
          ],
        },
        {
          type: "p",
          text: "Often asymptomatic; may cause headache, confusion or focal deficits. Rare severe or fatal haemorrhage can occur. Before and during therapy: confirm amyloid, baseline and scheduled MRI, discuss **APOE ε4** risk and genotyping, review anticoagulants and haemorrhage risks.",
        },
        {
          type: "case",
          title: "Clinical quick check 1",
          question: "A 74-year-old has moderate Alzheimer dementia despite tolerated donepezil; cognition and daily function are deteriorating. What adjustment is appropriate?",
          answer: "Consider adding **memantine** to the AChE inhibitor: complementary mechanisms (ACh enhancement + NMDA modulation). Review adherence, adverse effects, renal function and goals of care.",
        },
      ],
    },
    {
      id: "ms-definition",
      title: "Multiple sclerosis: definition and pathophysiology",
      slide: 16,
      arabic: ["Multiple sclerosis مرض التهابي مناعي مزمن يصيب CNS؛ يهاجم الجهاز المناعي Myelin والخلايا المنتجة له Oligodendrocytes في الدماغ والحبل الشوكي والعصب البصري. إزالة الميالين تبطئ انتقال جهد الفعل أو توقفه، وقد تؤدي الهجمات المتكررة إلى أذية المحور العصبي وتراكم العجز.","الأعراض تعتمد على مكان اللويحات: التهاب العصب البصري قد يسبب ألماً مع حركة العين وضعف الرؤية، وإصابة المسارات الحسية تسبب خدر وتنميل، وإصابة المسارات الحركية تسبب ضعفاً وتشنجاً، كما قد تظهر مشاكل توازن ومثانة. تباعد الهجمات ومواقعها المختلفة يساعد على فهم طبيعة المرض."],
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "A **chronic, immune-mediated inflammatory disease of the CNS**.",
            "Inflammation attacks **myelin** around nerve fibres in the brain, spinal cord and optic nerves.",
            "Myelin damage slows or blocks impulses; repeated inflammation can also damage axons.",
          ],
        },
        {
          type: "flow",
          title: "How MS develops",
          steps: [
            "Immune activation: T and B lymphocytes mount an abnormal CNS-directed response",
            "CNS inflammation: immune cells injure myelin and oligodendrocytes",
            "Demyelination: conduction slows or fails",
            "Scarring (plaques/sclerosis) and axonal loss → persistent disability",
          ],
        },
        { type: "h", text: "Clinical features" },
        {
          type: "table",
          headers: ["Domain", "Features"],
          rows: [
            ["Vision", "Optic neuritis (painful visual loss), diplopia"],
            ["Sensation", "Numbness, tingling, neuropathic pain"],
            ["Motor / balance", "Weakness, spasticity, ataxia, falls"],
            ["Other", "Fatigue, heat sensitivity, bladder/bowel symptoms"],
          ],
        },
        {
          type: "p",
          text: "**Complications:** persistent gait disability, falls, contractures; recurrent UTIs; pressure injury with severe immobility; dysphagia/aspiration; depression and cognitive difficulties.",
        },
      ],
    },
    {
      id: "ms-treatment",
      title: "MS treatment",
      slide: 19,
      arabic: ["علاج MS له ثلاثة أهداف مختلفة: علاج الهجمة الحالية، تقليل الهجمات والآفات المستقبلية باستخدام Disease-modifying therapies (DMTs)، والسيطرة على الأعراض مثل التشنج والألم ومشاكل المثانة. لا تخلط بين الستيرويد وDMT: Methylprednisolone يعالج relapse الحاد ولا يمنع وحده نشاط المرض المستقبلي.","تختلف أدوية DMT في آلياتها ومخاطرها؛ Interferon-β وGlatiramer من الخيارات المناعية، Fingolimod يؤثر في خروج اللمفاويات من العقد اللمفاوية، وOcrelizumab يستهدف CD20 على خلايا B. اختيار الدواء يحتاج موازنة فعالية المرض مع العدوى ومراقبة الدم والكبد والقلب أو مخاطر أخرى حسب الدواء."],
      blocks: [
        {
          type: "p",
          text: "**Goals:** treat acute relapses, reduce future relapses and new MRI lesions, slow disability progression and relieve symptoms.",
        },
        {
          type: "table",
          headers: ["Group", "Drugs"],
          rows: [
            ["Acute relapse", "Methylprednisolone IV 1 g daily for 3-5 days (or oral equivalent)"],
            ["Disease-modifying therapy (DMT)", "Interferon-β, glatiramer, fingolimod, ocrelizumab and others"],
            ["Symptomatic", "Baclofen, gabapentin/pregabalin, oxybutynin, antidepressants"],
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Key idea",
          text: "Steroids treat the **current attack**; DMTs help **prevent future** disease activity. DMTs are not rescue drugs.",
        },
        { type: "h", text: "Disease-modifying drugs: mechanism and adverse effects" },
        {
          type: "table",
          headers: ["Drug", "Mechanism", "Important adverse effects"],
          rows: [
            ["Interferon-β", "Immunomodulator; changes cytokine/leukocyte signalling; ↓ relapse rate", "Flu-like symptoms, injection-site reactions, depression"],
            ["Glatiramer acetate", "Myelin-like decoy peptide; shifts autoreactive T-cell responses", ""],
            ["Fingolimod", "S1P modulator: traps lymphocytes in lymph nodes", "First-dose bradycardia, infection, macular oedema"],
            ["Teriflunomide", "Blocks pyrimidine synthesis in activated lymphocytes", "Hepatotoxicity, teratogenicity"],
            ["Dimethyl fumarate", "Anti-inflammatory/antioxidant (Nrf2 modulation)", "Flushing, GI upset, lymphopenia"],
            ["Ocrelizumab / ofatumumab", "Anti-CD20: deplete B cells", "Infusion reactions, infections; screen HBV, monitor immunoglobulins"],
            ["Natalizumab", "Blocks α4-integrin: stops leukocyte entry into CNS", "PML (progressive multifocal leukoencephalopathy); assess JCV"],
            ["Alemtuzumab", "Anti-CD52 on T and B cells: profound depletion/reconstitution", "Serious autoimmune and infection risks"],
            ["Cladribine", "Depletes lymphocytes", ""],
          ],
        },
        {
          type: "p",
          text: "Daclizumab has been **withdrawn**. Natalizumab is used in highly active relapsing MS.",
        },
        {
          type: "case",
          title: "Clinical quick check 2: MS relapse",
          question: "A 29-year-old with relapsing MS has new unilateral leg weakness for 48 hours, afebrile, no infection. Initial treatment?",
          answer: "High-dose **oral methylprednisolone 500 mg daily for 5 days** when relapse treatment is indicated. For severe relapse or if oral steroids cannot be used, **IV methylprednisolone 1 g daily for 3-5 days**. Reassess function and long-term DMT; a steroid course is not a DMT.",
        },
      ],
    },
  ],
  keyPoints: [
    "AD pathology: Aβ plaques + tau tangles → synaptic loss, neuroinflammation and cholinergic deficit.",
    "AChE inhibitors prolong ACh action; memantine blocks pathological NMDA channel activity.",
    "Anti-Aβ antibodies may slow decline in amyloid-confirmed early AD; ARIA monitoring with MRI is needed.",
    "MS: T/B-cell-mediated demyelination → conduction block.",
    "Steroids treat relapses; DMTs reduce new inflammatory activity.",
  ],
  flashcards: [
    { q: "Where do Aβ and tau accumulate?", a: "Aβ plaques outside neurons; hyperphosphorylated tau tangles inside neurons." },
    { q: "Three AChE inhibitors for AD?", a: "Donepezil, rivastigmine, galantamine." },
    { q: "Which AChE inhibitor also inhibits butyrylcholinesterase and comes as a patch?", a: "Rivastigmine (also used in Parkinson disease dementia)." },
    { q: "Galantamine's extra action?", a: "Nicotinic allosteric modulation." },
    { q: "Cardiac precautions with AChE inhibitors?", a: "Bradycardia, AV block, syncope; caution with β-blockers." },
    { q: "Memantine mechanism?", a: "Low-affinity, uncompetitive open-channel NMDA blocker." },
    { q: "Is NMDA a neurotransmitter?", a: "No; it is a glutamate receptor subtype." },
    { q: "Memantine is used at which AD stage?", a: "Moderate-severe (add-on or alone)." },
    { q: "Lecanemab vs donanemab binding?", a: "Lecanemab: soluble aggregated Aβ/protofibrils. Donanemab: modified Aβ in deposited plaques." },
    { q: "ARIA-E vs ARIA-H?", a: "E = cerebral oedema; H = micro-haemorrhage." },
    { q: "Genotype discussed before anti-amyloid therapy?", a: "APOE ε4." },
    { q: "Acute MS relapse treatment?", a: "Methylprednisolone: oral 500 mg daily × 5 days, or IV 1 g daily × 3-5 days." },
    { q: "Fingolimod mechanism and first-dose risk?", a: "S1P modulator trapping lymphocytes in nodes; first-dose bradycardia." },
    { q: "Natalizumab target and key risk?", a: "α4-integrin; PML (check JCV)." },
    { q: "Teriflunomide adverse effects?", a: "Hepatotoxicity and teratogenicity." },
    { q: "Ocrelizumab target?", a: "CD20 on B cells (B-cell depletion)." },
  ],
  mcqs: [
    {
      q: "A 74-year-old with moderate AD worsens despite tolerated donepezil. Best next step?",
      options: ["Stop donepezil", "Add memantine", "Switch to rivastigmine", "Add an anticholinergic"],
      answer: 1,
      explanation: "Memantine add-on gives complementary NMDA modulation.",
    },
    {
      q: "Which AChE inhibitor avoids CYP drug interactions and is available as a patch?",
      options: ["Donepezil", "Galantamine", "Rivastigmine", "Memantine"],
      answer: 2,
      explanation: "Rivastigmine (oral or 24-hour patch) avoids CYP interactions.",
    },
    {
      q: "Memantine is best described as:",
      options: ["A competitive NMDA agonist", "A low-affinity uncompetitive open-channel NMDA blocker", "An AChE inhibitor", "A GABA-A modulator"],
      answer: 1,
      explanation: "It blocks pathological Ca²⁺ influx while sparing brief normal signalling.",
    },
    {
      q: "The key safety risk of lecanemab is:",
      options: ["Hepatotoxicity", "ARIA (oedema/haemorrhage)", "Agranulocytosis", "QT prolongation"],
      answer: 1,
      explanation: "Amyloid-related imaging abnormalities require baseline and scheduled MRI.",
    },
    {
      q: "An AD patient on donepezil develops syncope. The most likely mechanism is:",
      options: ["Orthostatic hypotension from α-blockade", "Bradycardia/AV block from cholinergic effects", "Hypoglycaemia", "Seizure"],
      answer: 1,
      explanation: "AChE inhibitors can cause bradycardia, AV block and syncope.",
    },
    {
      q: "A patient on natalizumab is at particular risk of:",
      options: ["Macular oedema", "PML", "Teratogenicity", "Flushing"],
      answer: 1,
      explanation: "Natalizumab carries a risk of progressive multifocal leukoencephalopathy; assess JCV.",
    },
    {
      q: "First-dose bradycardia is characteristic of:",
      options: ["Fingolimod", "Interferon-β", "Glatiramer", "Ocrelizumab"],
      answer: 0,
      explanation: "Fingolimod (S1P modulator) causes first-dose bradycardia and macular oedema.",
    },
    {
      q: "The role of a 5-day methylprednisolone course in MS is to:",
      options: ["Prevent future relapses long-term", "Treat the acute relapse", "Deplete B cells", "Replace DMT"],
      answer: 1,
      explanation: "Steroids treat the current attack; DMTs prevent future activity.",
    },
    {
      q: "Teriflunomide works by:",
      options: ["Blocking pyrimidine synthesis in activated lymphocytes", "Anti-CD20 depletion", "S1P modulation", "α4-integrin blockade"],
      answer: 0,
      explanation: "It blocks pyrimidine synthesis; it is hepatotoxic and teratogenic.",
    },
  ],
};
