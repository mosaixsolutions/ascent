/* ==========================================================================
   CONCEPTS — Expression of Ideas (≈20% of Reading and Writing)
   Skills: RSY rhetorical synthesis · TRA transitions
   ========================================================================== */

CONCEPTS.push(

{ id:'C-RELATION', skills:['EXP.TRA'], name:'A transition names a relationship, and there are only a few',
  idea:'Decide what the second sentence does to the first before reading any answer choice.',
  deep:'Nearly every transition tested falls into one of six jobs: adding to the previous idea, contrasting with it, giving its cause, giving its result, giving an example of it, or placing it in a sequence. Because the list is short, the reliable method is to read both sentences, say out loud what the second one does to the first, and only then look at the options — at which point three of them usually belong to categories you have already ruled out. Reading the choices first inverts this and makes every option sound faintly plausible, because each one was written to sound plausible. The relationship lives in the two sentences, not in the list of words.',
  misread:'Choosing the transition that sounds most sophisticated. "Moreover" and "nevertheless" are not upgrades; they mean specific and different things, and the sentences decide which is right.',
  viz:{ kind:'grid', rows:['adds','contrasts','causes','results','exemplifies','sequences'],
        cols:['typical words'],
        cells:[['moreover, in addition, also'],
               ['however, by contrast, yet'],
               ['because, since'],
               ['therefore, as a result, thus'],
               ['for example, for instance'],
               ['then, subsequently, finally']],
        caption:'Name the job first; the word follows from the job' } },

{ id:'C-CONCESSION', skills:['EXP.TRA'], name:'Concession and contrast are not the same move',
  idea:'A concession grants a point before pushing back. A plain contrast simply opposes.',
  deep:'"However" announces that what follows opposes what came before. "Nevertheless" and "even so" do something narrower: they accept the previous statement as true and then assert that it does not change the conclusion. The difference shows up whenever the first sentence is an acknowledgment rather than a claim — if the text has just admitted a weakness, the next move is usually concession, not fresh contrast. Sequence words behave the same way: "subsequently" places an event later in time, while "consequently" makes it a result. Two transitions can both feel like they fit while only one names what the passage is actually doing.',
  misread:'Treating however, nevertheless, and nonetheless as interchangeable. They differ in whether the previous point is being denied or granted.',
  viz:{ kind:'clauses', mark:'→',
        parts:[{ text:'the method is slow', independent:true },
               { text:'nevertheless it is accurate', independent:true }],
        caption:'The first point is granted, not denied — that is concession' } },

{ id:'C-GOALFIRST', skills:['EXP.RSY'], name:'In a synthesis question the goal is the whole question',
  idea:'Read the stated goal before the notes, and choose the option that accomplishes exactly that goal.',
  deep:'A rhetorical synthesis item supplies more notes than any single sentence could use, which means the notes cannot tell you which sentence is best — only the goal can. Reading the goal first turns a pile of facts into a search with a target, so the notes get read once instead of twice. The scoring criterion is narrow: the correct choice accomplishes the stated goal, and choices that are accurate, well written, and drawn faithfully from the notes are still wrong if they accomplish a different goal. A choice that uses more of the notes is not thereby better.',
  misread:'Picking the option that packs in the most information from the notes. Coverage is not the criterion; the goal is.',
  viz:{ kind:'grid', rows:['accurate','uses many notes','meets the goal'],
        cols:['required?'],
        cells:[['yes'],['no'],['yes — this is the test']],
        caption:'Only one of these three properties decides the answer' } },

{ id:'C-GOALVERB', skills:['EXP.RSY'], name:'The verb in the goal tells you what shape the answer takes',
  idea:'Emphasize, compare, introduce, explain, and specify each demand a different sentence.',
  deep:'Goals are written with a precise verb, and that verb constrains the structure of the correct sentence. A goal to emphasize a difference requires a sentence that puts two things side by side and marks the contrast; a goal to introduce something to an unfamiliar audience requires definition rather than detail; a goal to explain why a choice was made requires a reason, not a description of what was done. Underlining the verb turns a vague judgment about which sentence reads best into a structural check: does this option actually perform that action? Usually only one does, and the rest perform a neighbouring action convincingly enough to tempt.',
  misread:'Answering the goal you expected rather than the one printed. The verbs are close enough that a skimmed goal sends you to a well-written wrong answer.',
  viz:{ kind:'grid', rows:['emphasize a difference','introduce to a newcomer','explain a choice'],
        cols:['the sentence must'],
        cells:[['set two things against each other'],
               ['define before elaborating'],
               ['give a reason, not a description']],
        caption:'The goal\'s verb dictates the shape of the correct sentence' } }

);
