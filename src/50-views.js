/* ==========================================================================
   VIEWS — screens and the question player.
   ========================================================================== */

const $app = document.getElementById('app');
let VIEW = 'home';
let P = null;   // active player session

const LTR = ['A','B','C','D'];
const conceptById = id => CONCEPTS.find(c => c.id === id);
const tacticById  = id => TACTICS.find(t => t.id === id);
const skillName   = k => SKILL_INDEX[k] ? SKILL_INDEX[k].skill.name : k;
const domOf       = k => SKILL_INDEX[k] ? SKILL_INDEX[k].dom : null;

function go(v, opts){
  VIEW = v;
  if (v === 'drill') startDrill(opts);
  render();
  window.scrollTo({ top:0, behavior:'instant' });
}

function render(){
  const views = { home:viewHome, climb:viewClimb, drill:viewDrill, learn:viewLearn,
                  stats:viewStats, mock:viewMock, study:viewStudy, mastery:viewMastery,
                  stamps:viewStamps };
  $app.innerHTML = `<div class="screen">${(views[VIEW] || viewHome)()}</div>`;
  document.querySelectorAll('nav button').forEach(b =>
    b.classList.toggle('on', b.dataset.go === VIEW));
  bind();
}

function topbar(){
  const L = levelOf(S.xp);
  return `<div class="topbar">
    <div class="brand">
      <svg viewBox="0 0 64 64" fill="none"><path d="M12 46 L32 16 L52 46 Z" stroke="#F5C542" stroke-width="5" stroke-linejoin="round"/></svg>
      Ascent
    </div>
    <div class="sp"></div>
    <span class="pill">Lv ${L}</span>
    <span class="pill flame">🔥 ${S.streak.n}</span>
  </div>`;
}

/* ── Base Camp ───────────────────────────────────────────────────────── */
/* viewHome now lives in 53-views-summit.js — the expedition dashboard. */

