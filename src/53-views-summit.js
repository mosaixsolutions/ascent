/* ==========================================================================
   SUMMIT — the expedition home, the ways to climb, and the stamp wall.

   Home used to be a score gauge and three buttons. It is now the expedition:
   altitude gained against the summit, the day's three goals, every way to
   climb, and the stamps earned so far.

   Three modes are new and genuinely different from a drill, not filters
   wearing a new name:
     Sprint   — a clock per question; running it out costs the question.
     Gauntlet — three lives, difficulty climbing with every correct answer.
     Due      — only what spaced repetition says is due today.
   ========================================================================== */

/* ── ways to climb ─────────────────────────────────────────────────────── */
const MODES = [
  { id:'daily',    icon:'🥾', name:'Daily Run',    kind:'study',
    blurb:'Ten questions across everything you have met.' },
  { id:'due',      icon:'🔁', name:'Due Today',    kind:'study',
    blurb:'Only what spaced repetition says you are about to forget.' },
  { id:'buildgo',  icon:'🧭', name:'Build a Session', kind:'study',
    blurb:'Choose the section, skills, difficulty and length yourself.' },
  { id:'masterygo',icon:'🗻', name:'Learn a Skill', kind:'learn',
    blurb:'Pick from all thirty. New skills open with the concept and tactic.' },
  { id:'sprint',   icon:'⚡', name:'Sprint',        kind:'play',
    blurb:'Forty-five seconds a question. Beat the clock for double XP.' },
  { id:'gauntlet', icon:'🪢', name:'Gauntlet',      kind:'play',
    blurb:'Three lives. Every right answer pulls a harder question.' },
  { id:'learngo',  icon:'📖', name:'Concepts & Tactics', kind:'learn',
    blurb:'Sixty lessons on why the rules hold, and twenty on how to sit the test.' },
  { id:'mock',     icon:'⏱', name:'Full Mock Exam', kind:'study',
    blurb:'Ninety-eight questions, 134 minutes, adaptive routing.' }
];
const KIND_LABEL = { study:'Study', play:'Play', learn:'Learn' };

