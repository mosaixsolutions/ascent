/* ==========================================================================
   INFORMATION AND IDEAS — Framework Table 10, ≈26% of Reading and Writing,
   12–14 questions.
   Skills: CID central ideas and details · CET command of evidence, textual
           · CEQ command of evidence, quantitative · INF inferences

   Quantitative items use a table stimulus, which the framework permits for
   Reading and Writing (§2.3.11).
   ========================================================================== */

ITEMS.push(

/* ── CID — central ideas and details ─────────────────────────────────── */

{ id:'RW-INF-CID-001', sec:'RW', dom:'INF', skill:'CID', band:2, fmt:'MC',
  concepts:['C-MAINIDEA'],
  trapAns:1,
  passage:'Kelp forests grow along roughly a quarter of the world\'s coastlines and shelter hundreds of species. They are also among the fastest-growing organisms on Earth, adding as much as half a meter a day under good conditions. That growth is what allows a forest flattened by a storm to return within a single season, a recovery rate no coral reef can match.',
  stem:'Which choice best states the main idea of the text?',
  choices:[
    'Rapid growth allows kelp forests to recover from damage far faster than reefs do',
    'Kelp forests are found along about a quarter of the world\'s coastlines',
    'Coral reefs shelter fewer species than kelp forests do',
    'Storms are the principal threat facing kelp forests worldwide'], ans:0,
  rule:'The main idea must be supported by every sentence, not by the most striking one.',
  why:'Each sentence builds toward the closing point: kelp grows quickly, and that speed is what makes its recovery exceptional.',
  trap:'The coastline figure is accurate and appears in the text, but it is one detail from one sentence rather than what the passage as a whole asserts.' },

{ id:'RW-INF-CID-002', sec:'RW', dom:'INF', skill:'CID', band:2, fmt:'MC',
  concepts:['C-MAINIDEA'],
  trapAns:1,
  passage:'When a wetland is drained, the carbon its soil has held for centuries begins to oxidize and escape to the atmosphere. Rewetting the ground halts that loss. It does not, however, immediately reverse it: waterlogged soil produces methane, and for several years a restored wetland releases more warming potential than it absorbs.',
  stem:'According to the text, what happens in the years immediately following the rewetting of a drained wetland?',
  choices:[
    'It releases more warming potential than it absorbs',
    'Its stored carbon oxidizes at an accelerating rate',
    'It absorbs carbon faster than an undisturbed wetland',
    'It produces neither methane nor carbon dioxide'], ans:0,
  rule:'A detail question is answered by a specific clause, which should be locatable in the text.',
  why:'The final clause states directly that for several years a restored wetland releases more warming potential than it absorbs.',
  trap:'Oxidation is what happens when a wetland is drained, not after it is rewetted. The text says rewetting halts that loss.' },

{ id:'RW-INF-CID-003', sec:'RW', dom:'INF', skill:'CID', band:3, fmt:'MC',
  concepts:['C-MAINIDEA'],
  trapAns:2,
  passage:'For a century the Antikythera mechanism was studied as an object: its dimensions recorded, its inscriptions transcribed, its fragments catalogued. Recent work has treated it instead as a machine, asking what its gear ratios were designed to compute. That shift has produced more new knowledge in two decades than the preceding hundred years of description managed.',
  stem:'Which choice best states the main idea of the text?',
  choices:[
    'A change in how the mechanism was studied proved more productive than a century of description',
    'The inscriptions on the mechanism have now been fully transcribed and catalogued',
    'The gear ratios of the mechanism were designed to compute astronomical positions',
    'Early researchers were careless in their measurements of the mechanism'], ans:0,
  rule:'When a text contrasts two approaches and judges one better, that judgment is usually the main idea.',
  why:'The passage sets description against functional analysis and closes by stating which produced more knowledge.',
  trap:'The choice "The gear ratios of the mechanism…" names something the passage gestures at but never states, and it captures only the new approach rather than the comparison the text is making.' },

{ id:'RW-INF-CID-004', sec:'RW', dom:'INF', skill:'CID', band:3, fmt:'MC',
  concepts:['C-MAINIDEA'],
  trapAns:1,
  passage:'Crows on one island shape hooked tools with a consistent leftward curve; crows on an island forty kilometers away make the same tool with the curve reversed. Neither population adopts the other\'s form, even where their ranges overlap at the edges. The difference is not explained by the plants available, which are the same in both places.',
  stem:'Which choice best states the main idea of the text?',
  choices:[
    'Two crow populations maintain distinct tool designs that available materials do not account for',
    'Crows on one island make hooked tools with a leftward curve',
    'The ranges of the two crow populations overlap at their edges',
    'Hooked tools are the most common form of tool used by crows'], ans:0,
  rule:'A main idea accounts for the whole passage, including any sentence that rules out an explanation.',
  why:'The passage establishes the difference, notes that it persists on contact, and closes by eliminating the obvious material explanation.',
  trap:'The choice "Crows on one island make hooked…" is one half of the contrast. A main idea has to accommodate both populations and the ruled-out explanation.' },

/* ── CET — command of evidence, textual ──────────────────────────────── */

{ id:'RW-INF-CET-001', sec:'RW', dom:'INF', skill:'CET', band:3, fmt:'MC',
  concepts:['C-EVIDENCE'],
  trapAns:1,
  passage:'Maize seedlings damaged by caterpillars release airborne compounds, and undamaged plants growing nearby begin releasing the same compounds within hours. A research team hypothesizes that the neighboring plants are responding to the airborne compounds themselves rather than to any signal passing through the soil.',
  stem:'Which finding, if true, would most directly support the team\'s hypothesis?',
  choices:[
    'Neighboring plants whose roots are isolated from the damaged plant still begin releasing the compounds',
    'Damaged maize seedlings release the compounds within hours of being attacked by caterpillars',
    'Parasitic wasps are attracted to the compounds released by damaged maize seedlings',
    'Maize plants grown in isolation release no airborne compounds of any kind'], ans:0,
  rule:'Support must bear on the specific proposition in dispute, not on the surrounding facts.',
  why:'The hypothesis is about the route of transmission. Isolating the roots removes the soil pathway, so a response that survives isolation points to the airborne route.',
  trap:'The choice "Damaged maize seedlings release the compounds…" restates a fact already given in the passage. Something already established cannot be new support for a hypothesis about transmission.' },

{ id:'RW-INF-CET-002', sec:'RW', dom:'INF', skill:'CET', band:3, fmt:'MC',
  concepts:['C-EVIDENCE'],
  trapAns:1,
  passage:'Sea otters were hunted almost to extinction along the Pacific coast by 1900. Where they have since returned, kelp forests have expanded. A researcher argues that the recovery of kelp is caused by otter predation on sea urchins rather than by the warming or cooling of coastal water over the same period.',
  stem:'Which finding, if true, would most directly support the researcher\'s argument?',
  choices:[
    'Kelp expanded only in areas where otters returned, including areas whose water temperature did not change',
    'Sea otters were hunted for their fur along the Pacific coast throughout the nineteenth century',
    'Kelp forests provide shelter for hundreds of species of fish and invertebrates',
    'Sea urchins are capable of grazing a kelp forest down to bare rock within months'], ans:0,
  rule:'To support one explanation over a rival, the evidence must separate them.',
  why:'The argument pits predation against temperature. A pattern that tracks otter return while temperature is held constant separates the two explanations.',
  trap:'The choice "Sea urchins are capable of grazing…" explains how urchins damage kelp but does nothing to rule out temperature, which is the rival the argument must defeat.' },

{ id:'RW-INF-CET-003', sec:'RW', dom:'INF', skill:'CET', band:3, fmt:'MC',
  concepts:['C-EVIDENCE'],
  trapAns:1,
  passage:'Lichen surveys are used to monitor urban air quality on the assumption that lichen diversity falls as pollution rises. A group of ecologists questions whether the method detects the pollutants that matter most for human health, many of which are gases that lichens tolerate well.',
  stem:'Which finding, if true, would most directly support the ecologists\' concern?',
  choices:[
    'Districts scored as clean by lichen survey were found to have high concentrations of nitrogen dioxide',
    'Lichen diversity is lower in city centers than in surrounding rural areas',
    'Lichens absorb water and minerals directly from the air rather than through roots',
    'Trained surveyors can assess lichen diversity across a district in a single day'], ans:0,
  rule:'Evidence for a concern must demonstrate the specific failure the concern names.',
  why:'The concern is that the method misses health-relevant pollutants. A district passing the lichen test while carrying high nitrogen dioxide demonstrates exactly that gap.',
  trap:'The choice "Lichen diversity is lower in city…" confirms that lichens respond to pollution generally, which supports the method rather than the concern about what it misses.' },

{ id:'RW-INF-CET-004', sec:'RW', dom:'INF', skill:'CET', band:2, fmt:'MC',
  concepts:['C-EVIDENCE'],
  trapAns:1,
  passage:'Deep-sea squid appear in moored camera footage almost exclusively during the final twenty minutes of each six-hour recording. One team proposes that the animals are drawn in gradually by the scent of the bait rather than by the camera\'s light.',
  stem:'Which finding, if true, would most directly weaken the team\'s proposal?',
  choices:[
    'Recordings made with the light on but no bait attracted squid on the same schedule',
    'Squid have well-developed chemical senses that operate over long distances',
    'The bait used in the recordings was a species squid are known to consume',
    'Six hours is the maximum recording time the camera batteries allow'], ans:0,
  rule:'A weakening finding must contradict the proposal as stated, not merely complicate the setting.',
  why:'If squid arrive on the same schedule with no bait present, scent cannot be what draws them, which undercuts the proposal directly.',
  trap:'The choice "Squid have well-developed chemical senses that…" supports the proposal rather than weakening it, by making the scent explanation more plausible.' },

/* ── CEQ — command of evidence, quantitative ─────────────────────────── */

{ id:'RW-INF-CEQ-001', stimulus:true, sec:'RW', dom:'INF', skill:'CEQ', band:2, fmt:'MC',
  concepts:['C-QUANTEVIDENCE'],
  trapAns:1,
  passage:'A survey recorded lichen species counts at four sites in and around a city, along with the distance of each site from the city center. Researchers concluded that lichen diversity increases with distance from the center.',
  stem:'Which choice most effectively uses data from the table to support the researchers\' conclusion?',
  choices:[
    'Diversity rose from 12 species at 1 kilometer to 61 species at 20 kilometers',
    'The site at 20 kilometers recorded 61 species, the highest count in the survey',
    'The site at 1 kilometer from the center recorded only 12 species',
    'Four sites in total were included in the survey'], ans:0,
  viz:{ kind:'table', head:['distance (km)','species counted'],
        rows:[['1','12'],['5','27'],['12','44'],['20','61']],
        caption:'Species counts recorded at four sites' },
  rule:'A supporting choice must both report the data accurately and demonstrate the stated relationship.',
  why:'The conclusion is about a trend, so support requires at least two points showing the direction of change. Only the choice "Diversity rose from 12 species at…" supplies both ends.',
  trap:'The choice "The site at 20 kilometers recorded…" is accurate but cites a single site. One value cannot establish that diversity increases with distance.' },

{ id:'RW-INF-CEQ-002', stimulus:true, sec:'RW', dom:'INF', skill:'CEQ', band:3, fmt:'MC',
  concepts:['C-QUANTEVIDENCE'],
  trapAns:1,
  passage:'A restoration team recorded the number of bird species using a wetland in each year after rewetting began. The team claims that the recovery of bird diversity was slowest in the first two years and then accelerated.',
  stem:'Which choice most effectively uses data from the table to support the team\'s claim?',
  choices:[
    'Diversity rose by 5 species between years 1 and 3 but by 22 species between years 3 and 7',
    'Diversity rose steadily from 9 species in year 1 to 36 species in year 7',
    'The wetland supported 36 bird species by the seventh year after rewetting',
    'Bird diversity increased in every year the team recorded'], ans:0,
  viz:{ kind:'table', head:['year','bird species'],
        rows:[['1','9'],['3','14'],['5','25'],['7','36']],
        caption:'Bird species recorded after rewetting began' },
  rule:'A claim about a changing rate requires comparing intervals, not endpoints.',
  why:'The claim concerns acceleration, so the support must contrast an early interval with a later one. Five species over two years against twenty-two over four does exactly that.',
  trap:'The choice "Diversity rose steadily from 9 species…" describes steady growth, which contradicts the claim of acceleration even though the endpoints it cites are correct.' },

{ id:'RW-INF-CEQ-003', stimulus:true, sec:'RW', dom:'INF', skill:'CEQ', band:3, fmt:'MC',
  concepts:['C-QUANTEVIDENCE'],
  trapAns:1,
  passage:'Researchers compared how long two insulating strategies maintained body temperature in cold water. They concluded that trapped-air insulation outperforms blubber at short exposures but loses that advantage as exposure lengthens.',
  stem:'Which choice most effectively uses data from the table to support the researchers\' conclusion?',
  choices:[
    'Trapped air held 96 percent at 10 minutes against blubber\'s 88, but only 61 percent at 90 minutes against blubber\'s 79',
    'Trapped air held 96 percent of body temperature at 10 minutes, compared with 88 percent for blubber',
    'Blubber held 79 percent of body temperature after 90 minutes of exposure',
    'Both strategies retained less body temperature as exposure time increased'], ans:0,
  viz:{ kind:'table', head:['exposure','trapped air','blubber'],
        rows:[['10 min','96%','88%'],['30 min','84%','85%'],['90 min','61%','79%']],
        caption:'Percent of body temperature maintained' },
  rule:'A conclusion with two parts requires evidence addressing both parts.',
  why:'The conclusion claims an early advantage and a later reversal, so the support must show both the lead at 10 minutes and the deficit at 90.',
  trap:'The choice "Trapped air held 96 percent of…" shows only the early advantage. It supports half the conclusion and leaves the reversal unevidenced.' },

{ id:'RW-INF-CEQ-004', stimulus:true, sec:'RW', dom:'INF', skill:'CEQ', band:2, fmt:'MC',
  concepts:['C-QUANTEVIDENCE'],
  trapAns:1,
  passage:'A team catalogued lichen species in Iceland using two methods at the same twelve sites. They argue that visual identification substantially undercounts species that DNA sequencing detects.',
  stem:'Which choice most effectively uses data from the table to support the team\'s argument?',
  choices:[
    'Visual identification recorded 350 species where sequencing recorded 412 at the same sites',
    'DNA sequencing recorded 412 species across the twelve sites surveyed',
    'Visual identification has been the standard method for lichen surveys',
    'Both methods were applied at all twelve of the sites in the survey'], ans:0,
  viz:{ kind:'table', head:['method','species recorded'],
        rows:[['visual identification','350'],['DNA sequencing','412']],
        caption:'Species recorded by each method at the same twelve sites' },
  rule:'An argument that one method undercounts requires both counts to be cited.',
  why:'Undercounting is a comparison, so the support must give the figure from each method to show the shortfall.',
  trap:'The choice "DNA sequencing recorded 412 species across…" reports only the sequencing total. Without the visual figure there is no shortfall to see.' },

/* ── INF — inferences ────────────────────────────────────────────────── */

{ id:'RW-INF-INF-001', sec:'RW', dom:'INF', skill:'INF', band:2, fmt:'MC',
  concepts:['C-INFERENCE'],
  trapAns:1,
  passage:'Sea otters keep warm not with blubber but with a layer of air trapped in their fur, and maintaining that layer costs energy: an otter grooms for hours each day. Blubber, once grown, requires no such upkeep. It follows that an otter deprived of grooming time would ______',
  stem:'Which choice most logically completes the text?',
  choices:[
    'lose insulation that a blubber-insulated animal would retain',
    'grow a layer of blubber to compensate for the loss',
    'require less food than an animal insulated by blubber',
    'be unaffected, since fur insulates whether groomed or not'], ans:0,
  rule:'The completion must follow from the contrast the passage has established.',
  why:'The passage contrasts insulation that needs upkeep with insulation that does not. Removing the upkeep therefore costs the otter what the blubber animal keeps regardless.',
  trap:'The choice "grow a layer of blubber to…" adds biology the passage never supplies. Nothing in the text suggests otters can grow blubber.' },

{ id:'RW-INF-INF-002', sec:'RW', dom:'INF', skill:'INF', band:3, fmt:'MC',
  concepts:['C-INFERENCE'],
  trapAns:1,
  passage:'Radiocarbon dating measures the decay of carbon-14, which is replenished in living tissue and begins to diminish only at death. After about fifty thousand years so little remains that the measurement cannot be distinguished from background. This means that for an object older than that limit, the method can establish ______',
  stem:'Which choice most logically completes the text?',
  choices:[
    'only that the object exceeds the limit, not how far beyond it the object lies',
    'a precise age, provided a large enough sample is available for testing',
    'that the object contains no carbon-14 and therefore was never living',
    'an age that is systematically too young by about fifty thousand years'], ans:0,
  rule:'An inference must respect exactly what the passage says the method can and cannot distinguish.',
  why:'Beyond the limit the signal is indistinguishable from background, so every such object reads the same. The method can place an object past the limit but cannot rank objects beyond it.',
  trap:'The choice "that the object contains no carbon-14…" confuses an undetectable quantity with none at all, and draws a conclusion about the object never having lived that the passage does not support.' },

{ id:'RW-INF-INF-003', sec:'RW', dom:'INF', skill:'INF', band:3, fmt:'MC',
  concepts:['C-INFERENCE'],
  trapAns:1,
  passage:'The two crow populations shape their hooked tools differently, and the plants available on the two islands are identical. Young crows spend months watching adults handle tools before attempting the task themselves, and birds raised in isolation never produce a hooked tool at all. This evidence suggests that the regional difference in tool design is ______',
  stem:'Which choice most logically completes the text?',
  choices:[
    'transmitted by observation rather than determined by materials or by heredity alone',
    'the result of differences in the plants growing on the two islands',
    'unrelated to the behavior of adult crows in either population',
    'evidence that crows on both islands share a single tool tradition'], ans:0,
  rule:'When a passage rules out explanations one by one, the completion is whatever survives.',
  why:'Materials are excluded because the plants are identical, and pure heredity is undercut by isolated birds producing no tools at all. Observation is the explanation left standing.',
  trap:'The choice "the result of differences in the…" is the explanation the passage explicitly eliminates in its first sentence.' },

{ id:'RW-INF-INF-004', sec:'RW', dom:'INF', skill:'INF', band:2, fmt:'MC',
  concepts:['C-INFERENCE'],
  trapAns:1,
  passage:'Moored cameras record only what enters a narrow cone of illumination, and several deep-sea species are known to retreat from light. Surveys built entirely on camera footage therefore produce species lists that ______',
  stem:'Which choice most logically completes the text?',
  choices:[
    'omit animals that avoid the light the cameras depend on',
    'overstate the abundance of species that avoid illumination',
    'match those produced by towed nets in almost every respect',
    'include every species present at the depth being recorded'], ans:0,
  rule:'A completion signalled by "therefore" must follow from the two facts just given.',
  why:'Light-avoiding species do not enter the cone, so they cannot appear in footage, and a list built only from footage must leave them out.',
  trap:'The choice "overstate the abundance of species that…" reverses the effect. Species that avoid light are undercounted, not overstated.' }

);
