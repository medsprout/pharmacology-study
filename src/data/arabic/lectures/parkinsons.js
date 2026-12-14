export default {
  overview: {
    body: `داء باركنسون (Parkinson's disease) اضطراب حركي **تنكّسي عصبي مترقٍّ (progressive neurodegenerative)**، ويكون غالباً **غير متناظر (asymmetric)** في بدايته، أي يبدأ في جهة واحدة من الجسم.

## تعريف الباركنسونية (Parkinsonism)
لتشخيص الباركنسونية يجب وجود **بطء الحركة (bradykinesia)** مع **الرُّعاش أثناء الراحة (resting tremor)** أو **التيبّس (rigidity)**. أما مشاكل المشية فقد تظهر لاحقاً.

## الأعراض غير الحركية (Non-motor symptoms)
- الإمساك (constipation).
- نقص حاسة الشم (hyposmia).
- اضطراب النوم (sleep disturbance).
- الاكتئاب.

## التشخيص
التشخيص **سريري (clinical)**، ويجب استبعاد الحالات المشابهة (mimics) مثل **الباركنسونية الناتجة عن الأدوية (drug-induced parkinsonism)**.

## العلامات الحركية المميزة
- رُعاش أثناء الراحة (resting tremor).
- بطء الحركة (bradykinesia).
- تيبّس عضلي (muscular rigidity).
- عدم ثبات وضعي (postural instability).
- مشية جرّ القدمين (shuffling gait).
- الوجه المقنّع، أي قلّة تعابير الوجه (masked facies).`,
    highYield: ["Parkinsonism = bradykinesia + (resting tremor أو rigidity).", "البداية غالباً asymmetric.", "أعراض غير حركية مهمة: constipation و hyposmia واضطراب النوم والاكتئاب."],
    examTips: ["bradykinesia شرط أساسي: لا يكفي الرعاش وحده لتشخيص parkinsonism."],
  },

  pathophysiology: {
    body: `## الباركنسونية الأولية (Primary parkinsonism)
- السبب **غير معروف** عند معظم المرضى.
- ترتبط بتخرّب **العصبونات الدوبامينية في المادة السوداء (substantia nigra)**، فيقل تأثير الدوبامين في **الجسم المخطّط (corpus striatum)**، وهو جزء من العقد القاعدية (basal ganglia) المسؤولة عن ضبط الحركة.
- المادة السوداء جزء من الجهاز خارج الهرمي (extrapyramidal system)، وترسل عصبونات دوبامينية تنتهي في المخطّط الحديث (neostriatum)، ويسمّى هذا **المسار الأسود المخطّطي (nigrostriatal pathway)**.

التسلسل: تخرّب عصبونات substantia nigra ← نقص الدوبامين في المخطّط ← خلل في الناتج الحركي (impaired motor output) ← الأعراض الحركية.

## الباركنسونية الثانوية (Secondary parkinsonism, pseudoparkinsonism)
الأدوية **الحاصرة لمستقبلات الدوبامين** مثل الفينوثيازينات (phenothiazines) و metoclopramide و haloperidol قد تسبّب أعراضاً باركنسونية. لذلك تُستعمل بحذر عند مريض باركنسون.`,
    highYield: ["الآفة الأساسية: تخرّب dopaminergic neurons في substantia nigra ← نقص dopamine في striatum.", "المسار المصاب: nigrostriatal pathway.", "أدوية تسبّب pseudoparkinsonism: phenothiazines و metoclopramide و haloperidol."],
    examTips: ["مريض يتناول metoclopramide للغثيان وظهر لديه رعاش وبطء حركة: secondary (drug-induced) parkinsonism."],
    confusions: ["Primary parkinsonism (فقدان العصبونات) مقابل secondary (حصر المستقبلات بالأدوية): في الثانوية العصبونات سليمة والمشكلة دوائية."],
  },

  strategy: {
    body: `## الأساليب الدوائية الأربعة
1. **تعويض السلف (Replace the precursor)**: levodopa مع carbidopa أو benserazide.
2. **تحفيز مستقبلات الدوبامين مباشرة (Stimulate dopamine receptors)**: pramipexole و ropinirole و rotigotine و apomorphine.
3. **تقليل تكسير الدوبامين (Reduce breakdown)**: مثبّطات MAO-B ومثبّطات COMT.
4. **أدوية مساعدة مختارة (Selected adjuncts)**: amantadine (لخلل الحركة dyskinesia)، ومضادات المسكارين (antimuscarinics) باستعمال محدود.

## اختيار العلاج الأول
- إذا كانت الأعراض الحركية **تؤثّر في جودة الحياة**: يُعطى **levodopa**.
- إذا كانت **لا تؤثّر في جودة الحياة**: يُفكَّر في levodopa أو ناهض دوبامين (dopamine agonist) أو مثبّط MAO-B.
- levodopa يعطي **أكبر تحسّن حركي**، لكن قد تظهر التذبذبات الحركية (fluctuations) مع طول مدة العلاج.
- **لا تُستعمل ناهضات الدوبامين المشتقّة من الإرغوت (ergot-derived) كخط أول.**`,
    highYield: ["أقوى علاج للأعراض الحركية: levodopa + carbidopa/benserazide.", "ergot-derived agonists ليست خطاً أول."],
    examTips: ["مريض باركنسون أعراضه تؤثر على عمله وحياته اليومية: levodopa هو الجواب."],
    extra: ["سبب عدم استعمال ناهضات الإرغوت (مثل bromocriptine و cabergoline) أولاً هو خطر التليّف (fibrosis) في القلب والرئة؛ هذا السبب من خارج المحاضرة."],
  },

  levodopa: {
    body: `## الآلية والفوائد
1. **الدوبامين لا يعبر الحاجز الدموي الدماغي (blood-brain barrier)**، لذلك لا يمكن إعطاؤه مباشرة.
2. levodopa يدخل الجهاز العصبي المركزي عبر **نواقل الأحماض الأمينية (amino-acid transport)**.
3. في الدماغ يحوّله إنزيم **نازعة الكربوكسيل للأحماض الأمينية العطرية (aromatic L-amino-acid decarboxylase)** إلى دوبامين.
4. النتيجة: تحسّن **بطء الحركة والتيبّس**، أما استجابة **الرعاش فمتفاوتة**.

الفائدة **عرضية (symptomatic)** فقط ولا توقف المرض، لذلك تصبح الاستجابة أقل قابلية للتنبؤ مع تقدّم المرض.

## لماذا نجمعه مع carbidopa أو benserazide؟
- هما **يثبّطان نزع الكربوكسيل من levodopa في المحيط (peripheral decarboxylation)**.
- **لا يدخلان الجهاز العصبي المركزي** بشكل يُذكر، فيستمر تصنيع الدوبامين داخل الدماغ.
- النتيجة: يصل levodopa أكثر إلى الدماغ، وتقل الآثار الجانبية المحيطية (مثل الغثيان).
- **Co-careldopa** = levodopa مع carbidopa، و**co-beneldopa** = levodopa مع benserazide.

## الامتصاص وتوقيت الجرعات
- يُمتص أساساً في **الأمعاء الدقيقة**، لذا فإن تأخّر إفراغ المعدة يؤخّر بداية التأثير.
- **الوجبات الغنية بالبروتين** قد تنقص التأثير (لأن الأحماض الأمينية تتنافس معه على النقل)، خصوصاً عند وجود تذبذبات حركية؛ فيُفصل بين الجرعة والوجبة عند الحاجة. ووجبة خفيفة قليلة البروتين قد تخفّف الغثيان.
- **الحديد الفموي (oral iron)** ينقص الامتصاص: يُفصل بينهما 2 إلى 3 ساعات.

## الآثار الجانبية
- **مبكرة**: غثيان، قيء، دوخة، هبوط ضغط انتصابي (orthostatic hypotension).
- **مركزية**: هلوسات، تشوّش، نعاس، خصوصاً عند المرضى الضعفاء أو المسنّين.
- **طويلة الأمد**: **خلل الحركة اللاإرادي (dyskinesia)** و**تذبذبات الاستجابة الحركية (motor response fluctuations)**.

يجب مراقبة الوظيفة والآثار الجانبية واستعمال **أقل نظام علاجي فعّال**.`,
    highYield: ["Carbidopa/benserazide تثبّط peripheral decarboxylase ولا تعبر BBB.", "levodopa يحسّن bradykinesia و rigidity أكثر من tremor.", "البروتين والحديد ينقصان امتصاص levodopa (الحديد: افصل 2-3 ساعات)."],
    examTips: ["سؤال: لماذا يُعطى carbidopa مع levodopa؟ لمنع تحويله إلى dopamine في المحيط، فيصل أكثر إلى الدماغ وتقل الآثار المحيطية.", "مريض لاحظ أن levodopa أقل فعالية بعد وجبة لحم كبيرة: تنافس البروتين على الامتصاص والنقل."],
    clinical: ["ينصح المريض بأخذ levodopa بعيداً عن الوجبات الغنية بالبروتين وعن أقراص الحديد."],
  },

  "motor-complications": {
    body: `مع الاستعمال الطويل لـ levodopa تظهر مضاعفات حركية:
- **تلاشي التأثير (Wearing-off)**: عودة الأعراض **بشكل متوقّع** قبل موعد الجرعة التالية.
- **تذبذبات On-off**: تغيّرات **مفاجئة أو غير متوقعة** في القدرة على الحركة.
- **خلل الحركة عند ذروة الجرعة (Peak-dose dyskinesia)**: حركات لاإرادية تحدث عند **أقصى تأثير دوباميني**.

**مذكّرة الأعراض (symptom diary)** تساعد الاختصاصي على تعديل الجرعات وإضافة العلاج المساعد.

## التعامل مع Wearing-off
1. أولاً التحقق من: الالتزام بالدواء، توقيت الجرعات، الإمساك، إفراغ المعدة، والتداخل مع الوجبات.
2. تحسين جدول جرعات levodopa بالتعاون مع اختصاصي باركنسون.
3. التفكير في دواء مساعد: مثبّط MAO-B، أو مثبّط COMT، أو ناهض دوبامين غير إرغوتي (non-ergot).
4. إذا استمرّ خلل الحركة رغم التعديل: **amantadine**.

**ملاحظة من المحاضرة**: الإسهال يقصّر زمن عبور الأدوية في الأمعاء (فيقل امتصاصها). بعض المرضى يحتاجون دخول المستشفى لعلاج غير فموي مثل **apomorphine تحت الجلد (SC)**؛ ومن الخيارات الأخرى levodopa المستنشق أو لصاقة rotigotine.`,
    highYield: ["Wearing-off = عودة متوقعة قبل الجرعة؛ On-off = تغيّر مفاجئ؛ Peak-dose dyskinesia = حركات زائدة عند الذروة.", "علاج dyskinesia المستمر: amantadine."],
    examTips: ["مريض تعود أعراضه قبل الجرعة التالية بنحو ساعة: wearing-off، والحل تعديل الجدول أو إضافة COMT/MAO-B inhibitor.", "حركات لاإرادية بعد ساعة من الجرعة: peak-dose dyskinesia."],
    confusions: ["Wearing-off (نقص دوبامين في نهاية الجرعة) مقابل peak-dose dyskinesia (زيادة دوبامين عند الذروة): الأول يحتاج إطالة التأثير والثاني يحتاج خفض الذروة أو amantadine."],
  },

  interactions: {
    body: `## تداخلات levodopa وقواعد الأمان
- **تجنّب الجمع مع مثبّطات MAO غير الانتقائية** مثل phenelzine (خطر ارتفاع ضغط خطير).
- **haloperidol و metoclopramide** يحصران مسارات الدوبامين وقد يفاقمان الباركنسونية.
- **البيريدوكسين (Pyridoxine, B₆)** ينقص تأثير levodopa **غير المحمي**، أي عند إعطائه وحده؛ لكنه لا يؤثّر عادةً عند وجود carbidopa.

## لا إجازات دوائية (No drug holidays)
**لا يجوز أبداً إيقاف أدوية باركنسون أو تأخيرها بشكل كبير**، لأن ذلك قد يسبّب **انعدام الحركة الحاد (acute akinesia)**.`,
    highYield: ["levodopa + non-selective MAOI (phenelzine) = ممنوع.", "Pyridoxine ينقص تأثير levodopa وحده، لا مع carbidopa.", "لا drug holidays: خطر acute akinesia."],
    examTips: ["مريض باركنسون في الطوارئ يحتاج مضاد قيء: تجنّب metoclopramide و haloperidol."],
    clinical: ["عند دخول مريض باركنسون إلى المستشفى يجب ضمان إعطاء جرعاته في وقتها تماماً."],
  },

  maob: {
    body: `## الأدوية
- Selegiline و Rasagiline و Safinamide.

## آلية العمل
1. إنزيم MAO-B يكسّر الدوبامين في الدماغ.
2. هذه الأدوية **تثبّط MAO-B انتقائياً في الدماغ**.
3. النتيجة: يقل تكسير الدوبامين فيرتفع مستواه في المخطّط (striatum).

## الاستعمال
- في **المرحلة المبكرة** من المرض، أو **إضافة إلى levodopa** لتقليل ظاهرة wearing-off.
- **Safinamide** يُستعمل كدواء مساعد لـ levodopa في المرض المصحوب بتذبذبات.

## المخاطر
- أرق، غثيان، هلوسات، **وتداخلات دوائية خطيرة**.`,
    highYield: ["MAO-B inhibitors: selegiline و rasagiline و safinamide؛ تزيد dopamine في striatum.", "Safinamide: مساعد لـ levodopa فقط في المرض المتذبذب."],
    confusions: ["MAO-B inhibitors الانتقائية (باركنسون) مقابل non-selective MAOIs مثل phenelzine (اكتئاب): الثانية ممنوعة مع levodopa."],
    extra: ["من التداخلات الخطيرة المعروفة لمثبّطات MAO-B خطر متلازمة السيروتونين مع بعض مضادات الاكتئاب و meperidine؛ المحاضرة ذكرت التداخلات دون تفصيل."],
  },

  comt: {
    body: `## آلية العمل
1. إنزيم COMT يكسّر levodopa في المحيط قبل أن يصل إلى الدماغ.
2. **Entacapone و opicapone** يحصران هذا الاستقلاب المحيطي.
3. النتيجة: يصل levodopa أكثر إلى الجهاز العصبي المركزي، وتقصر فترة **OFF في نهاية الجرعة**.

- **Entacapone** يُعطى مع كل جرعة levodopa.
- هذه الأدوية **مساعدة لـ levodopa فقط، ولا فائدة منها وحدها (not useful as monotherapy)**، لأنها لا تملك تأثيراً دوبامينياً ذاتياً.

## الآثار الجانبية والاحتياطات
- لأنها تزيد تأثير levodopa: خلل حركة (dyskinesia)، هلوسات، هبوط ضغط وضعي.
- **Entacapone**: إسهال، و**بول بلون برتقالي بنّي (orange-brown urine)**.
- **Tolcapone** يحصر COMT في المحيط وفي الدماغ، لكنه قد يسبّب **أذية كبدية شديدة**: نادراً ما يُستعمل، و**مراقبة الكبد إلزامية**.`,
    highYield: ["COMT inhibitors لا تُعطى وحدها أبداً.", "Entacapone: بول برتقالي بني وإسهال.", "Tolcapone: سمية كبدية شديدة."],
    examTips: ["مريض يشكو من تغيّر لون البول إلى البرتقالي بعد إضافة دواء لـ levodopa: entacapone.", "سؤال عن دواء COMT يحتاج مراقبة وظائف الكبد: tolcapone."],
    confusions: ["Entacapone (محيطي فقط) مقابل tolcapone (محيطي ومركزي، سمية كبدية)."],
  },

  agonists: {
    body: `## الأدوية وآلية العمل
- **Pramipexole و ropinirole و rotigotine** تنشّط مستقبلات الدوبامين **مباشرة**، دون حاجة لتحويل.
- Pramipexole و ropinirole **فمويان**؛ rotigotine **لصاقة عبر الجلد (transdermal patch)**.

## الاستعمال
- لعلاج الأعراض المبكرة الخفيفة، أو إضافة إلى levodopa لفترات OFF.
- **Apomorphine** حقناً أو تسريباً خيار يقرّره الاختصاصي لنوبات OFF المتقدمة.

## الآثار الجانبية المهمة
- شائعة: غثيان، هبوط ضغط انتصابي، نعاس، هلوسات.
- **نوبات نوم مفاجئة (sudden-onset sleep)**: يجب مناقشة قيادة السيارة ومخاطر العمل.
- **اضطرابات التحكّم بالدوافع (impulse-control disorders)**: القمار (gambling)، التسوّق القهري، الأكل بنهم (binge eating)، فرط النشاط الجنسي (hypersexuality).
- يجب سؤال المريض **وعائلته** عن تغيّرات السلوك، و**لا يُوقف الدواء فجأة**.`,
    highYield: ["Dopamine agonists: impulse-control disorders + نوبات نوم مفاجئة + هلوسات.", "Rotigotine = لصاقة؛ apomorphine للحالات المتقدمة."],
    examTips: ["مريض باركنسون بدأ دواء جديداً وأصبح يقامر أو يتسوّق بشكل مفرط: ناهض دوبامين مثل pramipexole أو ropinirole."],
    clinical: ["اسأل العائلة لأن المريض قد لا يعترف بالقمار أو السلوك القهري."],
  },

  amantadine: {
    body: `## Amantadine
- الآلية: **حصر مستقبلات NMDA** مع تأثيرات دوبامينية بسيطة.
- الدور الرئيسي: **تخفيف خلل الحركة المزعج الناتج عن levodopa (levodopa-induced dyskinesia)**.
- الآثار الجانبية: تشوّش، هلوسات، أرق، وذمة (oedema)، و**التزرّق الشبكي (livedo reticularis)**: نمط جلدي شبكي بنفسجي.
- الفرق المهم: levodopa يحسّن بطء الحركة والتيبّس، بينما amantadine يعالج **الحركات اللاإرادية** الناتجة عن الاستعمال المزمن لـ levodopa.

## مضادات المسكارين (Antimuscarinics)
- **Trihexyphenidyl و benztropine** تقلّل الإشارات المسكارينية المركزية.
- قد تفيد مرضى مختارين **يغلب عندهم الرعاش (tremor-predominant)**، وتأثيرها ضعيف على بطء الحركة.
- الآثار الجانبية: ضعف معرفي، جفاف الفم، إمساك، احتباس البول.
- **تُتجنّب عند معظم المسنّين**، وفي الخرف (dementia)، والزرَق (glaucoma)، وانسداد البروستات (prostatic obstruction).`,
    highYield: ["Amantadine = NMDA antagonist لعلاج levodopa-induced dyskinesia؛ أثر جانبي مميز: livedo reticularis.", "Antimuscarinics للرعاش عند الشباب؛ تُتجنّب عند المسنين والخرف والزرق والبروستات."],
    examTips: ["مريض باركنسون شاب يغلب عنده الرعاش: antimuscarinic مثل trihexyphenidyl.", "مريض مسن مع تضخّم بروستات: لا تُعطه benztropine."],
    confusions: ["Amantadine (للحركات الزائدة dyskinesia) مقابل levodopa (للحركة الناقصة bradykinesia)."],
  },

  safety: {
    body: `## أمان الوصف (Prescribing safety)
- أدوية باركنسون **حسّاسة للوقت (time-critical)**: لا تُحذف الجرعات ولا تُؤخّر ولا تُوقف فجأة (no drug holidays).
- تجنّب **metoclopramide و prochlorperazine** ومعظم مضادات الذهان الحاصرة للدوبامين.
- عند ظهور هلوسات: ابحث أولاً عن **مسبّبات الهذيان (delirium triggers)** مثل العدوى، ثم راجع الأدوية الدوبامينية.`,
    highYield: ["لا metoclopramide ولا prochlorperazine عند مريض باركنسون.", "الهلوسات: ابحث عن سبب الهذيان أولاً ثم راجع الأدوية."],
    clinical: ["مريض باركنسون في المستشفى بدأ يهلوس: افحص العدوى البولية أو الصدرية قبل تغيير الأدوية."],
    extra: ["مثال العدوى البولية والصدرية كمسبّب للهذيان توضيحي من خارج المحاضرة."],
  },
};
