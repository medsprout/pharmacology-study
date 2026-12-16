# Pharmacology content audit

Every lecture was compared, slide by slide, with its source deck (`public/slides/`, OCR'd and read
against `src/data/lectures/*.js` and the Arabic layer in `src/data/arabic/lectures/*.js`).

## How additions are marked

* Notes that restate the slides are unmarked, as before.
* Anything added beyond the slides is labelled **Beyond the slides** in the English notes
  (`src: "extra"` on a block, or `extra: true` on a whole section) and appears in the Arabic panel
  under **توضيح إضافي من خارج المحاضرة**, or in a section whose header carries the same label.
* Additions follow standard references (Katzung *Basic & Clinical Pharmacology*, Goodman & Gilman,
  Rang & Dale, Lippincott Illustrated Reviews, BNF). Nothing in the slides was removed or reworded
  to change its meaning; where a slide statement looks disputable it is flagged, not silently changed.

## Progress compatibility

Flashcards and MCQs are stored by position (`<lecture>:<index>`). New items are only appended, and
`npm run check:content` fails if a section id disappears or a card/MCQ is removed, and warns if an
existing item's wording changes. Per-option reasoning for the original MCQs lives in `mcqWhy`.

## Teaching structure added to every lecture

| Element | Where it lives |
| --- | --- |
| Basic understanding (why the topic matters, terms, physiology) | a *Foundations* section near the start |
| Classification, MOA, PK, PD | inside each drug-class section, marked where beyond the slides |
| Why adverse effects happen, interactions, contraindications | inside each drug-class section |
| Comparison tables | a *Comparing…* section or inline tables |
| Clinical cases (choose → check → per-option reasoning) | *Clinical cases and exam review* section, also gathered in the lecture's **Cases** tab |
| High-yield associations and MCQ traps | *Clinical cases and exam review* section (id `exam-review`, linked from **Analytics → Weak areas**) |
| Flashcards and MCQs | appended; new MCQs explain every option |

---

## Diuretics (14 slides)

**Coverage of the slides:** complete. Classification (s3), loop MOA/indications/AEs (s5–7), thiazide
MOA/indications/AEs (s8–10), K⁺-sparing MOA/indications/AEs (s11–13) and other diuretics (s14) were
all present and accurate.

**Gaps found**

* Slide figures show K⁺ recycling and the lumen-positive voltage (s5), TRPV5 and enhanced Ca²⁺
  reabsorption (s8), and aldosterone-regulated proteins (s11), but the notes never explained them, so
  "loop ↑ Ca²⁺ / thiazide ↓ Ca²⁺" had to be memorised rather than understood.
* Adverse effects listed without a reason: hypokalaemic alkalosis, ototoxicity, hyperuricaemia,
  hyponatraemia, hyperglycaemia.
* No nephron physiology (share of Na⁺ reabsorbed per segment) to explain relative efficacy.
* No pharmacokinetics (bioavailability, onset, secretion into the lumen, GFR limits, CYP3A4 for
  eplerenone), no interactions (aminoglycosides, digoxin, lithium, NSAIDs, ACEi/ARB), no
  contraindications.
* Acetazolamide and mannitol: mechanism, acid–base effect and safety absent.
* No clinical cases; MCQ explanations did not address wrong options.

**Changes:** new *Foundations* section; mechanism-of-adverse-effect, PK and interaction blocks in
each class; class comparison matrix; 4 interactive cases; high-yield table and MCQ traps;
11 flashcards and 7 MCQs added; per-option reasoning for the 8 original MCQs; Arabic for all new
material.

## Heart failure (19 slides)

**Coverage of the slides:** complete and accurate (BP/CO determinants s3, mechanism s4, diagnosis s5,
classification s6–8, goals s9, GDMT s10, ACEi/ARB s11, NPS/ARNI s12–13, β-blockers s14, MRA s15,
SGLT2i s16, inotropes/CCBs s17, digoxin s18–19). EF cut-offs checked against the slide image
(HFrEF ≤ 40%).

