// Survival plan for "Alzheimer's Disease & Multiple Sclerosis". References only.
export default {
  minutes: 14,
  rapid: [
    { head: "Classification", refs: [["ad-targets", 0], ["ms-treatment", 1]] },
    { head: "Mechanism", refs: [["ache", 0], ["memantine", 0], ["anti-amyloid", 0], ["ms-definition", 1]] },
    { head: "Uses", refs: [["memantine", 3], ["anti-amyloid", 2], ["ms-treatment", 0]] },
    { head: "Adverse effects", refs: [["ache", 3], ["ms-treatment", 4], ["anti-amyloid", 4]] },
    { head: "Pharmacokinetics", refs: [["ache", 1]] },
    { head: "Monitoring", refs: [["ms-treatment", 7], ["anti-amyloid", 5]] },
  ],
  compare: [["compare", 1], ["compare", 3], ["ache", 1], ["ad-pathology", 1]],
  traps: [
    { ref: ["exam-review", 7], tag: "confusable" },
    { ref: ["exam-review", 5], tag: "confusable" },
    { ref: ["ad-pathology", 2], tag: "confusable" },
    { ref: ["memantine", 1], tag: "exception" },
    { ref: ["ms-treatment", 2], tag: "mechanism" },
    { ref: ["ms-definition", 5], tag: "adverse" },
  ],
  recall: 12,
  mcq: [0, 1, 2, 3, 4, 5, 9, 11],
  sprintMcq: [6, 7, 8, 10, 12],
};
