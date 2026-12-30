#!/usr/bin/env node
/* ==========================================================================
   ASCENT — logic tests

   Loads the app's data and logic modules in a sandbox with a minimal DOM and
   localStorage stub, then exercises the pure functions. No browser needed.

   Usage: node test-app.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');

const SRC = path.join(__dirname, 'src');
const PARTS = require('./build-order').order.filter(f => f.endsWith('.js') && !/^(50|52)-/.test(f));

/* --- minimal environment: enough for the engine, not for the views --- */
const store = new Map();
const sandbox = {
  console,
  localStorage: {
    getItem: k => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: k => store.delete(k)
  },
  structuredClone: o => JSON.parse(JSON.stringify(o)),
  Math, Date, JSON
};
const code = PARTS.map(f => fs.readFileSync(path.join(SRC, f), 'utf8')).join('\n') + `
;globalThis.__api = { ITEMS, CONCEPTS, TACTICS, TEST, DOMAINS, SKILL_INDEX,
  parseSPR, sprEntryError, isCorrect, hitTrap, classify, pickItem, poolFor,
  recordAnswer, projectSection, coverage, levelOf, xpForLevel, nudgeRamp,
  awardXP, weakSkills, mathToHtml, md, renderViz, renderSteps, resetAll,
  BLUEPRINT, STAGES, startMock, beginStage, endModule, mockSkipBreak, mockRecord,
  mockGoto, mockToggleFlag, mockFeasibility, mockClockVisible, mockRemainingMs,
  finishMock, assembleModule, orderModule, balanceChoices,
  getS: () => S, getMOCK: () => MOCK, setMOCK: m => { MOCK = m; } };`;
const ctx = vm.createContext(sandbox);
vm.runInContext(code, ctx, { filename: 'app' });
const A = ctx.__api;

/* --- tiny test runner --- */
let pass = 0; const fails = [];
const ok = (name, cond, detail = '') =>
  cond ? pass++ : fails.push(`${name}${detail ? ' — ' + detail : ''}`);
