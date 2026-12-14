import { AgonistCurves, D2Occupancy, LevodopaPathway, OpioidSynapse, SynapseReuptake } from "./neuro.jsx";
import { ActionPotential, EfClasses, IronCalculator, Nephron, Raas } from "./cardio.jsx";
import { EcgAtlas } from "./ecg.jsx";

const REGISTRY = {
  "synapse-reuptake": SynapseReuptake,
  "d2-occupancy": D2Occupancy,
  "levodopa-pathway": LevodopaPathway,
  "opioid-synapse": OpioidSynapse,
  "agonist-curves": AgonistCurves,
  "action-potential": ActionPotential,
  "ecg-atlas": EcgAtlas,
  nephron: Nephron,
  "ef-classes": EfClasses,
  raas: Raas,
  "iron-calculator": IronCalculator,
};

export default function Diagram({ name }) {
  const C = REGISTRY[name];
  return C ? <C /> : null;
}
