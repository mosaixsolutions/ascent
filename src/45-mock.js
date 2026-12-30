/* ==========================================================================
   MOCK EXAM — faithful multistage form assembly and delivery.

   This is deliberately NOT the practice ramp. The real test is multistage
   adaptive: module 1 is a fixed broad mix of difficulties, and only the
   routing BETWEEN modules responds to performance (SPEC.md §1). Difficulty
   never reacts to a single answer inside a module.

   Forms are assembled from the bank rather than hand-authored, so a larger
   bank automatically yields more distinct forms.
   ========================================================================== */

/** Per-module composition, derived from the operational shares in SPEC.md §3–4. */
const BLUEPRINT = {
  RW: { perModule: 27, minutes: 32,
        domains: { INF: 7, CRF: 8, EXP: 5, SEC: 7 } },      // 26% / 28% / 20% / 26%
  M:  { perModule: 22, minutes: 35, sprPerModule: 6,        // ≈25% grid-in
        domains: { ALG: 8, ADV: 8, PSD: 3, GEO: 3 } }       // 35% / 35% / 15% / 15%
};

/** Band weighting per module. Module 1 is a broad mix; module 2 is routed. */
const BAND_MIX = {
  m1:     { 1: 0.30, 2: 0.40, 3: 0.30 },
  harder: { 1: 0.05, 2: 0.35, 3: 0.60 },
  easier: { 1: 0.45, 2: 0.40, 3: 0.15 }
};

/** Module 1 accuracy at or above this routes to the harder module 2.
    College Board does not publish its own cut (SPEC.md §8); this is ours and
    the UI says so. */
const ROUTE_CUT = 0.6;

/* ── assembly ────────────────────────────────────────────────────────── */

/** Draw `n` items from `pool` matching a band weighting, degrading to the
    nearest available band when the bank cannot satisfy the request. */
function drawByBand(pool, n, mix, used){
  const want = {};
  for (const b of [1, 2, 3]) want[b] = Math.round(n * (mix[b] || 0));
  // rounding can drift; settle it on the most-weighted band
  const top = Number(Object.keys(mix).sort((a, b) => mix[b] - mix[a])[0]);
  want[top] += n - Object.values(want).reduce((a, b) => a + b, 0);

  const out = [];
  const avail = b => pool.filter(q => q.band === b && !used.has(q.id));
  for (const b of [3, 2, 1]){
    let need = want[b] || 0;
    // prefer the requested band, then step outward to whatever exists
    for (const tryBand of [b, b === 1 ? 2 : b - 1, b === 3 ? 2 : b + 1, 2, 1, 3]){
      if (need <= 0) break;
      const bucket = avail(tryBand);
      while (need > 0 && bucket.length){
        const pick = bucket.splice(Math.floor(Math.random() * bucket.length), 1)[0];
        used.add(pick.id); out.push(pick); need--;
      }
    }
  }
  return out;
}

/** Order a module the way the test does: grouped by skill, easiest first
    within each group. (R&W ordering per SPEC.md §3.) */
function orderModule(items){
  const groups = {};
  for (const q of items) (groups[`${q.dom}.${q.skill}`] ||= []).push(q);
  return Object.keys(groups).sort().flatMap(k =>
    groups[k].sort((a, b) => a.band - b.band));
}

/** Build one module. `variant` is 'm1', 'harder', or 'easier'. */
function assembleModule(sec, variant, used){
  const bp = BLUEPRINT[sec], mix = BAND_MIX[variant];
  const out = [];
  for (const [dom, count] of Object.entries(bp.domains)){
    const pool = ITEMS.filter(q => q.sec === sec && q.dom === dom);
    out.push(...drawByBand(pool, count, mix, used));
  }
  // top up from anywhere in the section if a domain ran dry
  if (out.length < bp.perModule){
    const rest = ITEMS.filter(q => q.sec === sec && !used.has(q.id));
    out.push(...drawByBand(rest, bp.perModule - out.length, mix, used));
  }
  return orderModule(out.slice(0, bp.perModule));
}

/** How many items a full form needs, and whether the bank can supply them. */
function mockFeasibility(){
  const need = { RW: BLUEPRINT.RW.perModule * 2, M: BLUEPRINT.M.perModule * 2 };
  const have = { RW: ITEMS.filter(q => q.sec === 'RW').length,
                 M:  ITEMS.filter(q => q.sec === 'M').length };
  return { need, have, ok: have.RW >= need.RW && have.M >= need.M };
}

/* ── delivery state ──────────────────────────────────────────────────── */

let MOCK = null;

