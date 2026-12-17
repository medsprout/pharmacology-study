/*
 * Bilingual medical concept titles and structured High-Yield / Key-Point explanations
 * for CNS Pharmacology and Anesthesia lectures.
 *
 * Rules:
 * - Drug names, receptor subtypes, transporters, enzymes, and clinical abbreviations
 *   remain in English (never translated into confusing Arabic equivalents).
 * - Every section ID and keyPoint index matches `src/data/lectures/*.js` 1-to-1.
 */

export const cnsBilingualMeta = {
  antidepressants: {
    titleAr: "الأدوية المضادة للاكتئاب",
    sections: {
      mood: "الأساس البيولوجي للمزاج والتكيّف المشبكي",
      ssri: "مثبّطات استرداد السيروتونين الانتقائية (SSRIs)",
      snri: "مثبّطات استرداد السيروتونين والنورإبينفرين (SNRIs)",
      tca: "مضادات الاكتئاب ثلاثية الحلقات (TCAs)",
      maoi: "مثبّطات أكسيداز أحادي الأمين (MAOIs)",
      atypical: "مضادات الاكتئاب غير النمطية (Bupropion & Mirtazapine)",
      choosing: "أسس اختيار مضاد الاكتئاب واستراتيجيات العلاج",
      "serotonin-syndrome": "متلازمة السيروتونين (Serotonin Syndrome)",
      compare: "مقارنة شاملة بين فئات مضادات الاكتئاب",
      "exam-review": "حالات سريرية ومراجعة امتحانية",
    },
    keyPoints: [
      {
        concept: "SSRIs – Selective Serotonin Reuptake Inhibitors",
        ar: "تعمل مثبّطات استرداد السيروتونين الانتقائية (SSRIs) عن طريق تثبيط ناقل السيروتونين (Serotonin Transporter, SERT)، مما يزيد من تركيز السيروتونين (5-HT) في الشق المشبكي (Synaptic Cleft).",
        note: "يحتاج ظهور التأثير العلاجي عادةً إلى أسبوعين أو أكثر (≥ 2 weeks)، وقد يستغرق الوصول إلى أقصى فائدة علاجية عدة أسابيع (حتى 12 أسبوعاً).",
      },
      {
        concept: "SNRIs – Dual 5-HT & NE Reuptake Inhibition",
        ar: "تُضيف أدوية (SNRIs) مثل (Venlafaxine) و (Duloxetine) تثبيط استرداد النورإبينفرين (NE) إلى جانب السيروتونين (5-HT)، مما يمنحها فعالية مميزة في تخفيف الألم العصبي والمزمن (Neuropathic & Chronic Pain).",
      },
      {
        concept: "TCAs – Receptor Blockade & Overdose Management",
        ar: "تثبّط مضادات الاكتئاب ثلاثية الحلقات (TCAs) استرداد (5-HT) و (NE)، لكنها تحصر أيضاً مستقبلات (α₁) والمسكارينية (Muscarinic) والهستامينية (H₁).",
        note: "في التسمم بالجرعة الزائدة (TCA Overdose) يُعطى بيكربونات الصوديوم (Sodium Bicarbonate) لإزاحة الدواء عن قنوات الصوديوم القلبية السريعة (Cardiac Na⁺ Channels).",
      },
      {
        concept: "MAOIs – Tyramine & Serotonergic Interactions",
        ar: "تُعدّ مثبّطات (MAOIs) خياراً أخيراً (Last-line) بسبب خطر أزمة فرط الضغط (Hypertensive Crisis) عند تناول الأطعمة الغنية بالتيرامين (Tyramine)، وخطر متلازمة السيروتونين مع الأدوية السيروتونينية.",
      },
      {
        concept: "Bupropion – NDRI Profile & Seizure Contraindication",
        ar: "مثبّط ضعيف لاسترداد الدوبامين والنورإبينفرين (DA & NE)؛ يُستخدم للاكتئاب والإقلاع عن التدخين (Smoking Cessation)، يتميز بندرة الخلل الجنسي، ويُتجنّب عند وجود خطر اختلاجات (Seizures) كاضطرابات الأكل (Bulimia / Anorexia).",
      },
      {
        concept: "Mirtazapine – Presynaptic α₂ Antagonist",
        ar: "يحصر مستقبلات (α₂) المركزية قبل المشبكية فيعزز إفراز (5-HT) و (NE)؛ يتميز بتأثير مُنعِس (Sedating) وزيادة الشهية والوزن نتيجة حصر مستقبلات (H₁)، دون خلل جنسي يُذكر.",
      },
      {
        concept: "Serotonin Syndrome – Acute Management",
        ar: "تُعالج متلازمة السيروتونين (Serotonin Syndrome) بإيقاف الأدوية المسبّبة فوراً، وتقديم الرعاية الداعمة والبنزوديازيبينات، وإعطاء الترياق المضاد للسيروتونين (Cyproheptadine).",
      },
      {
        concept: "Delayed Therapeutic Response – Receptor Adaptation",
        ar: "يعود تأخر التحسّن السريري إلى التكيّف العصبي التدريجي: زوال حساسية المستقبلات الذاتية المثبِّطة (5-HT₁A Autoreceptor Desensitisation) وزيادة المرونة العصبية (Neuroplasticity / BDNF)، وليس إلى بطء وصول الدواء للمشبك.",
      },
      {
        concept: "SSRI CYP450 Interactions & QT Prolongation",
        ar: "يثبّط (Fluoxetine) و (Paroxetine) إنزيم (CYP2D6) بقوة، ويثبّط (Fluvoxamine) إنزيم (CYP1A2)، بينما يرتبط (Citalopram) بإطالة فترة (QT Prolongation) المرتبطة بالجرعة.",
      },
      {
        concept: "TCA Receptor-to-Toxicity Mapping",
        ar: "تتوزع آثار (TCAs) حسب الهدف المحصور: المسكاريني (جفاف فم، احتباس بول، تشوّش رؤية)، و (α₁) (هبوط ضغط انتصابي)، و (H₁) (نعاس وزيادة وزن)، وقنوات (Na⁺) القلبية (اتساع QRS واضطراب نظم قاتل في الجرعة الزائدة).",
      },
      {
        concept: "MAOI Hypertensive Crisis & Washout Periods",
        ar: "يؤدي اجتماع (MAOI) مع (Tyramine) إلى تحرر كثيف للنورإبينفرين (NE Release) وحدوث أزمة ارتفاع ضغط تُعالج بحاصر ألفا مثل (Phentolamine).",
        note: "فترة الغسل الدوائي (Washout): أسبوعان بعد إيقاف (MAOI)، و5 أسابيع بعد إيقاف (Fluoxetine) لطول عمر مستقلبه الفعّال (Norfluoxetine).",
      },
      {
        concept: "Serotonin Syndrome vs Neuroleptic Malignant Syndrome (NMS)",
        ar: "تتطور متلازمة السيروتونين خلال ساعات وتتميز بالرَمَع وفرط المنعكسات (Clonus & Hyperreflexia)، بينما تتطور متلازمة (NMS) خلال أيام بعد مضادات الذهان وتتميز بتيبّس أنبوب الرصاص (Lead-pipe Rigidity).",
      },
    ],
  },

  antipsychotics: {
    titleAr: "الأدوية المضادة للذهان",
    sections: {
      schizophrenia: "الفصام (Schizophrenia) ومسارات الدوبامين الأربعة",
      role: "دور مضادات الذهان في التدبير السريري",
      classification: "تصنيف مضادات الذهان وإشغال مستقبلات (D₂)",
      actions: "التأثيرات الدوائية وأسس اختيار الدواء",
      uses: "الاستطبابات العلاجية لمضادات الذهان",
      adverse: "الآثار الجانبية والأعراض خارج الهرمية (EPS)",
      adherence: "الالتزام بالعلاج والاحتياطات والعلاج الوقائي",
      clozapine: "الفصام المقاوم للعلاج ودواء (Clozapine)",
      nms: "المتلازمة الخبيثة لمضادات الذهان (NMS)",
      compare: "مقارنة بين مضادات الذهان الفردية",
      "exam-review": "حالات سريرية ومراجعة امتحانية",
    },
    keyPoints: [
      {
        concept: "Mesolimbic Dopamine Pathway & Positive Symptoms",
        ar: "تنجم الأعراض الإيجابية للفصام (Positive Symptoms: الهلاوس والأوهام) عن فرط نشاط الدوبامين في المسار الحوفي المتوسط (Mesolimbic Pathway).",
      },
      {
        concept: "FGAs & The D₂ Occupancy Therapeutic Window",
        ar: "تعمل مضادات الذهان من الجيل الأول (FGAs) كمناهضات لمستقبلات (D₂)؛ تتحقق الفعالية العلاجية عند إشغال (60–75%) من مستقبلات (D₂)، بينما تظهر الأعراض خارج الهرمية (EPS) فوق نحو (78%).",
      },
      {
        concept: "SGAs – Serotonin-Dopamine Pharmacology",
        ar: "تجمع مضادات الجيل الثاني (SGAs) بين حصر مستقبلات (5-HT₂A)، والانفكاك السريع عن مستقبلات (D₂)، مع تنبيه جزئي لمستقبلات (5-HT₁A) في بعض الأدوية.",
      },
      {
        concept: "SGAs vs FGAs – Efficacy & Metabolic Trade-offs",
        ar: "تتفوق أدوية (SGAs) في تقليل خطر خلل الحركة المتأخر (Tardive Dyskinesia) وتحمّل الأعراض السلبية، لكنها ترفع خطر الآثار الاستقلابية (زيادة الوزن، السكري، اضطراب الشحوم) خصوصاً مع (Clozapine) و (Olanzapine).",
      },
      {
        concept: "Extrapyramidal Symptoms (EPS) – Clinical Timeline",
        ar: "التسلسل الزمني لظهور (EPS): خلل التوتر الحاد (Acute Dystonia: ساعات–أيام) ← الباركنسونية الدوائية والتململ الحركي (Parkinsonism & Akathisia: أيام–أسابيع) ← خلل الحركة المتأخر (Tardive Dyskinesia: أشهر–سنوات).",
      },
      {
        concept: "Clozapine – Treatment-Resistant Schizophrenia (TRS)",
        ar: "يُخصص (Clozapine) للفصام المقاوم للعلاج (TRS: فشل تجربتين دوائيتين كافيتين على الأقل) وللمرضى ذوي الخطر المرتفع للانتحار.",
      },
      {
        concept: "Neuroleptic Malignant Syndrome (NMS)",
        ar: "حالة إسعافية مهددة للحياة تتميز بتيبّس عضلي شديد (Lead-pipe Rigidity)، وحمّى، وعدم استقرار ذاتي (Autonomic Instability)؛ تُعالج بإيقاف الدواء فوراً وإعطاء (Dantrolene) أو (Bromocriptine).",
      },
      {
        concept: "The Four Dopamine Pathways",
        ar: "المسارات الأربعة: (Mesolimbic) للأعراض الإيجابية والهدف العلاجي، (Mesocortical) للأعراض السلبية والمعرفية، (Nigrostriatal) للأعراض الحركية (EPS)، و (Tuberohypophyseal) لارتفاع البرولاكتين (Hyperprolactinaemia).",
      },
      {
        concept: "Clozapine Safety & Mandatory WBC Monitoring",
        ar: "يتميز (Clozapine) بحصر قوي لـ (5-HT₂A) وحصر ضعيف لـ (D₂)، لكنه قد يسبب ندرة المحبّبات القاتلة (Agranulocytosis) مما يستوجب مراقبة دورية لكريات الدم البيضاء والعدلات (WBC / ANC)، إضافة إلى خطر الاختلاجات والتهاب العضلة القلبية.",
      },
      {
        concept: "Anticholinergics in EPS vs Tardive Dyskinesia",
        ar: "تُفيد مضادات الكولين مثل (Benztropine) في علاج خلل التوتر الحاد والباركنسونية الدوائية، لكنها **تُفاقم** خلل الحركة المتأخر (Tardive Dyskinesia).",
      },
      {
        concept: "Aripiprazole – D₂ Partial Agonist",
        ar: "يعمل (Aripiprazole) كمُنبِّه جزئي لمستقبلات (D₂ Partial Agonist)، فلا يرفع البرولاكتين ونادراً ما يسبب باركنسونية، لكن التململ الحركي (Akathisia) يُعدّ أثره الجانبي الأبرز.",
      },
    ],
  },

  anxiolytics: {
    titleAr: "مضادات القلق والمنوّمات (الجزء الثاني)",
    sections: {
      basics: "أساسيات مستقبل (GABA-A) وفيزيولوجيا النوم",
      "antidepressants-anxiety": "مضادات الاكتئاب في علاج اضطرابات القلق",
      buspirone: "دواء (Buspirone)",
      barbiturates: "الباربيتورات (Barbiturates)",
      "z-drugs": "المنوّمات غير البنزوديازيبينية (Z-drugs)",
      melatonin: "منبّهات مستقبلات الميلاتونين (Melatonin Agonists)",
      others: "مضادات الهستامين ومضادات الاكتئاب المنعِسة و (Suvorexant)",
      comparison: "مقارنة المزايا والعيوب بين الفئات",
      compare: "اختيار الدواء الأنسب حسب المشكلة السريرية",
      "exam-review": "حالات سريرية ومراجعة امتحانية",
    },
    keyPoints: [
      {
        concept: "Chronic Anxiety – First-Line SSRIs/SNRIs",
        ar: "تُعدّ أدوية (SSRIs) و (SNRIs) الخط الأول لعلاج القلق المزمن؛ وعند تغطية البداية بـ (Benzodiazepine) يُسحب الأخير تدريجياً بعد (4–6 weeks).",
      },
      {
        concept: "Buspirone – Non-Sedating Anxiolytic",
        ar: "يعمل (Buspirone) كمُنبِّه جزئي لمستقبلات (5-HT₁A Partial Agonist)؛ يبدأ مفعوله ببطء (أسبوعين أو أكثر)، ولا يسبب نعاساً ولا إدماناً ولا يعزّز تثبيط الكحول للجهاز العصبي.",
      },
      {
        concept: "Barbiturates – Channel Duration & Overdose Lethality",
        ar: "تُطيل الباربيتورات مدة انفتاح قناة الكلوريد (Cl⁻ Channel Duration)، وتحرّض إنزيمات (CYP450)، وهي قاتلة في الجرعة الزائدة لغياب الترياق النوعي (No Antidote).",
      },
      {
        concept: "Barbiturates & Acute Intermittent Porphyria",
        ar: "تُمنع الباربيتورات منعاً باتاً في البورفيريا الحادة المتقطعة (Acute Intermittent Porphyria) لأنها تحرّض إنزيم (ALA Synthase) وتُطلق نوبة حادة.",
      },
      {
        concept: "Z-Drugs – Selective α₁ GABA-A Hypnotics",
        ar: "تعمل أدوية (Z-drugs) بانتقائية على مستقبلات (GABA-A) الحاوية على تحت الوحدة (α₁)؛ ويتدرج عمرها النصفي: (Zaleplon 1 h < Zolpidem 2–3 h < Eszopiclone 6 h).",
      },
      {
        concept: "Melatonin Agonists – Ramelteon & Tasimelteon",
        ar: "ينبّه كل من (Ramelteon) (لصعوبة بدء النوم) و (Tasimelteon) (لاضطراب الإيقاع غير الـ 24 ساعة لدى المكفوفين) مستقبلات (MT₁ / MT₂) في النواة فوق التصالبية دون خطر اعتماد دوائي.",
      },
      {
        concept: "Suvorexant – Dual Orexin Receptor Antagonist",
        ar: "يثبّط (Suvorexant) مستقبلات الأوركسين (OX₁R / OX₂R) المسؤولة عن اليقظة؛ وقد يسبب نعاساً نهارياً وأعراضاً شبيهة بالتغفيق (Narcolepsy-like Effects) وأفكاراً انتحارية.",
      },
      {
        concept: "Benzodiazepines vs Barbiturates on GABA-A",
        ar: "تزيد البنزوديازيبينات **تواتر** فتح قناة (Cl⁻) بوجود (GABA) فلها سقف أمان وترياق (Flumazenil)، بينما تزيد الباربيتورات **مدة** الفتح وتفتح القناة مباشرة بالجرعات العالية بلا سقف أمان.",
      },
      {
        concept: "Barbiturate Enzyme Induction & Thiopental Redistribution",
        ar: "تحرّض الباربيتورات إنزيمات (ALA Synthase) و (CYP450) فتسرّع استقلاب أدوية عديدة؛ أما قِصر مفعول (Thiopental) الوريدي فيعود إلى إعادة توزعه السريعة من الدماغ إلى العضلات والدهون (Redistribution).",
      },
    ],
  },

  parkinsons: {
    titleAr: "أدوية داء باركنسون",
    sections: {
      overview: "نظرة سريرية عامة على داء باركنسون",
      pathophysiology: "الفيزيولوجيا المرضية والباركنسونية الثانوية",
      strategy: "استراتيجية العلاج والمقاربات الدوائية الأربع",
      levodopa: "حجر الأساس العلاجي: (Levodopa)",
      "motor-complications": "المضاعفات الحركية وظاهرة (Wearing-off)",
      interactions: "التداخلات الدوائية وقواعد الأمان مع (Levodopa)",
      maob: "مثبّطات إنزيم (MAO-B)",
      comt: "مثبّطات إنزيم (COMT)",
      agonists: "منبّهات مستقبلات الدوبامين (Dopamine Agonists)",
      amantadine: "دواء (Amantadine) ومضادات المسكارين",
      safety: "قواعد السلامة السريرية في الوصف الدوائي",
      compare: "مقارنة شاملة بين فئات أدوية باركنسون",
      "exam-review": "حالات سريرية ومراجعة امتحانية",
    },
    keyPoints: [
      {
        concept: "Levodopa + Carbidopa / Benserazide",
        ar: "يُعدّ الجمع بين (Levodopa) ومثبّط نازعة الكربوكسيل المحيطي (Carbidopa أو Benserazide) العلاجَ الأعراضي الأقوى والأكثر فعالية للأعراض الحركية في داء باركنسون.",
      },
      {
        concept: "MAO-B & COMT Inhibitors",
        ar: "تُطيل مثبّطات (MAO-B) ومثبّطات (COMT) مدة الفعالية الدوبامينية وتخفف تذبذب الاستجابة؛ ولا تفيد مثبّطات (COMT) مثل (Entacapone) إلا إذا أُعطيت بالتزامن مع (Levodopa).",
      },
      {
        concept: "Dopamine Agonists – Key Neuropsychiatric Risks",
        ar: "قد تسبب منبّهات الدوبامين مثل (Pramipexole) و (Ropinirole) اضطرابات التحكّم بالدوافع (Impulse-Control Disorders كالمقامرة المرضية)، وهلاوس، ونوبات نوم مفاجئة (Sleep Attacks).",
      },
      {
        concept: "Amantadine & Antimuscarinics",
        ar: "يُفيد (Amantadine) في تخفيف خلل الحركة المحرَّض بـ (Levodopa-induced Dyskinesia)، بينما يقتصر دور مضادات المسكارين مثل (Trihexyphenidyl) على الرُعاش عند المرضى الأصغر سناً لتجنّب التشوّش الذهني عند المسنين.",
      },
      {
        concept: "Danger of Abrupt Withdrawal – Acute Akinesia",
        ar: "يُمنع الإيقاف المفاجئ لأدوية باركنسون (No Drug Holidays) لما يحمله من خطر انعدام الحركة الحاد ومتلازمة شبيهة بـ (NMS) المهددة للحياة.",
      },
      {
        concept: "Wearing-Off & Peak-Dose Dyskinesia",
        ar: "ينجم تلاشي المفعول قبل الجرعة التالية (Wearing-off) وخلل الحركة في ذروة الجرعة عن قِصر العمر النصفي لـ (Levodopa) مع فقدان النهايات العصبية الدوبامينية القادرة على تخزين الدوبامين وتنظيم إطلاقه.",
      },
      {
        concept: "Managing Nausea & Psychosis in Parkinson's Disease",
        ar: "يُعدّ (Domperidone) مضاد القيء المفضّل لأنه يحصر مستقبلات (D₂) محيطياً دون عبور الحاجز الدماغي، بينما يُختار (Quetiapine) أو (Clozapine) لعلاج ذهان باركنسون دون تفاقم الأعراض الحركية.",
      },
      {
        concept: "Ergot vs Non-Ergot Dopamine Agonists",
        ar: "ترتبط المشتقات الإرغوتية (Ergot Agonists مثل Bromocriptine) بتليّف الصمامات القلبية والرئة، بينما ترتبط غير الإرغوتية (Non-ergot Agonists) باضطرابات التحكّم بالدوافع ونوبات النوم.",
      },
    ],
  },

  "alzheimers-ms": {
    titleAr: "أدوية داء ألزهايمر والتصلّب المتعدد",
    sections: {
      "ad-overview": "داء ألزهايمر: نظرة سريرية ومراحل المرض",
      "ad-pathology": "الإمراضية الجزيئية والنواقل العصبية",
      "ad-targets": "الأهداف العلاجية في داء ألزهايمر",
      ache: "مثبّطات إستيراز الأسيتيل كولين (AChE Inhibitors)",
      memantine: "دواء (Memantine) ومستقبلات (NMDA)",
      "anti-amyloid": "الأضداد وحيدة النسيلة المضادة للأميلويد",
      "ms-definition": "التصلّب المتعدد (Multiple Sclerosis): التعريف والإمراضية",
      "ms-treatment": "علاج الهجمات والأدوية المعدِّلة لسير المرض (DMTs)",
      als: "التصلّب الجانبي الضموري (ALS)",
      compare: "مقارنة شاملة لأدوية ألزهايمر والتصلّب المتعدد",
      "exam-review": "حالات سريرية ومراجعة امتحانية",
    },
    keyPoints: [
      {
        concept: "Alzheimer's Disease – Core Neuropathology",
        ar: "تتمثل إمراضية ألزهايمر بتراكم لويحات (Aβ Plaques) خارج الخلايا وتشابكات بروتين (Tau Tangles) داخلها، مما يقود إلى فقدان المشابك والالتهاب العصبي وعجز النقل الكوليني (Cholinergic Deficit).",
      },
      {
        concept: "AChE Inhibitors & Memantine",
        ar: "تُطيل مثبّطات (AChE) مثل (Donepezil, Rivastigmine, Galantamine) بقاء الأسيتيل كولين (ACh) في المشبك، بينما يحصر (Memantine) التنشيطَ المرضي المفرط لقنوات (NMDA) المسبّب للسمية الاستثارية.",
      },
      {
        concept: "Anti-Amyloid Monoclonal Antibodies & ARIA",
        ar: "قد تُبطئ الأضداد المضادة لـ (Aβ) مثل (Lecanemab) التدهور المعرفي في المراحل المبكرة المؤكدة وجود الأميلويد، مع ضرورة المراقبة بالتصوير (MRI) لكشف وذمة أو نزيف الدماغ المرتبط بالأميلويد (ARIA).",
      },
      {
        concept: "Multiple Sclerosis – Autoimmune Demyelination",
        ar: "التصلّب المتعدد (MS) مرض مناعي تتوسطه الخلايا اللمفاوية (T & B Cells) يُتلف غمد الميالين في الجهاز العصبي المركزي (CNS Demyelination) فيسبب حصار التوصيل العصبي.",
      },
      {
        concept: "MS Relapse Therapy vs Disease-Modifying Therapies (DMTs)",
        ar: "تُعالج الهجمات الحادة بالستيرويدات عالية الجرعة لتسريع التعافي، بينما تعمل الأدوية المعدِّلة للمرض (DMTs) على تقليل النشاط الالتهابي الجديد وتراكم الإعاقة.",
      },
      {
        concept: "AChE Inhibitor Cholinergic Adverse Effects",
        ar: "تنجم آثار مثبّطات (AChE) الجانبية عن زيادة الكولين المحيطي: غثيان وإقياء وإسهال، وتباطؤ قلب مبهمي أو حصار توصيل أذيني بطيني (Bradycardia / AV Block) قد يسبب إغماءً.",
      },
      {
        concept: "Memantine – Uncompetitive Low-Affinity NMDA Block",
        ar: "يُطرح (Memantine) كلوياً، ويحافظ على الإشارات الفيزيولوجية الطبيعية للتعلّم والذاكرة لأنه يحصر قناة (NMDA) المفتوحة حصراً سريع الانفكاك ومنخفض الألفة.",
      },
      {
        concept: "MS DMT Safety & Pre-Treatment Screening",
        ar: "فحوص السلامة الأساسية: تخطيط قلب (ECG) مع أول جرعة من (Fingolimod)، وتحرّي فيروس (JCV) لتجنّب (PML) مع (Natalizumab)، وإزالة سريعة لـ (Teriflunomide) بـ (Cholestyramine) قبل الحمل، وفحص التهاب الكبد (HBV) قبل أضداد (Anti-CD20).",
      },
    ],
  },

  opioids: {
    titleAr: "علم أدوية المسكّنات الأفيونية (Opioids)",
    sections: {
      pain: "أنواع الألم ومتى نلجأ للأفيونات؟",
      classification: "التعريف والمصدر وأنواع المستقبلات الأفيونية",
      mechanism: "آلية عمل المورفين (Morphine) الخلوية",
      effects: "التأثيرات الدوائية للمورفين على أجهزة الجسم",
      uses: "الاستعمالات السريرية للأفيونات",
      safety: "الآثار الجانبية والتداخلات وقواعد الوصف الآمن",
      renal: "الحرائك الدوائية والقصور الكلوي",
      agents: "خصائص الأفيونات الفردية",
      agonism: "المنبّهات الكاملة والجزئية والمناهضات",
      oud: "التحمّل والاعتماد والتسمم واضطراب استخدام الأفيون (OUD)",
      compare: "مقارنة شاملة بين المسكّنات الأفيونية",
      "exam-review": "حالات سريرية ومراجعة امتحانية",
    },
    keyPoints: [
      {
        concept: "Cellular Mechanism – Gi/o-Coupled Opioid Receptors",
        ar: "تنشّط الأفيونات مستقبلات مقترنة ببروتين (Gi/o)، فتُغلق قنوات الكالسيوم قبل المشبكية (↓ Ca²⁺ Influx) لتقليل تحرر نواقل الألم، وتفتح قنوات البوتاسيوم بعد المشبكية (↑ K⁺ Efflux) لإحداث فرط استقطاب.",
      },
      {
        concept: "μ-Receptor Agonism & Respiratory Depression",
        ar: "يمنح تنبيه مستقبلات (μ-Opioid Receptor) تسكيناً قوياً للألم، لكنه يثبّط حساسية مركز التنفس في البصلة لارتفاع (CO₂) مما قد يسبب تثبيطاً تنفسياً قاتلاً.",
      },
      {
        concept: "Renal Accumulation, Fentanyl Patches & Methadone Risks",
        ar: "تتراكم مستقلبات (Morphine-6-glucuronide) في القصور الكلوي فتسبب خموداً تنفسياً، وتُحصر لصاقات (Fentanyl Patch) بالمرضى المتحمّلين للأفيونات مسبقاً، بينما يتميز (Methadone) بعمر نصفي طويل وخطر إطالة (QT).",
      },
      {
        concept: "Buprenorphine & Naloxone",
        ar: "يعمل (Buprenorphine) كمُنبِّه جزئي عالي الألفة لمستقبلات (μ) ذي سقف أمان للتثبيط التنفسي، بينما يُعدّ (Naloxone) المناهضَ التنافسي الإسعافي لعكس التسمم الحاد بالأفيونات.",
      },
      {
        concept: "Medications for Opioid Use Disorder (OUD)",
        ar: "يعتمد العلاج الدوائي لاضطراب استخدام الأفيون (OUD) على ثلاثة أدوية رئيسية: (Methadone) و (Buprenorphine) و (Naltrexone).",
      },
      {
        concept: "Safe Prescribing & Sedative Interactions",
        ar: "تُعطى الأفيونات بأقل جرعة فعّالة مع الحذر الشديد من الجمع مع البنزوديازيبينات أو الكحول أو مثبّطات (CNS) الأخرى التي تضاعف خطر التوقف التنفسي.",
      },
      {
        concept: "Anatomical Mapping of Opioid Effects",
        ar: "مواقع التأثير: القرن الظهري والمادة الرمادية حول المسال (Dorsal Horn & PAG) للتسكين، والبصلة (Medulla) لتثبيط التنفس والسعال، ونواة (Edinger–Westphal) لتقبّض الحدقة الدبوسي (Miosis)، والأمعاء للإمساك الذي لا يتطور له تحمّل.",
      },
      {
        concept: "Naloxone Short Half-Life & Re-Sedation Warning",
        ar: "عمر (Naloxone) النصفي أقصر من معظم الأفيونات (خصوصاً Methadone والأفيونات المديدة)، لذا تجب مراقبة المريض خشية عودة التثبيط التنفسي (Re-sedation) والحاجة لجرعات متكررة أو تسريب وريدي.",
      },
      {
        concept: "Opioid Withdrawal – Noradrenergic Rebound",
        ar: "تُمثّل أعراض انسحاب الأفيونات الصورة المعكوسة لتأثيراتها (اتساع حدقة، إسهال، تسرّع قلب، تعرّق، تهيّج) نتيجة ارتداد النشاط النورأدريني، وتُفيد منبّهات (α₂) مثل (Clonidine) أو (Lofexidine) في تهدئتها.",
      },
    ],
  },

  "anesthetics-1": {
    titleAr: "المخدّرات العامة (General Anesthetics – الجزء الأول)",
    sections: {
      intro: "مفهوم التخدير العام والتخدير المتوازن (Balanced Anesthesia)",
      phases: "مراحل العملية التخديرية الثلاث",
      classification: "تصنيف المخدّرات العامة وآليات عملها",
      stages: "مراحل عمق التخدير الكلاسيكية (تصنيف Guedel)",
      inhaled: "المخدّرات الاستنشاقية وحرائكها وقيم (MAC)",
      iv: "المخدّرات الوريدية (Intravenous Anesthetics)",
      compare: "مقارنة بين أدوية التحريض الوريدية",
      "exam-review": "حالات سريرية ومراجعة امتحانية",
    },
    keyPoints: [
      {
        concept: "Balanced Anaesthesia",
        ar: "يجمع التخدير المتوازن (Balanced Anaesthesia) بين عدة أدوية بجرعات مدروسة لتحقيق فقدان الوعي والتسكين وإرخاء العضلات مع تقليل الآثار الجانبية لكل دواء منفرد.",
      },
      {
        concept: "Three Phases of General Anaesthesia",
        ar: "تمر العملية التخديرية بثلاث مراحل: التحريض (Induction: غالباً بـ Propofol الوريدي + مرخي عضلي)، ثم الإدامة (Maintenance: مخدّر استنشاقي أو TIVA + أفيون)، ثم الإفاقة (Emergence).",
      },
      {
        concept: "Molecular Mechanisms of General Anaesthetics",
        ar: "تعزّز معظم المخدّرات نشاط مستقبلات (GABA-A) المثبِّطة، بينما يعمل (Ketamine) و (N₂O) أساساً عبر حصر مستقبلات (NMDA)، وتسهم قنوات البوتاسيوم (K2P) كذلك؛ وتاريخياً ربطت قاعدة (Meyer–Overton) القوة بالذوبان في الدهون.",
      },
      {
        concept: "Minimum Alveolar Concentration (MAC) & Potency",
        ar: "يمثّل (MAC) التركيز السنخي الذي يمنع الحركة استجابةً للشق الجراحي لدى (50%) من المرضى؛ وترتبط قيمة (MAC) بعلاقة **عكسية** مع القوة الدوائية (High MAC = Low Potency).",
      },
      {
        concept: "Malignant Hyperthermia – RyR1 Defect & Dantrolene",
        ar: "فرط الحرارة الخبيث (Malignant Hyperthermia) اضطراب وراثي في قنوات الكالسيوم (RyR1) بالشبكة الساركوبلازمية تُطلقه المخدّرات الطيّارة أو (Succinylcholine)؛ وعلاجه النوعي الفوري هو (Dantrolene).",
      },
      {
        concept: "Etomidate vs Ketamine in Haemodynamic Instability",
        ar: "يحافظ (Etomidate) على استقرار الضغط في الصدمة لكنه يثبّط تصنيع الكورتيزول الكظري (Adrenal Suppression)، بينما يرفع (Ketamine) الضغط والنبض عبر تنبيه ودّي ويحافظ على المنعكسات التنفسية.",
      },
      {
        concept: "MAC Values Ranking (Inverse Potency)",
        ar: "ترتيب قيم (MAC) من الأقوى إلى الأضعف: (Isoflurane 1.2% < Sevoflurane 2% < Desflurane 6% < N₂O 105%).",
      },
      {
        concept: "Blood:Gas Partition Coefficient & Speed of Onset",
        ar: "كلما انخفضت ذوبانية المخدّر في الدم (Low Blood/Gas Solubility) تسارع التحريض والإفاقة، كما في (Desflurane) و (N₂O) و (Sevoflurane).",
      },
      {
        concept: "Nitrous Oxide (N₂O) Risks & Sevoflurane Mask Induction",
        ar: "يتمدد (N₂O) داخل الأجواف الهوائية المغلقة (كالريح الصدرية) وقد يسبب نقص أكسجة انتشارياً عند إيقافه (Diffusion Hypoxia)، بينما يناسب (Sevoflurane) التحريض بالقناع لرائحته غير المخرّشة.",
      },
    ],
  },

  "anesthetics-2": {
    titleAr: "المخدّرات الموضعية والناحيّة (Local Anesthetics – الجزء الثاني)",
    sections: {
      types: "أنواع التخدير الموضعي والناحيّ",
      regional: "مقارنة التخدير الشوكي (Spinal) وفوق الجافية (Epidural)",
      topical: "التخدير السطحي والارتشاحي (Topical & Infiltration)",
      classification: "التصنيف الكيميائي: الإسترات (Esters) مقابل الأميدات (Amides)",
      fibres: "أنواع الألياف العصبية وتفاوت حساسيتها للحصار",
      mechanism: "آلية عمل المخدّرات الموضعية على قنوات الصوديوم",
      pk: "تأثير درجة الحموضة (pH) والقابضات الوعائية",
      adverse: "الآثار الجانبية والسمية الجهازية (LAST)",
      compare: "مقارنة بين المخدّرات الموضعية الفردية",
      "exam-review": "حالات سريرية ومراجعة امتحانية",
    },
    keyPoints: [
      {
        concept: "Spinal vs Epidural Anaesthesia",
        ar: "يُحقن التخدير الشوكي (Spinal) في الحيز تحت العنكبوتية عند (L3–L4 / L4–L5) فيعطي بداية سريعة بكمية صغيرة، بينما يُحقن فوق الجافية (Epidural) خارج الأم الجافية ببداية أبطأ وإمكانية تركيب قسطرة لإدامة التسكين.",
      },
      {
        concept: "Esters vs Amides – Metabolism & Duration",
        ar: "تُستقلب الإسترات (Esters مثل Procaine) سريعاً بإنزيمات الإستيراز البلازمية فمدتها قصيرة، بينما تُستقلب الأميدات (Amides مثل Lidocaine, Bupivacaine — وتحتوي حرف i قبل -caine) في الكبد فمدتها أطول.",
      },
      {
        concept: "Differential Nerve Fibre Sensitivity",
        ar: "الألياف الدقيقة بطيئة التوصيل المعنية بالألم والحرارة (Aδ & C Fibres) هي الأكثر حساسية وتُحصر أولاً، بينما الألياف الحركية الثخينة (Aα Fibres) هي الأقل حساسية وتُحصر أخيراً.",
      },
      {
        concept: "State-Dependent Intracellular Na⁺ Channel Blockade",
        ar: "تعبر المخدّرات الموضعية غشاء العصب بصورتها **غير المتأينة** المحبة للدهون (Non-ionised Form)، ثم تتحول داخل الخلية للصورة **المتأينة** (Ionised Cation) التي ترتبط بقناة (Na⁺) المفتوحة من الداخل وتسدّها.",
      },
      {
        concept: "Infected / Acidic Tissue & Sodium Bicarbonate",
        ar: "تقل فعالية المخدّر الموضعي في الأنسجة الملتهبة الحامضية لأن انخفاض (pH) يحوّل معظم الدواء خارج الخلية إلى الصورة المتأينة غير القادرة على عبور الغشاء؛ وإضافة البيكربونات تسرّع النفوذ.",
      },
      {
        concept: "Co-Administration of Epinephrine",
        ar: "يُقلل إضافة (Epinephrine) الامتصاصَ الجهازي والسمية ويُطيل بقاء المخدّر في موضع الحقن، لكنه يُتجنّب في المناطق ذات التروية النهائية (End-artery Areas كالأصابع والأنف والأذن والقضيب) تجنباً للإقفار والنخر.",
      },
      {
        concept: "Bupivacaine Cardiotoxicity & Prilocaine Methaemoglobinaemia",
        ar: "يُعدّ (Bupivacaine) الأميدَ الأكثر سمية للقلب لارتباطه الشديد بقنوات (Na⁺) القلبية، بينما قد يسبب مستقلب (Prilocaine) — وكذلك (Benzocaine) — ميتهيموغلوبينية الدم (Methaemoglobinaemia) التي تُعالج بـ (Methylene Blue).",
      },
      {
        concept: "Local Anaesthetic Systemic Toxicity (LAST)",
        ar: "تبدأ السمية الجهازية بخدر حول الفم وطعم معدني وطنين ← اختلاجات (Seizures) ← وهط قلبي وعائي؛ وتُعالج بدعم التهوية والبنزوديازيبينات والمستحلب الدهني الوريدي (20% Lipid Emulsion).",
      },
      {
        concept: "Ester PABA Allergy vs Amide Hepatic Clearance",
        ar: "تُنتج الإسترات مستقلب (PABA) المسؤول عن تفاعلات الحساسية، بينما تتراكم الأميدات وتزداد سميتها في قصور الكبد أو قصور القلب الذي يقلل الجريان الدموي الكبدي.",
      },
      {
        concept: "Spinal Hypotension & Post-Dural Puncture Headache",
        ar: "ينجم هبوط الضغط في التخدير الشوكي عن حصار الألياف الودّية وتوسع الأوردة، بينما يتميز الصداع التالي لثقب الجافية بازدياده عند الجلوس أو الوقوف وتحسّنه بالاستلقاء.",
      },
    ],
  },
};
