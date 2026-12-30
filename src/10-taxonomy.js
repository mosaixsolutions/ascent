/* ==========================================================================
   ASCENT — Digital SAT taxonomy
   Every number here traces to research/SPEC.md. Do not edit without a citation.
   Source: Assessment Framework for the Digital SAT Suite v3.01 (Aug 2024),
           Tables 10 and 16.
   ========================================================================== */

const TEST = {
  scale:      { total: [400, 1600], section: [200, 800], step: 10 },
  sections: {
    RW: { name: 'Reading and Writing', questions: 54, modules: 2, perModule: 27, minutes: 32 },
    M:  { name: 'Math',                questions: 44, modules: 2, perModule: 22, minutes: 35 }
  },
  totalQuestions: 98,
  totalMinutes:   134,          // 2h14m
  sprShare:       0.25,         // ≈25% of Math, 8–12 questions per form
  sprMaxChars:    6             // first character may be a negative sign
};

/* Domains. `share` and `count` are of OPERATIONAL questions — pretest questions
   are unscored and their count is not published, which is why these sum below
   the section totals above. */
const DOMAINS = [
  // ---- Reading and Writing (Framework Table 10) ----
  { id:'INF', sec:'RW', name:'Information and Ideas',        share:.26, count:[12,14], color:'#5B8CFF',
    claim:'Locate, interpret, evaluate, and integrate information and ideas from texts and graphics.',
    skills:[
      { id:'CID', name:'Central Ideas and Details' },
      { id:'CET', name:'Command of Evidence: Textual' },
      { id:'CEQ', name:'Command of Evidence: Quantitative' },
      { id:'INF', name:'Inferences' }
    ]},
  { id:'CRF', sec:'RW', name:'Craft and Structure',          share:.28, count:[13,15], color:'#A57CFF',
    claim:'Determine meaning of high-utility academic words in context, evaluate texts rhetorically, and connect related texts.',
    skills:[
      { id:'WIC', name:'Words in Context' },
      { id:'TSP', name:'Text Structure and Purpose' },
      { id:'CTC', name:'Cross-Text Connections' }
    ]},
  { id:'EXP', sec:'RW', name:'Expression of Ideas',          share:.20, count:[8,12],  color:'#FF9F45',
    claim:'Revise text to improve effectiveness of written expression against a stated rhetorical goal.',
    skills:[
      { id:'RSY', name:'Rhetorical Synthesis' },
      { id:'TRA', name:'Transitions' }
    ]},
  { id:'SEC', sec:'RW', name:'Standard English Conventions', share:.26, count:[11,15], color:'#3FD6A8',
    claim:'Edit text to conform to core conventions of Standard English sentence structure, usage, and punctuation.',
    skills:[
      { id:'BND', name:'Boundaries' },
      { id:'FSS', name:'Form, Structure, and Sense' }
    ]},

  // ---- Math (Framework Table 16) ----
  { id:'ALG', sec:'M', name:'Algebra',                            share:.35, count:[13,15], color:'#FFC857',
    claim:'Interpret, create, use, represent, and solve problems using linear representations.',
    skills:[
      { id:'LE1', name:'Linear equations in one variable' },
      { id:'LE2', name:'Linear equations in two variables' },
      { id:'LFN', name:'Linear functions' },
      { id:'SYS', name:'Systems of two linear equations in two variables' },
      { id:'LIQ', name:'Linear inequalities in one or two variables' }
    ]},
  { id:'ADV', sec:'M', name:'Advanced Math',                      share:.35, count:[13,15], color:'#FF6B8A',
    claim:'Work fluently with absolute value, quadratic, exponential, polynomial, rational, radical, and other nonlinear relationships.',
    skills:[
      { id:'EQX', name:'Equivalent expressions' },
      { id:'NLE', name:'Nonlinear equations and systems' },
      { id:'NLF', name:'Nonlinear functions' }
    ]},
  { id:'PSD', sec:'M', name:'Problem-Solving and Data Analysis',  share:.15, count:[5,7],   color:'#4FD1FF',
    claim:'Apply quantitative reasoning to ratios, percentages, distributions, models, probability, and statistical claims.',
    skills:[
      { id:'RRP', name:'Ratios, rates, proportional relationships, and units' },
      { id:'PCT', name:'Percentages' },
      { id:'ODV', name:'One-variable data: distributions and measures of center and spread' },
      { id:'TDV', name:'Two-variable data: models and scatterplots' },
      { id:'PRB', name:'Probability and conditional probability' },
      { id:'INS', name:'Inference from sample statistics and margin of error' },
      { id:'ESC', name:'Evaluating statistical claims: observational studies and experiments' }
    ]},
  { id:'GEO', sec:'M', name:'Geometry and Trigonometry',          share:.15, count:[5,7],   color:'#8BE04E',
    claim:'Solve problems involving length, area, volume, angles, triangles, trigonometry, and circles.',
    skills:[
      { id:'ARV', name:'Area and volume' },
      { id:'LAT', name:'Lines, angles, and triangles' },
      { id:'RTT', name:'Right triangles and trigonometry' },
      { id:'CIR', name:'Circles' }
    ]}
];

/* Difficulty bands. The real test's routing thresholds are not published
   (SPEC.md §8), so these are OUR bands for practice targeting, not a claim
   about College Board's calibration. */
const BANDS = [
  { id:1, name:'Foundation', short:'F' },
  { id:2, name:'Core',       short:'C' },
  { id:3, name:'1600 Band',  short:'H' }
];

/* Flat lookup: 'ALG.LE1' -> {domain, skill} */
const SKILL_INDEX = (() => {
  const ix = {};
  DOMAINS.forEach(d => d.skills.forEach(s => {
    ix[d.id + '.' + s.id] = { dom: d, skill: s, key: d.id + '.' + s.id };
  }));
  return ix;
})();

const ALL_SKILL_KEYS = Object.keys(SKILL_INDEX);
const DOMAIN_BY_ID   = Object.fromEntries(DOMAINS.map(d => [d.id, d]));

/* Official College Board resources. Ascent contains no College Board questions;
   it hands students off to these. See SPEC.md §7. */
const OFFICIAL = {
  bluebook:     'https://satsuite.collegeboard.org/practice',
  questionBank: 'https://satsuite.collegeboard.org/practice/student-question-bank',
  qotd:         'https://qotd.collegeboard.org/',
  khan:         'https://www.khanacademy.org/digital-sat'
};

/* The bank. Item files push into these. */
const ITEMS    = [];   // questions
const CONCEPTS = [];   // the fundamental idea under a family of questions
const TACTICS  = [];   // test-taking technique
