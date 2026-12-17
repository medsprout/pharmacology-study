// Survival plan for "Anticoagulants". References only.
export default {
  minutes: 15,
  rapid: [
    { head: "Classification", refs: [["approaches", 0], ["coagulation", 6]] },
    { head: "Mechanism", refs: [["aspirin", 0], ["clopidogrel", 0], ["heparin", 1], ["warfarin", 0], ["xa-inhibitors", 1], ["dabigatran", 1], ["fibrinolytics", 1]] },
    { head: "Uses", refs: [["compare", 1], ["fibrinolytics", 5], ["antifibrinolytics", 1]] },
    { head: "Adverse effects", refs: [["heparin", 2], ["warfarin", 1], ["aspirin", 1], ["fibrinolytics", 6]] },
    { head: "Contraindications", refs: [["fibrinolytics", 7], ["doac-vs-warfarin", 3]] },
    { head: "Pharmacokinetics", refs: [["warfarin", 3], ["lmwh", 5]] },
    { head: "Monitoring", refs: [["doac-vs-warfarin", 0], ["antifibrinolytics", 3], ["heparin", 3]] },
  ],
  compare: [["compare", 0], ["compare", 1], ["doac-vs-warfarin", 0], ["platelets", 1]],
  traps: [
    { ref: ["exam-review", 9], tag: "confusable" },
    { ref: ["exam-review", 7], tag: "confusable" },
    { ref: ["lmwh", 2], tag: "mechanism" },
    { ref: ["doac-vs-warfarin", 3], tag: "contraindication" },
    { ref: ["fondaparinux", 3], tag: "exception" },
    { ref: ["clopidogrel", 2], tag: "lookalike" },
    { ref: ["fibrinolytics", 6], tag: "adverse" },
  ],
  recall: 12,
  mcq: [0, 1, 2, 3, 4, 5, 6, 7],
  sprintMcq: [8, 9, 10, 11, 12],
};
