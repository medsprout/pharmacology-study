// Survival plan for "Arrhythmias: Part 1". References only.
export default {
  minutes: 12,
  rapid: [
    { head: "Classification", refs: [["classification", 0], ["conduction", 0]] },
    { head: "Mechanism", refs: [["ap", 1], ["pacemaker", 2], ["mechanisms", 0], ["mechanisms", 2], ["mechanisms", 4]] },
    { head: "Uses", refs: [["drugs", 2], ["drugs", 9]] },
    { head: "Adverse effects", refs: [["mechanisms", 7], ["drugs", 5]] },
    { head: "Contraindications", refs: [["drugs", 7]] },
    { head: "Monitoring", refs: [["refractory-ecg", 1], ["refractory-ecg", 0]] },
  ],
  compare: [["drugs", 2], ["mechanisms", 2], ["mechanisms", 0], ["classification", 0]],
  traps: [
    { ref: ["exam-review", 7], tag: "confusable" },
    { ref: ["exam-review", 5], tag: "confusable" },
    { ref: ["mechanisms", 8], tag: "mechanism" },
    { ref: ["drugs", 7], tag: "contraindication" },
    { ref: ["drugs", 10], tag: "mechanism" },
    { ref: ["drugs", 5], tag: "exception" },
  ],
  recall: 12,
  mcq: [0, 1, 2, 5, 11, 12, 15, 16],
  sprintMcq: [3, 4, 6, 7, 8],
};
