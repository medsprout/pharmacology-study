// Survival plan for "Opioid Pharmacology". References only.
export default {
  minutes: 15,
  rapid: [
    { head: "Classification", refs: [["classification", 1], ["classification", 3], ["agonism", 1]] },
    { head: "Mechanism", refs: [["mechanism", 1], ["mechanism", 6], ["agonism", 2]] },
    { head: "Uses", refs: [["uses", 0], ["pain", 2], ["oud", 12]] },
    { head: "Adverse effects", refs: [["effects", 1], ["safety", 0], ["effects", 4]] },
    { head: "Contraindications", refs: [["effects", 5], ["safety", 1]] },
    { head: "Pharmacokinetics", refs: [["renal", 1], ["renal", 0]] },
    { head: "Toxicity and overdose", refs: [["oud", 7], ["oud", 8], ["oud", 9]] },
  ],
  compare: [["compare", 0], ["agents", 0], ["oud", 4], ["oud", 9]],
  traps: [
    { ref: ["exam-review", 8], tag: "confusable" },
    { ref: ["exam-review", 6], tag: "confusable" },
    { ref: ["agents", 1], tag: "lookalike" },
    { ref: ["uses", 1], tag: "exception" },
    { ref: ["effects", 2], tag: "adverse" },
    { ref: ["oud", 10], tag: "confusable" },
    { ref: ["agonism", 5], tag: "mechanism" },
  ],
  recall: 12,
  mcq: [0, 1, 2, 3, 4, 5, 11, 12],
  sprintMcq: [6, 7, 8, 9, 10],
};
