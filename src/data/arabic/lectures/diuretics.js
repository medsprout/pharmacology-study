export default {
  outcomes: {
    body: `## أهداف المحاضرة
- تحديد **أماكن عمل المدرّات في النفرون (nephron)**.
- شرح آليات عمل المجموعات الرئيسية.
- اختيار المدرّ المناسب حسب الاستطباب السريري.
- التعرّف على الآثار الجانبية المهمة واحتياطات الأمان.

## التصنيف ومكان العمل
الفكرة الأساسية: **كل مجموعة تحصر ناقلاً محدداً في جزء محدد من النفرون**، ومن مكان العمل نستنتج القوة والآثار الجانبية.
- **مدرّات العروة (Loop)**: furosemide و bumetanide و torsemide و ethacrynic acid. المكان: **الطرف الصاعد الثخين لعروة هنلي (thick ascending limb)**.
- **الثيازيدات والشبيهة بها (Thiazide / thiazide-like)**: hydrochlorothiazide و chlorthalidone و indapamide و metolazone. المكان: **النبيب الملتف البعيد (distal convoluted tubule, DCT)**.
- **الموفّرة للبوتاسيوم (Potassium-sparing)**: spironolactone و eplerenone و amiloride و triamterene. المكان: **النبيب الجامع (collecting tubule)**.
- **مثبّطات الأنهيدراز الكربونية (Carbonic anhydrase inhibitors)**: acetazolamide. المكان: **النبيب الداني (proximal tubule)**.
- **المدرّات الحلولية (Osmotic)**: mannitol و urea. المكان: **النبيب الداني والطرف النازل**.`,
    highYield: ["Loop ← thick ascending limb؛ Thiazide ← DCT؛ K-sparing ← collecting tubule؛ Acetazolamide ← proximal tubule؛ Mannitol ← proximal tubule والطرف النازل."],
    examTips: ["كثير من أسئلة MCQ تعطي مكان العمل وتسأل عن الدواء، أو العكس؛ احفظ الجدول جيداً."],
  },

  loop: {
    body: `## الأدوية
furosemide و torsemide و ethacrynic acid و bumetanide.

## آلية العمل خطوة بخطوة
1. تحصر **الناقل المشترك Na⁺/K⁺/2Cl⁻ (NKCC2)** على السطح اللمعي (luminal) في الطرف الصاعد الثخين.
2. هذا الجزء يعيد امتصاص نسبة كبيرة من الصوديوم، لذلك فإن مدرّات العروة **أقوى المدرّات فعالية (most efficacious)**.
3. يزداد إطراح **Na⁺ و Cl⁻ و K⁺ و Ca²⁺ و Mg²⁺**، ويزداد حجم البول.
4. ينخفض **مدروج التركيز في لبّ الكلية (medullary concentration gradient)**، فتقل قدرة الكلية على تركيز البول.

## الاستطبابات
- ارتفاع ضغط الدم.
- **الوذمة الرئوية الحادة (acute pulmonary oedema)** وحالات الوذمة الأخرى.
- **فرط بوتاسيوم الدم (hyperkalaemia)**، لأنها تزيد إطراح K⁺.
- الأذية الكلوية الحادة (في حالات سريرية مختارة).

## الآثار الجانبية
- **قلاء استقلابي مع نقص بوتاسيوم (hypokalaemic metabolic alkalosis)**: اضطراب في البوتاسيوم والتوازن الحمضي القاعدي.
- **نقص المغنيسيوم (hypomagnesaemia)**.
- **السمية الأذنية (ototoxicity)**: عادةً عكوسة.
- **فرط حمض البول (hyperuricaemia)**: قد يحرّض نوبة نقرس (gout).
- **تحسّس مرتبط بالسلفوناميد (sulfonamide)**: والاستثناء هو **ethacrynic acid** لأنه ليس سلفوناميداً.`,
    highYield: ["Loop = NKCC2 في thick ascending limb؛ الأقوى فعالية.", "تزيد إطراح Ca²⁺ و Mg²⁺.", "Ototoxicity و hypokalaemic metabolic alkalosis و hyperuricaemia.", "Ethacrynic acid للمريض المتحسّس من السلفا."],
    examTips: ["مريض وذمة رئوية حادة: furosemide وريدياً.", "مريض متحسّس من السلفوناميد يحتاج مدرّ عروة: ethacrynic acid.", "مريض على furosemide مع aminoglycoside: انتبه لزيادة السمية الأذنية."],
    extra: ["زيادة السمية الأذنية عند الجمع مع aminoglycosides معلومة عامة غير مذكورة في المحاضرة."],
  },

  thiazide: {
    body: `## الأدوية
hydrochlorothiazide و chlorthalidone و metolazone و indapamide.

## آلية العمل
1. تحصر **الناقل المشترك Na⁺/Cl⁻ (NCC)** في النبيب الملتف البعيد (DCT).
2. يزداد إطراح الصوديوم والماء (natriuresis و diuresis).
3. **تعزّز إعادة امتصاص الكالسيوم**، فينخفض Ca²⁺ في البول.

## الاستطبابات
- ارتفاع ضغط الدم.
- قصور القلب (للتحكّم في حجم السوائل).
- **حصيات الكلية الناتجة عن فرط كالسيوم البول (hypercalciuria)**.

## الآثار الجانبية: تذكّرها بالـ "hypo" والـ "hyper"
- **نقص الصوديوم (hyponatraemia)**.
- **نقص البوتاسيوم (hypokalaemia)**.
- **نقص المغنيسيوم (hypomagnesaemia)**.
- **فرط حمض البول (hyperuricaemia)**: قد يحرّض نوبة نقرس حادة.
- **فرط سكر الدم (hyperglycaemia)**: اضطراب تنظيم الغلوكوز.

## الفرق المهم في الكالسيوم
**مدرّات العروة تزيد كالسيوم البول، والثيازيدات تنقصه.** لهذا تُستعمل الثيازيدات لعلاج الحصيات الكلسية الناتجة عن فرط كالسيوم البول.`,
    highYield: ["Thiazide = NCC في DCT.", "Thiazide تنقص Ca²⁺ البولي، و loop تزيده.", "آثار: hyponatraemia و hypokalaemia و hypomagnesaemia و hyperuricaemia و hyperglycaemia."],
    examTips: ["مريض حصيات كلسية متكررة مع hypercalciuria: thiazide.", "مريض سكري ونقرس يأخذ hydrochlorothiazide وساء سكره ونقرسه: الأثر الجانبي للثيازيد."],
    confusions: ["Loop (يزيد Ca²⁺ البولي) مقابل thiazide (ينقصه): أكثر فرق يُسأل عنه.", "كلاهما يسبب hypokalaemia، لكن hyponatraemia أشهر مع الثيازيدات."],
    extra: ["الحيلة المعروفة لآثار الثيازيد: hyperGLUC (glycaemia, lipidaemia, uricaemia, calcaemia) هي حيلة حفظ عامة؛ المحاضرة لم تذكر ارتفاع الدهون صراحة."],
  },

  "k-sparing": {
    body: `تنقسم المدرّات الموفّرة للبوتاسيوم إلى مجموعتين بآليتين مختلفتين:

## 1. مضادات الألدوستيرون (Aldosterone antagonists, MRAs)
**Spironolactone و eplerenone** تحصر **مستقبل القشرانيات المعدنية (mineralocorticoid receptor)**، فيمنع تأثير الألدوستيرون في إعادة امتصاص Na⁺ وإطراح K⁺.
- **Spironolactone**: فرط الألدوستيرونية الأولي (primary hyperaldosteronism)؛ قصور القلب ذو الكسر المنخفض (HFrEF) وارتفاع الضغط المقاوم (resistant hypertension)؛ تشمّع الكبد مع الحبن (ascites)؛ نقص البوتاسيوم؛ الشعرانية (hirsutism) وحبّ الشباب.
- **Eplerenone**: HFrEF؛ بعد احتشاء العضلة القلبية مع خلل انقباضي في البطين الأيسر؛ ارتفاع الضغط المقاوم.

## 2. حاصرات قناة الصوديوم الظهارية (ENaC blockers)
**Amiloride و triamterene** تحصر **قنوات الصوديوم الظهارية (ENaC)** **بشكل مستقل عن الألدوستيرون**.
- **Amiloride**: منع نقص البوتاسيوم الناتج عن المدرّات؛ دواء مساعد في ارتفاع الضغط والوذمة.
- **Triamterene**: منع نقص البوتاسيوم الناتج عن الثيازيدات؛ دواء مساعد في ارتفاع الضغط والوذمة.

## الآثار الجانبية لمضادات الألدوستيرون
- **فرط البوتاسيوم (hyperkalaemia)**: راقب K⁺ ووظيفة الكلى؛ ويزداد الخطر مع **مثبّطات ACE أو حاصرات ARBs**.
- **التثدّي عند الرجال (gynaecomastia)**: بسبب تأثير مضاد للأندروجين؛ **أساساً مع spironolactone، وأقل مع eplerenone**.
- **اضطرابات الطمث**: بسبب التأثير على المستقبلات الهرمونية؛ أكثر مع spironolactone.
- اضطراب هضمي وغثيان: قد يقلّل التحمّل.
- خمول أو تشوّش: غير نوعي؛ افحص الشوارد والحالة السريرية.

## الآثار الجانبية لـ amiloride و triamterene
- **فرط البوتاسيوم (احتباس K⁺)**: راقب K⁺ خصوصاً في المرض الكلوي المزمن أو مع ACEi/ARBs.
- ارتفاع نتروجين اليوريا في الدم (BUN): قد يدل على نقص الحجم أو انخفاض وظيفة الكلى.
- ارتفاع حمض البول: قد يفاقم النقرس.
- تشنّجات في الساقين: قيّم الإماهة والشوارد.`,
    highYield: ["MRAs (spironolactone و eplerenone) تحصر مستقبل الألدوستيرون؛ ENaC blockers (amiloride و triamterene) مستقلة عن الألدوستيرون.", "الخطر الأكبر: hyperkalaemia، خصوصاً مع ACEi/ARBs أو CKD.", "Spironolactone يسبب gynaecomastia؛ eplerenone أقل بكثير."],
    examTips: ["رجل على spironolactone يشكو من تضخّم الثدي: بدّل إلى eplerenone.", "مريض على ACE inhibitor وأُضيف له spironolactone ثم ظهرت تغيرات ECG: hyperkalaemia.", "فرط ألدوستيرونية أولي: spironolactone."],
    confusions: ["Spironolactone (يحصر المستقبل، يحتاج وجود الألدوستيرون ليظهر تأثيره، له آثار هرمونية) مقابل amiloride (يحصر القناة مباشرة، بلا آثار هرمونية)."],
    clinical: ["عند الجمع بين مدر موفّر للبوتاسيوم و ACEi/ARB: افحص K⁺ والكرياتينين بانتظام."],
  },

  other: {
    body: `## مثبّطات الأنهيدراز الكربونية (Carbonic anhydrase inhibitors)
**Acetazolamide** يزيد إطراح Na⁺ والماء في البول.
الاستعمالات:
- **الزرَق مفتوح الزاوية (open-angle glaucoma)**.
- **ارتفاع الضغط داخل القحف (increased intracranial pressure)**.

## المدرّات الحلولية (Osmotic diuretics)
**Mannitol و urea**: مواد تُرشَّح ولا يُعاد امتصاصها، فتسحب الماء معها في النبيب.
الاستعمال:
- **ارتفاع الضغط داخل القحف**.`,
    highYield: ["Acetazolamide: glaucoma و raised ICP.", "Mannitol: raised ICP."],
    examTips: ["مريض إصابة رأس مع وذمة دماغية: mannitol.", "مريض زرق مفتوح الزاوية يحتاج دواء فموياً لخفض ضغط العين: acetazolamide."],
    extra: ["Acetazolamide يزيد أيضاً إطراح البيكربونات فيسبب حماضاً استقلابياً، ويستعمل أيضاً للوقاية من داء المرتفعات؛ هذه المعلومات من خارج المحاضرة.", "آلية mannitol (مادة لا يعاد امتصاصها تسحب الماء) شرح عام لأن المحاضرة ذكرت الأدوية والاستعمال فقط."],
  },
};
