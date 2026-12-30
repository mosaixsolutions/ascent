/* ==========================================================================
   CRAFT AND STRUCTURE — Framework Table 10, ≈28% of Reading and Writing,
   13–15 questions. The largest Reading and Writing domain.
   Skills: WIC words in context · TSP text structure and purpose
           · CTC cross-text connections

   Stock stems per research/STYLE.md §3.
   ========================================================================== */

const WIC_STEM = 'Which choice completes the text with the most logical and precise word or phrase?';

ITEMS.push(

/* ── WIC — words in context ──────────────────────────────────────────── */

{ id:'RW-CRF-WIC-001', sec:'RW', dom:'CRF', skill:'WIC', band:2, fmt:'MC',
  concepts:['C-WORDCONTEXT'],
  trapAns:1,
  passage:'Only three of the recovered bronze fragments had been analyzed when the team published its first reconstruction of the gear train. The authors were careful to describe their interpretation as ______, noting that further sampling could revise it substantially.',
  stem:WIC_STEM,
  choices:['provisional','definitive','elaborate','unanimous'], ans:0,
  rule:'The blank must match a constraint the surrounding sentences have already established.',
  why:'The authors emphasize a small sample and the prospect of revision, so the word must mean tentative and subject to change.',
  trap:'Choosing "definitive" states the opposite of what the sentence has already committed to by mentioning possible revision.' },

{ id:'RW-CRF-WIC-002', sec:'RW', dom:'CRF', skill:'WIC', band:2, fmt:'MC',
  concepts:['C-WORDCONTEXT'],
  trapAns:2,
  passage:'The original radiocarbon measurements were performed at a single laboratory, which left open the possibility of an undetected systematic error. An independent laboratory later repeated the analysis on new material and obtained the same date, a result that served to ______ the earlier finding.',
  stem:WIC_STEM,
  choices:['corroborate','complicate','supersede','anticipate'], ans:0,
  rule:'A word must fit the logical relationship the passage sets up, here confirmation by an independent repeat.',
  why:'A second laboratory reaching the same date supports the first result, which is what corroborate means.',
  trap:'Choosing "supersede" would mean the new result replaced the old one, but the two agreed rather than competing.' },

{ id:'RW-CRF-WIC-003', sec:'RW', dom:'CRF', skill:'WIC', band:3, fmt:'MC',
  concepts:['C-WORDCONTEXT'],
  trapAns:2,
  passage:'Water absorbs light far more rapidly than air does, and it absorbs the longer wavelengths first. Sunlight entering the ocean is therefore steadily ______ as it descends, until below roughly one thousand meters no daylight remains at all.',
  stem:WIC_STEM,
  choices:['attenuated','amplified','refracted','polarized'], ans:0,
  rule:'The precise word must name the specific process the passage describes, not a related optical effect.',
  why:'The passage describes light being absorbed until none remains, which is a progressive weakening.',
  trap:'Choosing "refracted" names a real optical effect, but refraction bends light rather than diminishing it. The passage describes loss, not bending.' },

{ id:'RW-CRF-WIC-004', sec:'RW', dom:'CRF', skill:'WIC', band:2, fmt:'MC',
  concepts:['C-WORDCONTEXT'],
  trapAns:1,
  passage:'Before any fragment was lifted from the wreck site, divers photographed it in place and recorded its position to within a few millimeters. This ______ documentation later allowed the entire debris field to be reconstructed in three dimensions.',
  stem:WIC_STEM,
  choices:['meticulous','cursory','provisional','sporadic'], ans:0,
  rule:'The blank summarizes the behavior just described, so it must match that description.',
  why:'Photographing every fragment and recording positions to the millimeter describes extreme care and precision.',
  trap:'Choosing "cursory" reverses the meaning. The preceding sentence describes painstaking work, not a quick pass.' },

{ id:'RW-CRF-WIC-005', sec:'RW', dom:'CRF', skill:'WIC', band:3, fmt:'MC',
  concepts:['C-WORDCONTEXT'],
  trapAns:3,
  passage:'Lichens grow on bare rock, on tree bark, on gravestones, and on the roofs of buildings, in climates ranging from desert to tundra. Their ______ distribution is what makes them useful as indicators of air quality, since the same species can be compared across very different environments.',
  stem:WIC_STEM,
  choices:['ubiquitous','fragile','transient','conspicuous'], ans:0,
  rule:'The word must name the property the second sentence relies on, not merely a true property.',
  why:'The comparison across very different environments depends on lichens being found nearly everywhere.',
  trap:'Choosing "conspicuous" may be true of some lichens, but being noticeable is not what allows comparison across environments. Being everywhere is.' },

{ id:'RW-CRF-WIC-006', sec:'RW', dom:'CRF', skill:'WIC', band:3, fmt:'MC',
  concepts:['C-WORDCONTEXT'],
  trapAns:1,
  passage:'For most of the twentieth century, visual identification was the standard method for lichen surveys. DNA sequencing has now begun to ______ it entirely in research settings, since visual methods cannot separate species that appear identical in the field.',
  stem:WIC_STEM,
  choices:['supplant','complement','validate','mimic'], ans:0,
  rule:'Qualifiers such as "entirely" narrow the blank to a single admissible meaning.',
  why:'The word "entirely" and the stated failure of visual methods together indicate replacement rather than partnership.',
  trap:'Choosing "complement" would mean the two methods work together, but "entirely" rules that out and the sentence says the older method cannot do the job.' },

/* ── TSP — text structure and purpose ────────────────────────────────── */

{ id:'RW-CRF-TSP-001', sec:'RW', dom:'CRF', skill:'TSP', band:2, fmt:'MC',
  concepts:['C-PURPOSE'],
  trapAns:1,
  passage:'Sea otters are often described as the smallest marine mammals, and their appeal to visitors has made them a fixture of aquarium exhibits. Their ecological role is less widely appreciated. By preying on sea urchins, otters prevent urchin populations from grazing kelp forests down to bare rock, and the kelp in turn shelters hundreds of other species.',
  stem:'Which choice best states the main purpose of the text?',
  choices:[
    'To draw attention to an ecological function of sea otters that is less familiar than their popular image',
    'To describe the physical characteristics that distinguish sea otters from other marine mammals',
    'To argue that aquarium exhibits should devote more space to kelp forest ecosystems',
    'To explain how sea urchins locate and consume the kelp forests they inhabit'], ans:0,
  rule:'A purpose answer names what the text does, using a verb, rather than restating its content.',
  why:'The text sets up a familiar image, notes that something is less appreciated, and then supplies it. Its function is to bring that overlooked role forward.',
  trap:'The choice "To describe the physical characteristics that…" describes content the passage barely touches. Purpose questions are not answered by whichever choice names the most facts.' },

{ id:'RW-CRF-TSP-002', sec:'RW', dom:'CRF', skill:'TSP', band:3, fmt:'MC',
  concepts:['C-STRUCTURE','C-PURPOSE'],
  trapAns:1,
  passage:'It was long assumed that the Antikythera mechanism was an astrolabe, a device for measuring the position of stars. The assumption was reasonable given what could be seen of its surface. Computed tomography of the interior, however, revealed a train of more than thirty interlocking gears, a complexity no astrolabe requires and none is known to possess.',
  stem:'Which choice best describes the overall structure of the text?',
  choices:[
    'A long-held assumption is presented and then undermined by later evidence',
    'A device is described in detail and then compared with several similar devices',
    'A research method is introduced and then its limitations are acknowledged',
    'A disagreement between two groups of scholars is presented and then resolved'], ans:0,
  rule:'Structure is the sequence of moves the sentences make, independent of the topic.',
  why:'The first two sentences establish a belief and explain why it was reasonable; the third introduces evidence that defeats it.',
  trap:'The choice "A research method is introduced and…" names the imaging method, but the passage never discusses that method\'s limitations — it uses the method to overturn a belief.' },

{ id:'RW-CRF-TSP-003', sec:'RW', dom:'CRF', skill:'TSP', band:3, fmt:'MC',
  concepts:['C-PURPOSE'],
  trapAns:1,
  passage:'Wetland restoration is often justified on the grounds of flood control, and the argument is a strong one: intact wetlands slow water before it reaches inhabited land. Restoration advocates increasingly emphasize a second function as well. Wetland soils hold carbon in quantities out of all proportion to the area they occupy, which places their loss on the same ledger as deforestation.',
  stem:'Which choice best states the main purpose of the underlined final sentence?',
  choices:[
    'To supply the second justification that the preceding sentence announced',
    'To question whether flood control is a sufficient reason for restoration',
    'To compare the cost of wetland restoration with the cost of reforestation',
    'To identify the regions where wetland loss has been most severe'], ans:0,
  rule:'The purpose of a single sentence is its function within the passage, judged by what would be lost without it.',
  why:'The middle sentence promises a second function, and the final sentence delivers it. Remove it and the promise goes unfulfilled.',
  trap:'The choice "To question whether flood control is…" treats the sentence as an attack on the flood-control argument, but the passage calls that argument strong and simply adds to it.' },

{ id:'RW-CRF-TSP-004', sec:'RW', dom:'CRF', skill:'TSP', band:2, fmt:'MC',
  concepts:['C-STRUCTURE'],
  trapAns:1,
  passage:'Deep-sea squid had been studied almost entirely from specimens caught in towed nets. Nets damage soft-bodied animals badly, and they reveal nothing about behavior. Moored cameras, left recording for hours at a depth of nine hundred meters, now allow the same animals to be observed intact and undisturbed in the places they actually live.',
  stem:'Which choice best describes the overall structure of the text?',
  choices:[
    'A limitation of an established method is identified and an alternative that avoids it is introduced',
    'Two competing explanations of a phenomenon are presented and one is endorsed',
    'A discovery is announced and its consequences for a field are traced',
    'A general principle is stated and then illustrated with a series of examples'], ans:0,
  rule:'Naming the move each sentence makes reveals the shape of the whole.',
  why:'The passage names the old method, states what is wrong with it, and then presents a method that does not have that flaw.',
  trap:'The choice "A discovery is announced and its…" assumes a discovery is being announced, but the passage is about methods rather than about a finding.' },

{ id:'RW-CRF-TSP-005', sec:'RW', dom:'CRF', skill:'TSP', band:3, fmt:'MC',
  concepts:['C-PURPOSE','C-STRUCTURE'],
  trapAns:2,
  passage:'Maize seedlings under attack by caterpillars release a blend of airborne compounds that attracts parasitic wasps, which then attack the caterpillars. Undamaged maize plants growing nearby begin releasing the same compounds within hours. Whether those neighbors are responding to a signal or merely eavesdropping on one remains unsettled.',
  stem:'Which choice best states the main purpose of the text?',
  choices:[
    'To describe a plant defense and then note an open question about how it spreads',
    'To argue that plants communicate deliberately with one another through chemical signals',
    'To explain the life cycle of the parasitic wasps that attack maize caterpillars',
    'To compare the defensive strategies of maize with those of other cultivated grasses'], ans:0,
  rule:'When a passage ends by naming something unresolved, that unresolved point is usually part of its purpose.',
  why:'The text lays out the defense mechanism, notes that neighbors join in, and closes by stating that the reason is not known.',
  trap:'The choice "To argue that plants communicate deliberately…" asserts deliberate communication, which the final sentence explicitly declines to settle.' },

/* ── CTC — cross-text connections ────────────────────────────────────── */

{ id:'RW-CRF-CTC-001', sec:'RW', dom:'CRF', skill:'CTC', band:3, fmt:'MC',
  concepts:['C-CROSSTEXT'],
  trapAns:1,
  passage:'Text 1: Tool use among crows follows a consistent regional pattern. Birds on one island shape hooks in a distinctive way that birds a short distance away never adopt, which suggests the technique is inherited rather than invented anew by each generation. Text 2: The regional patterns are real, but juveniles spend months watching adults handle tools before attempting them. What passes from generation to generation may be the opportunity to observe rather than the technique itself.',
  stem:'Based on the texts, how would the author of Text 2 most likely respond to the claim in Text 1 about inheritance?',
  choices:[
    'By accepting the regional pattern but proposing that learning, not heredity, transmits it',
    'By denying that crows on different islands shape their tools in different ways',
    'By arguing that the technique is invented independently by each individual bird',
    'By claiming that juvenile crows do not in fact observe adults using tools'], ans:0,
  rule:'Paired-text authors usually share the observation and differ only on its explanation.',
  why:'Text 2 opens by granting that the regional patterns are real and then offers observation rather than heredity as the mechanism.',
  trap:'The choice "By denying that crows on different…" has Text 2 denying the pattern, but its first clause explicitly accepts it. Disagreement about a cause is not disagreement about the finding.' },

{ id:'RW-CRF-CTC-002', sec:'RW', dom:'CRF', skill:'CTC', band:3, fmt:'MC',
  concepts:['C-CROSSTEXT'],
  trapAns:1,
  passage:'Text 1: Lichen surveys remain the most practical way to monitor urban air quality. The organisms are everywhere, they require no equipment, and a trained surveyor can assess a district in a day. Text 2: Lichen surveys are inexpensive, but they register only the pollutants that lichens happen to be sensitive to. A district scored as clean by lichen survey may carry high levels of contaminants the organisms simply do not respond to.',
  stem:'Based on the texts, how would the author of Text 2 most likely characterize the practicality that Text 1 emphasizes?',
  choices:[
    'As genuine but insufficient, since low cost does not guarantee that the relevant pollutants are detected',
    'As overstated, since lichen surveys require specialized equipment that Text 1 overlooks',
    'As irrelevant, since urban air quality does not need to be monitored at all',
    'As decisive, since the low cost of the method outweighs any concern about accuracy'], ans:0,
  rule:'A second author who concedes a point and then limits it is qualifying rather than rejecting.',
  why:'Text 2 grants that the surveys are inexpensive and then argues that cheapness does not address what the method fails to measure.',
  trap:'The choice "As overstated, since lichen surveys require…" contradicts Text 2, which agrees the method is cheap. The objection is about coverage, not cost.' },

{ id:'RW-CRF-CTC-003', sec:'RW', dom:'CRF', skill:'CTC', band:3, fmt:'MC',
  concepts:['C-CROSSTEXT'],
  trapAns:1,
  passage:'Text 1: The complexity of the Antikythera mechanism implies a workshop tradition. A device with thirty interlocking gears is not a first attempt, and the skill it embodies must have been developed and passed on over generations. Text 2: No comparable device survives from the ancient world, and no ancient text describes one being made. The mechanism may equally be the work of a single exceptional maker whose methods died with him.',
  stem:'Based on the texts, the author of Text 2 would most likely argue that the reasoning in Text 1 is',
  choices:[
    'not supported by surviving evidence, since no other such device or account of one exists',
    'mistaken about the number of gears the mechanism actually contains',
    'correct, since ancient workshops are well documented in surviving texts',
    'irrelevant, since the mechanism\'s purpose has not yet been determined'], ans:0,
  rule:'Identify the precise point of contention rather than assuming wholesale disagreement.',
  why:'Text 2 does not dispute the mechanism\'s complexity; it disputes the inference from complexity to a tradition, on the ground that nothing else survives.',
  trap:'The choice "mistaken about the number of gears…" invents a factual disagreement about gear count that neither text raises.' },

{ id:'RW-CRF-CTC-004', sec:'RW', dom:'CRF', skill:'CTC', band:3, fmt:'MC',
  concepts:['C-CROSSTEXT'],
  trapAns:2,
  passage:'Text 1: Restoring drained wetlands should be the priority for regional climate policy, because wetland soils store carbon at rates far above those of the forests that might be planted in their place. Text 2: Wetland soils do store carbon densely. Newly rewetted ground, however, releases methane for years before the carbon balance turns favorable, and methane traps far more heat over a short period.',
  stem:'Based on the texts, how would the author of Text 2 most likely respond to the priority proposed in Text 1?',
  choices:[
    'By noting that the benefit is delayed, since rewetted ground emits methane before it becomes a net gain',
    'By denying that wetland soils store carbon more densely than forest soils',
    'By agreeing that restoration should proceed immediately in every drained area',
    'By arguing that regional policy should disregard carbon storage entirely'], ans:0,
  rule:'A qualifying response accepts the premise and challenges the timeline or scope of the conclusion.',
  why:'Text 2 concedes the dense storage in its first sentence, then argues that the benefit arrives only after a period of methane release.',
  trap:'The choice "By agreeing that restoration should proceed…" has Text 2 agreeing outright, but the word "however" marks a limitation on the proposal rather than support for it.' },

{ id:'RW-CRF-CTC-005', sec:'RW', dom:'CRF', skill:'CTC', band:2, fmt:'MC',
  concepts:['C-CROSSTEXT'],
  trapAns:1,
  passage:'Text 1: Moored cameras have transformed the study of deep-sea squid, allowing the animals to be observed alive and undamaged in their own habitat rather than hauled to the surface in nets. Text 2: Cameras record only what swims into a narrow cone of light. Species that avoid illumination are absent from the footage entirely, which makes the resulting picture of the community incomplete.',
  stem:'Based on the texts, both authors would most likely agree that',
  choices:[
    'moored cameras provide information about deep-sea squid that nets cannot',
    'moored cameras produce a complete inventory of deep-sea species',
    'towed nets remain the preferred method for studying deep-sea animals',
    'deep-sea squid are best studied after being brought to the surface'], ans:0,
  rule:'An agreement question asks for the claim both texts support, which is often narrower than either text\'s main point.',
  why:'Text 1 praises the cameras and Text 2 criticizes their coverage, but Text 2 never denies that the footage shows something nets could not.',
  trap:'The choice "moored cameras produce a complete inventory…" is what Text 2 explicitly denies. An agreement answer must be consistent with both texts, not just with the more enthusiastic one.' }

);