/** Stages of a full form: two R&W modules, a break, two Math modules. */
function startMock(){
  MOCK = {
    used: new Set(),
    stage: 0,                 // index into STAGES
    items: [],
    idx: 0,
    answers: {},              // itemId -> response
    flags: new Set(),
    perModule: [],            // { sec, variant, right, total }
    endsAt: 0,
    clockHidden: true,
    phase: 'intro'
  };
  return MOCK;
}

const STAGES = [
  { kind:'module', sec:'RW', variant:'m1' },
  { kind:'module', sec:'RW', variant:'routed' },
  { kind:'break' },
  { kind:'module', sec:'M',  variant:'m1' },
  { kind:'module', sec:'M',  variant:'routed' }
];

/** Accuracy on the module just completed, used only for routing. */
function lastModuleAccuracy(){
  const m = MOCK.perModule[MOCK.perModule.length - 1];
  return m && m.total ? m.right / m.total : 0;
}

function beginStage(){
  const st = STAGES[MOCK.stage];
  if (!st){ MOCK.phase = 'done'; return; }
  if (st.kind === 'break'){ MOCK.phase = 'break'; return; }

  let variant = st.variant;
  if (variant === 'routed')
    variant = lastModuleAccuracy() >= ROUTE_CUT ? 'harder' : 'easier';

  MOCK.items = assembleModule(st.sec, variant, MOCK.used);
  MOCK.idx = 0;
  MOCK.flags = new Set();
  MOCK.phase = 'testing';
  MOCK.variant = variant;
  MOCK.endsAt = Date.now() + BLUEPRINT[st.sec].minutes * 60000;
}

function mockRemainingMs(){
  return MOCK ? Math.max(0, MOCK.endsAt - Date.now()) : 0;
}

/** The framework allows hiding the clock only until five minutes remain. */
function mockClockVisible(){
  return !MOCK.clockHidden || mockRemainingMs() <= 5 * 60000;
}

function mockRecord(response){
  const q = MOCK.items[MOCK.idx];
  if (!q) return;
  MOCK.answers[q.id] = response;
}

function mockGoto(i){
  MOCK.idx = Math.max(0, Math.min(MOCK.items.length - 1, i));
}

function mockToggleFlag(){
  const q = MOCK.items[MOCK.idx];
  if (!q) return;
  MOCK.flags.has(q.id) ? MOCK.flags.delete(q.id) : MOCK.flags.add(q.id);
}

/** Close the current module: score it, record it, and move on.
    Answers are graded here rather than as the student goes, because the real
    test gives no feedback until the whole form is finished. */
function endModule(){
  const st = STAGES[MOCK.stage];
  let right = 0;
  for (const q of MOCK.items){
    const resp = MOCK.answers[q.id];
    const ok = resp !== undefined && isCorrect(q, resp);
    if (ok) right++;
  }
  MOCK.perModule.push({ sec: st.sec, variant: MOCK.variant,
                        right, total: MOCK.items.length,
                        items: MOCK.items.map(q => q.id) });
  MOCK.stage++;
  beginStage();
}

function mockSkipBreak(){ MOCK.stage++; beginStage(); }

/* ── results ─────────────────────────────────────────────────────────── */

/** Commit every mock answer into the long-term record, then summarise.
    Recording happens once, at the end, so a mock behaves like a real sitting
    rather than like a drill session. */
function finishMock(){
  const perSkill = {}, perDomain = {};
  let process = 0, knowledge = 0;

  for (const m of MOCK.perModule){
    for (const id of m.items){
      const q = ITEMS.find(x => x.id === id);
      if (!q) continue;
      const resp = MOCK.answers[q.id];
      const ok = resp !== undefined && isCorrect(q, resp);
      const cls = ok ? null : classify(q, resp);
      if (!ok){ cls === 'process' ? process++ : knowledge++; }
      recordAnswer(q, ok, cls);

      const dk = q.dom, sk = `${q.dom}.${q.skill}`;
      (perDomain[dk] ||= { n:0, right:0 }).n++;
      (perSkill[sk]  ||= { n:0, right:0 }).n++;
      if (ok){ perDomain[dk].right++; perSkill[sk].right++; }
    }
  }
  touchStreak();

  const bySection = {};
  for (const sec of ['RW', 'M']){
    const mods = MOCK.perModule.filter(m => m.sec === sec);
    const right = mods.reduce((a, m) => a + m.right, 0);
    const total = mods.reduce((a, m) => a + m.total, 0);
    bySection[sec] = { right, total, routed: mods[1]?.variant || null };
  }
  return { bySection, perDomain, perSkill, process, knowledge,
           projection: projectTotal() };
}
