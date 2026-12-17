// Survival plan for "Diuretics". References only.
export default {
  minutes: 13,
  rapid: [
    { head: "Classification", refs: [["outcomes", 2], ["basics", 1]] },
    { head: "Mechanism", refs: [["loop", 1], ["thiazide", 1], ["k-sparing", 0], ["other", 0], ["basics", 3]] },
    { head: "Uses", refs: [["loop", 3], ["thiazide", 3]] },
    { head: "Adverse effects", refs: [["loop", 5], ["thiazide", 5], ["k-sparing", 2], ["k-sparing", 4]] },
    { head: "Contraindications", refs: [["k-sparing", 8]] },
    { head: "Interactions", refs: [["loop", 12]] },
    { head: "Pharmacokinetics", refs: [["loop", 8], ["thiazide", 9]] },
  ],
  compare: [["compare", 0], ["k-sparing", 0], ["other", 0], ["basics", 1]],
  traps: [
    { ref: ["exam-review", 7], tag: "confusable" },
    { ref: ["exam-review", 5], tag: "confusable" },
    { ref: ["thiazide", 6], tag: "confusable" },
    { ref: ["loop", 9], tag: "mechanism" },
    { ref: ["basics", 2], tag: "mechanism" },
    { ref: ["k-sparing", 8], tag: "contraindication" },
    { ref: ["compare", 1], tag: "exception" },
  ],
  recall: 12,
  mcq: [0, 1, 3, 4, 8, 10, 11, 14],
  sprintMcq: [2, 5, 6, 7, 9],
};
