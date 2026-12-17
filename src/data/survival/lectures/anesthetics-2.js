// Survival plan for "Local & Regional Anesthetics (Anesthetics II)". References only.
export default {
  minutes: 11,
  rapid: [
    { head: "Classification", refs: [["types", 0], ["classification", 0], ["classification", 2]] },
    { head: "Mechanism", refs: [["mechanism", 0], ["mechanism", 1], ["fibres", 0], ["mechanism", 2]] },
    { head: "Uses", refs: [["regional", 0], ["topical", 0]] },
    { head: "Adverse effects", refs: [["adverse", 1], ["adverse", 3]] },
    { head: "Pharmacokinetics", refs: [["pk", 1], ["pk", 4], ["pk", 8]] },
    { head: "Toxicity and overdose", refs: [["adverse", 4], ["pk", 5]] },
  ],
  compare: [["compare", 0], ["classification", 0], ["regional", 0], ["fibres", 0]],
  traps: [
    { ref: ["exam-review", 8], tag: "confusable" },
    { ref: ["exam-review", 6], tag: "confusable" },
    { ref: ["compare", 1], tag: "lookalike" },
    { ref: ["fibres", 1], tag: "mechanism" },
    { ref: ["pk", 5], tag: "contraindication" },
    { ref: ["adverse", 4], tag: "adverse" },
  ],
  recall: 12,
  mcq: [0, 1, 2, 3, 4, 5, 6, 10],
  sprintMcq: [7, 8, 9, 11, 12],
};