/* ── the ascent profile behind the altitude figure ─────────────────────── */
function ascentProfile(frac){
  const W = 300, H = 116;
  // one fixed ridge line; the climber sits at `frac` along it
  const pts = [[0,104],[38,86],[74,94],[112,64],[146,76],[186,44],[226,56],[264,24],[300,34]];
  const path = pts.map(([x,y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');
  const at = Math.max(0, Math.min(1, frac));
  const i = Math.min(pts.length - 2, Math.floor(at * (pts.length - 1)));
  const t = at * (pts.length - 1) - i;
  const cx = pts[i][0] + (pts[i+1][0] - pts[i][0]) * t;
  const cy = pts[i][1] + (pts[i+1][1] - pts[i][1]) * t;
  const walked = pts.slice(0, i + 1).map(([x,y], j) => `${j ? 'L' : 'M'}${x} ${y}`).join(' ')
               + ` L${cx} ${cy}`;
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
    <path d="${path} L${W} ${H} L0 ${H}Z" fill="url(#ridgeF)"/>
    <path d="${path}" stroke="rgba(255,255,255,.14)" stroke-width="1.5" fill="none"/>
    <path d="${walked}" stroke="var(--gold)" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="5" fill="var(--gold)"/>
    <circle cx="${cx}" cy="${cy}" r="9" fill="none" stroke="var(--gold)" stroke-opacity=".35" stroke-width="2"/>
    <defs><linearGradient id="ridgeF" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1B2733"/><stop offset="1" stop-color="#0B1016"/>
    </linearGradient></defs>
  </svg>`;
}

function viewHome(){
  const proj = projectTotal();
  const alt = altitudeOf(), summit = summitAltitude();
  const goals = expedition();
  const stamps = allStamps();
  const earned = stamps.filter(s => s.earned);
  const next = stamps.filter(s => !s.earned).sort((a,b) => b.frac - a.frac)[0];

  return `${topbar()}
  <div class="card summit-hero">
    <div class="ridge">${ascentProfile(alt / summit)}</div>
    <div class="altread">
      <b class="num">${alt.toLocaleString()}</b>
      <span>metres gained</span>
    </div>
    <div class="tosummit">${(summit - alt).toLocaleString()} m to the summit</div>
    <div class="projline">${proj.enough
      ? `Projected <b class="num">${proj.lo}–${proj.hi}</b> · an estimate from your own
         practice, not a College Board score`
      : `Score projection unlocks after 12 questions in each section —
         ${proj.rw.n || 0} Reading and Writing, ${proj.m.n || 0} Math so far`}</div>
  </div>

  <div class="card">
    <div class="card-label">Today's expedition</div>
    ${goals.map(g => `<div class="goal${g.complete ? ' done' : ''}">
      <span class="gtick">${g.complete ? '✓' : ''}</span>
      <div class="gmain">
        <div class="gtop"><span>${esc(g.label)}</span><span class="gm num">+${g.metres} m</span></div>
        <div class="gbar"><i style="width:${Math.round(g.frac * 100)}%"></i></div>
      </div>
      <span class="gn num">${Math.min(g.done, g.need)}/${g.need}</span>
    </div>`).join('')}
  </div>

  <div class="card">
    <div class="card-label">Ways to climb</div>
    ${['study','play','learn'].map(k => `
      <div class="modegrp">
        <div class="modeh">${KIND_LABEL[k]}</div>
        <div class="modegrid">
          ${MODES.filter(m => m.kind === k).map(m => `
            <button class="mode" data-mode="${m.id}">
              <span class="mi">${m.icon}</span>
              <span class="mn">${esc(m.name)}</span>
              <span class="mb">${esc(m.blurb)}</span>
            </button>`).join('')}
        </div>
      </div>`).join('')}
  </div>

  <div class="card">
    <div class="card-label">The real thing</div>
    <p class="muted" style="margin:0 0 11px">Every question here is original. When you want
    College Board's own, they are free:</p>
    <div class="offgrid">
      <a class="off" href="${OFFICIAL.bluebook}" target="_blank" rel="noopener">Bluebook practice tests ↗</a>
      <a class="off" href="${OFFICIAL.questionBank}" target="_blank" rel="noopener">Official question bank ↗</a>
      <a class="off" href="${OFFICIAL.qotd}" target="_blank" rel="noopener">Question of the day ↗</a>
      <a class="off" href="${OFFICIAL.khan}" target="_blank" rel="noopener">Khan Academy ↗</a>
    </div>
  </div>

  <div class="card">
    <div class="card-label">Summit stamps · ${earned.length} of ${stamps.length}</div>
    <div class="stamprow">
      ${stamps.map(s => `<div class="stamp${s.earned ? ' got' : ''}" title="${esc(s.name)}: ${esc(s.what)}">
        <span class="si">${s.icon}</span></div>`).join('')}
    </div>
    ${next ? `<div class="nextstamp">
      <b>${next.icon} ${esc(next.name)}</b> — ${esc(next.what)}
      <span class="num">${next.done}/${next.need}</span>
      <div class="gbar"><i style="width:${Math.round(next.frac * 100)}%"></i></div>
    </div>` : `<p class="muted" style="margin-top:10px">Every stamp earned.</p>`}
  </div>`;
}

/* ── mode launcher ─────────────────────────────────────────────────────── */
function startMode(id){
  if (id === 'buildgo')   return go('study');
  if (id === 'masterygo') return go('mastery');
  if (id === 'learngo')   return go('learn');
  if (id === 'mock')      return go('mock');
  if (id === 'daily')     return go('drill', { label:'Daily Run', total:10 });

  if (id === 'due'){
    const t = Math.floor(Date.now() / 86400000);
    const pool = ITEMS.filter(q => { const r = S.items[q.id]; return r && r.n && (r.due ?? 0) <= t; });
    if (!pool.length) return toast('Nothing is due yet. Come back tomorrow.');
    return go('drill', { pool, label:'Due Today', total:Math.min(15, pool.length) });
  }
  if (id === 'sprint')
    return go('drill', { label:'Sprint', total:10, sprint:true });
  if (id === 'gauntlet')
    return go('drill', { label:'Gauntlet', total:99, gauntlet:true });
}

function toast(msg){
  const el = document.createElement('div');
  el.className = 'toast'; el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

/* ── stamp wall, reached from Stats ────────────────────────────────────── */
function viewStamps(){
  const stamps = allStamps();
  return `${topbar()}
  <div class="card build-head">
    <div class="card-label">Summit stamps</div>
    <h2 class="bh">${stamps.filter(s => s.earned).length} of ${stamps.length} earned</h2>
    <p class="muted bsum">Each one is a real condition on your own record, not a participation
    award. Locked stamps show how close you are.</p>
  </div>
  <div class="card">
    <div class="stampwall">
      ${stamps.map(s => `<div class="swcell${s.earned ? ' got' : ''}">
        <span class="si">${s.icon}</span>
        <b>${esc(s.name)}</b>
        <span class="sw-what">${esc(s.what)}</span>
        ${s.earned ? `<span class="sw-got">Earned</span>`
          : `<div class="gbar"><i style="width:${Math.round(s.frac * 100)}%"></i></div>
             <span class="num sw-n">${s.done}/${s.need}</span>`}
      </div>`).join('')}
    </div>
  </div>`;
}
