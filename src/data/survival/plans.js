// One survival plan per lecture, keyed by lecture id, in course order. A lecture without a
// plan simply has no Survival Mode yet: the UI says so rather than generating one.
import antidepressants from "./lectures/antidepressants.js";
import antipsychotics from "./lectures/antipsychotics.js";
import anxiolytics from "./lectures/anxiolytics.js";
import parkinsons from "./lectures/parkinsons.js";
import alzheimersMs from "./lectures/alzheimers-ms.js";
import opioids from "./lectures/opioids.js";
import anesthetics1 from "./lectures/anesthetics-1.js";
import anesthetics2 from "./lectures/anesthetics-2.js";
import diuretics from "./lectures/diuretics.js";
import heartFailure from "./lectures/heart-failure.js";
import arrhythmias from "./lectures/arrhythmias.js";
import arrhythmias2 from "./lectures/arrhythmias-2.js";
import hyperlipidemia from "./lectures/hyperlipidemia.js";
import anemia from "./lectures/anemia.js";
import anticoagulants from "./lectures/anticoagulants.js";

const plans = {
  antidepressants,
  antipsychotics,
  anxiolytics,
  parkinsons,
  "alzheimers-ms": alzheimersMs,
  opioids,
  "anesthetics-1": anesthetics1,
  "anesthetics-2": anesthetics2,
  diuretics,
  "heart-failure": heartFailure,
  arrhythmias,
  "arrhythmias-2": arrhythmias2,
  hyperlipidemia,
  anemia,
  anticoagulants,
};

export default Object.fromEntries(Object.entries(plans).map(([id, p]) => [id, { id, ...p }]));
