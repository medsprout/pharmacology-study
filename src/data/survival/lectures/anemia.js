// Survival plan for "Drugs for Anemia". References only.
export default {
  minutes: 11,
  rapid: [
    { head: "Classification", refs: [["definition", 3], ["definition", 1]] },
    { head: "Mechanism", refs: [["oral-iron", 4], ["b12", 5], ["others", 1]] },
    { head: "Uses", refs: [["oral-iron", 1], ["parenteral-iron", 0], ["folate", 2], ["b12", 3], ["others", 0]] },
    { head: "Adverse effects", refs: [["oral-iron", 2], ["parenteral-iron", 1]] },
    { head: "Pharmacokinetics", refs: [["oral-iron", 5], ["b12", 7]] },
    { head: "Toxicity and overdose", refs: [["iron-toxicity", 0], ["iron-toxicity", 1]] },
  ],
  compare: [["b12", 6], ["parenteral-iron", 1], ["iron-toxicity", 0], ["definition", 3]],
  traps: [
    { ref: ["exam-review", 7], tag: "confusable" },
    { ref: ["exam-review", 5], tag: "confusable" },
    { ref: ["b12", 1], tag: "contraindication" },
    { ref: ["parenteral-iron", 2], tag: "exception" },
    { ref: ["oral-iron", 2], tag: "adverse" },
  ],
  recall: 12,
  mcq: [0, 1, 2, 3, 4, 9, 12, 13],
  sprintMcq: [5, 6, 7, 8, 10],
};
