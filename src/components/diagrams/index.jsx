import { AgonistCurves, D2Occupancy, LevodopaPathway, OpioidSynapse, SynapseReuptake } from "./neuro.jsx";
import { ActionPotential, EfClasses, IronCalculator, Nephron, Raas } from "./cardio.jsx";
import { EcgAtlas } from "./ecg.jsx";
import { AdSynapse, AnaesthesiaDepth, B12Folate, FibreBlock, GabaBarbiturate, LocalAnaesthetic } from "./more.jsx";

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
  "anaesthesia-depth": AnaesthesiaDepth,
  "fibre-block": FibreBlock,
  "local-anaesthetic": LocalAnaesthetic,
  "gaba-barbiturate": GabaBarbiturate,
  "ad-synapse": AdSynapse,
  "b12-folate": B12Folate,
};

export default function Diagram({ name }) {
  const C = REGISTRY[name];
  return C ? <C /> : null;
}