/** semicircular gauge across the 400–1600 range */
function arcGauge(proj){
  const W = 280, H = 168, cx = 140, cy = 130, r = 104;
  const pt = (frac) => {
    const a = Math.PI * (1 - frac);
    return [cx + r * Math.cos(a), cy - r * Math.sin(a)];
  };
  const arc = (f0, f1, col, w) => {
    const [x0,y0] = pt(f0), [x1,y1] = pt(f1);
    return `<path d="M${x0} ${y0} A${r} ${r} 0 ${f1-f0 > .5 ? 1 : 0} 1 ${x1} ${y1}"
             stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  };
  const f = v => Math.max(0, Math.min(1, (v - 400) / 1200));
  let s = arc(0, 1, 'rgba(255,255,255,.08)', 13);
  if (proj.enough) s += arc(f(proj.lo), f(proj.hi), '#F5C542', 13);
  s += `<text x="${cx - r}" y="${cy + 26}" fill="#6C7994" font-size="11" text-anchor="middle">400</text>
        <text x="${cx + r}" y="${cy + 26}" fill="#6C7994" font-size="11" text-anchor="middle">1600</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Projected score band">${s}</svg>`;
}

/* ── The Climb ───────────────────────────────────────────────────────── */

/* Eight camps up one mountain, in test order: Reading and Writing, then Math.
   Positions are hand-placed so the route reads as a switchback. */
const CAMPS = [[62,592],[252,540],[106,484],[288,428],[132,372],[270,314],[146,252],[210,176]];

const RANKS = [[0,'Base Camp'],[.08,'Foothills'],[.20,'Tree Line'],[.38,'The Ridge'],
               [.58,'High Camp'],[.78,'Summit Push'],[.94,'Summit']];
function rankOf(frac){ let r = RANKS[0][1]; for (const [t, n] of RANKS) if (frac >= t) r = n; return r; }

function domainProgress(d){
  const pool = poolFor({ dom:d.id });
  const seen = pool.filter(q => S.items[q.id]?.n).length;
  const mastered = pool.filter(q => (S.items[q.id]?.box || 0) >= 4).length;
  return { n:pool.length, seen, mastered, frac: pool.length ? mastered / pool.length : 0 };
}

/** progress ring around a camp node */
function ring(cx, cy, r, frac, col){
  if (frac <= 0) return '';
  if (frac >= .999)
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${col}" stroke-width="3.5"/>`;
  const a0 = -Math.PI / 2, a1 = a0 + 2 * Math.PI * frac;
  const p = a => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `<path d="M${x0} ${y0} A${r} ${r} 0 ${frac > .5 ? 1 : 0} 1 ${x1} ${y1}"
           stroke="${col}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
}

function viewClimb(){
  const cov = coverage();
  const overall = cov.total ? cov.mastered / cov.total : 0;
  const prog = DOMAINS.map(domainProgress);
  // the climber stands at the last camp with any progress
  let here = -1;
  prog.forEach((p, i) => { if (p.seen > 0) here = i; });

  const route = CAMPS.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ') + ' L196 104';
  // Only light a segment when BOTH of its camps have real progress. Drawing one
  // continuous gold line to the highest visited camp would claim progress on
  // camps that have no items yet.
  const doneSegs = [];
  for (let i = 0; i < CAMPS.length - 1; i++)
    if (prog[i].seen > 0 && prog[i + 1].seen > 0)
      doneSegs.push(`M${CAMPS[i][0]} ${CAMPS[i][1]} L${CAMPS[i + 1][0]} ${CAMPS[i + 1][1]}`);

  let svg = `
  <defs>
    <linearGradient id="mtnF" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#22314F"/><stop offset="1" stop-color="#0A0F1C"/></linearGradient>
    <linearGradient id="mtnB" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#151E32"/><stop offset="1" stop-color="#090D18"/></linearGradient>
    <radialGradient id="glow" cx="50%" cy="50%">
      <stop offset="0" stop-color="#F5C542" stop-opacity=".55"/>
      <stop offset="1" stop-color="#F5C542" stop-opacity="0"/></radialGradient>
  </defs>
  <path d="M-30 640 L110 292 L206 424 L306 236 L410 640 Z" fill="url(#mtnB)"/>
  <path d="M-30 640 L196 82 L410 640 Z" fill="url(#mtnF)"/>
  <path d="M196 82 L154 154 L176 172 L196 142 L219 178 L241 150 Z" fill="rgba(255,255,255,.16)"/>
  <circle cx="196" cy="90" r="52" fill="url(#glow)"/>
  <text x="196" y="60" fill="#F5C542" font-size="15" font-weight="750" text-anchor="middle"
        letter-spacing="2">1600</text>
  <path d="${route}" stroke="rgba(255,255,255,.16)" stroke-width="2.5" fill="none"
        stroke-dasharray="7 7" stroke-linejoin="round" stroke-linecap="round"/>`;

  doneSegs.forEach(d => {
    svg += `<path d="${d}" stroke="#F5C542" stroke-width="3" fill="none"
             stroke-linejoin="round" stroke-linecap="round" opacity=".85"/>`;
  });

  DOMAINS.forEach((d, i) => {
    const [x, y] = CAMPS[i], p = prog[i];
    const live = p.n > 0;
    svg += `<g data-act="drilldom" data-dom="${d.id}" style="cursor:${live ? 'pointer' : 'default'}">
      <circle cx="${x}" cy="${y}" r="19" fill="#0B1020" stroke="${live ? d.color : 'rgba(255,255,255,.18)'}"
              stroke-width="1.6" opacity="${live ? 1 : .5}"/>
      ${ring(x, y, 19, p.frac, d.color)}
      <text x="${x}" y="${y + 5}" fill="${live ? d.color : '#4A5570'}" font-size="12.5"
            font-weight="750" text-anchor="middle">${d.id}</text>
      <text x="${x}" y="${y + 34}" fill="#8894AC" font-size="10.5" text-anchor="middle">${p.seen}/${p.n}</text>
    </g>`;
  });

  if (here >= 0){
    const [cx, cy] = CAMPS[here];
    svg += `<circle cx="${cx}" cy="${cy - 30}" r="5" fill="#E9EEF9"/>
            <text x="${cx}" y="${cy - 40}" fill="#E9EEF9" font-size="10" font-weight="700"
                  text-anchor="middle">YOU</text>`;
  }

  return `${topbar()}
  <div class="card hero" style="padding:16px 12px 12px">
    <div style="text-align:center;margin-bottom:4px">
      <div style="font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--ink-dim);font-weight:700">Current altitude</div>
      <div style="font-size:26px;font-weight:750;letter-spacing:-.02em;color:var(--gold)">${rankOf(overall)}</div>
      <div class="note">${cov.mastered} of ${cov.total} questions mastered</div>
    </div>
    <svg viewBox="0 0 380 640" role="img" aria-label="The climb"
         style="width:100%;max-width:330px;height:auto;display:block;margin:0 auto">${svg}</svg>
  </div>
  <div class="card">
    <div class="card-label">Camps</div>
    ${DOMAINS.map((d, i) => {
      const p = prog[i];
      return `<div class="srow">
        <span class="dot" style="background:${p.n ? d.color : '#3A4358'}"></span>
        <span class="nm">${esc(d.name)}<div class="note">${TEST.sections[d.sec].name} · ${d.skills.length} skills · ${p.seen}/${p.n} seen</div></span>
        <button class="btn" style="width:auto;padding:9px 14px;font-size:13px"
                data-act="drilldom" data-dom="${d.id}" ${p.n ? '' : 'disabled'}>
          ${p.n ? 'Climb' : 'Soon'}</button>
      </div>`;
    }).join('')}
  </div>`;
}

/* ── Drill ───────────────────────────────────────────────────────────── */
function startDrill(opts = {}){
  const filter = opts.filter || {};
  let pool = opts.pool || poolFor(filter);
  if (opts.mode === 'review')
    pool = ITEMS.filter(q => (S.items[q.id]?.wrong || 0) > 0);
  if (!pool.length) pool = ITEMS.slice();
  P = { pool, mode:opts.mode || 'drill', label:opts.label || 'Practice',
        seen:new Set(), item:null, response:null, answered:false,
        combo:0, n:0, total:opts.total || 10, struck:new Set(), lastXP:0,
        teach:null,
        sprint:!!opts.sprint, gauntlet:!!opts.gauntlet,
        lives:opts.gauntlet ? 3 : null, band:opts.gauntlet ? 1 : null,
        deadline:null, stampsBefore:stampSnapshot(), altBefore:altitudeOf() };

  // Teach first: if the session is built around a skill the student has never
  // worked on, open with its concept and the tactic that applies rather than
  // waiting for a wrong answer to introduce them.
  if (opts.teachFirst) P.teach = teachCardFor(pool);
  nextQuestion();
}

/** The concept and tactic to open a session with, or null if there is nothing
    worth teaching first — a mixed pool, or a skill already under way. */
function teachCardFor(pool){
  const skills = [...new Set(pool.map(q => `${q.dom}.${q.skill}`))];
  if (skills.length !== 1) return null;          // a mixed session has no one lesson
  const [dom, skill] = skills[0].split('.');
  if (skillProgress(dom, skill).seen > 0) return null;   // already met

  const cid = pool.map(q => (q.concepts || [])[0]).find(Boolean);
  const concept = cid ? conceptById(cid) : null;
  // Prefer the tactic written for this exact skill. Rotating through the
  // section's tactics instead opened a Boundaries session with advice about
  // transitions, which teaches the wrong thing at the worst moment.
  const grp = pool[0].sec === 'M' ? 'Math' : 'Reading and Writing';
  const tactic = TACTICS.find(t => (t.skills || []).includes(skills[0]))
              || TACTICS.find(t => t.group === grp)
              || null;
  if (!concept && !tactic) return null;
  return { key:skills[0], concept, tactic };
}

function viewTeach(){
  const t = P.teach, d = domOf(t.key);
  return `${topbar()}
  <div class="qprog"><span>${esc(P.label)}</span>
    <div class="bar"><i style="width:0%"></i></div><span class="num">0/${P.total}</span></div>
  <div class="card teachcard">
    <div class="tk" style="color:${d ? d.color : 'var(--gold)'}">Before you start · ${esc(skillName(t.key))}</div>
    ${t.concept ? `<h3>${md(t.concept.name)}</h3><p>${md(t.concept.idea)}</p>
      ${t.concept.viz ? renderViz(t.concept.viz) : ''}` : ''}
    ${t.tactic ? `<div class="tac">
      <div class="tk">Tactic · ${esc(t.tactic.name)}</div>
      <p style="margin-top:7px">${md(t.tactic.when)}</p>
      <ul class="muted" style="margin:0;padding-left:18px;line-height:1.7">
        ${t.tactic.how.slice(0, 3).map(h => `<li>${md(h)}</li>`).join('')}</ul>
    </div>` : ''}
    <div class="btn-row"><button class="btn primary" data-act="teachdone">Start the questions</button></div>
  </div>`;
}

function nextQuestion(){
  stopClock();
  if (P.n >= P.total || (P.gauntlet && P.lives <= 0)){ P.item = null; return; }

  // Gauntlet climbs: draw from the current band, widening only if that band is
  // exhausted, so the difficulty really does rise rather than drifting.
  let pool = P.pool;
  if (P.gauntlet){
    const atBand = P.pool.filter(q => q.band === P.band && !P.seen.has(q.id));
    if (atBand.length) pool = atBand;
  }
  P.item = pickItem(pool, P.seen);
  if (!P.item){ P.seen.clear(); P.item = pickItem(pool, P.seen); }
  if (P.item) P.seen.add(P.item.id);
  P.response = null; P.answered = false; P.struck = new Set();
  if (P.sprint && P.item) startClock();
}

/* ── the sprint clock ───────────────────────────────────────────────────
   45 seconds a question. Running it out marks the question wrong and moves on,
   which is the point: a sprint is about deciding, not about grinding. */
const SPRINT_MS = 45000;
let sprintTimer = null;

function startClock(){
  P.deadline = Date.now() + SPRINT_MS;
  stopClock();
  sprintTimer = setInterval(() => {
    const left = P.deadline - Date.now();
    const el = document.getElementById('clock');
    if (el){
      el.textContent = Math.max(0, Math.ceil(left / 1000)) + 's';
      el.classList.toggle('low', left < 10000);
    }
    if (left <= 0){ stopClock(); if (!P.answered) answer(P.item.fmt === 'MC' ? -1 : ''); }
  }, 250);
}
function stopClock(){ if (sprintTimer){ clearInterval(sprintTimer); sprintTimer = null; } }

function viewDrill(){
  if (!P) { go('home'); return ''; }
  if (P.teach) return viewTeach();
  if (!P.item) return viewDrillDone();

  const q = P.item, d = DOMAIN_BY_ID[q.dom];
  const band = BANDS.find(b => b.id === q.band);

  const body = q.fmt === 'MC'
    ? `<div class="choices">${q.choices.map((c, i) => {
        let cls = 'choice';
        if (P.answered){
          if (i === q.ans) cls += ' correct';
          else if (i === P.response) cls += ' wrong';
        } else if (P.struck.has(i)) cls += ' struck';
        return `<button class="${cls}" data-choice="${i}" ${P.answered ? 'disabled' : ''}>
          <span class="ltr">${LTR[i]}</span><span class="txt">${md(c)}</span>
          ${P.answered ? '' : `<span class="elim" data-strike="${i}">×</span>`}
        </button>`;
      }).join('')}</div>`
    : `<div class="spr">
        <input id="spr" inputmode="text" autocomplete="off" spellcheck="false"
               maxlength="${TEST.sprMaxChars}" placeholder="answer"
               value="${P.response ?? ''}" ${P.answered ? 'disabled' : ''}>
        <div class="prev" id="sprprev">Up to ${TEST.sprMaxChars} characters. Fractions and decimals both count.</div>
        ${P.answered ? '' : '<button class="btn primary" data-act="submitspr">Submit</button>'}
      </div>`;

  return `${topbar()}
  <div class="qprog">
    <span>${esc(P.label)}</span>
    ${P.gauntlet
      ? `<span class="lives">${'♥'.repeat(P.lives)}${'<span class="lost">♥</span>'.repeat(3 - P.lives)}</span>
         <div class="bar"><i style="width:${Math.round(P.band / 3 * 100)}%"></i></div>
         <span class="num">${BANDS.find(b => b.id === P.band).name}</span>`
      : `<div class="bar"><i style="width:${Math.round(P.n / P.total * 100)}%"></i></div>
         ${P.sprint ? `<span class="clock" id="clock">45s</span>` : ''}
         <span class="num">${P.n + 1}/${P.total}</span>`}
  </div>
  <div class="card" id="qcard">
    <div class="qmeta">
      <span class="tag" style="border-color:${d.color}55;color:${d.color}">${esc(d.name)}</span>
      <span class="tag ${q.band === 3 ? 'band3' : ''}">${band.name}</span>
      ${q.fmt === 'SPR' ? '<span class="tag">Grid-in</span>' : ''}
    </div>
    ${q.passage ? `<div class="passage">${md(q.passage)}</div>` : ''}
    ${q.stimulus && q.viz ? renderViz(q.viz) : ''}
    <div class="stem">${md(q.stem)}</div>
    ${body}
  </div>
  ${P.answered ? reviewCard(q) : ''}`;
}

function reviewCard(q){
  const ok = isCorrect(q, P.response);
  const trapped = hitTrap(q, P.response);
  const concepts = (q.concepts || []).map(conceptById).filter(Boolean);

  return `<div class="card" id="review">
    <div class="verdict ${ok ? 'ok' : 'no'}">
      ${ok ? '✓ Correct' : '✕ Not quite'}
      ${ok && P.lastXP ? `<span class="pill flame">+${P.lastXP} XP</span>` : ''}
    </div>

    ${q.steps ? `<div class="teach"><h4>How it goes</h4>${renderSteps(q.steps)}</div>` : ''}
    ${q.viz ? renderViz(q.viz) : ''}
    <div class="teach"><h4>Why</h4><p>${md(q.why)}</p></div>

    ${!ok && q.trap ? `<div class="trapbox"><strong>${trapped ? 'That is the trap.' : 'Watch for this:'}</strong>
      ${md(q.trap)}</div>` : ''}

    ${concepts.map(c => `<div class="conceptbox">
      <div class="nm">${esc(c.name)}</div>
      <div class="dp">${md(c.deep)}</div>
      ${c.misread ? `<div class="dp" style="margin-top:9px"><strong>Common misread:</strong> ${md(c.misread)}</div>` : ''}
    </div>`).join('')}

    <div class="btn-row"><button class="btn primary" data-act="next">Next</button></div>
  </div>`;
}

function viewDrillDone(){
  stopClock();
  const acc = P.n ? Math.round(P.right / P.n * 100) : 0;
  const gained = stampsSince(P.stampsBefore);
  const missed = [...P.seen].map(id => ITEMS.find(q => q.id === id))
    .filter(q => q && (S.items[q.id]?.wrong || 0) > 0);
  const bySkill = {};
  missed.forEach(q => { const k = `${q.dom}.${q.skill}`; bySkill[k] = (bySkill[k] || 0) + 1; });
  const worst = Object.entries(bySkill).sort((a, b) => b[1] - a[1]).slice(0, 3);

  return `${topbar()}
  <div class="card summit-hero recap">
    <div class="card-label">${P.gauntlet && P.lives <= 0 ? 'Out of lives' : 'Run complete'}</div>
    <div class="altread"><b class="num">+${Math.max(0, altitudeOf() - P.altBefore).toLocaleString()}</b><span>metres gained</span></div>
    <div class="recapline">
      <span><b class="num">${P.right}</b>/${P.n} correct</span>
      <span><b class="num">${acc}%</b></span>
      <span>best run <b class="num">${P.bestCombo || 0}</b></span>
      ${P.gauntlet ? `<span>reached <b class="num">${BANDS.find(b => b.id === P.band).name}</b></span>` : ''}
    </div>
  </div>

  ${gained.length ? `<div class="card stampwon">
    <div class="card-label">Stamp earned</div>
    ${gained.map(s => `<div class="wonrow"><span class="si">${s.icon}</span>
      <div><b>${esc(s.name)}</b><span>${esc(s.what)}</span></div></div>`).join('')}
  </div>` : ''}

  ${worst.length ? `<div class="card">
    <div class="card-label">Worth another look</div>
    ${worst.map(([k, n]) => `<div class="srow">
      <span class="dot" style="background:${domOf(k) ? domOf(k).color : '#666'}"></span>
      <span class="nm">${esc(skillName(k))}</span>
      <span class="pc num">${n} missed</span></div>`).join('')}
    <div class="btn-row"><button class="btn" data-act="review">Drill the misses</button></div>
  </div>` : ''}

  <div class="card">
    <div class="btn-row">
      <button class="btn primary" data-act="daily">Another run</button>
      <button class="btn" data-act="home">Base Camp</button>
    </div>
  </div>`;
}

/* ── Learn ───────────────────────────────────────────────────────────── */
let learnTab = 'tactics';
function viewLearn(){
  return `${topbar()}
  <div class="card">
    <div class="btn-row" style="margin-top:0">
      <button class="btn ${learnTab==='tactics'?'primary':''}" data-tab="tactics">Tactics</button>
      <button class="btn ${learnTab==='concepts'?'primary':''}" data-tab="concepts">Concepts</button>
    </div>
  </div>
  ${learnTab === 'tactics' ? tacticList() : conceptList()}`;
}

function tacticList(){
  const groups = [...new Set(TACTICS.map(t => t.group))];
  return groups.map(g => `<div class="card">
    <div class="card-label">${esc(g)}</div>
    ${TACTICS.filter(t => t.group === g).map(t => `
      <details style="padding:9px 0;border-bottom:1px solid var(--line)">
        <summary style="cursor:pointer;font-size:15px;font-weight:600">${esc(t.name)}</summary>
        <p class="muted" style="margin:9px 0 6px"><strong style="color:var(--ink)">When:</strong> ${md(t.when)}</p>
        <ul class="muted" style="margin:0 0 8px;padding-left:18px;line-height:1.7">
          ${t.how.map(h => `<li>${md(h)}</li>`).join('')}</ul>
        <p class="muted"><strong style="color:var(--ink)">Why it works:</strong> ${md(t.why)}</p>
        ${t.nuance ? `<div class="trapbox" style="background:rgba(245,197,66,.08);border-color:var(--line-warm);color:#F6E3B0">
          <strong>Careful:</strong> ${md(t.nuance)}</div>` : ''}
        <p class="note" style="margin-top:9px">Source: ${esc(t.sourced)}</p>
      </details>`).join('')}
  </div>`).join('');
}

function conceptList(){
  return DOMAINS.map(d => {
    const cs = CONCEPTS.filter(c => (c.skills || []).some(k => k.startsWith(d.id + '.')));
    if (!cs.length) return '';
    return `<div class="card">
      <div class="card-label" style="color:${d.color}">${esc(d.name)}</div>
      ${cs.map(c => `<details style="padding:9px 0;border-bottom:1px solid var(--line)">
        <summary style="cursor:pointer;font-size:15px;font-weight:600">${esc(c.name)}</summary>
        <p class="muted" style="margin:9px 0"><strong style="color:var(--ink)">${md(c.idea)}</strong></p>
        <p class="muted">${md(c.deep)}</p>
        ${c.viz ? renderViz(c.viz) : ''}
        ${c.misread ? `<p class="muted" style="margin-top:9px"><strong style="color:var(--bad)">Common misread:</strong> ${md(c.misread)}</p>` : ''}
      </details>`).join('')}
    </div>`;
  }).join('');
}

/* ── Stats ───────────────────────────────────────────────────────────── */
function viewStats(){
  const e = S.errs, tot = e.process + e.knowledge;
  const cov = coverage();
  const rows = Object.entries(S.skills).filter(([,v]) => v.n >= 2)
    .sort((a,b) => a[1].right/a[1].n - b[1].right/b[1].n);

  return `${topbar()}
  <div class="card">
    <div class="card-label">Why you are missing questions</div>
    ${tot ? `
    <div class="bar" style="height:11px">
      <i style="width:${Math.round(e.process/tot*100)}%;background:linear-gradient(90deg,#B32F49,#FF5C7A)"></i>
    </div>
    <div class="stat-grid">
      <div class="stat"><b class="num" style="color:var(--bad)">${e.process}</b><span>Careless</span></div>
      <div class="stat"><b class="num" style="color:var(--gold)">${e.knowledge}</b><span>Knowledge</span></div>
      <div class="stat"><b class="num">${cov.mastered}</b><span>Mastered</span></div>
    </div>
    <p class="muted" style="margin-top:12px">${
      e.process > e.knowledge
      ? 'Most of your misses are process errors — you knew the material and lost the point anyway. Drilling new topics will not fix these. Work the careless-error audit in Tactics.'
      : 'Most of your misses are knowledge gaps. Keep drilling the weak skills below; the careless-error work matters more once these close.'}</p>
    ` : `<p class="muted">No misses recorded yet. Answer some questions and this
         splits your errors into "knew it and blew it" versus "did not know it" —
         the two need completely different fixes.</p>`}
  </div>

  ${rows.length ? `<div class="card">
    <div class="card-label">Accuracy by skill</div>
    ${rows.map(([k,v]) => {
      const d = domOf(k), pc = Math.round(v.right/v.n*100);
      return `<div class="srow">
        <span class="dot" style="background:${d ? d.color : '#666'}"></span>
        <span class="nm">${esc(skillName(k))}<div class="note">${v.n} answered</div></span>
        <span class="pc num" style="color:${pc >= 80 ? 'var(--good)' : pc >= 60 ? 'var(--gold)' : 'var(--bad)'}">${pc}%</span>
      </div>`;
    }).join('')}
  </div>` : ''}

  <div class="card">
    <div class="card-label">Summit stamps</div>
    <p class="note">${earnedStamps().length} of ${allStamps().length} earned.</p>
    <div class="btn-row"><button class="btn" data-act="stamps">See the stamp wall</button></div>
  </div>

  <div class="card">
    <div class="card-label">Data</div>
    <p class="note">Everything is stored on this device only. Nothing is uploaded.</p>
    <div class="btn-row"><button class="btn ghost" data-act="reset">Erase all progress</button></div>
  </div>`;
}

/* ── events ──────────────────────────────────────────────────────────── */
function bind(){
  document.querySelectorAll('[data-tab]').forEach(b =>
    b.onclick = () => { learnTab = b.dataset.tab; render(); });

  document.querySelectorAll('[data-strike]').forEach(b =>
    b.onclick = ev => {
      ev.stopPropagation();
      const i = +b.dataset.strike;
      P.struck.has(i) ? P.struck.delete(i) : P.struck.add(i);
      render();
    });

  document.querySelectorAll('[data-choice]').forEach(b =>
    b.onclick = () => answer(+b.dataset.choice));

  document.querySelectorAll('[data-mchoice]').forEach(b =>
    b.onclick = () => { mockRecord(+b.dataset.mchoice); render(); });
  document.querySelectorAll('[data-mgoto]').forEach(b =>
    b.onclick = () => { mockGoto(+b.dataset.mgoto); render(); });
  const mspr = document.getElementById('mspr');
  if (mspr){
    mspr.oninput = () => {
      const err = sprEntryError(mspr.value), prev = document.getElementById('msprprev');
      if (!err) mockRecord(mspr.value);
      if (prev){
        prev.className = 'prev' + (err ? ' err' : '');
        prev.textContent = err || (mspr.value ? `Reading your answer as: ${parseSPR(mspr.value) ?? '—'}`
                                              : `Up to ${TEST.sprMaxChars} characters.`);
      }
    };
  }

  const spr = document.getElementById('spr');
  if (spr){
    spr.oninput = () => {
      const err = sprEntryError(spr.value), prev = document.getElementById('sprprev');
      const val = parseSPR(spr.value);
      prev.className = 'prev' + (err ? ' err' : '');
      prev.textContent = err ? err
        : spr.value ? `Reading your answer as: ${val ?? '—'}`
        : `Up to ${TEST.sprMaxChars} characters. Fractions and decimals both count.`;
    };
    spr.onkeydown = e => { if (e.key === 'Enter') answer(spr.value); };
  }

  document.querySelectorAll('[data-build]').forEach(b =>
    b.onclick = () => buildToggle(b.dataset.build, b.dataset.val));
  document.querySelectorAll('[data-len]').forEach(b =>
    b.onclick = () => { BUILD.len = +b.dataset.len; render(); });
  const tf = document.querySelector('[data-teachfirst]');
  if (tf) tf.onchange = () => { BUILD.teachFirst = tf.checked; };

  // A cell on the mastery board starts a session on exactly that skill.
  document.querySelectorAll('[data-skill]').forEach(b =>
    b.onclick = () => {
      const [dom, skill] = b.dataset.skill.split(':');
      const pool = poolFor({ dom, skill });
      go('drill', { pool, label:skillName(`${dom}.${skill}`),
                    total:Math.min(10, pool.length), teachFirst:true });
    });

  document.querySelectorAll('[data-mode]').forEach(b =>
    b.onclick = () => startMode(b.dataset.mode));

  document.querySelectorAll('[data-act]').forEach(b => b.onclick = () => act(b.dataset.act, b));
}

function act(a, el){
  if (a.startsWith('mock') && mockAct(a)) return;
  if (a === 'mock') return go('mock');
  if (a === 'daily')     return go('drill', { label:'Daily Run', total:10 });
  if (a === 'review')    return go('drill', { mode:'review', label:'Review Misses', total:10 });
  if (a === 'drillweak'){
    const w = weakSkills(1)[0];
    if (!w) return go('drill', { label:'Practice', total:10 });
    const [dom, skill] = w.k.split('.');
    return go('drill', { filter:{ dom, skill }, label:skillName(w.k), total:10 });
  }
  if (a === 'drilldom')  return go('drill', { filter:{ dom:el.dataset.dom },
                                              label:DOMAIN_BY_ID[el.dataset.dom].name, total:10 });
  if (a === 'buildstart'){
    const pool = buildPool();
    if (!pool.length) return;
    return go('drill', { pool, label:buildSummary(), total:Math.min(BUILD.len, pool.length),
                         teachFirst:BUILD.teachFirst });
  }
  if (a === 'buildclear'){
    BUILD = { sec:[], dom:[], skill:[], band:[], fmt:[], len:BUILD.len, teachFirst:BUILD.teachFirst };
    return render();
  }
  if (a === 'teachdone'){ P.teach = null; return render(); }
  if (a === 'submitspr') return answer(document.getElementById('spr').value);
  if (a === 'next'){ P.n++; nextQuestion(); return render(); }
  if (a === 'stamps')    return go('stamps');
  if (a === 'home')      return go('home');
  if (a === 'reset'){
    if (confirm('Erase all progress on this device? This cannot be undone.')){ resetAll(); go('home'); }
  }
}

function answer(response){
  if (!P || P.answered) return;
  const q = P.item;
  if (q.fmt === 'SPR'){
    if (sprEntryError(response) || parseSPR(response) === null) return;
  }
  P.response = response;
  P.answered = true;

  const ok = isCorrect(q, response);
  const cls = ok ? null : classify(q, response);
  P.combo = ok ? P.combo + 1 : 0;
  P.bestCombo = Math.max(P.bestCombo || 0, P.combo);
  P.right = (P.right || 0) + (ok ? 1 : 0);
  if (P.combo > S.best.combo){ S.best.combo = P.combo; }

  // Sprint pays double XP for answering inside the clock. The clock is stopped
  // before a timeout reaches here, so a timed-out answer scores no bonus.
  const beatClock = P.sprint && ok && P.deadline && Date.now() < P.deadline;
  P.lastXP = awardXP(q, ok, P.combo) * (beatClock ? 2 : 1);
  if (beatClock) S.xp += P.lastXP / 2;   // awardXP already banked the base
  S.__combo = P.combo;

  if (P.gauntlet){
    if (ok) P.band = Math.min(3, P.band + (P.combo >= 2 ? 1 : 0));
    else { P.lives--; P.band = Math.max(1, P.band - 1); }
  }
  recordAnswer(q, ok, cls);
  if (P.mode !== 'mock') nudgeRamp(ok);
  touchStreak();

  render();
  if (!ok) document.getElementById('qcard')?.classList.add('shake');
  if (ok && P.combo >= 3) burst(`${P.combo}× COMBO`);
}

function burst(text){
  const el = document.createElement('div');
  el.className = 'burst'; el.textContent = text;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1000);
}

