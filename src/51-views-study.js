/* ==========================================================================
   STUDY COMPOSER AND MASTERY BOARD

   The bank had 800 items and five fixed ways in: a 10-question daily run, a
   review of misses, a weak-skill drill, one whole domain from the Climb, and a
   134-minute mock. None of them let a student say what to work on.

   Two screens fix that. `Build` composes a session from any combination of
   section, domain, skill, difficulty band, and format, with a live count of
   what matches. `Mastery` shows all 30 skills at once with where the student
   stands on each, and starts a targeted session from any of them.
   ========================================================================== */

/* Selection lives outside S: it is a choice being made right now, not progress
   worth persisting across devices. The last-run selection is kept so "run it
   again" costs nothing. */
let BUILD = { sec:[], dom:[], skill:[], band:[], fmt:[], len:10, teachFirst:true };

const BAND_NAME = { 1:'Foundation', 2:'Core', 3:'1600' };
const STATE_LABEL = {
  untouched:'Not started', learning:'Learning', solid:'Solid', mastered:'Mastered'
};

/** Toggle a value in one of BUILD's arrays. */
function buildToggle(key, raw){
  const val = (key === 'band') ? Number(raw) : raw;
  const arr = BUILD[key];
  const i = arr.indexOf(val);
  if (i < 0) arr.push(val); else arr.splice(i, 1);

  // Narrowing the parents invalidates children: a skill from a domain no
  // longer selected would silently keep filtering an empty set.
  if (key === 'sec'){
    const live = DOMAINS.filter(d => BUILD.sec.length === 0 || BUILD.sec.includes(d.sec)).map(d => d.id);
    BUILD.dom = BUILD.dom.filter(d => live.includes(d));
  }
  if (key === 'sec' || key === 'dom'){
    const live = liveSkillIds();
    BUILD.skill = BUILD.skill.filter(s => live.includes(s));
  }
  render();
}

/** Skill ids selectable under the current section and domain choices. */
function liveSkillIds(){
  return DOMAINS
    .filter(d => (BUILD.sec.length === 0 || BUILD.sec.includes(d.sec)) &&
                 (BUILD.dom.length === 0 || BUILD.dom.includes(d.id)))
    .flatMap(d => d.skills.map(s => s.id));
}

function buildPool(){
  return poolFor({ sec:BUILD.sec, dom:BUILD.dom, skill:BUILD.skill,
                   band:BUILD.band, fmt:BUILD.fmt });
}

/** A short sentence naming what is currently selected. */
function buildSummary(){
  const bits = [];
  if (BUILD.sec.length) bits.push(BUILD.sec.map(s => s === 'RW' ? 'Reading and Writing' : 'Math').join(' and '));
  if (BUILD.dom.length) bits.push(BUILD.dom.map(d => DOMAIN_BY_ID[d].name).join(', '));
  if (BUILD.skill.length){
    const names = BUILD.skill.map(id => {
      for (const d of DOMAINS){ const s = d.skills.find(x => x.id === id); if (s) return s.name; }
      return id;
    });
    bits.push(names.length > 2 ? `${names.length} skills` : names.join(' and '));
  }
  if (BUILD.band.length) bits.push(BUILD.band.slice().sort().map(b => BAND_NAME[b]).join(' and ') + ' only');
  if (BUILD.fmt.length === 1) bits.push(BUILD.fmt[0] === 'SPR' ? 'grid-ins only' : 'multiple choice only');
  return bits.length ? bits.join(' · ') : 'Everything in the bank';
}

/* ── chips ─────────────────────────────────────────────────────────────── */
function chipRow(key, opts){
  return `<div class="chiprow">${opts.map(o => {
    const on = BUILD[key].includes(key === 'band' ? Number(o.v) : o.v);
    const dot = o.color ? `<i class="cdot" style="background:${o.color}"></i>` : '';
    return `<button class="chip${on ? ' on' : ''}" data-build="${key}" data-val="${esc(String(o.v))}"
      aria-pressed="${on}">${dot}${esc(o.label)}${o.n !== undefined ? `<span class="cn">${o.n}</span>` : ''}</button>`;
  }).join('')}</div>`;
}

