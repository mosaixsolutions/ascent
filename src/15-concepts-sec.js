/* ==========================================================================
   CONCEPTS — Standard English Conventions (≈26% of Reading and Writing)
   Skills: BND boundaries · FSS form, structure, and sense

   These rules are deterministic. A student who holds the underlying test —
   "can this stand alone?", "what is the actual subject?" — never has to
   remember a list.
   ========================================================================== */

CONCEPTS.push(

{ id:'C-INDEPENDENT', skills:['SEC.BND'], name:'Every boundary question is one yes-or-no test',
  idea:'Ask whether the words on each side of the punctuation could stand alone as a sentence.',
  deep:'A group of words is an independent clause when it has a subject and a verb and does not begin with a word that makes it dependent — although, because, while, since, if, when, which. Boundary questions are not testing your ear for a pause; they are testing whether each side passes that one check. Two independent clauses need real separation: a period, a semicolon, or a comma plus one of and, but, or, so, for, yet, nor. One independent and one dependent clause take a comma or nothing at all. Once you have run the test on both sides, the four answer choices sort themselves, because only one of them supplies separation of the right strength.',
  misread:'Choosing punctuation by where the sentence feels like it pauses when read aloud. Long sentences invite a comma that the grammar does not allow, and short ones invite running two complete thoughts together.',
  viz:{ kind:'clauses', mark:';',
        parts:[{ text:'the cameras record', independent:true },
               { text:'the flashes are brief', independent:true }],
        caption:'Both sides stand alone, so a comma alone is not strong enough' } },

{ id:'C-COMMASPLICE', skills:['SEC.BND'], name:'A comma is too weak to join two sentences',
  idea:'Two independent clauses joined by only a comma is a comma splice, and it is always wrong.',
  deep:'A comma separates parts within a sentence; it cannot hold two whole sentences together. There are exactly four legal repairs, and they are interchangeable in grammar though not in tone: replace the comma with a period, replace it with a semicolon, add a coordinating conjunction after it (and, but, or, so, for, yet, nor), or make one side dependent by adding a word like because or although. The test is generous here — it usually offers the splice, the run-on with no punctuation at all, and one over-strong option, so identifying that both sides are complete eliminates three choices immediately.',
  misread:'Believing a comma splice becomes acceptable when the two clauses are short or closely related. Length and closeness of meaning do not change the rule.',
  viz:{ kind:'clauses', mark:',',
        parts:[{ text:'the tide rose', independent:true },
               { text:'the nests flooded', independent:true }],
        caption:'A comma cannot do this job — it needs a period, a semicolon, or a conjunction' } },

{ id:'C-COLON', skills:['SEC.BND'], name:'A colon needs a complete sentence in front of it',
  idea:'What comes before a colon must stand alone; what follows explains, lists, or specifies it.',
  deep:'The colon is a pointer. It says "here is the thing I just promised," so the promise has to be a complete statement — and what follows does not have to be. That is the asymmetry students miss: the left side must be independent, the right side can be a single word, a list, or a full clause. This also explains the most common misuse, a colon dropped after a verb or preposition: "The team studied: squid, jellyfish, and krill" fails because "The team studied" is not a finished statement, it is a sentence waiting for its object.',
  misread:'Placing a colon wherever a list begins. The list is not the trigger — a complete statement in front of the colon is.',
  viz:{ kind:'clauses', mark:':',
        parts:[{ text:'the crew found one thing', independent:true },
               { text:'a bronze gear', independent:false }],
        caption:'Complete on the left, and the right side may be a fragment' } },

{ id:'C-SUPPLEMENT', skills:['SEC.BND'], name:'Extra information travels inside a matched pair',
  idea:'A non-essential phrase is fenced off by two commas, two dashes, or two parentheses — never a mix.',
  deep:'When information can be lifted out and leave a complete, still-accurate sentence, it is a supplement and needs punctuation on both sides. The pair must match: comma with comma, dash with dash, parenthesis with parenthesis. Half a pair is the error the test loves, because a sentence with an opening comma and no closing one reads almost fine aloud. The reliable check is to delete everything between the two marks: if what remains is a working sentence, the supplement was genuine and the marks were right; if what remains is broken, the phrase was essential and should not have been fenced at all.',
  misread:'Opening with a comma and closing with a dash, or closing with nothing. Reading aloud will not catch it — only checking that the marks match will.',
  viz:{ kind:'clauses', mark:'— —',
        parts:[{ text:'the mechanism', independent:false },
               { text:'recovered in 1901', independent:false },
               { text:'still puzzles historians', independent:false }],
        caption:'Lift out the middle and a complete sentence must remain' } },

{ id:'C-SVAGREE', skills:['SEC.FSS'], name:'The verb agrees with the subject, not the nearest noun',
  idea:'Find the actual subject, ignore everything between it and the verb, then match them.',
  deep:'English lets long modifying phrases sit between a subject and its verb, and those phrases usually end in a noun of the opposite number — which is precisely why the test builds them. In "the collection of fossilized ferns _____ housed in the basement," the subject is collection, singular, no matter that ferns sits right before the blank. The fix is mechanical: cross out every prepositional phrase (of…, in…, with…, along with…, as well as…) and every clause set off by commas, then read what is left. Note also that phrases like "along with" and "as well as" do not create a plural subject the way "and" does; only "and" genuinely joins two subjects into one plural.',
  misread:'Matching the verb to whatever noun sits closest to it. The test places a plural noun immediately before the blank in almost every one of these items.',
  viz:{ kind:'clauses', mark:'→',
        parts:[{ text:'the collection', independent:false },
               { text:'of ferns', independent:false },
               { text:'is housed', independent:false }],
        caption:'Cross out the middle phrase and the subject-verb pair is obvious' } },

{ id:'C-MODIFIER', skills:['SEC.FSS'], name:'An opening modifier grabs the very next noun',
  idea:'A descriptive phrase at the start of a sentence attaches to whatever subject follows the comma.',
  deep:'"Having studied the gears for a decade, ______" forces the next thing to be the person who did the studying. English assigns the modifier to the nearest available subject automatically, so if that subject is the wrong thing, the sentence claims something absurd — a report that studied gears, or a discovery that spent a decade working. This is why these items are answerable without reading the choices closely: decide who or what performed the action in the opening phrase, then pick the option that puts exactly that noun immediately after the comma.',
  misread:'Judging the choices by whether they sound smooth. A dangling modifier reads smoothly; it is only wrong once you ask who actually performed the opening action.',
  viz:{ kind:'clauses', mark:'→',
        parts:[{ text:'Having studied the gears', independent:false },
               { text:'Reed published her findings', independent:true }],
        caption:'The noun right after the comma must be the one that did the studying' } },

{ id:'C-POSSESSIVE', skills:['SEC.FSS'], name:'Apostrophes mark ownership, never plurals',
  idea:'its is ownership, it\'s is "it is"; students\' is plural ownership, student\'s is singular ownership.',
  deep:'Two separate systems collide here. Apostrophe-s marks possession for nouns — the biologist\'s notes, the biologists\' notes — with the apostrophe landing before the s for one owner and after the s for several. But possessive pronouns break that pattern entirely and take no apostrophe at all: its, hers, theirs, ours, yours. So an apostrophe in "it\'s" can only mean a contraction of "it is" or "it has." The test for every one of these is to read the sentence with "it is" substituted in: if it still makes sense, the apostrophe belongs; if it does not, the word is the possessive its.',
  misread:'Adding an apostrophe to make a noun plural, or reaching for "it\'s" because ownership is being expressed. Possessive pronouns are the one place where ownership takes no apostrophe.',
  viz:{ kind:'grid', rows:['its','it’s','students','students’'],
        cols:['means','test'],
        cells:[['belonging to it','no apostrophe'],
               ['it is / it has','substitute "it is"'],
               ['more than one','no apostrophe'],
               ['belonging to them','owner is plural']],
        caption:'Ownership by a pronoun is the one case that takes no apostrophe' } },

{ id:'C-TENSE', skills:['SEC.FSS'], name:'Tense places an action on a timeline relative to other actions',
  idea:'The past perfect (had done) marks an action finished before another past action.',
  deep:'English tenses are not decorations on a verb; they locate an event against a reference point. Simple past puts an action at some moment before now. Present perfect (has done) connects a past action to the present moment, which is why it clashes with a sentence that has already fixed its reference point in the past. Past perfect (had done) reaches back further still, marking one past action as finished before a second past action. So when a sentence says "by the time the survey concluded in 2021," it has planted a flag in the past, and anything completed before that flag needs the past perfect. Choosing a tense is choosing which moment you are measuring from.',
  misread:'Treating the past perfect as a fancier past tense to sprinkle in. It is only correct when there are two past events and one clearly precedes the other.',
  viz:{ kind:'clauses', mark:'→',
        parts:[{ text:'had collected samples', independent:false },
               { text:'the survey concluded', independent:false },
               { text:'now', independent:false }],
        caption:'Past perfect marks the earlier of two past events' } },

{ id:'C-PARALLELISM', skills:['SEC.FSS'], name:'Items in a series share one grammatical shape',
  idea:'Everything joined by and, or, or a comma series must take the same form.',
  deep:'When a sentence lists actions or descriptions, each entry has to be able to attach to the same stem. "The team catalogued the gears, photographed the inscriptions, and were reconstructing the mechanism" breaks because the third entry changes shape while the first two are simple past. The reliable check is to detach each item and read it against the shared beginning: "the team catalogued," "the team photographed," "the team were reconstructing" — the mismatch surfaces immediately. The same requirement governs paired constructions like not only … but also, and either … or, where whatever follows the first half must match whatever follows the second.',
  misread:'Assuming a list is parallel because all the items are verbs. Tense and form must match too, not just part of speech.',
  viz:{ kind:'clauses', mark:'+',
        parts:[{ text:'catalogued the gears', independent:false },
               { text:'photographed the text', independent:false },
               { text:'reconstructed the whole', independent:false }],
        caption:'Each item must attach cleanly to the same opening' } }

);