**Gaps found**

* **Objective 3 names vasodilators, but no slide covers them.** Added a *Vasodilators* section
  (nitrates, hydralazine, hydralazine + isosorbide dinitrate), marked beyond the slides.
* No adverse effects or contraindications for ACEi/ARB/ARNI (cough and angioedema via bradykinin,
  hyperkalaemia, creatinine rise, bilateral renal artery stenosis, pregnancy). The Arabic layer
  mentioned bradykinin; the English notes did not.
* Why sacubitril needs an ARB, why it must never meet an ACEi, BNP vs NT-proBNP monitoring.
* The β-blocker paradox (negative inotrope that improves survival) unexplained; carvedilol's α₁
  block; when not to start.
* SGLT2 inhibitor safety (genital infection, euglycaemic DKA); their role in HFmrEF/HFpEF.
* Digoxin pharmacokinetics behind its toxicity (narrow TI, renal excretion, long t½, large Vd,
  P-gp interactions); Frank–Starling basis for preload/afterload reduction.

**Changes:** Frank–Starling foundations; RAAS-blocker pharmacology and adverse-effect table; ARNI
mechanism notes; β-blocker paradox; MRA/SGLT2i safety table; vasodilator section; inotrope and
drugs-that-worsen-HF notes; digoxin PK; drug comparison table; 4 interactive cases; high-yield
table and traps; 12 flashcards, 6 MCQs, per-option reasoning for the 10 original MCQs; Arabic.

## Arrhythmias Part 1 (28 slides)

**Coverage of the slides:** complete and accurate: conduction system (s3), ventricular and pacemaker
action potentials (s4–5), mechanisms (s6–11), AP vs ECG and refractory periods (s12–13),
classification (s14) and the 14 rhythm slides (s15–28, in the interactive rhythm atlas).

**Gaps found**

* **Objective 4 ("relate selected drugs, mechanisms, indications and side effects") has no matching
  slide.** Drugs appear only as side notes (nodal blockers, avoid nodal blockers in pre-excited AF,
  anticoagulate AF, theophylline/salbutamol). Added a marked section linking the Vaughan Williams
  classes to the AP phases taught, with uses and signature toxicities; adenosine, amiodarone, AF
  management and pre-excited AF explained.
* The EAD/DAD slides were not connected to their clinical drug causes (torsades from QT-prolonging
  drugs; DADs in digoxin toxicity) or to the role of K⁺/Mg²⁺.
* No cases; original MCQs had no per-option reasoning.

**Not changed:** the lecture is titled *Part 1*; the added drug section is a bridge and is labelled as
going beyond the slides, so it does not stand in for a Part 2 lecture.

**Changes:** arrhythmogenic-drug table; antiarrhythmic section; 4 cases; high-yield table and traps;
12 flashcards, 7 MCQs, per-option reasoning for the 10 original MCQs; Arabic.

## Drugs for anaemia (no slide images)

**Source:** the lecture lists `Anemia.pptx` as its source, but the file was never added to the
repository (no slide images, nothing in git history), so a slide-by-slide comparison was **not
possible**. The existing notes were checked against Katzung and the BNF instead; every statement
was consistent (elemental iron per salt, iron-deficit formula, deferoxamine, B₁₂ regimens, folate
masking, EPO, hydroxyurea). Two points are kept as written but worth confirming with the lecturer:
the oral dose of **200–400 mg elemental iron daily** (Katzung's figure; many current guidelines use
lower or alternate-day dosing, now mentioned as an option beyond the slides) and pentoxifylline
"↓ SVR".

