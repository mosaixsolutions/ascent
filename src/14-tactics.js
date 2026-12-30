/* ==========================================================================
   TEST-TAKING TACTICS

   Technique, not content. Every tactic that makes a factual claim about how the
   test works cites the framework; tactics that are technique advice say so.
   No folklore — if College Board does not document it, it is labeled inference.
   ========================================================================== */

TACTICS.push(

/* ---------------------------- scoring & tools --------------------------- */
{ id:'T-ANSWER-ALL', group:'Scoring', name:'Never leave a question blank',
  when:'Always. Especially with 30 seconds left on the clock.',
  how:[
    'Every question is scored 1 if it matches the key and 0 otherwise. A wrong answer and a blank are worth exactly the same.',
    'Before the module ends, make sure every question has something selected.',
    'Eliminate whatever you can first, then choose from what is left.'],
  why:'There is no deduction for a wrong answer. The old question-by-question guessing penalty was removed after the 2015–16 academic year and does not exist on the digital SAT. College Board itself advises answering every question to the best of your ability.',
  nuance:'This does not make random guessing a strategy. The IRT scoring model evaluates response patterns to estimate how likely it is that a question was answered correctly by guessing alone. That is not a penalty, but it does mean a pattern of blind guesses will not quietly inflate a score. Eliminate first.',
  sourced:'Framework, scoring section (line 2500) and Bluebook tools (line 11559)' },

{ id:'T-ELIMINATOR', group:'Tools', name:'Use the answer eliminator',
  when:'Any multiple-choice question where you can rule out even one option.',
  how:[
    'Bluebook has a built-in answer choice eliminator. Turn it on and use it.',
    'Strike a choice the moment you know why it is wrong — do not re-read it on your second pass.',
    'If you get down to two, commit and flag rather than stalling.'],
  why:'Working memory is the scarce resource on a timed test. Every eliminated choice is one less thing to re-evaluate when you come back, which is exactly when careless errors happen.',
  sourced:'Framework, Bluebook universal tools (line 11559)' },

{ id:'T-FLAG', group:'Tools', name:'Flag and return — inside the module only',
  when:'Any question that has consumed more than about twice its share of time.',
  how:[
    'Flag it, put down a best guess anyway, and move on.',
    'Come back after you have banked every question you can answer quickly.',
    'Flags do not survive the module. Once you move to the next module you cannot return.'],
  why:'Every question is worth the same. Time spent on the hardest question is time stolen from two easy ones you would have gotten right.',
  sourced:'Framework, Bluebook universal tools (line 11552) — flagging is scoped to "the same module"' },

{ id:'T-CLOCK', group:'Tools', name:'Control the countdown clock',
  when:'If the timer pulls your eyes and spikes your pulse.',
  how:[
    'The clock can be hidden — but only until five minutes remain, at which point it reappears and cannot be hidden again.',
    'Hide it and set your own checkpoints instead: at the halfway question you should be at roughly half the time.',
    'Practice with the clock hidden so the five-minute reveal is not a shock.'],
  why:'A visible countdown drives rushing on early questions, which is where careless errors are cheapest to avoid.',
  sourced:'Framework, Bluebook universal tools (line 11553)' },

{ id:'T-REFSHEET', skills:['GEO.ARV', 'GEO.LAT', 'GEO.RTT', 'GEO.CIR'], group:'Tools', name:'Stop memorizing what they hand you',
  when:'While studying geometry formulas.',
  how:[
    'A reference sheet of common math formulas is provided during the Math section.',
    'Spend memorization effort on what is NOT on it: the slope formula, the quadratic formula, exponent rules, and the meaning of vertex form.',
    'Know where things are on the sheet so looking one up costs five seconds, not thirty.'],
  why:'Memorizing provided formulas is wasted study time. Knowing which formulas are absent is what actually protects you.',
  sourced:'Framework, Bluebook universal tools (line 11561)' },

/* -------------------------------- pacing -------------------------------- */
{ id:'T-PACING', group:'Pacing', name:'Know your seconds per question',
  when:'Every module.',
  how:[
    'Reading and Writing: 32 minutes for 27 questions — about 71 seconds each.',
    'Math: 35 minutes for 22 questions — about 95 seconds each.',
    'Run two passes: first pass takes everything you can do confidently, second pass takes the flagged ones.',
    'Reading and Writing questions are ordered easiest to hardest within a skill group, so the early ones should run well under budget and bank you time.'],
  why:'A per-question budget converts a vague sense of "am I behind?" into a checkable number, which is far less stressful than watching a clock.',
  sourced:'Computed from the section structure in SPEC.md §1; ordering per the R&W section page' },

/* --------------------------------- math --------------------------------- */
{ id:'T-DESMOS', skills:['ALG.LE2', 'ALG.LFN', 'ADV.NLF'], group:'Math', name:'Make Desmos do the work',
  when:'Systems, roots, intersections, vertex questions, and anything you can graph.',
  how:[
    'Desmos is built into Bluebook and available on every Math question — there is no no-calculator section.',
    'Systems of equations: type both, read the intersection point off the graph.',
    'Roots or zeros: graph the function and read where it crosses the x-axis.',
    'Checking factoring or an equivalent expression: graph both forms — if they are equivalent, one curve sits exactly on the other.',
    'Vertex, maximum, or minimum: Desmos labels it when you click the turning point.'],
  why:'Most students treat Desmos as a backup arithmetic tool. It is faster than algebra on a large minority of Math questions, and it removes the sign and arithmetic slips that cost the last 50 points.',
  sourced:'Framework §5.3.2 (line 9249) and Bluebook tools (line 11555)' },

{ id:'T-BACKSOLVE', skills:['ALG.LE1', 'ALG.SYS', 'ADV.NLE'], group:'Math', name:'Backsolve — test the choices',
  when:'Multiple-choice questions with plain numeric answers, where solving forward is messy.',
  how:[
    'Start with choice B or C. The choices are usually in order, so a miss tells you which direction to go.',
    'Substitute the choice into the original equation or condition and see whether it holds.',
    'Two substitutions usually settle it.'],
  why:'Verifying an answer is arithmetically easier than deriving one, and it is far harder to make a sign error while checking than while solving.',
  nuance:'This is useless on student-produced response questions — there are no choices to test. Roughly a quarter of the Math section is SPR, so backsolving cannot be your only method.',
  sourced:'Technique. Not a College Board claim.' },

{ id:'T-PICKNUM', skills:['ADV.EQX', 'ALG.LIQ'], group:'Math', name:'Pick numbers when the answers contain variables',
  when:'The answer choices are expressions in x, n, or k rather than numbers.',
  how:[
    'Choose a small, safe value — often 2 or 3. Avoid 0 and 1, which make different expressions collapse to the same value.',
    'Compute what the question asks for using your number.',
    'Evaluate every answer choice at the same number and keep the one that matches.',
    'If two choices match, pick a second number and test only those two.'],
  why:'It converts an abstract manipulation into arithmetic, and arithmetic is much easier to check.',
  sourced:'Technique. Not a College Board claim.' },

{ id:'T-SPR-ENTRY', group:'Math', name:'Enter grid-in answers without losing points to formatting',
  when:'Every student-produced response question.',
  how:[
    'You get six characters total. A leading negative sign counts as one of them.',
    'The negative sign must come first — anywhere else is an entry error.',
    'Fractions and decimals are both accepted. Enter 3/8 or 0.375; you do not have to convert.',
    'If your answer does not fit in six characters, round or truncate it — both are accepted.',
    'Do not enter a percent sign, a dollar sign, or a comma.',
    'Bluebook previews what you entered. Read the preview before moving on.'],
  why:'These are points lost to typing, not to math. They are the cheapest points on the entire test to protect.',
  sourced:'Framework, SPR format section (line 7053) and scoring section (line 2508)' },

{ id:'T-ASKED', skills:['PSD.ODV', 'PSD.TDV', 'PSD.PRB', 'PSD.INS', 'PSD.ESC'], group:'Math', name:'Answer the question that was asked',
  when:'Every multi-step problem, especially systems and word problems.',
  how:[
    'Before you start, underline what the question wants: x, or y, or x + y, or the number of student tickets.',
    'When you finish, read the question again and check that your number is that thing.',
    'The test deliberately offers the intermediate value as a choice.'],
  why:'On a system where you solve for x to get y, the value of x is sitting right there in the answer choices. This is the single most common way a strong student loses a question they fully understood.',
  sourced:'Technique — but grounded in the framework\'s own rule that every distractor encodes a common student error (line 3641).' },

{ id:'T-UNITS', skills:['PSD.RRP', 'PSD.PCT'], group:'Math', name:'Check the units before you commit',
  when:'Any context problem that mentions hours, dollars, centimeters, or percent.',
  how:[
    'Note the unit the answer must be in.',
    'Watch for questions that give minutes and ask for hours, or give a rate per week and ask about a month.',
    'A number that is right but in the wrong unit is a wrong answer.'],
  why:'Unit conversion is the most common deliberate trap in Problem-Solving and Data Analysis.',
  sourced:'Technique. Not a College Board claim.' },

/* -------------------------- reading and writing -------------------------- */
{ id:'T-PREDICT', skills:['INF.CID', 'INF.INF', 'CRF.TSP', 'CRF.CTC', 'SEC.FSS'], group:'Reading and Writing', name:'Predict before you look',
  when:'Nearly every Reading and Writing question.',
  how:[
    'Read the passage and the question. Then look away from the choices and say what the answer should be.',
    'Only then read the four options, and find the one closest to your prediction.'],
  why:'Distractors are engineered to be attractive to a student who is shopping among choices rather than holding an answer in mind. A prediction makes you immune to the pull of a choice that is true but does not answer the question.',
  sourced:'Technique — grounded in the framework\'s distractor design rule (line 3641).' },

{ id:'T-WIC-COVER', skills:['CRF.WIC'], group:'Reading and Writing', name:'Words in Context: supply your own word first',
  when:'"Which choice completes the text with the most logical and precise word or phrase?"',
  how:[
    'Cover the four choices.',
    'Read the sentence and put your own word in the blank.',
    'Uncover and pick the closest match.',
    'If two choices both seem to fit, reread the sentence for the word that signals direction — but, however, because, therefore.'],
  why:'These questions test whether the context determines the word. If you read the choices first, all four start to sound plausible, because each one was written to sound plausible.',
  sourced:'Technique. Stem wording per STYLE.md §3.' },

{ id:'T-TRANSITION', skills:['EXP.TRA'], group:'Reading and Writing', name:'Transitions: name the relationship, then pick',
  when:'"Which choice completes the text with the most logical transition?"',
  how:[
    'Read the sentence before the blank and the sentence after it.',
    'Say out loud what the second does to the first: adds to it, contrasts it, explains its cause, gives its result, or gives an example.',
    'Then find the transition in that category. Do not read the choices first.'],
  why:'There are only about five relationships being tested. Once you name the relationship, three choices usually eliminate themselves instantly.',
  sourced:'Technique. Stem wording per STYLE.md §3.' },

{ id:'T-PERIOD-TEST', skills:['SEC.BND'], group:'Reading and Writing', name:'Boundaries: the period test',
  when:'Any punctuation question with commas, semicolons, colons, or dashes in the choices.',
  how:[
    'Cover the punctuation. Ask whether the words before it could stand alone as a sentence.',
    'Ask the same about the words after it.',
    'If both sides stand alone, you need a period, a semicolon, or a comma plus and/but/or/so/for/yet/nor. A comma by itself is wrong.',
    'If only one side stands alone, a comma is usually right and a semicolon is usually wrong.'],
  why:'Boundaries questions are not testing your ear. They are testing one mechanical property: whether each side is an independent clause. The period test makes that property visible.',
  sourced:'Technique — the rule itself is standard English convention, which is the stated construct for this domain (Framework Table 10).' },

{ id:'T-EVIDENCE-CLAIM', skills:['INF.CET', 'INF.CEQ'], group:'Reading and Writing', name:'Command of Evidence: match the claim, not the topic',
  when:'"Which quotation… most effectively illustrates the claim?" or data-based versions.',
  how:[
    'Underline the exact claim in the question. It is usually narrower than the passage topic.',
    'Test each choice against that specific claim, not against the passage in general.',
    'A choice can be perfectly true and still be wrong because it supports a different claim.'],
  why:'The distractors here are usually accurate statements. Accuracy is not the test — relevance to the stated claim is.',
  sourced:'Technique. Stem wording per STYLE.md §3.' },

{ id:'T-SYNTHESIS-GOAL', skills:['EXP.RSY'], group:'Reading and Writing', name:'Rhetorical Synthesis: read the goal first',
  when:'Any question that begins with a bulleted set of student notes.',
  how:[
    'Skip the notes. Read the stated goal at the bottom first.',
    'Now read the notes knowing what you are hunting for.',
    'Pick the choice that accomplishes the stated goal, even if another choice uses more of the notes.'],
  why:'The notes are deliberately longer than needed. Reading them without a goal means reading them twice.',
  sourced:'Technique. Stem wording per STYLE.md §3.' },

/* ------------------------------- test day ------------------------------- */
{ id:'T-MODULE-ONE', group:'Test day', name:'Treat module 1 as the high-stakes module',
  when:'The first module of each section.',
  how:[
    'Do not save energy for later. Spend it in module 1.',
    'Your performance on module 1 determines whether module 2 is the harder or the easier form.',
    'Both modules count toward your score — module 1 is not a warm-up or a placement quiz you can shrug off.'],
  why:'This is documented: "Based on how you perform on the first module, the second module of questions will either be more difficult or less difficult."',
  nuance:'It is widely claimed that the easier second module caps your maximum attainable score. That is a reasonable inference from how multistage adaptive tests generally work, but College Board does not publish it, and Ascent will not state it as fact. Treat module 1 as high-stakes regardless — that advice holds either way.',
  sourced:'Framework / structure page. The score-ceiling claim is explicitly NOT sourced.' },

{ id:'T-CARELESS-AUDIT', group:'Test day', name:'Run a careless-error audit, not a content review',
  when:'The last two weeks before the test, if you are already scoring above about 1450.',
  how:[
    'Sort every miss into two piles: did not know it, versus knew it and blew it.',
    'For the second pile, write down the specific move that failed — dropped a negative, solved for the wrong variable, missed a unit, misread "least" as "greatest".',
    'Drill that move, not the topic.'],
  why:'At the top of the scale the remaining gap is four to eight questions, and most of them are process failures rather than knowledge gaps. Reviewing content you already know does not move that number.',
  nuance:'Ascent tracks this automatically. Every item names its distractor trap, so a miss on a trap answer is logged as a process error rather than a knowledge gap, and the two are reported separately.',
  sourced:'Technique. The 1500-to-1600 framing is our design position, not a College Board claim.' }

);
