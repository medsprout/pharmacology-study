// Survival plan for "Antidepressant Agents".
// Every entry is a reference into the lecture itself: ["sectionId", blockIndex].
// Nothing here restates the medicine — see src/data/survival/index.js for why.
export default {
  minutes: 13,
  rapid: [
    { head: "Classification", refs: [["ssri", 3], ["snri", 0], ["tca", 9], ["atypical", 0]] },
    { head: "Mechanism", refs: [["ssri", 1], ["tca", 1], ["maoi", 1]] },
    { head: "Uses", refs: [["ssri", 4], ["snri", 2], ["tca", 3], ["choosing", 3]] },
    { head: "Adverse effects", refs: [["ssri", 9], ["tca", 5], ["tca", 8], ["snri", 4]] },
    { head: "Interactions", refs: [["ssri", 11], ["maoi", 6]] },
    { head: "Toxicity and overdose", refs: [["tca", 6], ["serotonin-syndrome", 1], ["serotonin-syndrome", 6]] },
  ],
  compare: [["compare", 0], ["atypical", 0], ["serotonin-syndrome", 8]],
  traps: [
    { ref: ["exam-review", 7], tag: "confusable" },
    { ref: ["exam-review", 5], tag: "confusable" },
    { ref: ["ssri", 5], tag: "exception" },
    { ref: ["serotonin-syndrome", 9], tag: "contraindication" },
    { ref: ["tca", 6], tag: "adverse" },
    { ref: ["compare", 1], tag: "mechanism" },
  ],
  recall: 12,
  mcq: [0, 3, 4, 9, 10, 12, 13, 14],
  sprintMcq: [1, 2, 5, 6, 16],
};