**Gaps found:** no anaemia classification by MCV; no iron absorption physiology (DMT1, ferroportin,
hepcidin) to explain ferrous salts, empty-stomach dosing and interactions; no interactions
(tetracyclines, quinolones, levothyroxine, PPIs); no response monitoring; no course of acute iron
poisoning, deferoxamine PK, oral chelators; no B₁₂/folate biochemistry explaining why folate masks
B₁₂ deficiency (methyl-folate trap vs methylmalonyl-CoA mutase), no MMA/homocysteine distinction;
no EPO adverse effects or iron prerequisite; no hydroxyurea mechanism.

**Changes:** all of the above as marked additions; 4 cases; high-yield table and traps;
12 flashcards, 6 MCQs, per-option reasoning for the 9 original MCQs; Arabic.


## Antidepressants (23 slides)

**Source check:** every slide compared with the notes. Mood neurobiology (s3), SSRI mechanism,
drugs, uses, onset and adverse effects (s4–6; s6 is an image listing nausea, anxiety, drowsiness,
insomnia, sexual dysfunction, drug interactions), SNRIs with the per-drug adverse-effect table,
TCAs, MAOIs, atypical agents, the treatment-choice algorithm (optimise, switch, augment, combine)
and serotonin syndrome (Hunter criteria, management) all match.

**Source inconsistencies kept, not changed:** the SSRI slides jump from heading C to E (there is
no D), and the SNRI slides name levomilnacipran in one place and milnacipran in another. Both are
flagged in the Arabic review notes rather than silently corrected.

**Gaps found**

* The slides say benefit takes 2–12 weeks but not why (autoreceptor desensitisation, adaptation).
* No pharmacokinetics: fluoxetine's long half-life (washout before MAOIs, little discontinuation),
  paroxetine's discontinuation syndrome, CYP2D6/CYP1A2 inhibition and its consequences
  (tamoxifen, codeine, theophylline, clozapine), citalopram QT.
* "Drug interactions" and "sexual dysfunction" listed without mechanism; no hyponatraemia,
  bleeding, suicidality warning, or mania switch.
* TCAs: adverse effects not mapped to the receptors blocked; drug names (clomipramine for OCD,
  secondary amines) and why bicarbonate works were thin; contraindications missing.
* MAOIs: tyramine reaction mentioned but not explained (gut MAO-A, indirect sympathomimetic,
  phentolamine); MAO-A vs MAO-B, moclobemide, washout periods missing.
* Serotonin syndrome was not distinguished from NMS, anticholinergic toxicity and malignant
  hyperthermia, which is a classic exam confusion.
* No cross-class comparison, no cases, original MCQs had no per-option reasoning.

**Changes:** all of the above as marked additions; toxidrome comparison table; class comparison
section; 4 cases; high-yield table and traps; 12 flashcards, 7 MCQs, per-option reasoning for the
10 original MCQs; Arabic for every addition.

## Antipsychotics (22 slides)

**Source check:** every slide compared with the notes. Symptoms, classification, FGA/SGA
mechanisms, D₂ occupancy (s7), actions, uses, adverse effects and EPS timeline, adherence,
cautions, maintenance, TRS pathway and NMS matched.

**Slide content that was missing from the notes (restored, unmarked):**

* Slide 2: the **four dopamine pathways** and what each does in schizophrenia or as a drug effect.
* Slide 18: clozapine's receptor profile (strong 5-HT₂A, weak D₂; D₁/D₃/D₄/D₅, M₁–₃, H₁,
  5-HT₁A, α₁).
* Slide 19: clozapine's adverse effects (agranulocytosis with WBC monitoring, bone marrow
  suppression, seizures, orthostatic hypotension, weight gain, constipation, urinary retention,
  dry mouth, sedation). The Arabic layer previously said the lecture did not name them; corrected.
* Slide 21: the NMS clinical vignette, now an interactive case.

**Possible source error, flagged not changed:** slide 18 calls clozapine a 5-HT₁A *antagonist*;
standard references describe it as a partial *agonist* (consistent with slide 8). A source note
asks students to confirm with the lecturer.

