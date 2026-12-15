export default {
  id: "anesthetics-2",
  title: "Local & Regional Anesthetics (Anesthetics II)",
  short: "Local Anesthetics",
  category: "anesthesia",
  lecturer: "Ph. Murtadha Abdulameer",
  source: "Al-Ameed-Anesthetics II.pdf",
  slides: { prefix: "anesthetics-2", count: 13 },
  summary:
    "Types of anaesthesia, spinal versus epidural, topical anaesthesia, ester and amide classification, nerve fibre sensitivity, sodium-channel mechanism, pH and vasoconstrictors, individual agents and toxicity.",
  sections: [
    {
      id: "types",
      title: "Types of anaesthesia",
      slide: 2,
      blocks: [
        {
          type: "table",
          headers: ["Type", "Description"],
          rows: [
            ["General", "Whole body including the brain; IV or inhaled; complete loss of consciousness"],
            ["Regional", "A larger region of the body: peripheral nerve block, or spinal and epidural anaesthesia"],
            ["Topical (surface)", "e.g. skin or cornea"],
          ],
        },
      ],
    },
    {
      id: "regional",
      title: "Spinal vs epidural anaesthesia",
      slide: 3,
      blocks: [
        {
          type: "table",
          headers: ["", "Spinal", "Epidural"],
          rows: [
            ["Used for", "Surgery of the lower abdomen, pelvis and lower limbs", "Single injection or catheter for intermittent boluses or continuous infusion"],
            ["Location", "Subarachnoid (intrathecal) space containing CSF, below the end of the spinal cord, usually L3-L4 or L4-L5", "Epidural space: outside the dura mater, inside the vertebral canal"],
            ["Onset / duration", "Rapid", "Slower onset; adjustable and potentially longer duration"],
          ],
        },
      ],
    },
    {
      id: "topical",
      title: "Topical and infiltration anaesthesia",
      slide: 5,
      blocks: [
        {
          type: "list",
          items: [
            "Local anaesthetics infiltrate tissues and diffuse across neural sheaths and membranes, interfering with depolarisation.",
            "**Onset:** very rapid at the superficial fascia-dermis interface; slower for larger nerve trunks such as digital nerves (**4-10 min for lidocaine**).",
            "**Duration of lidocaine:** 30-120 minutes.",
          ],
        },
      ],
    },
    {
      id: "classification",
      title: "Classification: esters vs amides",
      slide: 6,
      blocks: [
        {
          type: "table",
          headers: ["", "Esters", "Amides"],
          rows: [
            ["Link", "Ester link", "Amide link"],
            ["Prototype", "Procaine", "Lidocaine"],
            ["Metabolism", "Plasma esterases", "Liver"],
            ["Duration", "Short", "Long"],
            ["Members", "Cocaine, tetracaine, benzocaine", "Mepivacaine, bupivacaine, ropivacaine"],
          ],
        },
        { type: "h", text: "Individual agents" },
        {
          type: "table",
          headers: ["Class", "Drug", "Notes"],
          rows: [
            ["Ester", "Cocaine", "Rarely used"],
            ["Ester", "Procaine", "First synthetic agent; no longer used"],
            ["Ester", "Benzocaine", "Surface anaesthesia only"],
            ["Ester", "Tetracaine", "Long duration; limited use"],
            ["Amide", "Lidocaine (lignocaine)", "Widely used; also IV for ventricular arrhythmia"],
            ["Amide", "Bupivacaine", "Long duration; widely used in obstetrics; **most cardiotoxic** amide"],
            ["Amide", "Ropivacaine", "Isomer of bupivacaine; less cardiotoxic"],
            ["Amide", "Prilocaine", "Widely used, but **not for obstetric analgesia**: risk of neonatal methaemoglobinaemia"],
            ["Amide", "Articaine", "Widely used in dentistry; contains **both amide and ester bonds**"],
          ],
        },
      ],
    },
    {
      id: "fibres",
      title: "Nerve fibres and sensitivity",
      slide: 7,
      blocks: [
        {
          type: "table",
          headers: ["Fibre", "Diameter", "Myelination", "Main function", "Sensitivity to LAs"],
          rows: [
            ["Aα", "Very large", "Myelinated", "Motor function", "Relatively low"],
            ["Aβ", "Large", "Myelinated", "Touch, pressure", "Intermediate"],
            ["Aδ", "Small", "Myelinated", "Fast pain, temperature", "High"],
            ["C", "Very small", "Unmyelinated", "Slow pain", "High"],
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Clinical consequence",
          text: "Small pain and temperature fibres are blocked first; motor function is blocked last.",
        },
        { type: "diagram", name: "fibre-block" },
      ],
    },
    {
      id: "mechanism",
      title: "Mechanism of local anaesthesia",
      slide: 8,
      blocks: [
        {
          type: "p",
          text: "Local anaesthetics **block voltage-dependent Na⁺ channels**, reducing Na⁺ influx, preventing depolarisation and blocking action potential conduction.",
        },
        {
          type: "flow",
          title: "Three steps",
          steps: [
            "Crossing: the lipid-soluble, non-ionised (uncharged) form crosses the membrane faster",
            "Transformation: inside the cell it becomes the active ionised (charged) form",
            "Binding: the ionised form binds the inner vestibule of the Na⁺ channel",
          ],
        },
      ],
    },
    {
      id: "pk",
      title: "Pharmacokinetics: pH and vasoconstrictors",
      slide: 9,
      blocks: [
        {
          type: "p",
          text: "Lipid-soluble anaesthetics are usually **more potent and longer acting**. Most local anaesthetics are **weak bases**.",
        },
        {
          type: "table",
          headers: ["Tissue", "Effect on the anaesthetic"],
          rows: [
            ["Normal tissue (pH 7.4)", "Standard absorption and penetration"],
            ["Inflamed tissue (pH 6.4)", "Low pH favours the charged (ionised) form, which cannot cross membranes: **less effective**"],
            ["Bicarbonate added (pH 8.4)", "NaHCO₃ keeps the drug non-ionised: more lipid-soluble, better penetration"],
          ],
        },
        { type: "h", text: "Administration and vasoconstrictors" },
        {
          type: "list",
          items: [
            "Given topically, by SC infiltration, or into the spinal or epidural spaces.",
            "Most LAs are **vasodilators (except cocaine)**, so a vasoconstrictor such as **epinephrine** may be added to:",
          ],
        },
        {
          type: "list",
          ordered: true,
          items: ["Reduce local blood flow and systemic absorption.", "Decrease systemic toxicity.", "Prolong the duration of action."],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Caution",
          text: "Use vasoconstrictor-containing LAs cautiously in areas with **end arteries** (fingers, toes): risk of ischaemia and necrosis.",
        },
        { type: "diagram", name: "local-anaesthetic" },
      ],
    },
    {
      id: "adverse",
      title: "Adverse effects",
      slide: 12,
      blocks: [
        {
          type: "p",
          text: "Usually due to **overdose** or **inadvertent intravascular injection**.",
        },
        {
          type: "table",
          headers: ["System", "Effects"],
          rows: [
            ["CNS (often first)", "Dizziness, restlessness, tremor, visual disturbances"],
            ["Cardiovascular", "Severe hypotension (vasodilation, cardiac depression), bradycardia or tachycardia, conduction blocks, ventricular arrhythmias, asystole, cardiac arrest"],
            ["Spinal anaesthesia", "Headache from CSF leakage (most common), spinal cord injury, infection (septic meningitis)"],
          ],
        },
      ],
    },
  ],
  keyPoints: [
    "Spinal: subarachnoid at L3-L4/L4-L5, fast. Epidural: outside dura, slower, adjustable, longer.",
    "Esters: plasma esterases, short (procaine). Amides: liver, long (lidocaine).",
    "Small fibres (Aδ, C) are most sensitive; motor Aα least.",
    "LAs block Na⁺ channels from inside in their ionised form; the non-ionised form crosses membranes.",
    "Inflamed (acidic) tissue reduces efficacy; bicarbonate improves penetration.",
    "Epinephrine reduces absorption and toxicity and prolongs action; avoid in end-artery areas.",
    "Bupivacaine is the most cardiotoxic amide; prilocaine risks neonatal methaemoglobinaemia.",
  ],
  flashcards: [
    { q: "Spinal anaesthesia injection site?", a: "Subarachnoid (intrathecal) space with CSF, usually L3-L4 or L4-L5." },
    { q: "Epidural vs spinal onset and duration?", a: "Epidural: slower onset, adjustable, potentially longer duration." },
    { q: "Lidocaine onset for digital nerve block and duration?", a: "Onset 4-10 min; duration 30-120 min." },
    { q: "Ester vs amide metabolism?", a: "Esters: plasma esterases. Amides: liver." },
    { q: "Prototype ester and amide?", a: "Procaine (ester), lidocaine (amide)." },
    { q: "Most cardiotoxic amide LA?", a: "Bupivacaine." },
    { q: "Why avoid prilocaine in obstetrics?", a: "Risk of neonatal methaemoglobinaemia." },
    { q: "LA with both ester and amide bonds?", a: "Articaine (dentistry)." },
    { q: "Which fibres are most sensitive to LAs?", a: "Aδ (fast pain, temperature) and C (slow pain)." },
    { q: "Mechanism of LAs?", a: "Block voltage-gated Na⁺ channels (ionised form binds inner vestibule)." },
    { q: "Why are LAs less effective in infected tissue?", a: "Acidic pH increases the ionised form, which cannot cross membranes." },
    { q: "Why add epinephrine?", a: "↓ Systemic absorption, ↓ toxicity, ↑ duration." },
    { q: "LA that is not a vasodilator?", a: "Cocaine." },
    { q: "Most common complication of spinal anaesthesia?", a: "Headache from CSF leakage." },
    { q: "Earliest signs of LA toxicity?", a: "CNS: dizziness, restlessness, tremor, visual disturbances." },
  ],
  mcqs: [
    {
      q: "Local anaesthetics act by blocking:",
      options: ["Voltage-gated K⁺ channels", "Voltage-gated Na⁺ channels", "L-type Ca²⁺ channels", "GABA-A receptors"],
      answer: 1,
      explanation: "They block voltage-dependent Na⁺ channels from the inside.",
    },
    {
      q: "A dental abscess is hard to anaesthetise because:",
      options: ["Vasoconstriction", "Acidic tissue increases the ionised form", "Esterases are increased", "Fibres are larger"],
      answer: 1,
      explanation: "Low pH favours the charged form, which cannot cross membranes.",
    },
    {
      q: "Which fibre is blocked last?",
      options: ["C", "Aδ", "Aβ", "Aα"],
      answer: 3,
      explanation: "Aα motor fibres have relatively low sensitivity.",
    },
    {
      q: "Which local anaesthetic is the most cardiotoxic amide?",
      options: ["Lidocaine", "Ropivacaine", "Bupivacaine", "Prilocaine"],
      answer: 2,
      explanation: "Bupivacaine; ropivacaine is its less cardiotoxic isomer.",
    },
    {
      q: "Epinephrine with lidocaine should be used cautiously in a:",
      options: ["Scalp laceration", "Digital block of a finger", "Abdominal wall", "Thigh"],
      answer: 1,
      explanation: "End-artery areas risk ischaemia and necrosis.",
    },
    {
      q: "Esters are metabolised mainly by:",
      options: ["Liver CYP450", "Plasma esterases", "Kidney", "Lung"],
      answer: 1,
      explanation: "Esters are hydrolysed by plasma esterases; amides in the liver.",
    },
    {
      q: "The most common complication of spinal anaesthesia is:",
      options: ["Septic meningitis", "Headache from CSF leak", "Spinal cord injury", "Malignant hyperthermia"],
      answer: 1,
      explanation: "Post-dural puncture headache from CSF leakage is most common.",
    },
    {
      q: "Which LA should be avoided for obstetric analgesia?",
      options: ["Bupivacaine", "Prilocaine", "Ropivacaine", "Lidocaine"],
      answer: 1,
      explanation: "Prilocaine risks neonatal methaemoglobinaemia.",
    },
  ],
};
