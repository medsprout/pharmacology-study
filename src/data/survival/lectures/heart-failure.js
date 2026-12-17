// Survival plan for "Heart Failure". References only.
export default {
  minutes: 15,
  rapid: [
    { head: "Classification", refs: [["classification", 2], ["classification", 0], ["gdmt", 1]] },
    { head: "Mechanism", refs: [["mechanism", 0], ["raas", 2], ["arni", 1], ["beta-blockers", 0], ["digoxin", 0]] },
    { head: "Uses", refs: [["goals", 0], ["digoxin", 2], ["mra-sglt2", 1]] },
    { head: "Adverse effects", refs: [["raas", 6], ["digoxin", 4], ["mra-sglt2", 2]] },
    { head: "Contraindications", refs: [["raas", 7], ["inotropes", 2]] },
    { head: "Pharmacokinetics", refs: [["digoxin", 8]] },
    { head: "Monitoring", refs: [["digoxin", 5], ["digoxin", 6], ["diagnosis", 2]] },
  ],
  compare: [["compare", 0], ["mra-sglt2", 0], ["arni", 2], ["classification", 6]],
  traps: [
    { ref: ["exam-review", 7], tag: "confusable" },
    { ref: ["exam-review", 5], tag: "confusable" },
    { ref: ["compare", 1], tag: "confusable" },
    { ref: ["inotropes", 2], tag: "contraindication" },
    { ref: ["raas", 7], tag: "contraindication" },
    { ref: ["arni", 4], tag: "exception" },
    { ref: ["beta-blockers", 3], tag: "mechanism" },
    { ref: ["classification", 4], tag: "exception" },
  ],
  recall: 12,
  mcq: [0, 1, 2, 5, 10, 12, 14, 15],
  sprintMcq: [3, 4, 6, 7, 8],
};