**Gaps found:** no receptor-to-side-effect mapping; potency vs side effects not explained; no
treatment for each EPS or mechanism of TD (and the anticholinergic trap); no PK or LAI
pharmacology; no aripiprazole partial agonism; no QT or metabolic monitoring; no clozapine
myocarditis, hypersalivation or smoking/CYP1A2 interaction; no NMS mechanism, risk factors or CK;
no drug-by-drug comparison; no cases; original MCQs had no per-option reasoning.

**Changes:** all of the above (marked where beyond the slides); drug comparison section; 5 cases;
high-yield table and traps; 12 flashcards, 7 MCQs, per-option reasoning for the 9 original MCQs;
Arabic for every addition.

## Anxiolytic and hypnotic drugs II (33 slides)

**Source check:** every slide compared with the notes, including the figures (s3 bridging graph,
s6 buspirone vs alprazolam bars, s10 barbiturate durations of 1–2 days and 3–8 h, s21 Z-drug onset
and duration, s31–32 advantage/disadvantage charts). Everything matched; the bridging strategy
on slide 3 is now drawn as a flow.

**Gaps found**

* The lecture is part II and assumes the benzodiazepine lecture, so the GABA-A receptor and the
  frequency-vs-duration contrast that explains barbiturate lethality were never set out here.
  Added a marked foundations section that also covers sleep architecture and insomnia types.
* Facts given without the reason: porphyria (ALA synthase induction), lethality (no ceiling,
  GABA-mimetic action), CYP induction (named interacting drugs), tolerance narrowing the safety
  margin, buspirone's slow onset and lack of cross-tolerance, Z-drugs' lack of anticonvulsant
  action (α₁ selectivity), ramelteon's lack of dependence.
* Missing practical pharmacology: flumazenil reversal of Z-drugs but not barbiturates; urinary
  alkalinisation in phenobarbital overdose; fluvoxamine–ramelteon contraindication; suvorexant
  contraindicated in narcolepsy; complex-sleep-behaviour warning; hypnotics in the elderly.
* No drug-to-problem comparison, no cases; original MCQs had no per-option reasoning.

**Changes:** all of the above as marked additions; comparison section; 5 cases; high-yield table
and traps; 10 flashcards, 6 MCQs, per-option reasoning for the 9 original MCQs; Arabic.

## Parkinson's disease (26 slides)

**Source check:** every slide compared with the notes, including the image slides (s3 symptoms,
s9 levodopa/carbidopa pathway, s16 MAO-B mechanism). The notes covered every slide point.

**Gaps found**

* Pathophysiology stopped at "↓ striatal dopamine": no direct/indirect pathway or dopamine–ACh
  balance, so it was not clear why antimuscarinics help tremor but not bradykinesia, or why
  amantadine helps dyskinesia.
* Levodopa: no PK reason for wearing-off and peak-dose dyskinesia (short half-life, lost nigral
  buffering); protein interaction not explained (amino-acid transporter); nausea mechanism and
  the safe antiemetic (domperidone) missing; classic cautions (glaucoma, melanoma) missing.
* Interactions stated without mechanism (MAOI hypertensive crisis, pyridoxine as decarboxylase
  cofactor); no antipsychotic choice for PD psychosis.
* MAO-B: amphetamine metabolites of selegiline, pethidine/tramadol/antidepressant interactions,
  why no tyramine diet. COMT: 3-O-methyldopa mechanism, entacapone vs opicapone dosing.
* Agonists: the slides forbid ergot agonists first-line but did not say why (fibrosis); agonist
  withdrawal syndrome; apomorphine with domperidone, not ondansetron.
* Safety: parkinsonism–hyperpyrexia syndrome, nil-by-mouth management.
* No class comparison, no cases; original MCQs had no per-option reasoning.

**Changes:** all of the above as marked additions; comparison section; 4 cases; high-yield table
and traps; 12 flashcards, 6 MCQs, per-option reasoning for the 9 original MCQs; Arabic.

## Alzheimer's disease and multiple sclerosis (25 slides)