function viewStudy(){
  const pool = buildPool();
  const max = pool.length;
  const len = Math.min(BUILD.len, max) || 0;

  const secOpts = [
    { v:'RW', label:'Reading and Writing', n:poolFor({ sec:'RW' }).length },
    { v:'M',  label:'Math',                n:poolFor({ sec:'M'  }).length }
  ];
  const domOpts = DOMAINS
    .filter(d => BUILD.sec.length === 0 || BUILD.sec.includes(d.sec))
    .map(d => ({ v:d.id, label:d.name, color:d.color, n:poolFor({ dom:d.id }).length }));

  const skillGroups = DOMAINS
    .filter(d => (BUILD.sec.length === 0 || BUILD.sec.includes(d.sec)) &&
                 (BUILD.dom.length === 0 || BUILD.dom.includes(d.id)));
  const showSkills = BUILD.dom.length > 0;

  const bandOpts = [1,2,3].map(b => ({ v:b, label:BAND_NAME[b], n:poolFor({ band:b }).length }));
  const fmtOpts = [
    { v:'MC',  label:'Multiple choice', n:poolFor({ fmt:'MC'  }).length },
    { v:'SPR', label:'Grid-in',         n:poolFor({ fmt:'SPR' }).length }
  ];

  const lens = [5, 10, 20, 30].filter(n => n <= Math.max(max, 5));

  return `${topbar()}
  <div class="card build-head">
    <div class="card-label">Build a session</div>
    <h2 class="bh">What do you want to work on?</h2>
    <p class="muted bsum">${esc(buildSummary())}</p>
  </div>

  <div class="card">
    <div class="card-label">Section</div>
    ${chipRow('sec', secOpts)}

    <div class="card-label sp">Domain</div>
    ${chipRow('dom', domOpts)}

    ${showSkills ? `<div class="card-label sp">Skill</div>
      ${skillGroups.map(d => `
        <div class="skgrp">
          <div class="skgrp-h" style="color:${d.color}">${esc(d.name)}</div>
          ${chipRow('skill', d.skills.map(s => ({
            v:s.id, label:s.name, n:poolFor({ dom:d.id, skill:s.id }).length })))}
        </div>`).join('')}`
      : `<p class="muted hint sp">Pick a domain to choose individual skills.</p>`}

    <div class="card-label sp">Difficulty</div>
    ${chipRow('band', bandOpts)}

    <div class="card-label sp">Format</div>
    ${chipRow('fmt', fmtOpts)}
  </div>

  <div class="card">
    <div class="card-label">Length</div>
    <div class="chiprow">
      ${lens.map(n => `<button class="chip${BUILD.len === n ? ' on' : ''}" data-len="${n}"
         aria-pressed="${BUILD.len === n}">${n} questions</button>`).join('')}
    </div>
    <label class="tswitch">
      <input type="checkbox" data-teachfirst ${BUILD.teachFirst ? 'checked' : ''}>
      <span><strong>Teach me first.</strong> Open with the concept and the tactic for
      any skill I have not worked on yet, instead of waiting for a wrong answer.</span>
    </label>
  </div>

  <div class="card matchbar${max === 0 ? ' empty' : ''}">
    <div class="mcount"><b>${max}</b><span>question${max === 1 ? '' : 's'} match</span></div>
    ${max === 0
      ? `<p class="muted">Nothing in the bank matches that combination. Widen the difficulty or clear a filter.</p>
         <button class="btn" data-act="buildclear">Clear all filters</button>`
      : `<div class="btn-row">
           <button class="btn primary" data-act="buildstart">Start ${len} question${len === 1 ? '' : 's'}</button>
           <button class="btn" data-act="buildclear">Clear</button>
         </div>`}
  </div>`;
}

/* ── mastery board ─────────────────────────────────────────────────────── */
function viewMastery(){
  const board = masteryBoard();
  const all = board.flatMap(g => g.skills);
  const counts = { untouched:0, learning:0, solid:0, mastered:0 };
  all.forEach(s => counts[s.state]++);

  return `${topbar()}
  <div class="card build-head">
    <div class="card-label">Mastery</div>
    <h2 class="bh">Thirty skills. ${counts.mastered} mastered.</h2>
    <p class="muted bsum">Every skill the digital SAT tests. The bar is how much of each skill you have worked through; the label is how well. Tap one to drill it.</p>
    <div class="statestrip">
      ${['mastered','solid','learning','untouched'].map(k =>
        `<div class="ss ss-${k}"><b>${counts[k]}</b><span>${STATE_LABEL[k]}</span></div>`).join('')}
    </div>
  </div>

  ${board.map(g => `
    <div class="card">
      <div class="card-label" style="color:${g.dom.color}">${esc(g.dom.name)}</div>
      <div class="skillgrid">
        ${g.skills.map(s => `
          <button class="skcell st-${s.state}" data-skill="${g.dom.id}:${s.id}"
                  style="--c:${g.dom.color}">
            <span class="skname">${esc(s.name)}</span>
            <span class="skmeter"><i style="width:${Math.round((s.n ? s.seen / s.n : 0) * 100)}%"></i></span>
            <span class="skmeta">
              <span class="skstate">${STATE_LABEL[s.state]}</span>
              <span class="skn">${s.seen ? `${s.seen}/${s.n} seen · ${Math.round(s.acc * 100)}%` : `${s.n} items`}</span>
            </span>
          </button>`).join('')}
      </div>
    </div>`).join('')}`;
}
