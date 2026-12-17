// Survival plan for "Anxiolytic and Hypnotic Drugs II". References only.
export default {
  minutes: 12,
  rapid: [
    { head: "Classification", refs: [["basics", 1], ["z-drugs", 0]] },
    { head: "Mechanism", refs: [["barbiturates", 3], ["buspirone", 0], ["melatonin", 0], ["others", 5]] },
    { head: "Uses", refs: [["antidepressants-anxiety", 0], ["barbiturates", 10]] },
    { head: "Adverse effects", refs: [["barbiturates", 14], ["z-drugs", 1]] },
    { head: "Pharmacokinetics", refs: [["barbiturates", 5], ["z-drugs", 4]] },
    { head: "Toxicity and overdose", refs: [["barbiturates", 15], ["basics", 2]] },
  ],
  compare: [["compare", 0], ["z-drugs", 0], ["basics", 1], ["comparison", 3]],
  traps: [
    { ref: ["exam-review", 8], tag: "confusable" },
    { ref: ["exam-review", 6], tag: "confusable" },
    { ref: ["basics", 2], tag: "mechanism" },
    { ref: ["barbiturates", 17], tag: "exception" },
    { ref: ["barbiturates", 15], tag: "adverse" },
    { ref: ["others", 6], tag: "contraindication" },
  ],
  recall: 12,
  mcq: [0, 1, 2, 3, 5, 10, 13, 14],
  sprintMcq: [4, 6, 7, 8, 9],
};
