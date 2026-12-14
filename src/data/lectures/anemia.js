export default {
  id: "anemia",
  title: "Drugs for Anemia",
  short: "Anemia",
  category: "hematology",
  lecturer: "Assist. Prof. Dr. Kamal Al-Yassiry",
  source: "Anemia.pptx",
  slides: null,
  summary:
    "Causes of anaemia, oral and parenteral iron, acute and chronic iron toxicity, folic acid and vitamin B₁₂ deficiency, erythropoietin, hydroxyurea for sickle cell disease and pentoxifylline.",
  sections: [
    {
      id: "definition",
      title: "Anaemia: definition and causes",
      arabic: ["فقر الدم (Anaemia) يعني أن تركيز Hemoglobin أقل من الطبيعي، وبالتالي تقل قدرة الدم على نقل الأكسجين. قد ينتج من نقص تصنيع RBCs أو فقدان الدم أو زيادة تكسّرها؛ وتذكر المحاضرة أسباباً مثل نقص التغذية والنزف المزمن والعدوى والأورام والأمراض المزمنة والأدوية.","فهم السبب أهم من إعطاء الحديد لكل مريض؛ فليس كل فقر دم ناتجاً عن Iron deficiency. تقييم CBC ومؤشرات الكريات والحديد والفيتامينات والسياق السريري يحدد العلاج المناسب."],
      blocks: [
        {
          type: "p",
          text: "Anaemia is a **below-normal plasma haemoglobin concentration**. Causes:",
        },
        {
          type: "chips",
          items: ["Nutritional anaemia", "Chronic blood loss", "Infections", "Malignancy", "Chronic diseases", "Drugs"],
        },
      ],
    },
    {
      id: "oral-iron",
      title: "Iron deficiency and oral iron",
      arabic: ["نقص الحديد من أكثر أسباب فقر الدم المزمن شيوعاً. أملاح Ferrous تُمتص أفضل من Ferric، لذلك تُستخدم غالباً للعلاج الفموي. انتبه إلى الفرق بين وزن القرص وكمية Elemental iron؛ الجرعة تُحسب بالحديد العنصري وليس بوزن المركب كله.","تذكر المحاضرة أن العلاج الفموي يستطيع تصحيح فقر الدم بفاعلية مماثلة للحقن عند ملاءمته، ويستمر عادة عدة أشهر لتعويض مخازن الحديد بعد تحسن Hb. الآثار الشائعة: غثيان وانزعاج شرسوفي وإمساك أو إسهال وبراز داكن؛ البراز الأسود متوقع مع الحديد."],
      blocks: [
        {
          type: "list",
          items: [
            "Iron deficiency is the **most common cause of chronic anaemia**.",
            "Oral iron corrects anaemia **just as rapidly and completely** as parenteral iron.",
            "**Ferrous** salts are absorbed most efficiently and should be used orally.",
            "Give **200-400 mg elemental iron daily**.",
            "Continue for **3-6 months** to correct anaemia and replenish stores.",
          ],
        },
        {
          type: "table",
          headers: ["Preparation", "Tablet size", "Elemental iron / tablet", "Tablets per day"],
          rows: [
            ["Ferrous sulfate, hydrated", "325 mg", "65 mg", "3-4"],
            ["Ferrous sulfate, desiccated", "200 mg", "65 mg", "3-4"],
            ["Ferrous gluconate", "325 mg", "36 mg", "3-4"],
            ["Ferrous fumarate", "100 mg", "33 mg", "6-8"],
            ["Iron polymaltose complex", "100 mg", "≈ 100 mg", "Once daily"],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Side effects of oral iron",
          text: "Nausea, epigastric discomfort, **black stools**, abdominal cramps, constipation or diarrhoea.",
        },
      ],
    },
    {
      id: "parenteral-iron",
      title: "Parenteral iron",
      arabic: ["نلجأ إلى Parenteral iron عندما لا يتحمل المريض الحديد الفموي أو لا يمتصه، أو عندما لا يكفي العلاج الفموي في حالات معينة. الأشكال المذكورة هي Iron dextran وFerric gluconate وIron sucrose؛ تختلف في طريق الإعطاء واحتمال التحسس.","Iron dextran يمكن إعطاؤه IM أو IV لكنه يرتبط بتفاعلات تحسسية قد تصل نادراً إلى anaphylaxis؛ أما ferric gluconate وiron sucrose فهما IV وأقل ميلاً لإحداث الحساسية. معادلة حساب الاحتياج تجمع تعويض Hb مع كمية إضافية لإعادة ملء المخازن، ولا تُستخدم دون تقدير سريري ومراقبة."],
      blocks: [
        {
          type: "p",
          text: "For patients who **cannot tolerate or absorb oral iron**, and for extensive chronic anaemia not maintained by oral iron alone. Three forms: **iron dextran, sodium ferric gluconate complex, iron sucrose**.",
        },
        {
          type: "compare",
          columns: [
            {
              title: "Iron dextran",
              tone: "primary",
              items: [
                "50 mg elemental iron per mL",
                "Deep IM or IV",
                "IV avoids the local pain and tissue staining of IM",
                "Adverse: headache, light-headedness, fever, arthralgia, nausea/vomiting, back pain, flushing, urticaria, bronchospasm, rarely **anaphylaxis**",
              ],
            },
            {
              title: "Ferric gluconate & iron sucrose",
              tone: "secondary",
              items: ["**IV only**", "**Less likely to cause allergy**"],
            },
          ],
        },
        { type: "h", text: "Iron dose calculation" },
        {
          type: "formula",
          text: "Iron needed (mg) = body weight (kg) × 2.3 × (15 − patient's Hb, g/dL) + 500 or 1000 mg (for stores)",
        },
        { type: "diagram", name: "iron-calculator" },
      ],
    },
    {
      id: "iron-toxicity",
      title: "Iron toxicity",
      arabic: ["التسمم الحاد بالحديد غالباً يحدث عند ابتلاع الأطفال أقراص الحديد؛ قد يسبب أذية هضمية شديدة ثم حماضاً استقلابياً وصدمة وفشلاً عضوياً. التعامل إسعافي ويشمل إزالة الحديد غير الممتص عند الاستطباب، ودعم الوظائف الحيوية واستخدام Deferoxamine كعامل خالب للحديد في الحالات المناسبة.","أما Chronic iron overload أو Haemochromatosis فيعني تراكم الحديد تدريجياً في الأنسجة وقد يؤذي الكبد والقلب والبنكرياس. تذكر المحاضرة Intermittent phlebotomy لتقليل مخزون الحديد، ويمكن استخدام Deferoxamine كخالب في حالات مختارة."],
      blocks: [
        {
          type: "compare",
          columns: [
            {
              title: "Acute iron toxicity",
              tone: "error",
              items: [
                "Almost exclusively in **young children**: as few as **10 tablets** can be lethal",
                "Whole bowel irrigation for unabsorbed pills",
                "**Deferoxamine** (iron chelator)",
                "Supportive therapy for GI bleeding, metabolic acidosis and shock",
              ],
            },
            {
              title: "Chronic iron toxicity (overload)",
              tone: "warning",
              items: ["Known as **haemochromatosis**", "Treated by **intermittent phlebotomy**", "**Deferoxamine** is a specific iron chelator"],
            },
          ],
        },
      ],
    },
    {
      id: "folate",
      title: "Folic acid deficiency",
      arabic: ["نقص Folic acid يعيق تصنيع DNA في الخلايا سريعة الانقسام، لذلك تظهر Megaloblastic anaemia. الأسباب المذكورة تشمل زيادة الحاجة في الحمل والرضاعة، سوء الامتصاص، الكحول وبعض الأدوية المضادة للفولات مثل Methotrexate وPyrimethamine وTrimethoprim.","تعويض الفولات يعالج النقص، لكن قبل إعطائه يجب التفكير في B₁₂؛ لأن الفولات قد يصحح صورة الدم بينما تستمر الأذية العصبية الناتجة عن نقص B₁₂ دون علاج."],
      blocks: [
        {
          type: "p",
          text: "Causes **megaloblastic anaemia**. Causes of deficiency:",
        },
        {
          type: "list",
          items: [
            "Increased demand (pregnancy, lactation)",
            "Poor absorption",
            "Alcoholism",
            "Drugs: **methotrexate, pyrimethamine, trimethoprim**",
          ],
        },
        {
          type: "p",
          text: "**Dose:** usually **1 mg/day orally**; up to **5 mg/day** may be needed. Side effects: usually mild GI upset.",
        },
      ],
    },
    {
      id: "b12",
      title: "Vitamin B₁₂ (cyanocobalamin) deficiency",
      arabic: ["فيتامين B₁₂ ضروري لتكوين DNA ووظيفة الجهاز العصبي. نقصه يسبب Megaloblastic anaemia وقد يسبب أعراضاً عصبية؛ مخازنه كبيرة نسبياً لذلك قد يستغرق ظهور النقص سنوات. ارتفاع Homocysteine قد يصاحب النقص، لكن العلامة التي لا يجب تفويتها هي الاعتلال العصبي.","لا تعطِ Folic acid وحده إذا كان نقص B₁₂ محتملاً؛ فقد تتحسن الأنيميا ويُحجب التشخيص بينما تتقدم الأذية العصبية. Hydroxocobalamin يرتبط بالبروتين ويبقى أطول في الدوران من cyanocobalamin وفق المحاضرة، لذلك يُستخدم للتحميل ثم الصيانة بالحقن حسب السبب."],
      blocks: [
        {
          type: "list",
          items: [
            "Causes **megaloblastic anaemia and neurological abnormalities**.",
            "Daily requirement is only about **2 mcg**, so stores take about **5 years** to run out.",
            "Deficiency causes **homocysteine** accumulation, raising atherosclerotic cardiovascular risk and causing neurological problems.",
            "Can be given orally, nasally, IM or deep SC.",
          ],
        },
        {
          type: "callout",
          tone: "error",
          title: "Danger: folic acid alone",
          text: "Folic acid alone reverses the haematological abnormality and so **masks B₁₂ deficiency**, which can progress to severe neurological dysfunction.",
        },
        {
          type: "list",
          items: [
            "Parenteral forms: **cyanocobalamin** or **hydroxocobalamin**.",
            "**Hydroxocobalamin is preferred**: highly protein-bound, so it stays longer in the circulation.",
            "**Initial:** 100-1000 mcg IM daily or every other day for 1-2 weeks.",
            "**Maintenance:** 100-1000 mcg IM **once a month for life**.",
            "Side effects (rare): headache, nausea, vomiting, rhinitis (spray).",
          ],
        },
      ],
    },
    {
      id: "others",
      title: "Erythropoietin, sickle cell disease and pentoxifylline",
      arabic: ["Erythropoietin وDarbepoetin يحفزان نخاع العظم لإنتاج RBCs، ويُستخدمان في فقر الدم المرتبط بالفشل الكلوي؛ لا يعوضان النزف الحاد ولا يعملان كبديل فوري لنقل الدم عند الحاجة.","Hydroxyurea في Sickle cell disease يرفع Fetal haemoglobin (HbF)، فيخفف نسبة HbS ويقلل التمنجل والأزمات. يحتاج مراقبة بسبب Bone marrow suppression. Pentoxifylline يحسن مرونة RBC ويقلل لزوجة الدم، ما قد يحسن الجريان في بعض حالات أمراض الأوعية الطرفية."],
      blocks: [
        {
          type: "table",
          headers: ["Drug", "Use / mechanism", "Notes"],
          rows: [
            ["Erythropoietin, darbepoetin", "Anaemia associated with renal failure", "Not for correcting acute anaemia"],
            ["Hydroxyurea", "Sickle cell disease: increases fetal haemoglobin (HbF), diluting HbS", "Bone marrow suppression, cutaneous vasculitis"],
            ["Pentoxifylline", "Improves RBC flexibility and lowers blood viscosity → ↓ SVR, ↑ blood flow and tissue oxygenation in peripheral vascular disease", ""],
          ],
        },
      ],
    },
  ],
  keyPoints: [
    "Iron deficiency is the commonest chronic anaemia; oral ferrous salts work as well as parenteral iron.",
    "Oral iron: 200-400 mg elemental iron daily for 3-6 months; black stools are expected.",
    "Iron dextran can cause anaphylaxis; ferric gluconate and iron sucrose are IV only and less allergenic.",
    "Acute iron poisoning in children: whole bowel irrigation + deferoxamine.",
    "Never give folic acid alone in B₁₂ deficiency: it masks neurological progression.",
    "Hydroxocobalamin is preferred (protein-bound, longer-acting); maintenance monthly for life.",
    "EPO for anaemia of renal failure; hydroxyurea ↑ HbF in sickle cell disease.",
  ],
  flashcards: [
    { q: "Most common cause of chronic anaemia?", a: "Iron deficiency." },
    { q: "Daily elemental iron dose orally?", a: "200-400 mg." },
    { q: "Duration of oral iron therapy?", a: "3-6 months (to replenish stores)." },
    { q: "Which iron salt form is best absorbed?", a: "Ferrous salts." },
    { q: "Elemental iron in hydrated ferrous sulfate 325 mg?", a: "65 mg." },
    { q: "Three parenteral iron forms?", a: "Iron dextran, sodium ferric gluconate complex, iron sucrose." },
    { q: "Rare serious reaction to iron dextran?", a: "Anaphylaxis." },
    { q: "Iron deficit formula?", a: "Weight (kg) × 2.3 × (15 − Hb g/dL) + 500 or 1000 mg for stores." },
    { q: "How many tablets can kill a young child?", a: "As few as 10 iron tablets." },
    { q: "Specific iron chelator?", a: "Deferoxamine." },
    { q: "Treatment of haemochromatosis?", a: "Intermittent phlebotomy (+ deferoxamine)." },
    { q: "Drugs causing folate deficiency?", a: "Methotrexate, pyrimethamine, trimethoprim." },
    { q: "Usual folic acid dose?", a: "1 mg/day orally (up to 5 mg/day)." },
    { q: "Why can't folic acid be given alone in B₁₂ deficiency?", a: "It corrects the blood picture but masks progressive neurological damage." },
    { q: "Why is hydroxocobalamin preferred?", a: "Highly protein-bound, remains longer in circulation." },
    { q: "B₁₂ maintenance regimen?", a: "100-1000 mcg IM once monthly for life." },
    { q: "Hydroxyurea mechanism in sickle cell disease?", a: "↑ Fetal haemoglobin, diluting HbS." },
  ],
  mcqs: [
    {
      q: "Compared with parenteral iron, oral ferrous sulfate corrects iron deficiency anaemia:",
      options: ["Much more slowly", "Just as rapidly and completely", "Only partially", "Only with vitamin C"],
      answer: 1,
      explanation: "Oral iron corrects anaemia as rapidly and completely as parenteral iron.",
    },
    {
      q: "A 2-year-old swallowed 15 iron tablets. Specific chelation therapy is:",
      options: ["Dimercaprol", "Deferoxamine", "EDTA", "Penicillamine"],
      answer: 1,
      explanation: "Deferoxamine plus whole bowel irrigation and supportive care.",
    },
    {
      q: "Which parenteral iron is most associated with anaphylaxis?",
      options: ["Iron sucrose", "Ferric gluconate", "Iron dextran", "Ferrous sulfate"],
      answer: 2,
      explanation: "Iron dextran can rarely cause anaphylaxis; the others are less allergenic.",
    },
    {
      q: "A 70 kg patient with Hb 9 g/dL needs iron, adding 1000 mg for stores. Total requirement is about:",
      options: ["966 mg", "1966 mg", "2450 mg", "1450 mg"],
      answer: 1,
      explanation: "70 × 2.3 × (15 − 9) = 966 mg + 1000 mg = 1966 mg.",
    },
    {
      q: "Giving folic acid alone to a patient with B₁₂ deficiency risks:",
      options: ["Iron overload", "Masking deficiency while neurological damage progresses", "Haemolysis", "Hyperkalaemia"],
      answer: 1,
      explanation: "Folate corrects the haematology but not the neurological disease.",
    },
    {
      q: "Lifelong B₁₂ maintenance is:",
      options: ["100-1000 mcg IM monthly", "1 mg orally weekly", "5 mg folic acid daily", "Yearly injections"],
      answer: 0,
      explanation: "Maintenance is 100-1000 mcg IM once a month for life.",
    },
    {
      q: "Which drug can cause folate deficiency?",
      options: ["Methotrexate", "Metformin", "Omeprazole", "Atenolol"],
      answer: 0,
      explanation: "Methotrexate, pyrimethamine and trimethoprim.",
    },
    {
      q: "Hydroxyurea helps sickle cell disease by:",
      options: ["Chelating iron", "Increasing fetal haemoglobin", "Stimulating erythropoietin", "Reducing viscosity directly"],
      answer: 1,
      explanation: "↑ HbF dilutes HbS. Side effects: marrow suppression, cutaneous vasculitis.",
    },
    {
      q: "Erythropoietin is indicated for:",
      options: ["Acute blood loss", "Anaemia of renal failure", "Iron overload", "Sickle cell crisis"],
      answer: 1,
      explanation: "EPO is used in renal failure-associated anaemia, not acute anaemia.",
    },
  ],
};
