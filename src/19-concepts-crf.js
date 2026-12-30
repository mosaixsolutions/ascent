/* ==========================================================================
   CONCEPTS — Craft and Structure (≈28% of Reading and Writing)
   Skills: WIC words in context · TSP text structure and purpose
           · CTC cross-text connections
   ========================================================================== */

CONCEPTS.push(

{ id:'C-WORDCONTEXT', skills:['CRF.WIC'], name:'The sentence chooses the word, not your vocabulary',
  idea:'Cover the choices, put your own word in the blank, then find the option closest to it.',
  deep:'These questions do not reward knowing rare words; they reward noticing what the surrounding sentences have already committed to. The text always supplies a constraint — a contrast signalled by but or although, a consequence signalled by so, a definition restated in plainer terms nearby — and exactly one option satisfies it. Generating your own word first locks that constraint in place before the four options start competing for attention. Read the choices first and all four begin to sound possible, because each was written by someone who knew which constraint they were violating.',
  misread:'Choosing the most advanced-sounding word. Difficulty is never the criterion, and the test deliberately offers a hard word that means the wrong thing.',
  viz:{ kind:'clauses', mark:'→',
        parts:[{ text:'only three fragments analysed', independent:false },
               { text:'so the reading is provisional', independent:false }],
        caption:'The first clause has already decided what the blank must mean' } },

{ id:'C-PURPOSE', skills:['CRF.TSP'], name:'Purpose is what the text does, not what it says',
  idea:'Answer with a verb describing the author\'s action: to illustrate, to challenge, to introduce, to qualify.',
  deep:'A summary reports content; a purpose reports function. The distinction matters because the wrong answers on these items are usually accurate summaries — they say true things about the passage while failing to name what the passage is for. The reliable move is to ask what would be lost if the text were deleted: if a definition would go missing, the purpose is to introduce; if a counterexample would go missing, the purpose is to challenge. The same test works on a single sentence within a longer text, which is how the narrower version of this question is asked.',
  misread:'Selecting the choice that restates the most content. A purpose answer usually mentions less of the passage than the distractors do, because it describes function rather than substance.',
  viz:{ kind:'grid', rows:['summary','purpose'], cols:['answers the question'],
        cells:[['what the text says'],['what the text is doing']],
        caption:'Both can be true; only one answers a purpose question' } },

{ id:'C-STRUCTURE', skills:['CRF.TSP'], name:'Most short passages follow one of a few shapes',
  idea:'Identify the move each sentence makes, then name the overall pattern.',
  deep:'A short passage almost always runs one of a handful of routes: a claim followed by evidence, a widely held belief followed by a correction, a problem followed by a proposed solution, or a general statement followed by a specific case. Labelling each sentence with its move — states, supports, complicates, concludes — turns a structure question into reading a list of labels rather than rereading the prose. It also explains why the last sentence carries so much weight: whichever route the passage took, the final sentence usually announces where it arrived, and structure questions are frequently decided there.',
  misread:'Judging structure by the topic rather than by the sequence of moves. Two passages about the same subject can be organised in opposite ways.',
  viz:{ kind:'grid', rows:['sentence 1','sentence 2','sentence 3'], cols:['move'],
        cells:[['states a common belief'],['introduces contrary evidence'],['revises the belief']],
        caption:'Label the moves and the overall shape names itself' } },

{ id:'C-CROSSTEXT', skills:['CRF.CTC'], name:'Fix each author\'s position before comparing them',
  idea:'Reduce each text to one phrase stating its stance, then ask what the second author would say about the first.',
  deep:'Paired-text questions fail when both texts are held loosely in mind at once, because the wrong answers are built from statements each author might plausibly make about something else. Writing down a short stance for each — "argues the trait is inherited," "argues it is learned from the group" — converts the comparison into a single comparison of two phrases. Then note precisely where the disagreement sits: authors frequently agree on the observation and differ only on its explanation, so an answer claiming the second author denies the finding is wrong even though the two clearly disagree about something.',
  misread:'Treating disagreement as total. Most paired texts share the evidence and diverge only on interpretation, and the correct answer respects that narrowness.',
  viz:{ kind:'clauses', mark:'vs',
        parts:[{ text:'Text 1: the behaviour is inherited', independent:true },
               { text:'Text 2: it is learned socially', independent:true }],
        caption:'Both accept the behaviour exists — they differ on its origin' } }

);