**Source check:** every slide compared with the notes, including both "Clinical quick check"
cases (s14, s24), which were already present and are kept in their original reveal form. The
notes covered every slide.

**Source gap:** slide 2 lists a learning objective to "summarise current ALS therapies and their
limitations", but no slide covers ALS. Added a short, clearly marked ALS section (riluzole,
edaravone, tofersen, limitations) so the objective can be met; check with the lecturer whether
ALS is examined.

**Gaps found**

* AChE inhibitors: adverse effects and cardiac precautions given without the peripheral
  cholinergic mechanism; rivastigmine's "no CYP" not explained (carbamate cleared by
  cholinesterases); no succinylcholine interaction; respiratory and peptic ulcer cautions missing.
* Memantine: why it spares normal signalling (fast, low-affinity block like Mg²⁺) not explained;
  renal excretion (behind the slide's "review renal function") not stated.
* Anti-amyloid: mechanism of ARIA and size of benefit missing.
* MS: no explanation of heat sensitivity (Uhthoff), no pseudo-relapse; DMT adverse effects listed
  without mechanism or the monitoring that follows from them (first-dose ECG, JCV, cholestyramine
  washout, HBV screening, alemtuzumab autoimmunity); glatiramer and cladribine had no adverse
  effects; symptomatic drugs named without mechanisms.
* No comparison tables; original cases were reveal-only; original MCQs had no per-option reasoning.

**Changes:** all of the above as marked additions; ALS section; comparison section (AD drugs and
DMT efficacy groups); 4 interactive cases; high-yield table and traps; 12 flashcards, 7 MCQs,
per-option reasoning for the 9 original MCQs; Arabic.

## Opioid pharmacology (33 slides)

**Source check:** every slide compared with the notes. All points matched except slide 15, a
photograph of two locally marketed cough syrups (Pulmocodin, Tussiram) that the notes did not
mention; it is now described in the clinical-uses section without claiming their exact contents.

**Gaps found**

* Pain: no analgesic ladder or adjuvant concept.
* Mechanism: dorsal horn action given, but not the PAG/RVM descending-inhibition pathway; effects
  (miosis, respiratory depression, nausea, cough, constipation, biliary and urinary effects) not
  linked to receptor sites; selective tolerance not explained.
* Cautions that follow from the effects (head injury, asthma, biliary colic, hypothyroidism,
  pregnancy and neonatal abstinence, truncal rigidity) missing.
* Safety: laxative co-prescription and peripheral antagonists; CYP3A4/2D6 and MAOI interactions
  not named; oral bioavailability and opioid switching not covered.
* Agents: fentanyl patch kinetics and heat, methadone half-life and rifampicin interaction,
  tramadol's CYP2D6 metabolite, pethidine's antimuscarinic action, codeine deaths in children.
* Agonism: potency vs efficacy, mixed agonist–antagonists, high-dose naloxone for buprenorphine,
  and the reason naloxone is in sublingual buprenorphine.
* OUD: mechanism of withdrawal (locus coeruleus rebound), clonidine/lofexidine, toxicity vs
  withdrawal table, naloxone duration and re-sedation.
* No drug comparison, no cases; original MCQs had no per-option reasoning.

**Changes:** all of the above as marked additions; comparison section; 5 cases; high-yield table
and traps; 12 flashcards, 7 MCQs, per-option reasoning for the 10 original MCQs; Arabic.

## Anaesthetics I: general anaesthesia (24 slides)

**Source check:** every slide compared with the notes, including the figures.

**Slide content missing from the notes (restored, unmarked):** slide 15's bar chart of MAC values
(isoflurane 1.2%, sevoflurane 2%, desflurane 6%, nitrous oxide 105%), with a matching Arabic list.

**Gaps found**

* Inhaled PK: the slide 14 figure names the blood/gas partition coefficient but the notes did not
  explain why low solubility gives fast induction, the difference between potency (lipid
  solubility) and speed (blood solubility), the counter-intuitive effect of cardiac output, or the
  factors that change MAC.
* No profile of the individual inhaled agents (why sevoflurane suits mask induction, desflurane's
  irritancy, halothane's catecholamine sensitisation and hepatitis mechanism, nitrous oxide's
  gas-space expansion, diffusion hypoxia and B₁₂ effect).
* Malignant hyperthermia: RYR1, rising end-tidal CO₂ as the earliest sign, full management and
  safe agents.
* IV agents: mechanisms were not given per drug; reasons for choice (propofol antiemetic,
  thiopental and porphyria, etomidate 11β-hydroxylase inhibition, ketamine catecholamine release
  and bronchodilation, midazolam CYP3A4) and context-sensitive half-time missing.
* No induction-agent comparison, no cases; original MCQs had no per-option reasoning.

**Changes:** all of the above as marked additions; comparison section; 5 cases; high-yield table
and traps; 12 flashcards, 7 MCQs, per-option reasoning for the 9 original MCQs; Arabic.

## Anaesthetics II: local and regional anaesthesia (13 slides)

**Source check:** every slide compared with the notes, including the fibre table (s7), the
three-step mechanism figure (s8) and the pH figure (s9). The notes covered every slide point.

**Gaps found**

* Regional: no explanation of dose differences, segmental epidural block, or why spinal
  anaesthesia causes hypotension and bradycardia; baricity not mentioned.
* Mechanism: no use-dependent block (and its link to lidocaine as a class IB antiarrhythmic); no
  pKa/onset, protein binding/duration, lipid solubility/potency rules; why small fibres block first
  not explained; order of block and recovery missing.
* PK: PABA and ester allergy, pseudocholinesterase deficiency, hepatic dependence of amides,
  maximum doses, cocaine's vasoconstriction mechanism, prilocaine's o-toluidine metabolite.
* Adverse effects: the systemic toxicity sequence and its treatment (lipid emulsion), why
  bupivacaine is cardiotoxic, methaemoglobinaemia and methylene blue, features and treatment of
  post-dural puncture headache, epidural haematoma with anticoagulants.
* No drug comparison, no cases; original MCQs had no per-option reasoning.

**Changes:** all of the above as marked additions; comparison section with the amide/ester
spelling clue; 5 cases; high-yield table and traps; 12 flashcards, 6 MCQs, per-option reasoning for
the 8 original MCQs; Arabic.

---

# Lectures added from the supplied PDFs

Three lectures were added from `hyperlipidema.pdf`, `anticoagulants .pdf` and `arrhythmia 2.pdf`.
Each PDF was rendered page by page (2880 px) and read both as images and as OCR text; every
examinable point on every slide is in the notes, kept in the lecturer's wording, classifications
and drug lists. Slide images were generated at the same three widths as the other lectures.
Everything not on a slide is marked "Beyond the slides" (block `src: "extra"` or section
`extra: true`), and each place where a slide is unclear, internally inconsistent or differs from
standard references has a **Source note** in the English notes and a `review` item in the Arabic.

## Hyperlipidaemia (18 slides, 4:3)

**Lecturer:** Assist. Prof. Dr. Kamal Al-Yassiry. **Sections:** overview (s4), statins (s5–9),
niacin (s10–11), fibrates (s12–13), bile-acid sequestrants (s14–15), ezetimibe (s16), other agents
(s17), summary table (s18), plus a marked comparison section and an exam-review section with 5 cases.
**Study items:** 10 key points, 28 flashcards, 16 MCQs, all with per-option reasoning; Arabic for all
10 sections.

**Could not be taken from the slides (flagged, added as marked extras or left out):**

* Slides 1–3 are college title and vision pages with no pharmacology; slide 3 has the typo
  "Dharmacology".
* The deck lists **no adverse effects for niacin**; flushing (and aspirin pre-treatment),
  hepatotoxicity, hyperglycaemia and hyperuricaemia were added from standard references and marked.
* **Omega-3 fatty acids are only named** on slide 17, with no mechanism or use; the extra note is marked.
* Ezetimibe's molecular target (NPC1L1) and the bile-acid resin drug-absorption interactions are
  not on the slides; added as marked extras.

## Antiplatelets, anticoagulants and fibrinolytics (16 slides)

**Lecturer:** Dr. Reyadh Al-Rashidi. **Sections:** the four approaches (s2), platelet activation (s3),
aspirin (s4), clopidogrel (s5), coagulation cascade (s6), heparin (s7), LMWH (s8), fondaparinux (s9),
warfarin (s10), factor Xa inhibitors (s11), dabigatran (s12), DOACs vs warfarin (s13), fibrinolytics
(s14–15), antifibrinolytics (s16), plus a marked comparison and an exam-review section with 6 cases.
**Study items:** 12 key points, 36 flashcards, 20 MCQs with per-option reasoning; Arabic for all 16
sections.

**Source flags (slide wording kept, difference noted beside it):**

* **Slide 6:** antithrombin III activity is "↑ by heparin (especially LMWH)". References describe
  UFH as accelerating inhibition of both IIa and Xa, with LMWH acting mainly on Xa; the intended
  meaning should be confirmed with the lecturer.
* **Slide 8:** protamine is said to have "minimal effect on anti-Xa" next to "reverses ~60%".
  References give full neutralisation of anti-IIa and about 60% of anti-Xa activity; the exam point
  (reversal of LMWH is **partial**) is unaffected.
* **Slide 11:** andexanet alfa is listed for edoxaban as well; its licence covers apixaban and
  rivaroxaban, and use with edoxaban is off-label in most countries.

## Arrhythmias Part 2: antiarrhythmic drugs (19 slides)

**Lecturer:** Dr. Reyadh Al-Rashidi (subtitle "Mechanisms, clinical selection and safety").
**Sections:** objectives (s2), Vaughan Williams classification (s3), rate control (s4), rhythm
control (s5), class IA quinidine and disopyramide (s6–7), class IB lidocaine and mexiletine
(s8–9), class IC flecainide and propafenone (s10–11), class II (s12), class III amiodarone,
dronedarone and sotalol (s13–15), class IV (s16), other agents: atropine, magnesium sulfate,
adenosine, digoxin (s17), key effects and risks (s18), and the full co-existing-conditions table
with its key points (s19), plus a marked comparison and an exam-review section with 6 cases.
**Study items:** 12 key points, 40 flashcards, 20 MCQs with per-option reasoning; Arabic for all
15 sections. Part 1's drug bridge section now points to this lecture.

**Source flags:**

* **Slide 13:** the box "Slows AV node conduction and reduces heart rate" is a patch pasted over an
  underlying box; the visible text is used. The slide calls amiodarone's β-blocking effect
  "nonselective"; most references describe a non-competitive α- and β-blocking effect.
* **Slide 14:** a patch covers part of the dronedarone key-point text; the visible wording
  ("Less thyroid toxicity than amiodarone; rare serious hepatic and pulmonary toxicity can still
  occur") is used, and anything hidden under the patch could not be recovered.
* **Slide 18 vs slides 8–9:** slide 18 lists lidocaine and mexiletine among drugs that slow
  conduction, while slides 8–9 say class IB has minimal effect on conduction velocity at
  therapeutic doses. Both statements are kept with a note (IB slows conduction mainly in
  depolarised, ischaemic tissue).
* **Slide 19:** adds procainamide to class IA although slide 3 does not list it; the typos
  "necesary" and "Hyportension" are corrected in the notes.
* Class II and class IV slides give only the drugs, the mechanism and two adverse effects; the
  uses, cautions and the reason the nodes depend on Ca²⁺ are marked extras. Practical details
  (adenosine bolus technique and interactions, magnesium dose, amiodarone monitoring and
  interactions, the CAST trial, the dronedarone outcome trials) are also marked extras.
