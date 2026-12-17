/*
 * Bilingual medical concept titles and structured High-Yield / Key-Point explanations
 * for Cardiovascular, Renal, and Hematology lectures.
 */

export const cardioHemeBilingualMeta = {
  diuretics: {
    titleAr: "المدرّات البولية (Diuretics)",
    sections: {
      outcomes: "أهداف المحاضرة وتصنيف المدرّات حسب موقع العمل",
      basics: "أساسيات تعامل النفرون (Nephron) مع الصوديوم",
      loop: "مدرّات العروة (Loop Diuretics)",
      thiazide: "المدرّات الثيازيدية والشبيهة بها (Thiazide Diuretics)",
      "k-sparing": "المدرّات الحافظة للبوتاسيوم (Potassium-Sparing Diuretics)",
      other: "مدرّات أخرى: مثبّطات الأنهيدراز الكربونية والمدرّات الحلولية",
      compare: "مقارنة شاملة بين فئات المدرّات",
      "exam-review": "حالات سريرية ومراجعة امتحانية",
    },
    keyPoints: [
      {
        concept: "Loop Diuretics – NKCC2 Blockade",
        ar: "تثبّط مدرّات العروة مثل (Furosemide) الناقل المشترك (NKCC2) في الطرف الصاعد الثخين لعروة هنلي (Thick Ascending Limb)، وهي الأقوى فعالية (High-ceiling)؛ وتسبب قلاءً استقلابياً ناقص البوتاسيوم وسمية أذنية (Ototoxicity).",
      },
      {
        concept: "Thiazide Diuretics – NCC Blockade & Calcium Retention",
        ar: "تثبّط الثيازيدات مثل (Hydrochlorothiazide) و (Chlorthalidone) الناقل (NCC) في النبيب الملتف البعيد (DCT)، وتُقلل طرح الكالسيوم في البول (↓ Urinary Ca²⁺)؛ ومن آثارها نقص الصوديوم والبوتاسيوم وارتفاع السكر وحمض البول.",
      },
      {
        concept: "Potassium-Sparing Diuretics – MRAs & ENaC Blockers",
        ar: "تحفظ مضادات الألدوستيرون (MRAs: Spironolactone, Eplerenone) وحاصرات قنوات (ENaC: Amiloride, Triamterene) البوتاسيوم في النبيب الجامع، وترفع خطر فرط البوتاسيوم (Hyperkalaemia) خصوصاً مع (ACEi / ARBs).",
      },
      {
        concept: "Spironolactone vs Eplerenone – Endocrine Selectivity",
        ar: "يسبب (Spironolactone) التثدّي واضطرابات هرمونية (Gynaecomastia) لتداخله مع مستقبلات الأندروجين والبروجستيرون، بينما يتميز (Eplerenone) بانتقائية أعلى وندرة هذا الأثر.",
      },
      {
        concept: "Acetazolamide & Mannitol – Clinical Roles",
        ar: "يُستخدم مثبّط الأنهيدراز الكربونية (Acetazolamide) في الزَّرَق (Glaucoma) وارتفاع الضغط داخل القحف وداء المرتفعات، بينما يُستخدم المدرّ الحلولي (Mannitol) لخفض الضغط داخل القحف والعين.",
      },
      {
        concept: "Diuretic Efficacy Follows Filtered Na⁺ Reabsorption Share",
        ar: "تتناسب القوة القصوى للمدرّ مع نسبة الصوديوم الممتصة في موقع عمله دون تعويض لاحق: مدرّات العروة (TAL ~25%) ≫ الثيازيدات (DCT ~5%) > الحافظة للبوتاسيوم (Collecting Duct ~2–3%).",
      },
      {
        concept: "Mechanism of Diuretic-Induced K⁺ and H⁺ Wasting",
        ar: "تُفقد المدرّات العاملة قبل النبيب الجامع شوارد (K⁺) و (H⁺) لأن وصول كمية أكبر من (Na⁺) إلى الخلايا الرئيسية يزيد امتصاصه عبر (ENaC) ويولّد شحنة لمعية سالبة تسحب (K⁺) و (H⁺) إلى البول.",
      },
      {
        concept: "High-Risk Diuretic Drug Interactions",
        ar: "تداخلات امتحانية وسريرية حاسمة: مدرّ عروة + (Aminoglycoside) ← سمية أذنية؛ نقص (K⁺) مع (Digoxin) ← سمية الديجوكسين؛ ثيازيد + (Lithium) ← تسمم بالليثيوم؛ مدرّ حافظ للبوتاسيوم + (ACEi/ARB) ← فرط بوتاسيوم خطر.",
      },
    ],
  },

  "heart-failure": {
    titleAr: "أدوية قصور القلب (Heart Failure)",
    sections: {
      objectives: "أهداف المحاضرة والتعريف الأساسي",
      physiology: "محدّدات ضغط الدم والنتاج القلبي ومنحنى (Frank–Starling)",
      mechanism: "الآليات المعاوِضة والتظاهرات السريرية لقصور القلب",
      diagnosis: "التشخيص والفحوص المؤكِّدة",
      classification: "تصنيف قصور القلب حسب الكسر القذفي (EF)",
      goals: "الأهداف العلاجية في قصور القلب",
      gdmt: "الأركان الأربعة للعلاج الموجَّه بالدلائل (GDMT) في (HFrEF)",
      raas: "مثبّطات الإنزيم المحوِّل (ACEi) وحاصرات مستقبلات (ARBs)",
      arni: "الببتيدات المدرّة للصوديوم ودواء (Sacubitril/Valsartan – ARNI)",
      "beta-blockers": "حاصرات بيتا (β-Blockers) المعتمدة في قصور القلب",
      "mra-sglt2": "مضادات الألدوستيرون (MRAs) ومثبّطات (SGLT2)",
      vasodilators: "الموسّعات الوعائية في قصور القلب",
      inotropes: "مقوّيات التقلّص الإيجابية ولماذا تُمنع حاصرات الكالسيوم غير الثنائية",
      digoxin: "الديجوكسين (Digoxin): الآلية والسمية والترياق",
      compare: "مقارنة شاملة بين أدوية قصور القلب",
      "exam-review": "حالات سريرية ومراجعة امتحانية",
    },
    keyPoints: [
      {
        concept: "Haemodynamic Equations – BP, CO & Stroke Volume",
        ar: "المعادلتان الأساسيتان: (BP = CO × SVR) و (CO = HR × SV)؛ ويعتمد حجم الضربة (Stroke Volume) على الحمل القبلي (Preload) والقلوصية (Contractility) والحمل البعدي (Afterload).",
      },
      {
        concept: "Echocardiography & Ejection Fraction Classification",
        ar: "تخطيط صدى القلب (Echocardiography) هو الفحص الأهم للتصنيف: (HFrEF ≤ 40%)، و (HFmrEF 41–49%)، و (HFpEF ≥ 50%).",
      },
      {
        concept: "The Four Mortality-Reducing Pillars for HFrEF",
        ar: "الأركان الأربعة التي تُحسّن البقيا في (HFrEF): (ARNI أو ACEi/ARB) + حاصر بيتا معتمد (β-Blocker: Bisoprolol, Carvedilol, Metoprolol Succinate) + مضاد ألدوستيرون (MRA) + مثبّط (SGLT2i).",
      },
      {
        concept: "ARNI Transition & Mandatory 36-Hour Washout",
        ar: "يحلّ (Sacubitril/Valsartan – ARNI) محلّ (ACEi) أو (ARB)؛ ويجب ترك فترة غسل **36 ساعة** بعد إيقاف (ACEi) قبل بدء (ARNI) لتجنّب الوذمة الوعائية المهددة للحياة (Angioedema).",
      },
      {
        concept: "Contraindication of Verapamil & Diltiazem in HFrEF",
        ar: "يُتجنّب (Verapamil) و (Diltiazem) في قصور القلب الانقباضي (HFrEF) لتأثيرهما السلبي على القلوصية العضلية (Negative Inotropy) الذي يُفاقم هبوط النتاج القلبي.",
      },
      {
        concept: "Digoxin – Symptomatic Role, Hypokalaemia & DigiFab",
        ar: "يُقلل (Digoxin) الاستشفاء ويُحسّن الأعراض دون خفض الوفيات؛ وتشتد سميته بنقص البوتاسيوم (Hypokalaemia) لأن البوتاسيوم ينافسه على مضخة (Na⁺/K⁺-ATPase)، وترياقه النوعي هو (Digoxin Immune Fab / DigiFab).",
      },
      {
        concept: "Frank–Starling Curve in the Failing Ventricle",
        ar: "يعمل القلب القاصر على الجزء المسطّح من منحنى (Frank–Starling): تخفيف الحمل القبلي (Preload) يزيل الاحتقان والوذمة، وتخفيف الحمل البعدي (Afterload) يرفع حجم الضربة والنتاج القلبي.",
      },
      {
        concept: "Bradykinin Accumulation – ACEi vs ARB & Neprilysin",
        ar: "ترفع مثبّطات (ACEi) مستوى البراديكينين (Bradykinin) فتسبب السعال الجاف والوذمة الوعائية، بخلاف (ARBs)؛ ولأن كلاً من (ACE) و (Neprilysin) يحطمان البراديكينين يُمنع الجمع بين (ACEi) و (ARNI).",
      },
      {
        concept: "Hydralazine + Isosorbide Dinitrate & Nitrate Contraindications",
        ar: "يُستخدم مزيج (Hydralazine + Isosorbide Dinitrate) كبديل موسّع للشرايين والأوردة عند تعذّر إعطاء حاصرات (RAAS)؛ ويُمنع جمع النترات مع مثبّطات (PDE5) مثل (Sildenafil) لخطر هبوط الضغط الشديد.",
      },
      {
        concept: "Digoxin Pharmacokinetics & P-gp Interactions",
        ar: "يتميز (Digoxin) بنافذة علاجية ضيقة، وإطراح كلوي وعمر نصفي (~36–40 h)، وترتفع مستوياته إلى حد التسمم مع مثبّطات (P-glycoprotein) مثل (Amiodarone) و (Verapamil)، ولا يفيد الديال الدموي في إزالته لكبر حجم توزعه.",
      },
    ],
  },

  arrhythmias: {
    titleAr: "اضطرابات النظم القلبي: الفيزيولوجيا الكهربائية (الجزء الأول)",
    sections: {
      objectives: "أهداف المحاضرة",
      conduction: "جهاز التوصيل الكهربائي في القلب",
      ap: "جهد الفعل في الخلية العضلية البطينية (Ventricular AP)",
      pacemaker: "التلقائية الذاتية وجهد فعل العقدة الجيبية (SA Node)",
      mechanisms: "الآليات الكهربائية لاضطرابات النظم",
      "refractory-ecg": "فترات العصيان وعلاقة جهد الفعل بمخطط (ECG)",
      classification: "تصنيف اضطرابات النظم القلبي",
      rhythms: "أطلس النظم التفاعلي وقراءة مخططات (ECG)",
      drugs: "ربط فئات مضادات اضطراب النظم بمراحل جهد الفعل",
      "exam-review": "حالات سريرية ومراجعة امتحانية",
    },
    keyPoints: [
      {
        concept: "Normal Cardiac Conduction Sequence",
        ar: "مسار التنبيه الطبيعي: العقدة الجيبية (SA Node) ← المسارات بين العقدية ← العقدة الأذينية البطينية (AV Node بتأخير ~0.1 s يسمح بامتلاء البطينين) ← حزمة (His) ← فرعي الحزمة ← ألياف (Purkinje) ← عضلة البطين.",
      },
      {
        concept: "Ventricular Cardiomyocyte Action Potential (Phases 0–4)",
        ar: "مراحل جهد الفعل البطيني: المرحلة (Phase 0) دخول سريع لـ (Na⁺)، المرحلة (Phase 1) خروج عابر لـ (K⁺ عبر I_to)، المرحلة (Phase 2) هضبة بدخول (Ca²⁺)، المرحلة (Phase 3) عودة الاستقطاب بخروج (K⁺)، والمرحلة (Phase 4) راحة عند (−90 mV).",
      },
      {
        concept: "SA Node Pacemaker Action Potential",
        ar: "يعتمد جهد فعل الخلية الناظمة على المرحلة (Phase 4) عبر تيار (I_f) وقنوات (I_Ca,T)، والمرحلة (Phase 0) بدخول الكالسيوم عبر قنوات (L-type Ca²⁺ Channels)، والمرحلة (Phase 3) بخروج (K⁺)؛ وميل المرحلة 4 هو الذي يحدد سرعة النبض.",
      },
      {
        concept: "Triggered Activity – EAD vs DAD",
        ar: "زوال الاستقطاب المبكر (EAD) يحدث في المرحلة (Phase 2–3) عند إطالة جهد الفعل وفترة (QT)، بينما يحدث المتأخر (DAD) في المرحلة (Phase 4) نتيجة فرط الكالسيوم داخل الخلية ونشاط مبادل (NCX) كما في سمية الديجوكسين.",
      },
      {
        concept: "Re-Entry Circuit Requirements",
        ar: "تتطلب حلقة إعادة الدخول (Re-entry) مسارين توصيليين مع حصار أحادي الاتجاه (Unidirectional Block) وتباطؤ توصيل كافٍ لانتهاء فترة عصيان النسيج السابق.",
      },
      {
        concept: "AV Nodal Slowing Agents",
        ar: "تُبطئ حاصرات بيتا (β-Blockers) وحاصرات الكالسيوم غير الثنائية (Verapamil, Diltiazem) والديجوكسين (Digoxin) التوصيل في عقدتي (SA / AV Node).",
      },
      {
        concept: "Atrial Fibrillation Anticoagulation & Ventricular Fibrillation CPR",
        ar: "يستلزم الرجفان الأذيني (AF) تقييم مضادات التخثر للوقاية من السكتة الصمّية، بينما يُعدّ الرجفان البطيني (VF) توقفاً قلبياً يستوجب الإنعاش الفوري وإزالة الرجفان بالصدمة الكهربائية (CPR & Defibrillation).",
      },
      {
        concept: "Vaughan Williams Classes I–IV Overview",
        ar: "تصنيف (Vaughan Williams): الفئة (I) حاصرات (Na⁺: Ia تطيل QRS+QT، Ib تفضّل النسيج الإقفاري، Ic تطيل QRS بشدة)، الفئة (II) حاصرات بيتا، الفئة (III) حاصرات (K⁺) المطيلة لـ (QT)، والفئة (IV) حاصرات (Ca²⁺) العقدية.",
      },
      {
        concept: "Drug-Induced Torsades de Pointes & IV Magnesium",
        ar: "تحدث تورساد دي بوانت (Torsades de Pointes) عبر آلية (EAD) مع الأدوية المطيلة لـ (QT) مثل الفئتين (Ia / III) والماكروليدات ومضادات الذهان، ويزيدها نقص (K⁺ / Mg²⁺)؛ وعلاجها الإسعافي سلفات المغنيسيوم الوريدية (IV MgSO₄).",
      },
      {
        concept: "Pre-Excited Atrial Fibrillation (AF + WPW)",
        ar: "في الرجفان الأذيني المصحوب بمسار إضافي (Pre-excited AF / WPW) **تُمنع** حاصرات العقدة (AV Nodal Blockers: ABCD = Adenosine, β-blockers, CCBs, Digoxin) لأنها تدفع النبضات عبر المسار الإضافي نحو (VF)؛ والعلاج تقويم النظم أو (Procainamide).",
      },
      {
        concept: "Amiodarone – Multichannel Pharmacology & Organ Toxicities",
        ar: "يمتلك (Amiodarone) خصائص الفئات الأربع وعمره النصفي نحو (~50 days)؛ يسبب سمية رئوية ودرقية وكبدية وعينية وجلدية، ويرفع تراكيز كل من (Digoxin) و (Warfarin).",
      },
    ],
  },

  "arrhythmias-2": {
    titleAr: "الأدوية المضادة لاضطراب النظم (الجزء الثاني)",
    sections: {
      objectives: "أهداف المحاضرة وخارطة المراجعة",
      classification: "تصنيف (Vaughan Williams) التفصيلي",
      "rate-control": "أدوية ضبط السرعة (Rate Control Drugs)",
      "rhythm-control": "أدوية ضبط النظم (Rhythm Control Drugs)",
      "class-ia": "الفئة (Class IA): (Quinidine) و (Disopyramide)",
      "class-ib": "الفئة (Class IB): (Lidocaine) و (Mexiletine)",
      "class-ic": "الفئة (Class IC): (Flecainide) و (Propafenone)",
      "class-ii": "الفئة (Class II): حاصرات بيتا (β-Blockers)",
      "class-iii": "الفئة (Class III): (Amiodarone, Dronedarone, Sotalol)",
      "class-iv": "الفئة (Class IV): حاصرات قنوات الكالسيوم (Non-DHP CCBs)",
      "other-agents": "أدوية خارج تصنيف Vaughan Williams (Adenosine, Digoxin, Atropine, Mg²⁺)",
      "effects-risks": "التأثيرات الكهربائية والمخاطر المحرِّضة لاضطراب النظم",
      comorbidities: "اختيار مضاد اضطراب النظم بوجود أمراض مرافقة",
      compare: "مقارنة شاملة بين مضادات اضطراب النظم",
      "exam-review": "حالات سريرية ومراجعة امتحانية",
    },
    keyPoints: [
      {
        concept: "Vaughan Williams Subclasses & Action Potential Effects",
        ar: "تأثير الفئات على مدة جهد الفعل (APD) وفترة العصيان (ERP): الفئة (IA) تحصر (Na⁺ + K⁺) فتزيد (↑ APD & ↑ ERP)؛ الفئة (IB) ترتبط بقنوات (Na⁺) غير الفعّالة فتُقصّر (↓ APD)؛ الفئة (IC) تحصر (Na⁺) بقوة وتُبطئ التوصيل دون تغيير (APD)؛ الفئة (II) حاصرات بيتا؛ الفئة (III) حاصرات (K⁺: ↑ APD & ↑ ERP)؛ والفئة (IV) حاصرات (L-type Ca²⁺) في العقدة (AV).",
      },
      {
        concept: "Rate Control vs Rhythm Control Strategy",
        ar: "يهدف ضبط السرعة (Rate Control بـ β-blockers, Verapamil, Diltiazem, Digoxin) إلى تقليل عدد استجابات البطينين، بينما يهدف ضبط النظم (Rhythm Control) إلى إخماد البؤرة أو الدائرة الشاذة واستعادة النظم الجيبي (Sinus Rhythm).",
      },
      {
        concept: "Quinidine – Indications, Cinchonism & Torsades",
        ar: "يُستعمل (Quinidine) في الرجفان والرفرفة الأذينية وتسرّع البطين أحادي الشكل، لكنه يسبب التسمم الكينيني (Cinchonism: طنين وصداع وتشوّش رؤية) وتورساد (Torsades)، ويُتجنّب في إطالة (QT) وقصور القلب الشديد وحصار (AV).",
      },
      {
        concept: "Disopyramide – Anticholinergic & Negative Inotropic Profile",
        ar: "يجمع (Disopyramide) خصائص الفئة (IA) مع حصر مسكاريني قوي وتثبيط لقلوصية القلب؛ يفيد في اعتلال العضلة القلبية الضخامي الانسدادي (HOCM) ويُتجنّب في (HFrEF) واحتباس البول والزَّرَق.",
      },
      {
        concept: "Class IB – Lidocaine & Mexiletine in Ischaemic Ventricular Tissue",
        ar: "يرتبط (Lidocaine الوريدي) و (Mexiletine الفموي) بقنوات (Na⁺) المفتوحة وغير الفعّالة وينفكّان سريعاً، فيستهدفان النسيج البطيني الإقفاري بعد الاحتشاء وفي سمية الديجوكسين؛ وأهم آثارهما سمية عصبية مركزية (CNS Toxicity).",
      },
      {
        concept: "Class IC – Flecainide & Propafenone Contraindication in Structural Heart Disease",
        ar: "يمتلك (Flecainide) و (Propafenone) حصراً بطيء الانفكاك يعتمد على السرعة لقنوات (Na⁺) فيوسّعان (QRS)، ويُمنعان منعاً باتاً في نقص التروية الإكليلية أو أمراض القلب البنيوية و (HFrEF) لخطر اضطراب النظم القاتل.",
      },
      {
        concept: "Amiodarone – Safest Rhythm Control in Heart Failure",
        ar: "يعمل (Amiodarone) على قنوات متعددة (K⁺ > Na⁺, Ca²⁺, β) في الاضطرابات الأذينية والبطينية ويُعدّ الأكثر أماناً نسبياً في قصور القلب مع ندرة التورساد، مقابل سميته المزمنة للرئة والكبد والدرق والعين وعمره النصفي الممتد لأسابيع.",
      },
      {
        concept: "Dronedarone & Sotalol",
        ar: "يُستعمل (Dronedarone) للرجفان الأذيني غير الدائم بسمية درقية أقل لكنه ممنوع في قصور القلب الشديد والرجفان الدائم؛ أما (Sotalol) فيجمع الفئة (III) مع حصر بيتا غير انتقائي، ويحمل خطر (Torsades)، ويتطلب تعديل الجرعة كلوياً وتجنّبه في الربو.",
      },
      {
        concept: "Class IV – Verapamil & Diltiazem",
        ar: "يحصر (Verapamil) و (Diltiazem) قنوات الكالسيوم القلبية (L-type Ca²⁺) لإبطاء عقدة (AV)؛ وقد يسببان بطء قلب وهبوط ضغط وإمساكاً، ويُمنعان في (HFrEF).",
      },
      {
        concept: "Other Acute Agents – Atropine, MgSO₄, Adenosine & Digoxin",
        ar: "خيارات نوعية: (Atropine) لبطء القلب العرضي، و (Magnesium Sulfate) لتورساد دي بوانت، و (Adenosine عبر مستقبلات A₁ بعمر ثوانٍ) لإنهاء (PSVT)، و (Digoxin) لضبط سرعة (AF) المرافق لقصور القلب.",
      },
      {
        concept: "Drugs Carrying Highest Torsades Risk",
        ar: "يرتبط خطر (Torsades de Pointes) أساساً بأدوية الفئتين (Class IA & Class III) المطيلة لعودة الاستقطاب وفترة (QT)، ولا سيما (Quinidine, Disopyramide, Sotalol) وبدرجة أقل بكثير (Amiodarone).",
      },
      {
        concept: "Selecting Therapy Across Co-Existing Comorbidities",
        ar: "قواعد الأمراض المرافقة: في قصور القلب وأمراض القلب البنيوية يُختار (Amiodarone) وتُتجنّب (IA, IC, IV)؛ وفي تشمّع الكبد يُفضّل دواء يُطرح كلوياً مثل (Sotalol أو Digoxin)؛ ومع هبوط الضغط الحاد يُجرى تقويم النظم الكهربائي الفوري أو يُعطى (Digoxin).",
      },
    ],
  },

  hyperlipidemia: {
    titleAr: "أدوية فرط شحوم الدم (Hyperlipidemia)",
    sections: {
      overview: "فرط شحوم الدم وأهمية علاجه والبروتينات الشحمية",
      statins: "مثبّطات إنزيم (HMG-CoA Reductase): الستاتينات (Statins)",
      niacin: "حمض النيكوتينيك (Niacin)",
      fibrates: "الفايبرات (Fibrates)",
      "bile-acid": "رابطات الأحماض الصفراوية (Bile Acid Sequestrants)",
      ezetimibe: "مثبّط امتصاص الكوليسترول: (Ezetimibe)",
      others: "مثبّطات (PCSK9) وأحماض (Omega-3)",
      "summary-table": "ملخص تأثير كل فئة على (LDL, HDL, Triglycerides)",
      compare: "اختيار الدواء الخافض للشحوم حسب الاضطراب",
      "exam-review": "حالات سريرية ومراجعة امتحانية",
    },
    keyPoints: [
      {
        concept: "Chronic Therapy Principle in Hyperlipidemia",
        ar: "يُعدّ فرط شحوم الدم عامل خطر رئيسياً لمرض القلب الإكليلي (Coronary Heart Disease)، ويجب الاستمرار بالأدوية على المدى الطويل لأن مستويات الشحوم تعود لقيمها السابقة عند إيقافها.",
      },
      {
        concept: "Statins – HMG-CoA Reductase Inhibition & LDL Receptor Upregulation",
        ar: "تثبّط الستاتينات (Statins) إنزيم (HMG-CoA Reductase) المحدِّد لسرعة تصنيع الكوليسترول الكبدي، فينخفض الكوليسترول داخل الخلية الكبدية ويزداد التعبير عن مستقبلات (LDL Receptors) التي تسحب (LDL) من البلازما، مع خفض إفراز (VLDL).",
      },
      {
        concept: "Statin Pharmacokinetics & Pleiotropic Vascular Benefits",
        ar: "تُعطى الستاتينات فموياً وتُستقلب كبدياً وتُطرح عبر الصفراء والبراز؛ وتمتلك تأثيرات وعائية متعددة (Pleiotropic Effects) تشمل تثبيت اللويحة العصيدية وتحسين وظيفة البطانة الوعائية وتقليل الالتهاب.",
      },
      {
        concept: "Statin Adverse Effects, Warfarin Interaction & Pregnancy Contraindication",
        ar: "أهم مخاطر الستاتينات: ارتفاع إنزيمات الكبد، والاعتلال العضلي وانحلال الربيدات (Myopathy & Rhabdomyolysis)، وقد ترفع تأثير (Warfarin)؛ وهي **ممنوعة في الحمل والإرضاع**.",
      },
      {
        concept: "Niacin – Lipolysis Inhibition & Maximal HDL Elevation",
        ar: "يثبّط (Niacin) تحلّل الدهون (Lipolysis) في النسيج الشحمي فيقل وصول الأحماض الدهنية الحرة إلى الكبد لتصنيع الشحوم الثلاثية و (VLDL)، وهو الدواء الأكثر رفعاً لمستوى (HDL).",
      },
      {
        concept: "Fibrates – PPAR-α Activation & Triglyceride Lowering",
        ar: "تنشّط الفايبرات (Fenofibrate, Bezafibrate, Gemfibrozil) مستقبلات (PPAR-α) فتزيد نشاط (Lipoprotein Lipase) لخفض الشحوم الثلاثية (Triglycerides) بشدة؛ ومن آثارها الحصيات المرارية والتهاب العضلات وإزاحة (Warfarin) عن بروتينات البلازما.",
      },
      {
        concept: "Bile Acid Sequestrants – Resins & Fat-Soluble Vitamins",
        ar: "تربط الراتنجات (Cholestyramine, Colesevelam, Colestipol) الأحماض الصفراوية في الأمعاء فتجبر الكبد على استهلاك الكوليسترول وسحب (LDL)، وتخفف الحكة الصفراوية، لكنها تُعيق امتصاص الفيتامينات الذوّابة في الدهون (A, D, E, K) وبعض الأدوية.",
      },
      {
        concept: "Ezetimibe – Selective Intestinal Cholesterol Absorption Block",
        ar: "يثبّط (Ezetimibe) امتصاص الكوليسترول الغذائي والصفراوي انتقائياً في حافة الفرشاة المعوية (عبر ناقل NPC1L1) دون التأثير في امتصاص الفيتامينات الذوّابة في الدهون.",
      },
      {
        concept: "PCSK9 Inhibitors – Alirocumab & Evolocumab",
        ar: "يعمل بروتين (PCSK9) طبيعياً على تفكيك مستقبلات (LDL Receptors)؛ فتحصره الأضداد وحيدة النسيلة (Alirocumab, Evolocumab) فتحمي المستقبلات من التخرّب وتحقق أقوى خفض لمستوى (LDL).",
      },
      {
        concept: "Lipid-Lowering Signature Comparison",
        ar: "القاعدة الامتحانية الذهبية: أقصى خفض لـ (LDL) مع مثبّطات (PCSK9) ثم الستاتينات؛ أقصى رفع لـ (HDL) مع (Niacin)؛ وأقصى خفض للشحوم الثلاثية (TG) مع الفايبرات (بينما قد ترفع الراتنجات مستوى TG).",
      },
    ],
  },

  anemia: {
    titleAr: "أدوية فقر الدم (Drugs for Anemia)",
    sections: {
      definition: "فقر الدم: التعريف والأسباب والتصنيف حسب (MCV)",
      "oral-iron": "عوز الحديد ومستحضرات الحديد الفموية",
      "parenteral-iron": "مستحضرات الحديد الوريدية والعضلية وحساب الجرعة",
      "iron-toxicity": "التسمم الحاد والمزمن بالحديد وخالبات الحديد",
      folate: "عوز حمض الفوليك (Folic Acid Deficiency)",
      b12: "عوز فيتامين (Vitamin B₁₂ – Cyanocobalamin / Hydroxocobalamin)",
      others: "الإريثروبويتين (EPO) وفقر الدم المنجلي و (Pentoxifylline)",
      "exam-review": "حالات سريرية ومراجعة امتحانية",
    },
    keyPoints: [
      {
        concept: "Iron Deficiency Anaemia – Oral Ferrous Salts",
        ar: "عوز الحديد هو السبب الأشيع لفقر الدم المزمن؛ وتُحقق أملاح الحديدوز الفموية (Oral Ferrous Salts) فعالية مكافئة للحديد الحقني لدى معظم المرضى القادرين على الامتصاص والتحمّل.",
      },
      {
        concept: "Oral Iron Dosing Duration & Expected Stool Discoloration",
        ar: "تُعطى جرعة الحديد الفموي في المحاضرة بمقدار (200–400 mg Elemental Iron) يومياً لمدة (3–6 months) لإعادة ملء المخازن؛ وتلوّن البراز بالأسود أثر متوقع يجب طمأنة المريض بشأنه.",
      },
      {
        concept: "Parenteral Iron Formulations & Anaphylaxis Risk",
        ar: "يرتبط (Iron Dextran) بخطر التأق التحسسي (Anaphylaxis) ويستلزم جرعة اختبارية، بينما يُعطى (Ferric Gluconate) و (Iron Sucrose) وريدياً فقط وبخطر تحسسي أقل بكثير.",
      },
      {
        concept: "Acute Iron Poisoning – Whole Bowel Irrigation & Deferoxamine",
        ar: "يُعدّ التسمم الحاد بأقراص الحديد عند الأطفال حالة قاتلة تُعالج بإرواء الأمعاء الكامل (Whole Bowel Irrigation) والترياق الخالب للحديد حقنياً (Deferoxamine).",
      },
      {
        concept: "Folate Masking Trap in Vitamin B₁₂ Deficiency",
        ar: "لا يُعطى حمض الفوليك (Folic Acid) منفرداً أبداً قبل استبعاد عوز فيتامين (B₁₂)، لأنه يُصحّح فقر الدم عرطل الأرومات ظاهرياً بينما **يترك الأذية العصبية لـ B₁₂ تتفاقم بصمت**.",
      },
      {
        concept: "Hydroxocobalamin Advantage & Lifelong Maintenance",
        ar: "يُفضّل (Hydroxocobalamin) على (Cyanocobalamin) لارتباطه الأعلى ببروتينات البلازما وبقائه الأطول؛ وفي فقر الدم الخبيث أو سوء الامتصاص الدائم يستمر العلاج الحقني الشهري مدى الحياة.",
      },
      {
        concept: "Erythropoietin (EPO) & Hydroxyurea in Sickle Cell Disease",
        ar: "يعوّض (Erythropoietin) نقص إنتاج الكلية في القصور الكلوي المزمن، بينما يرفع (Hydroxyurea) نسبة الهيموغلوبين الجنيني (↑ HbF) فيُقلل نوبات التمنجل والألم في فقر الدم المنجلي (Sickle Cell Disease).",
      },
      {
        concept: "Diagnostic Approach by Mean Corpuscular Volume (MCV)",
        ar: "التصنيف المبدئي بحجم الكرية الوسطي (MCV): صغير الكريات (Microcytic) ← عوز الحديد؛ كبير الكريات (Macrocytic) ← عوز (B₁₂ / Folate)؛ سوي الكريات في القصور الكلوي (Normocytic CKD) ← (EPO) بعد تعويض مخزون الحديد.",
      },
      {
        concept: "Duodenal Fe²⁺ Absorption, Hepcidin & Chelation Interactions",
        ar: "يُمتص الحديد بصورته الثنائية (Fe²⁺) في العفج ويخضع لتنظيم هرمون (Hepcidin–Ferroportin) لغياب آلية طرح فيزيولوجية؛ ويشكّل معقّدات غير قابلة للامتصاص مع (Tetracyclines, Fluoroquinolones, Levothyroxine).",
      },
      {
        concept: "Biochemical Distinction – Homocysteine vs Methylmalonic Acid (MMA)",
        ar: "يرتفع في عوز (B₁₂) كلٌّ من (Homocysteine) وحمض الميثيل مالونيك (↑ MMA) مع اعتلال عصبي، بينما يرتفع في عوز الفولات (Homocysteine) وحده مع بقاء (MMA) طبيعياً.",
      },
      {
        concept: "Iron Chelators in Chronic Transfusion Overload",
        ar: "يُعطى (Deferoxamine) حقنياً، بينما يُستعمل الخالبان الفمويان (Deferasirox) و (Deferiprone — وقد يسبب ندرة المحبّبات Agranulocytosis) لعلاج فرط حمل الحديد الناتج عن نقل الدم المتكرر.",
      },
    ],
  },

  anticoagulants: {
    titleAr: "مضادات التخثّر ومضادات الصفيحات وحالّات الخثرة",
    sections: {
      approaches: "المقاربات الدوائية الأربع للتحكّم في الإرقاء (Haemostasis)",
      platelets: "فيزيولوجيا تنشيط الصفيحات الدموية ومواقع عمل الأدوية",
      aspirin: "الأسبرين (Aspirin): مثبّط (COX-1) الصفيحي غير العكوس",
      clopidogrel: "كلوبيدوغريل (Clopidogrel): مثبّط مستقبل (P2Y₁₂)",
      coagulation: "شلال التخثّر ومضادات التخثّر الطبيعية",
      heparin: "الهيبارين غير المجزّأ (Unfractionated Heparin – UFH)",
      lmwh: "الهيبارين منخفض الوزن الجزيئي (LMWH)",
      fondaparinux: "المثبّط الصنعي الانتقائي للعامل العاشر: (Fondaparinux)",
      warfarin: "الوارفارين (Warfarin): مناهض فيتامين (K) الفموي",
      "xa-inhibitors": "المثبّطات المباشرة للعامل العاشر المفعّل (Direct Factor Xa Inhibitors)",
      dabigatran: "المثبّط المباشر للثرومبين: (Dabigatran)",
      "doac-vs-warfarin": "مقارنة مضادات التخثّر الفموية المباشرة (DOACs) مع (Warfarin)",
      fibrinolytics: "انحلال الفيبرين والأدوية الحالّة للخثرة (Thrombolytics)",
      antifibrinolytics: "مضادات انحلال الفيبرين وأدوية العكس (Reversal Agents)",
      compare: "مقارنة شاملة بين الأدوية المضادة للخثرات",
      "exam-review": "حالات سريرية ومراجعة امتحانية",
    },
    keyPoints: [
      {
        concept: "Four Pharmacological Approaches to Haemostasis",
        ar: "الأركان الأربعة: مضادات الصفيحات (Aspirin, Clopidogrel)، ومضادات التخثّر (Heparin, Warfarin, DOACs)، وحالّات الفيبرين (Alteplase, Streptokinase)، ومضادات النزف الحالّ للفيبرين (Tranexamic Acid).",
      },
      {
        concept: "Three Stages of Platelet Plug Formation",
        ar: "مراحل عمل الصفيحات: الالتصاق (Adhesion: يربط vWF الكولاجين بمستقبل GPIb)، ثم التنشيط (Activation عبر GPVI و ADP و TXA₂)، ثم التكدّس (Aggregation: يجسر الفيبرينوجين مستقبلات GPIIb/IIIa).",
      },
      {
        concept: "Aspirin – Irreversible COX-1 Acetylation",
        ar: "يثبّط (Aspirin) بجرعة صغيرة (75–100 mg) إنزيم (COX-1) الصفيحي تثبيطاً غير عكوس فيمنع تصنيع (TXA₂) طوال عمر الصفيحة (7–10 days)؛ ومن مخاطره النزف والأذية المعدية والربو المحرَّض بالأسبرين.",
      },
      {
        concept: "Clopidogrel – P2Y₁₂ Blockade & CYP2C19 Activation",
        ar: "يحصر (Clopidogrel) مستقبل (P2Y₁₂) بشكل غير عكوس، وهو طليعة دواء يتفعّل عبر (CYP2C19 — فيُضعف Omeprazole تفعيله)؛ يُشارك مع الأسبرين (DAPT) بعد الدعامات الإكليلية (PCI).",
      },
      {
        concept: "Vitamin K Factors & Natural Anticoagulants (ATIII, Protein C & S)",
        ar: "يحتاج الكبد فيتامين (K) لإجراء كربكسلة غاما لعوامل التخثر (II, VII, IX, X) وبروتيني (C & S)؛ ويثبّط (Antithrombin III) العوامل (IIa, Xa, IXa, XIa, XIIa)، بينما يُعطّل بروتين (APC) بمساعدة بروتين (S) العاملَين (Va & VIIIa).",
      },
      {
        concept: "Unfractionated Heparin (UFH) – ATIII Acceleration, HIT & Protamine",
        ar: "يُسرّع (UFH) عمل (ATIII) بنحو (1,000–4,000) ضعف ضد كل من (IIa & Xa)؛ ومن مخاطره النزف ونقص الصفيحات المحرَّض بالهيبارين (HIT) وهشاشة العظام وفرط البوتاسيوم، ويعكسه (Protamine Sulfate) بالكامل.",
      },
      {
        concept: "Low-Molecular-Weight Heparin (LMWH)",
        ar: "تستهدف أدوية (LMWH: Enoxaparin, Dalteparin) العامل (Xa) أكثر من (IIa) بنسبة (2:1 إلى 4:1)، وتحمل خطراً أقل لـ (HIT)، وتُعدّ آمنة في الحمل لأنها لا تعبر المشيمة، ويعكس (Protamine) نحو (~60%) فقط من فعاليتها.",
      },
      {
        concept: "Fondaparinux – Synthetic Pentasaccharide",
        ar: "يثبّط (Fondaparinux) العامل (Xa) انتقائياً عبر (ATIII)، يُعطى تحت الجلد مرة يومياً، لا يملك ترياقاً نوعياً، ويُمنع عند انخفاض تصفية الكرياتينين (CrCl < 30 mL/min).",
      },
      {
        concept: "Warfarin – VKORC1 Inhibition, INR Monitoring & Teratogenicity",
        ar: "يثبّط (Warfarin) إنزيم (VKORC1)، ويتأخر مفعوله (2–3 days) حتى استنفاد العوامل الموجودة، ويُراقب عبر (INR 2–3)؛ يعبر المشيمة فهو مشوِّه للجنين (Teratogenic)، وقد يسبب نخر الجلد المبكر، ويعكسه فيتامين (K) ومركزات عوامل التخثر.",
      },
      {
        concept: "DOACs – Direct Xa Inhibitors & Dabigatran + Specific Reversal Agents",
        ar: "تثبّط أدوية (Apixaban, Rivaroxaban, Edoxaban — تنتهي بـ -xaban) العامل (Xa) مباشرة وترياقها (Andexanet Alfa)، بينما يثبّط (Dabigatran) الثرومبين (IIa) مباشرة ويُطرح كلوياً وترياقه (Idarucizumab)؛ ولا تحتاج (DOACs) مراقبة مخبرية روتينية وتسبب نزفاً داخل القحف أقل من الوارفارين.",
      },
      {
        concept: "Mandatory Indications for Warfarin Over DOACs",
        ar: "يبقى (Warfarin) — لا (DOACs) — هو الدواء المعتمد للصمامات القلبية الميكانيكية (Mechanical Heart Valves) وللرجفان الأذيني المرافق لتضيّق الصمام التاجي المتوسط أو الشديد.",
      },
      {
        concept: "Alteplase (tPA) Windows & Tranexamic Acid",
        ar: "يُعطى حالّ الخثرة (Alteplase – rtPA) في السكتة الإقفارية خلال (4.5 h) بعد نفي النزف بالتصوير، وفي احتشاء (STEMI < 12 h) عند تعذّر (PCI خلال 120 min)، وفي الصمّة الرئوية عالية الخطورة، وأخطر مضاعفاته النزف داخل القحف؛ بينما يمنع (Tranexamic Acid) ارتباط البلازمينوجين بالفيبرين لوقف النزف.",
      },
    ],
  },
};
