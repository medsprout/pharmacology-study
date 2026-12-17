// Survival plan for "Antipsychotic Drugs". References only — see src/data/survival/index.js.
export default {
  minutes: 13,
  rapid: [
    { head: "Classification", refs: [["classification", 0], ["classification", 5]] },
    { head: "Mechanism", refs: [["schizophrenia", 4], ["classification", 2], ["classification", 7]] },
    { head: "Uses", refs: [["uses", 0], ["role", 1]] },
    { head: "Adverse effects", refs: [["adverse", 0], ["adverse", 2], ["adverse", 4], ["clozapine", 6]] },
    { head: "Contraindications", refs: [["adherence", 3]] },
    { head: "Toxicity and overdose", refs: [["nms", 0], ["nms", 1]] },
  ],
  compare: [["compare", 0], ["classification", 0], ["schizophrenia", 2]],
  traps: [
    { ref: ["exam-review", 7], tag: "confusable" },
    { ref: ["exam-review", 5], tag: "confusable" },
    { ref: ["classification", 8], tag: "confusable" },
    { ref: ["nms", 1], tag: "adverse" },
    { ref: ["clozapine", 1], tag: "exception" },
    { ref: ["schizophrenia", 5], tag: "mechanism" },
  ],
  recall: 12,
  mcq: [0, 1, 2, 3, 4, 5, 10, 12],
  sprintMcq: [6, 7, 8, 9, 11],
};
