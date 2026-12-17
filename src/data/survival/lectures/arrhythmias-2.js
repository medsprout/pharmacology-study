// Survival plan for "Arrhythmias: Part 2 (Antiarrhythmic Drugs)". References only.
export default {
  minutes: 15,
  rapid: [
    { head: "Classification", refs: [["classification", 0], ["classification", 2]] },
    { head: "Mechanism", refs: [["class-ia", 0], ["class-ib", 0], ["class-ic", 0], ["class-ii", 1], ["class-iii", 1], ["class-iv", 1]] },
    { head: "Uses", refs: [["rate-control", 1], ["rhythm-control", 3], ["other-agents", 0]] },
    { head: "Adverse effects", refs: [["effects-risks", 0], ["class-iii", 2], ["class-ia", 2]] },
    { head: "Contraindications", refs: [["class-ic", 2], ["comorbidities", 1], ["comorbidities", 2]] },
    { head: "Monitoring", refs: [["class-iii", 8]] },
  ],
  compare: [["compare", 0], ["compare", 1], ["classification", 0], ["rhythm-control", 3]],
  traps: [
    { ref: ["exam-review", 9], tag: "confusable" },
    { ref: ["exam-review", 7], tag: "confusable" },
    { ref: ["classification", 3], tag: "confusable" },
    { ref: ["class-ic", 2], tag: "contraindication" },
    { ref: ["class-ic", 3], tag: "exception" },
    { ref: ["class-iii", 6], tag: "mechanism" },
    { ref: ["class-ia", 6], tag: "exception" },
  ],
  recall: 12,
  mcq: [0, 1, 2, 3, 4, 16, 17, 18],
  sprintMcq: [5, 6, 7, 8, 9],
};
