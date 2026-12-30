/* ==========================================================================
   EXPRESSION OF IDEAS — Framework Table 10, ≈20% of Reading and Writing,
   8–12 questions.
   Skills: TRA transitions · RSY rhetorical synthesis

   Stock stems per research/STYLE.md §3.
   ========================================================================== */

const TRA_STEM = 'Which choice completes the text with the most logical transition?';
const RSY_LEAD = 'While researching a topic, a student has taken the following notes:';

ITEMS.push(

/* ── TRA — transitions ───────────────────────────────────────────────── */

{ id:'RW-EXP-TRA-001', sec:'RW', dom:'EXP', skill:'TRA', band:1, fmt:'MC',
  concepts:['C-RELATION'],
  trapAns:1,
  passage:'Sea otters spend nearly all of their lives in the water and rarely come ashore. Most marine mammals of similar size rely on a thick layer of blubber for warmth. ______ sea otters have almost none, insulating themselves instead with the densest fur of any animal.',
  stem:TRA_STEM,
  choices:['However,','Therefore,','For example,','Similarly,'], ans:0,
  rule:'A contrast transition signals that the second idea opposes what came before.',
  why:'Other marine mammals use blubber; otters do not. The second statement opposes the first, which calls for a contrast transition.',
  trap:'Choosing "Therefore" claims the lack of blubber follows from other animals having it, which reverses the logic into a cause and effect that does not exist.' },

{ id:'RW-EXP-TRA-002', sec:'RW', dom:'EXP', skill:'TRA', band:2, fmt:'MC',
  concepts:['C-RELATION'],
  trapAns:1,
  passage:'Sea otter fur traps a layer of air against the skin, and that trapped air is what keeps the animal warm. Oil coats the individual hairs and causes them to clump together, collapsing the layer. ______ even a small oil spill can leave otters unable to maintain their body temperature.',
  stem:TRA_STEM,
  choices:['As a result,','In contrast,','For instance,','Meanwhile,'], ans:0,
  rule:'A result transition marks the second statement as a consequence of the first.',
  why:'Losing the trapped air layer is the cause; being unable to stay warm is its consequence. That relationship calls for a result transition.',
  trap:'Choosing "In contrast" treats the two sentences as opposed when the second follows directly from the first.' },

{ id:'RW-EXP-TRA-003', sec:'RW', dom:'EXP', skill:'TRA', band:2, fmt:'MC',
  concepts:['C-RELATION'],
  trapAns:1,
  passage:'Restoring a wetland does more than provide habitat for birds. Wetland soils hold large amounts of carbon, and intact wetlands slow floodwater before it reaches inhabited land. ______ they filter agricultural runoff before it enters rivers, improving water quality far downstream.',
  stem:TRA_STEM,
  choices:['In addition,','Nevertheless,','Consequently,','By contrast,'], ans:0,
  rule:'An addition transition signals another item in the same list of supporting points.',
  why:'Filtering runoff is a further benefit alongside carbon storage and flood control, so the transition must add rather than contrast or conclude.',
  trap:'Choosing "Consequently" makes water filtration a result of flood control, but the passage lists parallel benefits rather than a chain.' },

{ id:'RW-EXP-TRA-004', sec:'RW', dom:'EXP', skill:'TRA', band:3, fmt:'MC',
  concepts:['C-CONCESSION','C-RELATION'],
  trapAns:1,
  passage:'Radiocarbon dating cannot be applied to objects older than roughly fifty thousand years, and it requires destroying a small sample of the material being tested. These are genuine limitations of the method. ______ it remains the most widely used dating technique in archaeology, because nothing else combines its precision and its range.',
  stem:TRA_STEM,
  choices:['Nevertheless,','Moreover,','For example,','Therefore,'], ans:0,
  rule:'A concession transition grants the preceding point and then asserts that it does not change the conclusion.',
  why:'The passage acknowledges real limitations and then maintains the method\'s standing anyway. Granting a point before pushing back is concession.',
  trap:'Choosing "Moreover" adds another limitation, but the sentence that follows defends the method rather than criticising it further.' },

{ id:'RW-EXP-TRA-005', sec:'RW', dom:'EXP', skill:'TRA', band:2, fmt:'MC',
  concepts:['C-RELATION'],
  trapAns:1,
  passage:'Some plants defend themselves by recruiting the predators of the insects that attack them. When certain leaves are damaged by caterpillars, the plant releases airborne compounds. ______ maize seedlings under attack emit a blend of chemicals that attracts parasitic wasps to the caterpillars feeding on them.',
  stem:TRA_STEM,
  choices:['For example,','However,','Instead,','Nonetheless,'], ans:0,
  rule:'An example transition introduces a specific instance of the general claim just made.',
  why:'The maize seedling is one concrete case of the general behavior described in the previous sentence, so an example transition is needed.',
  trap:'Choosing "However" signals opposition, but the maize case illustrates the previous claim rather than complicating it.' },

{ id:'RW-EXP-TRA-006', sec:'RW', dom:'EXP', skill:'TRA', band:3, fmt:'MC',
  concepts:['C-CONCESSION','C-RELATION'],
  trapAns:1,
  passage:'The team first mapped the wreck site using sonar, producing a coarse image of the debris field. Divers then photographed each visible fragment in place before anything was lifted. ______ the fragments were raised, catalogued, and moved to a conservation laboratory in Athens.',
  stem:TRA_STEM,
  choices:['Finally,','Consequently,','In contrast,','Similarly,'], ans:0,
  rule:'A sequence transition places an event at a point in an ordered series.',
  why:'The passage narrates three stages in order — mapping, photographing, then raising. The blank marks the last stage in that sequence.',
  trap:'Choosing "Consequently" makes the lifting a result of the photography rather than the next step in a planned order.' },

{ id:'RW-EXP-TRA-007', sec:'RW', dom:'EXP', skill:'TRA', band:3, fmt:'MC',
  concepts:['C-RELATION'],
  trapAns:1,
  passage:'Lichens absorb water and nutrients directly from the air rather than through roots, which makes them sensitive to airborne pollutants. Ecologists have long used lichen surveys to monitor air quality in cities. ______ mosses take up water across their whole surface and have been used the same way in rural catchments.',
  stem:TRA_STEM,
  choices:['Similarly,','However,','Therefore,','Regardless,'], ans:0,
  rule:'A comparison transition signals that the second case parallels the first.',
  why:'Mosses are described as working the same way and being used for the same purpose, so the transition marks a parallel rather than a contrast.',
  trap:'Choosing "However" implies mosses differ from lichens, but the sentence emphasizes how alike their use is.' },

{ id:'RW-EXP-TRA-008', sec:'RW', dom:'EXP', skill:'TRA', band:2, fmt:'MC',
  concepts:['C-RELATION'],
  trapAns:1,
  passage:'For most of the twentieth century, the Antikythera mechanism was studied through its surface alone, since cutting into the corroded bronze would have destroyed it. High-resolution computed tomography made it possible to see the interior without touching it. ______ researchers identified more than thirty interlocking gears hidden inside the fragments.',
  stem:TRA_STEM,
  choices:['Consequently,','Nevertheless,','For instance,','Previously,'], ans:0,
  rule:'A result transition marks what became possible because of the preceding development.',
  why:'The discovery of the internal gears followed directly from the new imaging technique, making this a cause and its consequence.',
  trap:'Choosing "Nevertheless" sets the discovery against the imaging, but the imaging is exactly what enabled it.' },

/* ── RSY — rhetorical synthesis ──────────────────────────────────────── */

{ id:'RW-EXP-RSY-001', sec:'RW', dom:'EXP', skill:'RSY', band:2, fmt:'MC',
  concepts:['C-GOALFIRST','C-GOALVERB'],
  trapAns:1,
  passage:RSY_LEAD + ' • Lichens are partnerships between a fungus and an alga. • They absorb water and minerals directly from the air. • Mosses are simple plants, not partnerships. • Mosses also absorb water across their surfaces. • Both groups lack true roots.',
  stem:'The student wants to emphasize a difference between lichens and mosses. Which choice most effectively uses the relevant information from the notes to accomplish this goal?',
  choices:[
    'Unlike mosses, which are simple plants, lichens are partnerships between a fungus and an alga.',
    'Lichens and mosses both absorb water directly and lack true roots entirely.',
    'Mosses are simple plants that absorb water directly across their outer surfaces.',
    'Lichens absorb water and minerals from the air, and so do mosses.'], ans:0,
  rule:'The correct choice must accomplish the stated goal, which here is to emphasize a difference.',
  why:'Only the choice "Unlike mosses, which are simple plants…" places the two organisms side by side and marks what separates them: one is a partnership, the other a simple plant.',
  trap:'The choice "Lichens and mosses both absorb water…" is accurate and uses the notes, but it emphasizes a similarity. Accuracy is not the test — the stated goal is.' },

{ id:'RW-EXP-RSY-002', sec:'RW', dom:'EXP', skill:'RSY', band:2, fmt:'MC',
  concepts:['C-GOALFIRST','C-GOALVERB'],
  trapAns:1,
  passage:RSY_LEAD + ' • The Antikythera mechanism is an ancient Greek geared device. • It was recovered from a shipwreck in 1901. • It modeled the motions of the sun and moon. • It contains more than thirty bronze gears. • Its complexity was unmatched for over a thousand years.',
  stem:'The student wants to introduce the Antikythera mechanism to an audience unfamiliar with it. Which choice most effectively uses the relevant information from the notes to accomplish this goal?',
  choices:[
    'The Antikythera mechanism is an ancient Greek geared device that modeled the motions of the sun and moon.',
    'The Antikythera mechanism contains more than thirty bronze gears in its surviving fragments.',
    'Recovered in 1901, the mechanism went unmatched in complexity for more than a thousand years.',
    'More than thirty gears drove the mechanism, which was recovered from a shipwreck in 1901.'], ans:0,
  rule:'A goal of introducing something to an unfamiliar audience calls for definition before detail.',
  why:'The choice "The Antikythera mechanism is an ancient…" says what the object is and what it did, which is what a newcomer needs before any detail can mean anything.',
  trap:'The gear count is a striking fact, but it assumes the reader already knows what the mechanism is.' },

{ id:'RW-EXP-RSY-003', sec:'RW', dom:'EXP', skill:'RSY', band:3, fmt:'MC',
  concepts:['C-GOALFIRST'],
  trapAns:1,
  passage:RSY_LEAD + ' • A 2019 survey counted 412 lichen species in Iceland. • Earlier surveys had counted about 350. • The new survey used DNA sequencing. • Earlier surveys relied on visual identification. • Several species proved to be new to science.',
  stem:'The student wants to explain why the newer survey found more species than earlier ones. Which choice most effectively uses the relevant information from the notes to accomplish this goal?',
  choices:[
    'The 2019 survey used DNA sequencing rather than the visual identification earlier surveys relied on.',
    'The 2019 survey counted 412 lichen species, whereas earlier surveys counted about 350.',
    'Several of the species recorded in the 2019 survey proved to be new to science.',
    'Lichen surveys in Iceland have been carried out repeatedly over a number of years.'], ans:0,
  rule:'A goal beginning with "explain why" requires a reason, not a restatement of the finding.',
  why:'The method changed, and that change is the reason for the higher count. Only the choice "The 2019 survey used DNA sequencing…" supplies a cause.',
  trap:'The choice "The 2019 survey counted 412 lichen…" states the difference in counts, which is the thing being explained rather than the explanation of it.' },

{ id:'RW-EXP-RSY-004', sec:'RW', dom:'EXP', skill:'RSY', band:3, fmt:'MC',
  concepts:['C-GOALVERB'],
  trapAns:1,
  passage:RSY_LEAD + ' • Deep-sea cameras were moored at 900 meters. • They recorded continuously for six hours at a time. • Squid appeared in the final twenty minutes of most recordings. • Earlier studies used towed nets. • Towed nets damaged the specimens they caught.',
  stem:'The student wants to emphasize an advantage of the camera method over the earlier method. Which choice most effectively uses the relevant information from the notes to accomplish this goal?',
  choices:[
    'Unlike the towed nets of earlier studies, which damaged specimens, the moored cameras observed squid without harming them.',
    'The moored cameras recorded continuously for six hours at a depth of nine hundred meters.',
    'Squid appeared during the final twenty minutes of most of the camera recordings.',
    'Earlier studies of deep-sea squid were carried out using nets towed behind vessels.'], ans:0,
  rule:'A goal of emphasizing an advantage requires the two methods to be set against each other.',
  why:'Only the choice "Unlike the towed nets of earlier…" names both methods and states what makes one better, which is what an advantage claim requires.',
  trap:'The choice "The moored cameras recorded continuously for…" describes the camera method accurately but never mentions the alternative, so no advantage is established.' },

{ id:'RW-EXP-RSY-005', sec:'RW', dom:'EXP', skill:'RSY', band:2, fmt:'MC',
  concepts:['C-GOALFIRST'],
  trapAns:1,
  passage:RSY_LEAD + ' • Wetland soils store large amounts of carbon. • Intact wetlands slow floodwater. • Wetlands filter agricultural runoff. • Roughly half of the region\'s wetlands were drained after 1900. • Restoration projects began in 2015.',
  stem:'The student wants to specify when the loss of wetlands occurred. Which choice most effectively uses the relevant information from the notes to accomplish this goal?',
  choices:[
    'Roughly half of the region\'s wetlands were drained in the years after 1900.',
    'Wetlands store carbon, slow floodwater, and filter agricultural runoff.',
    'Restoration projects in the region began in 2015 and are still under way.',
    'The region\'s wetlands provide several benefits that were lost when they were drained.'], ans:0,
  rule:'A goal of specifying when requires the option that supplies the date of the event named.',
  why:'The goal asks for the timing of the loss, and only the choice beginning "Roughly half of the region" gives both the extent and the period of the draining.',
  trap:'The choice "Restoration projects in the region began…" contains a date, but 2015 is when restoration began, not when the wetlands were lost.' },

{ id:'RW-EXP-RSY-006', sec:'RW', dom:'EXP', skill:'RSY', band:3, fmt:'MC',
  concepts:['C-GOALVERB'],
  trapAns:1,
  passage:RSY_LEAD + ' • Sea otters have the densest fur of any animal. • Their fur traps a layer of air for insulation. • Fur seals also rely on trapped air rather than blubber. • Most marine mammals insulate with blubber. • Oil causes trapped-air insulation to fail.',
  stem:'The student wants to emphasize a similarity between sea otters and fur seals. Which choice most effectively uses the relevant information from the notes to accomplish this goal?',
  choices:[
    'Like fur seals, sea otters insulate themselves with a trapped layer of air rather than with blubber.',
    'Sea otters possess the densest fur of any animal, trapping a layer of air against the skin.',
    'Most marine mammals rely on a thick layer of blubber to maintain body temperature.',
    'Oil causes the trapped layer of air to collapse, leaving the animal unable to stay warm.'], ans:0,
  rule:'A goal of emphasizing a similarity requires both subjects named and the shared property stated.',
  why:'Only the choice "Like fur seals, sea otters insulate…" names both animals and identifies what they have in common, which is the definition of emphasizing a similarity.',
  trap:'The choice "Sea otters possess the densest fur…" is about sea otters alone. A similarity cannot be established with only one of the two subjects present.' },

{ id:'RW-EXP-RSY-007', sec:'RW', dom:'EXP', skill:'RSY', band:2, fmt:'MC',
  concepts:['C-GOALFIRST'],
  trapAns:1,
  passage:RSY_LEAD + ' • Maize seedlings release airborne compounds when damaged. • The compounds attract parasitic wasps. • The wasps attack the caterpillars feeding on the plant. • The response begins within hours of damage. • Undamaged plants nearby also begin releasing compounds.',
  stem:'The student wants to explain how the released compounds benefit the plant. Which choice most effectively uses the relevant information from the notes to accomplish this goal?',
  choices:[
    'The compounds attract parasitic wasps, which attack the caterpillars feeding on the plant.',
    'Maize seedlings begin releasing airborne compounds within hours of being damaged.',
    'Undamaged maize plants growing nearby also begin to release the same compounds.',
    'Damaged maize seedlings release a blend of airborne chemical compounds.'], ans:0,
  rule:'A goal of explaining a benefit requires the chain from the action to the advantage it produces.',
  why:'The benefit is that the plant\'s attackers are attacked in turn, and only the choice "The compounds attract parasitic wasps, which…" carries that chain through to the caterpillars.',
  trap:'The choice "Maize seedlings begin releasing airborne compounds…" describes the timing of the response rather than what the plant gains from it.' },

{ id:'RW-EXP-RSY-008', sec:'RW', dom:'EXP', skill:'RSY', band:3, fmt:'MC',
  concepts:['C-GOALVERB','C-GOALFIRST'],
  trapAns:1,
  passage:RSY_LEAD + ' • The survey sampled 400 gym members at one city gym. • Members were selected at random from the membership list. • Members were not assigned to any exercise program. • 62 percent reported exercising four or more times weekly. • The margin of error was 4 percent.',
  stem:'The student wants to state a limitation of the survey. Which choice most effectively uses the relevant information from the notes to accomplish this goal?',
  choices:[
    'Because the sample was drawn only from one gym\'s membership, the results cannot be generalized to the city.',
    'The survey found that 62 percent of respondents exercised four or more times each week.',
    'Members of the gym were selected at random from the complete membership list.',
    'The survey reported its central finding with an associated margin of error of 4 percent.'], ans:0,
  rule:'A goal of stating a limitation requires naming what the study cannot support.',
  why:'The narrow sampling frame is the limitation: random selection within one gym supports claims about that gym and no wider group.',
  trap:'The choice "Members of the gym were selected…" describes random selection, which is a strength of the design rather than a limitation of it.' }

);
