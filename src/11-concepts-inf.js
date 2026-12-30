/* ==========================================================================
   CONCEPTS — Information and Ideas (≈26% of Reading and Writing)
   Skills: CID central ideas and details · CET command of evidence, textual
           · CEQ command of evidence, quantitative · INF inferences
   ========================================================================== */

CONCEPTS.push(

{ id:'C-MAINIDEA', skills:['INF.CID'], name:'The main idea is the claim every sentence is working for',
  idea:'Ask what the whole text is asserting, not what its most interesting sentence says.',
  deep:'A main-idea answer has to account for the entire passage. That makes the test mechanical: take a candidate answer and check whether each sentence contributes to it. A choice built from one vivid detail will fail on the other sentences, and a choice that is broader than the passage will cover sentences the passage never wrote. Both failures are common because the distractors are constructed from real material — the detail is genuinely in the text, and the overbroad statement is genuinely consistent with it. Neither is what the text as a whole is for. A detail question is the opposite exercise: it wants one specific statement, and the correct answer will be traceable to a particular clause.',
  misread:'Choosing the most striking sentence in the passage. Memorability is not the criterion; coverage of the whole text is.',
  viz:{ kind:'grid', rows:['too narrow','too broad','main idea'], cols:['fails because'],
        cells:[['covers one sentence only'],['covers claims not made'],['every sentence supports it']],
        caption:'Test a candidate against every sentence, not the best one' } },

{ id:'C-EVIDENCE', skills:['INF.CET'], name:'Evidence is judged against the exact claim, not the topic',
  idea:'Underline the specific claim, then ask of each choice whether it would make that claim more likely to be true.',
  deep:'The distractors on evidence questions are usually accurate statements about the same subject, which is precisely why relevance rather than truth is the thing being tested. A claim has parts — who, what, under what conditions — and a finding supports it only by bearing on those parts. If the claim is that a chemical signal travels between plants, a finding that damaged plants release the chemical is not enough, because the claim is about transmission rather than release. Narrowing to the exact proposition eliminates choices that are true, on topic, and irrelevant. The same discipline answers the reverse question: a weakening finding must contradict the claim as stated, not merely report an inconvenience.',
  misread:'Selecting the choice most obviously about the same subject. Every choice is about the same subject; only one bears on the proposition.',
  viz:{ kind:'clauses', mark:'→',
        parts:[{ text:'claim: the signal travels', independent:true },
               { text:'evidence must show transmission', independent:false }],
        caption:'Support must reach the specific part of the claim in dispute' } },

{ id:'C-QUANTEVIDENCE', skills:['INF.CEQ'], name:'Read the graphic before reading the choices',
  idea:'Fix the categories, the units, and the direction of the data first; then test each choice against both the data and the claim.',
  deep:'A quantitative evidence question has two independent ways to be wrong, and each distractor usually exploits one of them. A choice can misreport the data — citing a value that is not there, or reversing which group is larger — or it can report the data correctly while failing to support the statement it is meant to complete. Checking both conditions in that order is faster than judging the options as wholes, because misreadings are eliminated by a glance at the table and the survivors can then be tested against the claim. Establishing the units first matters as well, since a graphic reporting percentages invites conclusions about counts that the data cannot license.',
  misread:'Accepting a choice because its numbers appear in the graphic. Accurate citation is necessary but not sufficient; the numbers must also support the claim being completed.',
  viz:{ kind:'grid', rows:['misreads the data','reads it correctly'], cols:['supports the claim?','verdict'],
        cells:[['—','wrong'],['must still be checked','only then correct']],
        caption:'Two separate tests, and a choice must pass both' } },

{ id:'C-INFERENCE', skills:['INF.INF'], name:'An inference finishes the logic the text has already started',
  idea:'The answer must follow from the text alone, adding nothing from outside it.',
  deep:'These items end with a blank and ask what most logically completes the passage, which makes them closer to an argument-completion task than to a guessing game. The passage sets up a structure — a contrast, a condition, an expectation followed by a result — and the correct completion is the one that structure demands. Signal words carry most of the weight: but and although announce that the ending reverses what came before, while because and therefore announce that it follows from it. The strongest discipline is refusing outside knowledge. A statement can be true of the world, and widely known, and still be the wrong answer because the passage gave no basis for it.',
  misread:'Choosing the completion that is most plausible in general. The test is entailment from this passage, not plausibility in the world.',
  viz:{ kind:'clauses', mark:'→',
        parts:[{ text:'the text sets up a contrast', independent:true },
               { text:'the ending must reverse it', independent:true }],
        caption:'The signal word dictates the shape of the ending' } }

);
