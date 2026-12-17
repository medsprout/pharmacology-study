// Survival plan for "Hyperlipidemia". References only.
export default {
  minutes: 12,
  rapid: [
    { head: "Classification", refs: [["overview", 3], ["summary-table", 0]] },
    { head: "Mechanism", refs: [["statins", 6], ["niacin", 2], ["fibrates", 2], ["bile-acid", 2], ["ezetimibe", 0], ["others", 3]] },
    { head: "Uses", refs: [["compare", 1], ["summary-table", 1]] },
    { head: "Adverse effects", refs: [["statins", 12], ["fibrates", 4], ["niacin", 6], ["bile-acid", 7]] },
    { head: "Interactions", refs: [["compare", 2], ["bile-acid", 8]] },
    { head: "Contraindications", refs: [["statins", 13]] },
  ],
  compare: [["compare", 0], ["summary-table", 0], ["ezetimibe", 1], ["compare", 1]],
  traps: [
    { ref: ["exam-review", 8], tag: "confusable" },
    { ref: ["exam-review", 6], tag: "confusable" },
    { ref: ["statins", 7], tag: "mechanism" },
    { ref: ["compare", 2], tag: "contraindication" },
    { ref: ["niacin", 6], tag: "adverse" },
    { ref: ["fibrates", 5], tag: "adverse" },
  ],
  recall: 12,
  mcq: [0, 1, 2, 3, 4, 5, 6, 9],
  sprintMcq: [7, 8, 10, 11, 12],
};
