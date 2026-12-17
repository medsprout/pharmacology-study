// Survival plan for "General Anesthetics (Anesthetics I)". References only.
export default {
  minutes: 12,
  rapid: [
    { head: "Classification", refs: [["classification", 0], ["phases", 1]] },
    { head: "Mechanism", refs: [["classification", 2], ["classification", 3], ["iv", 3]] },
    { head: "Uses", refs: [["intro", 4], ["inhaled", 0], ["iv", 0]] },
    { head: "Adverse effects", refs: [["inhaled", 13], ["iv", 1], ["stages", 0]] },
    { head: "Pharmacokinetics", refs: [["inhaled", 5], ["inhaled", 6], ["inhaled", 9], ["inhaled", 10]] },
    { head: "Toxicity and overdose", refs: [["inhaled", 12], ["inhaled", 14]] },
  ],
  compare: [["compare", 0], ["inhaled", 16], ["iv", 1], ["inhaled", 9]],
  traps: [
    { ref: ["exam-review", 8], tag: "confusable" },
    { ref: ["exam-review", 6], tag: "confusable" },
    { ref: ["inhaled", 10], tag: "mechanism" },
    { ref: ["inhaled", 12], tag: "adverse" },
    { ref: ["inhaled", 5], tag: "confusable" },
  ],
  recall: 12,
  mcq: [0, 1, 2, 3, 4, 5, 6, 7],
  sprintMcq: [8, 9, 10, 11, 12],
};