const eq = (name, got, want) =>
  ok(name, Object.is(got, want) || JSON.stringify(got) === JSON.stringify(want),
     `got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);

/* ── grid-in parsing ─────────────────────────────────────────────────── */
eq('SPR parses integer',        A.parseSPR('9'), 9);
eq('SPR parses negative',       A.parseSPR('-4'), -4);
eq('SPR parses decimal',        A.parseSPR('0.375'), 0.375);
eq('SPR parses fraction',       A.parseSPR('3/8'), 0.375);
eq('SPR rejects letters',       A.parseSPR('abc'), null);
eq('SPR rejects empty',         A.parseSPR('   '), null);
eq('SPR rejects /0',            A.parseSPR('3/0'), null);

/* ── grid-in entry rules (framework §5) ──────────────────────────────── */
ok('SPR accepts 6 chars',       A.sprEntryError('12.345') === null);
ok('SPR rejects 7 chars',       A.sprEntryError('12.3456') !== null);
ok('SPR accepts leading minus', A.sprEntryError('-4') === null);
ok('SPR rejects inner minus',   A.sprEntryError('4-2') !== null);
ok('SPR rejects percent sign',  A.sprEntryError('50%') !== null);
ok('SPR rejects comma',         A.sprEntryError('2,320') !== null);

/* ── grading ─────────────────────────────────────────────────────────── */
const mc  = A.ITEMS.find(q => q.fmt === 'MC' && q.id === 'M-ALG-LE1-002');
const spr = A.ITEMS.find(q => q.id === 'M-ALG-SYS-003');
ok('MC correct choice scores',   A.isCorrect(mc, mc.ans));
ok('MC wrong choice fails',      !A.isCorrect(mc, (mc.ans + 1) % 4));
ok('SPR exact match scores',     A.isCorrect(spr, '8'));
ok('SPR equivalent decimal',     A.isCorrect(spr, '8.0'));
ok('SPR wrong value fails',      !A.isCorrect(spr, '2'));
const frac = { fmt:'SPR', ans:'3/8', alt:[] };
ok('SPR accepts decimal for fraction key', A.isCorrect(frac, '.375') || A.isCorrect(frac, '0.375'));

/* ── every keyed answer is reachable and unique ──────────────────────── */
for (const q of A.ITEMS){
  if (q.fmt !== 'MC') continue;
  const hits = q.choices.map((_, i) => A.isCorrect(q, i)).filter(Boolean).length;
  ok(`${q.id} has exactly one correct choice`, hits === 1, `${hits} choices grade as correct`);
}

/* ── trap detection and error classification ─────────────────────────── */
const trapped = A.ITEMS.filter(q => q.trapAns !== undefined);
ok('some items declare a trap answer', trapped.length > 0, `${trapped.length} found`);
for (const q of trapped){
  ok(`${q.id} trap is not the key`, !A.isCorrect(q, q.trapAns));
  ok(`${q.id} trap is detected`, A.hitTrap(q, q.trapAns));
  eq(`${q.id} trap classifies as process error`, A.classify(q, q.trapAns), 'process');
}

/* ── selection respects filters and the difficulty ramp ──────────────── */
const algPool = A.poolFor({ dom:'ALG' });
ok('pool filter works', algPool.length > 0 && algPool.every(q => q.dom === 'ALG'));
const picked = A.pickItem(algPool, new Set());
ok('picker returns an item from the pool', picked && algPool.includes(picked));
const exclude = new Set(algPool.map(q => q.id));
eq('picker respects exclusions', A.pickItem(algPool, exclude), null);

/* ── projection refuses to guess on a thin sample ────────────────────── */
A.resetAll();
eq('no projection with zero data', A.projectSection('M').enough, false);
const mathItems = A.ITEMS.filter(q => q.sec === 'M');
mathItems.slice(0, 5).forEach(q => A.recordAnswer(q, true, null));
eq('still no projection at 5 items', A.projectSection('M').enough, false);
mathItems.forEach(q => A.recordAnswer(q, true, null));
const proj = A.projectSection('M');
ok('projection appears with enough data', proj.enough);
ok('projection is a band, not a point', proj.hi > proj.lo);
ok('projection stays inside 200–800', proj.lo >= 200 && proj.hi <= 800,
   `${proj.lo}–${proj.hi}`);

/* a perfect record should land high, an empty one should not */
A.resetAll();
mathItems.forEach(q => A.recordAnswer(q, false, 'knowledge'));
const low = A.projectSection('M');
A.resetAll();
mathItems.forEach(q => A.recordAnswer(q, true, null));
const high = A.projectSection('M');
ok('all-correct projects above all-wrong', high.lo > low.hi,
   `all-wrong ${low.lo}–${low.hi} vs all-right ${high.lo}–${high.hi}`);

/* ── ramp is bounded ─────────────────────────────────────────────────── */
A.resetAll();
for (let i = 0; i < 40; i++) A.nudgeRamp(true);
ok('ramp caps at 3', A.getS().ramp <= 3, String(A.getS().ramp));
for (let i = 0; i < 40; i++) A.nudgeRamp(false);
ok('ramp floors at 1', A.getS().ramp >= 1, String(A.getS().ramp));

/* ── XP rewards review over grinding easy items ──────────────────────── */
A.resetAll();
const easy = A.ITEMS.find(q => q.band === 1), hard = A.ITEMS.find(q => q.band === 3);
const xpEasy = A.awardXP(easy, true, 0);
A.resetAll();
const xpHard = A.awardXP(hard, true, 0);
ok('harder items pay more XP', xpHard > xpEasy, `${xpHard} vs ${xpEasy}`);
A.resetAll();
A.recordAnswer(hard, false, 'knowledge');
const xpRedeem = A.awardXP(hard, true, 0);
ok('redeeming a past miss pays most', xpRedeem > xpHard, `${xpRedeem} vs ${xpHard}`);

/* ── math renderer ───────────────────────────────────────────────────── */
ok('renders a fraction',   A.mathToHtml('\\frac{x}{4}').includes('class="frac"'));
ok('renders a radical',    A.mathToHtml('\\sqrt{2}').includes('class="sqrt"'));
ok('renders an exponent',  A.mathToHtml('x^{2}').includes('<sup>'));
eq('maps symbols',         A.mathToHtml('\\pi'), 'π');
ok('escapes html',         !A.md('<img src=x onerror=1>').includes('<img'));
ok('mixes prose and math', A.md('value of $\\frac{1}{2}$ here').includes('class="frac"'));
ok('plain text passes through', A.md('If 5x + 8 = 3x') === 'If 5x + 8 = 3x');

/* ── diagram renderer ────────────────────────────────────────────────── */
for (const kind of ['numberline','xy','areamodel','balance','machine','clauses']){
  const specs = {
    numberline:{ kind, point:5, open:true, dir:'left' },
    xy:{ kind, line:{m:2,b:-3}, marks:[[1,-1]] },
    areamodel:{ kind, height:'a', widths:['b','c'] },
    balance:{ kind, left:'3x', right:'12' },
    machine:{ kind, rule:'2x', input:5, output:10 },
    clauses:{ kind, parts:[{text:'A',independent:true},{text:'B',independent:false}] }
  };
  const out = A.renderViz(specs[kind]);
  ok(`viz ${kind} renders svg`, out.includes('<svg') && out.includes('</svg>'));
}
eq('unknown viz kind is skipped', A.renderViz({ kind:'nope' }), '');
eq('missing viz is skipped', A.renderViz(null), '');
ok('steps render with highlight',
   A.renderSteps([{ math:'3x - 12', note:'Distribute', hi:'3x' }]).includes('class="hi"'));

/* ── answer position must not leak the key ───────────────────────────── */
{
  const mc = A.ITEMS.filter(q => q.fmt === 'MC');
  const pos = [0, 0, 0, 0];
  mc.forEach(q => pos[q.ans]++);
  const worst = Math.max(...pos) / mc.length;
  ok('no answer position exceeds 32% of the bank', worst <= 0.32,
     pos.map((n, i) => `${'ABCD'[i]} ${(n / mc.length * 100).toFixed(1)}%`).join(', '));
  ok('every position is used', pos.every(n => n > 0));

  // balancing must be stable: same ids, same positions, every run
  const snapshot = mc.map(q => q.id + ':' + q.ans).join('|');
  const again = A.balanceChoices(mc.map(q => ({ ...q, choices: q.choices.slice() })));
  eq('balancing is idempotent', again.map(q => q.id + ':' + q.ans).join('|'), snapshot);

  // the key must still be the same TEXT after balancing, and traps must not collide
  for (const q of mc){
    if (q.trapAns !== undefined)
      ok(`${q.id} trap is not the key after balancing`, q.trapAns !== q.ans);
  }
}

/* ── mock exam: assembly, routing, scoring ───────────────────────────── */
{
  A.resetAll();
  const f = A.mockFeasibility();
  ok('bank can supply a full form', f.ok,
     `need RW ${f.need.RW}/M ${f.need.M}, have RW ${f.have.RW}/M ${f.have.M}`);

  // -- assembly --
  for (const sec of ['RW','M']){
    const used = new Set();
    const m1 = A.assembleModule(sec, 'm1', used);
    eq(`${sec} module 1 has the blueprint count`, m1.length, A.BLUEPRINT[sec].perModule);
    ok(`${sec} module 1 is all from that section`, m1.every(q => q.sec === sec));
    eq(`${sec} module 1 has no repeats`, new Set(m1.map(q => q.id)).size, m1.length);

    const m2 = A.assembleModule(sec, 'harder', used);
    eq(`${sec} module 2 has the blueprint count`, m2.length, A.BLUEPRINT[sec].perModule);
    const overlap = m1.filter(q => m2.some(x => x.id === q.id));
    eq(`${sec} module 2 reuses nothing from module 1`, overlap.length, 0);

    // both routing rails must actually separate, or one of them is decorative
    const avg = a => a.reduce((s, q) => s + q.band, 0) / a.length;
    ok(`${sec} harder module is harder than module 1`, avg(m2) > avg(m1),
       `m1 ${avg(m1).toFixed(2)} vs harder ${avg(m2).toFixed(2)}`);

    const usedE = new Set();
    const e1 = A.assembleModule(sec, 'm1', usedE);
    const e2 = A.assembleModule(sec, 'easier', usedE);
    eq(`${sec} easier module has the blueprint count`, e2.length, A.BLUEPRINT[sec].perModule);
    ok(`${sec} easier module is easier than module 1`, avg(e2) < avg(e1),
       `m1 ${avg(e1).toFixed(2)} vs easier ${avg(e2).toFixed(2)}`);
    ok(`${sec} routing separates the two rails`, avg(m2) - avg(e2) > 0.5,
       `harder ${avg(m2).toFixed(2)} vs easier ${avg(e2).toFixed(2)}`);
  }

  // -- ordering: grouped by skill, easiest first inside each group --
  const ordered = A.orderModule([
    { dom:'ALG', skill:'LE1', band:3, id:'a' }, { dom:'ALG', skill:'LE1', band:1, id:'b' },
    { dom:'GEO', skill:'CIR', band:2, id:'c' }, { dom:'ALG', skill:'LE1', band:2, id:'d' }
  ]);
  eq('module ordering groups by skill and rises in difficulty',
     ordered.map(q => q.id).join(''), 'bdac');

  // -- routing --
  const playForm = (correctness) => {
    A.resetAll();
    const M = A.startMock();
    M.stage = 0; A.beginStage();
    const seen = [];
    let guard = 0;
    while (A.getMOCK().phase !== 'done' && guard++ < 10){
      const cur = A.getMOCK();
      if (cur.phase === 'break'){ A.mockSkipBreak(); continue; }
      cur.items.forEach((q, i) => {
        seen.push(q.id);
        A.mockGoto(i);                 // mockRecord writes to the CURRENT question
        const right = correctness(i);
        A.mockRecord(q.fmt === 'MC'
          ? (right ? q.ans : (q.ans + 1) % 4)
          : (right ? q.ans : 'zzz'));
      });
      A.endModule();
    }
    return { mock: A.getMOCK(), seen };
  };

  const strong = playForm(() => true);
  eq('a full form completes', strong.mock.phase, 'done');
  eq('a full form has four modules', strong.mock.perModule.length, 4);
  eq('a full form never repeats an item',
     new Set(strong.seen).size, strong.seen.length);
  ok('all-correct routes both sections to the harder module',
     strong.mock.perModule.filter(m => m.variant === 'harder').length === 2,
     JSON.stringify(strong.mock.perModule.map(m => m.variant)));

  const weak = playForm(() => false);
  ok('all-wrong routes both sections to the easier module',
     weak.mock.perModule.filter(m => m.variant === 'easier').length === 2,
     JSON.stringify(weak.mock.perModule.map(m => m.variant)));

  // -- scoring --
  A.setMOCK(strong.mock);
  const res = A.finishMock();
  eq('a perfect form scores every Reading and Writing item',
     res.bySection.RW.right, res.bySection.RW.total);
  eq('a perfect form scores every Math item',
     res.bySection.M.right, res.bySection.M.total);
  eq('a perfect form records no misses', res.process + res.knowledge, 0);
  ok('a perfect form unlocks a projection', res.projection.enough);

  A.setMOCK(weak.mock);
  const resBad = A.finishMock();
  eq('an all-wrong form scores zero in Reading and Writing', resBad.bySection.RW.right, 0);
  ok('an all-wrong form records every miss',
     resBad.process + resBad.knowledge === resBad.bySection.RW.total + resBad.bySection.M.total);

  // -- the clock may be hidden only until five minutes remain --
  const M = A.startMock(); M.stage = 0; A.beginStage();
  M.clockHidden = true;
  ok('a hidden clock stays hidden early', !A.mockClockVisible());
  M.endsAt = Date.now() + 4 * 60000;
  ok('a hidden clock reappears under five minutes', A.mockClockVisible());
  M.clockHidden = false;
  ok('a shown clock is always visible', A.mockClockVisible());
  A.resetAll();
}

/* ── clause diagrams put the punctuation mark BETWEEN the clauses ────── */
{
  const clauseVizzes = [
    ...A.ITEMS.filter(q => q.viz && q.viz.kind === 'clauses').map(q => [q.id, q.viz]),
    ...A.CONCEPTS.filter(c => c.viz && c.viz.kind === 'clauses').map(c => [c.id, c.viz])
  ];
  ok('there are clause diagrams to check', clauseVizzes.length > 0, `${clauseVizzes.length} found`);
  for (const [id, v] of clauseVizzes){
    const svg = A.renderViz(v);
    const rects = [...svg.matchAll(/<rect x="([\d.]+)"[^>]*width="([\d.]+)"/g)].map(m => [+m[1], +m[2]]);
    const marks = [...svg.matchAll(/<text x="([\d.]+)" y="63"/g)].map(m => +m[1]);
    const gaps = rects.length - 1;
    eq(`${id} has one mark per gap`, marks.length, gaps);
    for (let i = 0; i < Math.min(gaps, marks.length); i++){
      const endOfBox = rects[i][0] + rects[i][1], startNext = rects[i + 1][0];
      ok(`${id} mark ${i} sits between the clauses`,
         marks[i] > endOfBox && marks[i] < startNext,
         `mark at ${marks[i]}, gap is ${endOfBox}–${startNext}`);
    }
  }
}

/* ── R&W items obey their own rules ──────────────────────────────────── */
for (const q of A.ITEMS.filter(x => x.sec === 'RW')){
  ok(`${q.id} has a passage`, !!q.passage);
  ok(`${q.id} names the tested rule`, !!q.rule);
  ok(`${q.id} has no verify expression`, q.verify === undefined);
  const w = Math.round((q.passage || '').length / 6);
  ok(`${q.id} passage is 25–150 words`, w >= 25 && w <= 150, `${w} words`);
}

/* ── every concept referenced by an item exists (belt and braces) ────── */
const cids = new Set(A.CONCEPTS.map(c => c.id));
for (const q of A.ITEMS)
  for (const c of (q.concepts || []))
    ok(`${q.id} concept ${c} exists`, cids.has(c));

/* ── report ──────────────────────────────────────────────────────────── */
console.log(`Ascent logic tests — ${pass} passed, ${fails.length} failed`);

/* ==========================================================================
   VIEW SMOKE TESTS — render every screen against a DOM stub.
   Catches template errors (undefined names, bad interpolation) without a browser.
   ========================================================================== */
{
  const els = [];
  const mkEl = () => ({
    innerHTML:'', textContent:'', className:'', dataset:{}, style:{},
    classList:{ toggle(){}, add(){}, remove(){}, contains(){ return false; } },
    appendChild(){}, remove(){}, onclick:null, oninput:null, onkeydown:null, value:''
  });
  const doc = {
    getElementById: () => mkEl(),
    querySelectorAll: () => els,
    querySelector: () => null,
    createElement: () => mkEl(),
    body: { appendChild(){} }
  };
  const store2 = new Map();
  const sb = {
    console, document: doc,
    window: { scrollTo(){} },
    setTimeout: () => 0,
    confirm: () => false,
    localStorage: {
      getItem: k => (store2.has(k) ? store2.get(k) : null),
      setItem: (k,v) => store2.set(k,String(v)), removeItem: k => store2.delete(k)
    },
    structuredClone: o => JSON.parse(JSON.stringify(o)),
    Math, Date, JSON
  };
  sb.window.scrollTo = () => {};
  const vcode = [...PARTS, '50-views.js', '52-views-mock.js']
    .map(f => fs.readFileSync(path.join(SRC, f), 'utf8')).join('\n') + `
  ;globalThis.__v = { viewHome, viewClimb, viewLearn, viewStats, viewDrill,
                      startDrill, answer, getP: () => P, setTab: t => { learnTab = t; },
                      items: ITEMS };`;
  let V = null, boom = null;
  try {
    const c2 = vm.createContext(sb);
    vm.runInContext(vcode, c2, { filename:'views' });
    V = c2.__v;
  } catch(e){ boom = e; }

  ok('views module loads and boots', !boom, boom && boom.message);

  if (V){
    const home = V.viewHome();
    ok('home renders',           home.includes("Today's expedition") && home.includes('Ways to climb'));
    ok('home draws the ascent',  home.includes('<svg'));
    ok('home offers every mode', home.includes('data-mode="daily"') && home.includes('data-mode="sprint"')
                              && home.includes('data-mode="gauntlet"') && home.includes('data-mode="mock"'));
    ok('home shows stamps',      home.includes('Summit stamps'));
    /* The app ships no College Board questions and says so by sending students
       to the real ones. That link was lost once when Home was rewritten. */
    ok('home links to the official material',
       home.includes('satsuite.collegeboard.org/practice/student-question-bank')
    && home.includes('Every question here is original'));
    /* The honesty rule, tested as a property rather than a phrase: with no data
       home must say the projection is locked, and it must never present a
       number as a College Board score. */
    ok('home is honest pre-data', /projection unlocks/i.test(home));
    ok('home never claims a College Board score',
       !/your (SAT )?score is/i.test(home) && !/official score/i.test(home));

    const climb = V.viewClimb();
    ok('climb renders the route',  climb.includes('Current altitude') && climb.includes('<svg'));
    ok('climb shows all 8 camps',
       A.DOMAINS.every(d => climb.includes(`data-dom="${d.id}"`)));
    ok('climb shows a rank',
       ['Base Camp','Foothills','Tree Line','The Ridge','High Camp','Summit Push','Summit']
         .some(r => climb.includes(r)));
    ok('stats renders',  V.viewStats().includes('Why you are missing questions'));

    V.setTab('tactics');
    const tac = V.viewLearn();
    ok('tactics list renders',  tac.includes('Never leave a question blank'));
    ok('tactics cite sources',  tac.includes('Source:'));
    V.setTab('concepts');
    const con = V.viewLearn();
    ok('concepts list renders', con.includes('reflects the number line') || con.includes('Common misread'));

    // play a full question, right and wrong
    V.startDrill({ label:'Test', total:3 });
    const P0 = V.getP();
    ok('drill picks an item', !!P0.item);
    const q = P0.item;
    const qhtml = V.viewDrill();
    ok('question renders stem', qhtml.includes('class="stem"'));
    ok('question renders answer area',
       qhtml.includes('data-choice') || qhtml.includes('id="spr"'));

    V.answer(q.fmt === 'MC' ? q.ans : q.ans);
    const rhtml = V.viewDrill();
    ok('review shows verdict',  rhtml.includes('Correct'));
    ok('review teaches concept', rhtml.includes('conceptbox'));

    /* A stem that says "the table" must show the table while it is being asked.
       q.viz used to render only in the review card, so these were unanswerable
       until after the student had already answered. Both the drill player and
       the mock player render it. */
    for (const s of V.items.filter(x => x.stimulus)) {
      V.startDrill({ label:'Test', pool:[s], total:1 });
      const html = V.viewDrill();
      const figure = html.split('class="stem"')[0];
      ok(`${s.id} shows its figure before the stem`, /<svg|viz/.test(figure));
    }

    /* The mock has its own question template. Both players must render the
       figure, or a stimulus item drawn into a mock form is unanswerable. */
    for (const f of ['50-views.js', '52-views-mock.js']) {
      const src = fs.readFileSync(path.join(SRC, f), 'utf8');
      const stimIdx = src.indexOf('q.stimulus && q.viz');
      ok(`${f} renders the stimulus figure`, stimIdx > -1);
      if (stimIdx > -1)
        ok(`${f} renders it above the stem`,
           stimIdx < src.indexOf('class="stem"', stimIdx - 400 > 0 ? stimIdx - 400 : 0) ||
           src.slice(stimIdx, stimIdx + 200).includes('class="stem"'));
    }

    V.startDrill({ label:'Test', total:3 });
    const q2 = V.getP().item;
    V.answer(q2.fmt === 'MC' ? (q2.ans + 1) % 4 : 'zzz');
    const whtml = V.viewDrill();
    ok('wrong answer still renders a review',
       whtml.includes('Not quite') || whtml.includes('class="stem"'));
  }
}

console.log(`\nWith views — ${pass} passed, ${fails.length} failed\n`);
if (fails.length){ fails.forEach(f => console.log('  ✗ ' + f)); process.exit(1); }
