/* ==========================================================================
   ENGINE — state, selection, grading, progress.

   Everything lives in localStorage on the device. Nothing is sent anywhere.
   ========================================================================== */

const KEY = 'ascent.v1';
const DAY = 864e5;
const today = () => Math.floor(Date.now() / DAY);

const BLANK = {
  v: 1,
  xp: 0,
  streak: { n: 0, last: null },
  items:  {},   // id -> { n, right, wrong, box, due }
  skills: {},   // 'ALG.LE1' -> { n, right }
  errs:   { process: 0, knowledge: 0, log: [] },  // log: recent misses for diagnostics
  ramp:   2.0,  // current drill difficulty, 1..3
  best:   { combo: 0 },
  day:    null,          // today's expedition, rebuilt when the date rolls over
  mocksDone: 0,
  seenTactics: []
};

let S = load();

function load(){
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return structuredClone(BLANK);
    const parsed = JSON.parse(raw);
    return { ...structuredClone(BLANK), ...parsed };
  } catch(e){ return structuredClone(BLANK); }
}
function save(){
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e){}
}
function resetAll(){ S = structuredClone(BLANK); save(); }

/* ── streak ──────────────────────────────────────────────────────────── */
function touchStreak(){
  const t = today();
  if (S.streak.last === t) return;
  S.streak.n = (S.streak.last === t - 1) ? S.streak.n + 1 : 1;
  S.streak.last = t;
  save();
}

/* ── item records ────────────────────────────────────────────────────── */
const rec = id => (S.items[id] ||= { n:0, right:0, wrong:0, box:0, due:0 });

/** Leitner intervals in days, by box. */
const BOX_DAYS = [0, 1, 2, 4, 8, 16];

function recordAnswer(item, correct, classification){
  const r = rec(item.id);
  const wasWrong = (r.wrong || 0) > 0;   // read before this answer changes it
  r.n++;
  if (correct){
    r.right++;
    r.box = Math.min(5, r.box + 1);
  } else {
    r.wrong++;
    r.box = Math.max(1, r.box - 1);   // a miss drops a level but never past 1
  }
  r.due = today() + BOX_DAYS[r.box];

  const k = `${item.dom}.${item.skill}`;
  const sk = (S.skills[k] ||= { n:0, right:0 });
  sk.n++; if (correct) sk.right++;

  // The day's expedition is fed here rather than from the player, so a mock
  // exam and a drill both count and neither can forget to report.
  if (typeof noteDay === 'function') noteDay(item, correct, wasWrong, S.__combo || 0);

  if (!correct){
    S.errs[classification]++;
    S.errs.log.unshift({ id:item.id, k, kind:classification, t:Date.now() });
    S.errs.log = S.errs.log.slice(0, 120);
  }
  save();
}

/* ── grading ─────────────────────────────────────────────────────────── */

/** Normalise a student's grid-in entry to a number, or null if unparseable. */
function parseSPR(raw){
  const t = String(raw).trim();
  if (!t) return null;
  if (/^-?\d*\.?\d*$/.test(t) && /\d/.test(t)) return Number(t);
  const f = t.match(/^(-?\d+)\/(\d+)$/);
  if (f && Number(f[2]) !== 0) return Number(f[1]) / Number(f[2]);
  return null;
}

/** Framework: up to six characters, and a minus sign only in the leading position. */
function sprEntryError(raw){
  const t = String(raw);
  if (t.length > TEST.sprMaxChars) return `Only ${TEST.sprMaxChars} characters fit`;
  if (t.includes('-') && t.indexOf('-') !== 0) return 'A negative sign must come first';
  if (/[%$,]/.test(t)) return 'No percent, dollar, or comma signs';
  return null;
}

function isCorrect(item, response){
  if (item.fmt === 'MC') return response === item.ans;
  const got = parseSPR(response);
  if (got === null) return false;
  const keys = [item.ans, ...(item.alt || [])].map(parseSPR).filter(v => v !== null);
  // `tol` accepts a rounded or truncated entry, which the test explicitly allows
  // when the exact value does not fit in six characters.
  const tol = item.tol ?? 1e-9;
  return keys.some(k => Math.abs(got - k) <= tol);
}

/** Did the student fall for this item's named trap? */
function hitTrap(item, response){
  if (item.trapAns === undefined) return false;
  if (item.fmt === 'MC') return response === item.trapAns;
  const got = parseSPR(response), tr = parseSPR(item.trapAns);
  return got !== null && tr !== null && Math.abs(got - tr) < 1e-9;
}

/** Split a miss into a process error (knew it, blew it) or a knowledge gap.
    Falling for the named trap is a process error. So is missing an item on a
    skill the student otherwise handles well. */
function classify(item, response){
  if (hitTrap(item, response)) return 'process';
  const sk = S.skills[`${item.dom}.${item.skill}`];
  if (sk && sk.n >= 4 && sk.right / sk.n >= 0.7) return 'process';
  return 'knowledge';
}

/* ── XP ──────────────────────────────────────────────────────────────── */
function awardXP(item, correct, combo){
  if (!correct) return 0;
  const r = rec(item.id);
  let xp = 6 + item.band * 4;                 // harder items pay more
  if (r.wrong > 0) xp = Math.round(xp * 1.6); // reviewing a past miss pays most
  xp += Math.min(10, Math.floor(combo / 2) * 2);
  S.xp += xp; save();
  return xp;
}
const levelOf = xp => Math.floor(Math.sqrt(xp / 45)) + 1;
const xpForLevel = L => Math.pow(L - 1, 2) * 45;

