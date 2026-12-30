/* ==========================================================================
   SUMMIT STAMPS AND ALTITUDE

   The app tracked XP, a streak and a combo, and nothing else. Nothing was ever
   awarded, nothing unlocked, and a session ended on a bare percentage.

   Altitude is the expedition's single readable number: how far up the student
   actually is, weighted by item difficulty and by how firmly each item is held.
   Stamps are what you collect on the way up. Both are derived from progress
   already recorded, so they are correct on a device that has been studying for
   weeks before this code existed.
   ========================================================================== */

/** Metres an item is worth at full mastery, by difficulty band. */
const ALT_PER_BAND = { 1: 20, 2: 35, 3: 55 };

/* Altitude is how far up you actually are, not how many steps you have taken.
   Each item contributes its band's metres scaled by its Leitner box, so the
   total can never exceed the summit — and reviewing an item you had slipped on
   genuinely regains height, which counting raw correct answers did not.

   Counting every correct answer instead let altitude pass the summit, so
   "metres to the summit" went negative and the climber walked off the ridge. */
function altitudeOf(){
  let m = 0;
  for (const q of ITEMS){
    const r = S.items[q.id];
    if (!r || !r.n) continue;
    m += (ALT_PER_BAND[q.band] || 25) * Math.min(1, (r.box || 0) / 5);
  }
  return Math.round(m);
}

/* Camps sit at real altitudes on the way up. The summit is the total the bank
   can pay out, so "metres to the summit" is an honest distance, not a bar that
   secretly rescales. */
function summitAltitude(){
  return ITEMS.reduce((m, q) => m + (ALT_PER_BAND[q.band] || 25), 0);
}

/* ── stamps ────────────────────────────────────────────────────────────────
   Each stamp names a condition on state that is already recorded. `test`
   returns true when earned; `progress` returns [done, needed] so a locked
   stamp can still show how close it is. */
const STAMPS = [
  { id:'first-light', icon:'🌄', name:'First Light', what:'Answer your first question',
    progress:() => [Math.min(1, seenCount()), 1] },
  { id:'rope-up', icon:'🪢', name:'Rope Up', what:'Answer 50 questions',
    progress:() => [seenCount(), 50] },
  { id:'crampons', icon:'⛏', name:'Crampons On', what:'Answer 250 questions',
    progress:() => [seenCount(), 250] },
  { id:'compass', icon:'🧭', name:'True North', what:'Work on all eight domains',
    progress:() => [DOMAINS.filter(d => poolFor({ dom:d.id })
                      .some(q => S.items[q.id]?.n)).length, 8] },
  { id:'streak-7', icon:'🔥', name:'Seven Days', what:'Study seven days in a row',
    progress:() => [S.streak.n, 7] },
  { id:'streak-30', icon:'❄', name:'Thirty Days', what:'Study thirty days in a row',
    progress:() => [S.streak.n, 30] },
  { id:'combo-10', icon:'⚡', name:'Clean Run', what:'Answer ten in a row correctly',
    progress:() => [S.best.combo, 10] },
  { id:'first-skill', icon:'🏳', name:'Flag Planted', what:'Master any one skill',
    progress:() => [masteredSkillCount(), 1] },
  { id:'five-skills', icon:'🗻', name:'High Camp', what:'Master five skills',
    progress:() => [masteredSkillCount(), 5] },
  { id:'all-rw', icon:'📖', name:'Verbal Ridge', what:'Master every Reading and Writing skill',
    progress:() => [masteredSkillCount('RW'), 11] },
  { id:'all-math', icon:'📐', name:'Numeric Ridge', what:'Master every Math skill',
    progress:() => [masteredSkillCount('M'), 19] },
  { id:'mock-1', icon:'⏱', name:'Dress Rehearsal', what:'Finish a full mock exam',
    progress:() => [S.mocksDone || 0, 1] },
  { id:'redeem-25', icon:'🔁', name:'Second Ascent', what:'Get 25 past misses right',
    progress:() => [redeemedCount(), 25] },
  { id:'summit', icon:'🏔', name:'Summit', what:'Master all thirty skills',
    progress:() => [masteredSkillCount(), 30] }
];

function seenCount(){
  return Object.values(S.items).reduce((n, r) => n + (r.n || 0), 0);
}
function masteredSkillCount(sec){
  let n = 0;
  for (const d of DOMAINS){
    if (sec && d.sec !== sec) continue;
    for (const sk of d.skills)
      if (skillProgress(d.id, sk.id).state === 'mastered') n++;
  }
  return n;
}
/** Items once answered wrong and since answered right. */
function redeemedCount(){
  return Object.values(S.items).filter(r => r.wrong > 0 && r.right > 0).length;
}

function stampState(st){
  const [done, need] = st.progress();
  return { ...st, done:Math.min(done, need), need, earned:done >= need,
           frac:need ? Math.min(1, done / need) : 0 };
}
function allStamps(){ return STAMPS.map(stampState); }
function earnedStamps(){ return allStamps().filter(s => s.earned); }

/** Stamps earned since a snapshot — used to celebrate at the end of a session
    rather than silently. */
function stampsSince(before){
  const now = new Set(earnedStamps().map(s => s.id));
  return allStamps().filter(s => s.earned && !before.has(s.id));
}
function stampSnapshot(){ return new Set(earnedStamps().map(s => s.id)); }

/* ── the day's expedition ──────────────────────────────────────────────────
   Three goals, reset daily, derived from counters rather than stored as their
   own state so they cannot drift out of sync with what actually happened. */
function todayKey(){ return new Date().toISOString().slice(0, 10); }

function expedition(){
  if (!S.day || S.day.key !== todayKey())
    S.day = { key:todayKey(), answered:0, right:0, redeemed:0, bestCombo:0, metres:0 };
  const d = S.day;
  return [
    { id:'answer', label:'Answer 15 questions', done:d.answered, need:15, metres:120 },
    { id:'combo',  label:'Reach a 5 in a row',  done:d.bestCombo, need:5,  metres:150 },
    { id:'redeem', label:'Redeem 3 past misses', done:d.redeemed, need:3, metres:200 }
  ].map(g => ({ ...g, frac:Math.min(1, g.done / g.need), complete:g.done >= g.need }));
}

/** Record one answer against today's expedition. Called from recordAnswer. */
function noteDay(item, correct, wasWrongBefore, combo){
  if (!S.day || S.day.key !== todayKey())
    S.day = { key:todayKey(), answered:0, right:0, redeemed:0, bestCombo:0, metres:0 };
  const d = S.day;
  d.answered++;
  if (correct){
    d.right++;
    d.metres += ALT_PER_BAND[item.band] || 25;
    if (wasWrongBefore) d.redeemed++;
  }
  d.bestCombo = Math.max(d.bestCombo, combo || 0);
}
