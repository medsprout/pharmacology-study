// Survival plan for "Parkinson's Disease". References only.
export default {
  minutes: 12,
  rapid: [
    { head: "Classification", refs: [["strategy", 0], ["maob", 0], ["agonists", 0]] },
    { head: "Mechanism", refs: [["levodopa", 1], ["levodopa", 4], ["comt", 0], ["maob", 1]] },
    { head: "Uses", refs: [["strategy", 2], ["motor-complications", 3]] },
    { head: "Adverse effects", refs: [["levodopa", 8], ["agonists", 2], ["comt", 2]] },
    { head: "Interactions", refs: [["interactions", 0], ["interactions", 2]] },
    { head: "Pharmacokinetics", refs: [["levodopa", 6], ["levodopa", 11]] },
    { head: "Monitoring", refs: [["motor-complications", 0], ["safety", 0]] },
  ],
  compare: [["compare", 0], ["amantadine", 0], ["agonists", 4]],
  traps: [
    { ref: ["exam-review", 7], tag: "confusable" },
    { ref: ["exam-review", 5], tag: "confusable" },
    { ref: ["interactions", 1], tag: "contraindication" },
    { ref: ["interactions", 2], tag: "mechanism" },
    { ref: ["maob", 2], tag: "exception" },
    { ref: ["pathophysiology", 3], tag: "adverse" },
  ],
  recall: 12,
  mcq: [0, 1, 2, 3, 4, 5, 10, 13],
  sprintMcq: [6, 7, 8, 9, 11],
};