/* ── selection ───────────────────────────────────────────────────────── */

/** Practice/drill: continuous ramp. Difficulty rises on a correct answer and
    eases faster on a miss, with a floor so a bad streak cannot spiral.
    NOTE: this is deliberately NOT how the real test behaves — see mock mode. */
function nudgeRamp(correct){
  S.ramp = Math.max(1, Math.min(3, S.ramp + (correct ? 0.34 : -0.5)));
  save();
}

/** Filter the bank. Every field accepts a single value or an array of them;
    an empty array or a missing field means "no constraint on this". The
    single-value form is what the Climb and the weak-skill card have always
    passed, and it still works. */
function poolFor(filter = {}){
  const ok = (want, got) =>
    want === undefined || want === null ||
    (Array.isArray(want) ? (want.length === 0 || want.includes(got)) : want === got);
  return ITEMS.filter(q =>
    ok(filter.sec,   q.sec)   && ok(filter.dom,  q.dom) &&
    ok(filter.skill, q.skill) && ok(filter.band, q.band) &&
    ok(filter.fmt,   q.fmt));
}

/** Where the student stands on one skill. `state` is the word the mastery
    board shows; the thresholds are ours, not College Board's. */
function skillProgress(dom, skill){
  const pool = poolFor({ dom, skill });
  let seen = 0, right = 0, tries = 0, mastered = 0;
  for (const q of pool){
    const r = S.items[q.id];
    if (!r || !r.n) continue;
    seen++; right += r.right; tries += r.n;
    if ((r.box || 0) >= 4) mastered++;
  }
  const acc = tries ? right / tries : 0;
  const frac = pool.length ? mastered / pool.length : 0;
  let state = 'untouched';
  if (seen > 0) state = 'learning';
  if (seen >= Math.min(4, pool.length) && acc >= 0.7) state = 'solid';
  if (pool.length && frac >= 0.6 && acc >= 0.8) state = 'mastered';
  return { n: pool.length, seen, tries, right, acc, mastered, frac, state };
}

/** Every skill in the taxonomy with its progress, grouped by domain. */
function masteryBoard(){
  return DOMAINS.map(d => ({
    dom: d,
    skills: d.skills.map(sk => ({ id: sk.id, name: sk.name, ...skillProgress(d.id, sk.id) }))
  }));
}

/** Score a candidate: due-for-review beats unseen, unseen beats fresh repeats,
    and items near the target band beat items far from it. */
function pickItem(pool, exclude = new Set()){
  const target = Math.round(S.ramp), t = today();
  let best = null, bestScore = -Infinity;
  for (const q of pool){
    if (exclude.has(q.id)) continue;
    const r = S.items[q.id];
    let sc = 0;
    if (!r) sc += 55;                              // never seen
    else if (r.due && r.due <= t) sc += 85;        // due for spaced review
    else sc += Math.max(0, 30 - r.n * 9);          // recently drilled, deprioritise
    if (r && r.wrong > r.right) sc += 26;          // still shaky
    sc -= Math.abs(q.band - target) * 22;          // stay near the target band
    sc += Math.random() * 12;                      // keep sessions from repeating
    if (sc > bestScore){ bestScore = sc; best = q; }
  }
  return best;
}

/** The skills the student is weakest on, for the Base Camp callout. */
function weakSkills(limit = 3){
  return Object.entries(S.skills)
    .filter(([, v]) => v.n >= 3)
    .map(([k, v]) => ({ k, acc: v.right / v.n, n: v.n }))
    .sort((a, b) => a.acc - b.acc)
    .slice(0, limit);
}

/* ── projected score ─────────────────────────────────────────────────── */

/** An honest estimate. College Board does not publish the raw-to-scaled
    conversion for adaptive forms (SPEC.md §2), so this returns a BAND and
    refuses to report anything at all on a thin sample. */
function projectSection(sec){
  const answered = ITEMS.filter(q => q.sec === sec && S.items[q.id]?.n);
  if (answered.length < 12) return { enough:false, n:answered.length, need:12 };
  let w = 0, got = 0;
  for (const q of answered){
    const r = S.items[q.id];
    const weight = q.band;              // hard items count for more
    w += weight;
    got += weight * (r.right / r.n);
  }
  const acc = got / w;
  const mid = 200 + Math.round((600 * Math.pow(acc, 1.15)) / 10) * 10;
  // the band widens when the sample is thin
  const spread = Math.max(30, Math.round(150 / Math.sqrt(answered.length) / 10) * 10);
  return { enough:true, n:answered.length,
           lo: Math.max(200, mid - spread), hi: Math.min(800, mid + spread) };
}

function projectTotal(){
  const rw = projectSection('RW'), m = projectSection('M');
  if (!rw.enough || !m.enough) return { enough:false, rw, m };
  return { enough:true, rw, m, lo: rw.lo + m.lo, hi: rw.hi + m.hi };
}

/* ── coverage ────────────────────────────────────────────────────────── */
function coverage(){
  const total = ITEMS.length;
  const touched = ITEMS.filter(q => S.items[q.id]?.n).length;
  const mastered = ITEMS.filter(q => (S.items[q.id]?.box || 0) >= 4).length;
  return { total, touched, mastered, pct: total ? touched / total : 0 };
}
