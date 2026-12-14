// Short definitions shown when a highlighted [[term]] is hovered or tapped.
// Keys are lower-case; lookups strip anything in parentheses.
export const glossary = {
  serotonin: "5-hydroxytryptamine (5-HT): monoamine transmitter regulating mood, sleep, appetite and GI motility.",
  norepinephrine: "Noradrenaline (NE): monoamine transmitter for arousal, attention and sympathetic tone.",
  dopamine: "Catecholamine transmitter for reward, motivation and motor control (nigrostriatal, mesolimbic pathways).",
  cortisol: "Main glucocorticoid stress hormone; chronic elevation is linked with depression.",
  "serotonin transporter": "SERT: presynaptic protein that takes 5-HT back up from the synapse; the target of SSRIs.",
  tyramine: "Dietary amine in aged, fermented, cured or spoiled foods; normally broken down by gut MAO. With MAOIs it releases NE → hypertensive crisis.",
  "gaba-a receptors": "Ligand-gated Cl⁻ channels; opening hyperpolarises neurons. Target of benzodiazepines, barbiturates, Z-drugs, propofol.",
  "substantia nigra": "Midbrain nucleus whose dopaminergic neurons project to the striatum; lost in Parkinson disease.",
  nmda: "N-methyl-D-aspartate receptor: ionotropic glutamate receptor (Ca²⁺ channel with a Mg²⁺ block). Blocked by memantine, ketamine, amantadine.",
  "nociceptive pain": "Pain from actual or potential tissue damage activating nociceptors.",
  automaticity: "The intrinsic ability of specific cardiac cells to generate impulses spontaneously.",
};

export function lookupTerm(term) {
  const key = term.toLowerCase().replace(/\s*\(.*\)\s*/g, "").trim();
  return glossary[key];
}
