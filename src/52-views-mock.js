/* ==========================================================================
   MOCK EXAM SCREENS — intro, timed module, break, results.

   No feedback of any kind until the whole form is finished. That is the
   point of the mode.
   ========================================================================== */

let mockTick = null;

function stopMockClock(){ if (mockTick){ clearInterval(mockTick); mockTick = null; } }

function startMockClock(){
  stopMockClock();
  mockTick = setInterval(() => {
    if (!MOCK || MOCK.phase !== 'testing'){ stopMockClock(); return; }
    const el = document.getElementById('mclock');
    if (el) el.textContent = mockClockVisible() ? fmtClock(mockRemainingMs()) : 'hidden';
    if (mockRemainingMs() <= 0){ stopMockClock(); endModule(); render(); }
  }, 1000);
}

function fmtClock(ms){
  const s = Math.ceil(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function viewMock(){
  if (!MOCK) return viewMockIntro();
  if (MOCK.phase === 'intro')   return viewMockIntro();
  if (MOCK.phase === 'break')   return viewMockBreak();
  if (MOCK.phase === 'done')    return viewMockResults();
  return viewMockQuestion();
}

/* ── intro ───────────────────────────────────────────────────────────── */
function viewMockIntro(){
  const f = mockFeasibility();
  const total = TEST.totalQuestions, mins = TEST.totalMinutes;
  return `${topbar()}
  <div class="card hero">
    <div class="card-label">Full Mock Exam</div>
    <div class="gauge">
      <div class="band num" style="font-size:34px">${mins} min</div>
      <div class="cap">${TEST.sections.RW.questions} Reading and Writing questions, then
      ${TEST.sections.M.questions} Math. Two modules each, with a break between the sections.</div>
    </div>
  </div>

  <div class="card">
    <div class="card-label">How this differs from practice</div>
    <p class="muted">Module 1 is a fixed mix of easy, medium, and hard questions. Only after
    the whole module is finished does the app route to a harder or easier module 2 — which is
    exactly how the real test behaves. Difficulty never reacts to a single answer mid-module.</p>
    <div class="sep"></div>
    <p class="muted">No explanations until the end. The clock can be hidden, but it reappears
    at five minutes and cannot be hidden again. Flags do not survive a module.</p>
    <p class="note" style="margin-top:10px">The routing cut used here is ours. College Board
    does not publish its own, so this rehearses the rhythm rather than reproducing their exact
    thresholds.</p>
  </div>

  ${f.ok ? '' : `<div class="card">
    <div class="card-label" style="color:var(--bad)">Not enough items yet</div>
    <p class="muted">A full form needs ${f.need.RW} Reading and Writing items and ${f.need.M}
    Math. The bank currently has ${f.have.RW} and ${f.have.M}.</p>
  </div>`}

  <div class="btn-row">
    <button class="btn primary" data-act="mockstart" ${f.ok ? '' : 'disabled'}>Begin</button>
    <button class="btn" data-act="home">Not now</button>
  </div>`;
}

/* ── a timed question ────────────────────────────────────────────────── */
function viewMockQuestion(){
  const st = STAGES[MOCK.stage];
  const q = MOCK.items[MOCK.idx];
  if (!q) return viewMockResults();
  const resp = MOCK.answers[q.id];
  const flagged = MOCK.flags.has(q.id);
  const secName = TEST.sections[st.sec].name;
  const modNum = st.variant === 'm1' ? 1 : 2;

  const body = q.fmt === 'MC'
    ? `<div class="choices">${q.choices.map((c, i) => `
        <button class="choice ${resp === i ? 'correct' : ''}" data-mchoice="${i}">
          <span class="ltr">${LTR[i]}</span><span class="txt">${md(c)}</span>
        </button>`).join('')}</div>`
    : `<div class="spr">
        <input id="mspr" inputmode="text" autocomplete="off" spellcheck="false"
               maxlength="${TEST.sprMaxChars}" placeholder="answer" value="${resp ?? ''}">
        <div class="prev" id="msprprev">Up to ${TEST.sprMaxChars} characters.</div>
      </div>`;

  return `<div class="topbar">
    <div class="brand">${esc(secName)} · Module ${modNum}</div>
    <div class="sp"></div>
    <span class="pill" id="mclock">${mockClockVisible() ? fmtClock(mockRemainingMs()) : 'hidden'}</span>
    <button class="pill" data-act="mockclock">${MOCK.clockHidden ? 'show' : 'hide'}</button>
  </div>

  <div class="qprog">
    <span class="num">${MOCK.idx + 1} / ${MOCK.items.length}</span>
    <div class="bar"><i style="width:${Math.round((MOCK.idx + 1) / MOCK.items.length * 100)}%"></i></div>
    <button class="pill ${flagged ? 'flame' : ''}" data-act="mockflag">${flagged ? '★ flagged' : '☆ flag'}</button>
  </div>

  <div class="card">
    ${q.passage ? `<div class="passage">${md(q.passage)}</div>` : ''}
    ${q.stimulus && q.viz ? renderViz(q.viz) : ''}
    <div class="stem">${md(q.stem)}</div>
    ${body}
  </div>

  <div class="btn-row">
    <button class="btn" data-act="mockprev" ${MOCK.idx === 0 ? 'disabled' : ''}>Back</button>
    ${MOCK.idx === MOCK.items.length - 1
      ? `<button class="btn primary" data-act="mockend">Finish module</button>`
      : `<button class="btn primary" data-act="mocknext">Next</button>`}
  </div>

  <div class="card">
    <div class="card-label">Questions</div>
    <div style="display:flex;flex-wrap:wrap;gap:6px">
      ${MOCK.items.map((it, i) => {
        const answered = MOCK.answers[it.id] !== undefined;
        const fl = MOCK.flags.has(it.id);
        return `<button data-mgoto="${i}" title="Question ${i + 1}"
          style="width:32px;height:32px;border-radius:8px;font-size:12px;font-weight:700;
                 border:1px solid ${fl ? 'var(--gold)' : 'var(--line)'};
                 background:${i === MOCK.idx ? 'rgba(245,197,66,.22)' : answered ? 'rgba(255,255,255,.09)' : 'transparent'};
                 color:${answered || fl ? 'var(--ink)' : 'var(--ink-dim)'}">${i + 1}</button>`;
      }).join('')}
    </div>
    <p class="note" style="margin-top:10px">Unanswered questions are worth the same as wrong
    ones, so leave nothing blank before finishing the module.</p>
  </div>`;
}

/* ── break ───────────────────────────────────────────────────────────── */
function viewMockBreak(){
  const rw = MOCK.perModule.filter(m => m.sec === 'RW');
  return `${topbar()}
  <div class="card hero">
    <div class="card-label">Section break</div>
    <div class="gauge">
      <div class="band num" style="font-size:30px">Reading and Writing complete</div>
      <div class="cap">${rw.reduce((a, m) => a + m.total, 0)} questions answered. Scores are
      withheld until the whole exam is finished, exactly as on test day.</div>
    </div>
    <div class="btn-row">
      <button class="btn primary" data-act="mockresume">Begin Math</button>
    </div>
  </div>`;
}

/* ── results ─────────────────────────────────────────────────────────── */
function viewMockResults(){
  if (!MOCK.result) MOCK.result = finishMock();
  const r = MOCK.result, p = r.projection;

  return `${topbar()}
  <div class="card hero">
    <div class="card-label">Mock exam complete</div>
    <div class="gauge">
      ${p.enough ? `<div class="band num">${p.lo}–${p.hi}</div>
        <div class="cap">Projected total, estimated from all your practice to date — not a
        College Board score. The real conversion is not published.</div>`
        : `<div class="band num" style="font-size:26px;opacity:.6">—</div>
           <div class="cap">Not enough data yet for a projection.</div>`}
    </div>
    <div class="stat-grid">
      ${['RW','M'].map(sec => {
        const s = r.bySection[sec];
        return `<div class="stat"><b class="num">${s.right}/${s.total}</b>
          <span>${sec === 'RW' ? 'Read &amp; Write' : 'Math'}</span></div>`;
      }).join('')}
      <div class="stat"><b class="num">${r.process + r.knowledge}</b><span>Missed</span></div>
    </div>
  </div>

  <div class="card">
    <div class="card-label">Module routing</div>
    ${MOCK.perModule.map((m, i) => `<div class="srow">
      <span class="dot" style="background:${m.variant === 'harder' ? 'var(--gold)' : m.variant === 'easier' ? 'var(--violet)' : 'var(--ink-dim)'}"></span>
      <span class="nm">${esc(TEST.sections[m.sec].name)} · Module ${m.variant === 'm1' ? 1 : 2}
        <div class="note">${m.variant === 'm1' ? 'fixed broad mix'
          : m.variant === 'harder' ? 'routed to the harder form' : 'routed to the easier form'}</div></span>
      <span class="pc num">${m.right}/${m.total}</span>
    </div>`).join('')}
  </div>

  <div class="card">
    <div class="card-label">Why you missed them</div>
    <div class="stat-grid">
      <div class="stat"><b class="num" style="color:var(--bad)">${r.process}</b><span>Careless</span></div>
      <div class="stat"><b class="num" style="color:var(--gold)">${r.knowledge}</b><span>Knowledge</span></div>
      <div class="stat"><b class="num">${Math.round((r.bySection.RW.right + r.bySection.M.right) /
        (r.bySection.RW.total + r.bySection.M.total) * 100)}%</b><span>Overall</span></div>
    </div>
    <p class="muted" style="margin-top:12px">${r.process > r.knowledge
      ? 'Most of these were process errors — questions you could do. Drilling new topics will not move that number; the careless-error audit in Tactics will.'
      : 'Most of these were knowledge gaps. The weakest skills below are where the next points are.'}</p>
  </div>

  <div class="card">
    <div class="card-label">By domain</div>
    ${Object.entries(r.perDomain).sort((a, b) => a[1].right / a[1].n - b[1].right / b[1].n)
      .map(([dom, v]) => {
        const d = DOMAIN_BY_ID[dom], pc = Math.round(v.right / v.n * 100);
        return `<div class="srow">
          <span class="dot" style="background:${d.color}"></span>
          <span class="nm">${esc(d.name)}<div class="note">${v.right} of ${v.n}</div></span>
          <span class="pc num" style="color:${pc >= 80 ? 'var(--good)' : pc >= 60 ? 'var(--gold)' : 'var(--bad)'}">${pc}%</span>
        </div>`;
      }).join('')}
  </div>

  <div class="btn-row">
    <button class="btn primary" data-act="mockreview">Review the misses</button>
    <button class="btn" data-act="home">Base Camp</button>
  </div>`;
}

/* ── actions ─────────────────────────────────────────────────────────── */
function mockAct(a){
  if (a === 'mockstart'){ startMock(); MOCK.stage = 0; beginStage(); render(); startMockClock(); return true; }
  if (a === 'mockclock'){ MOCK.clockHidden = !MOCK.clockHidden; render(); return true; }
  if (a === 'mockflag'){ mockToggleFlag(); render(); return true; }
  if (a === 'mocknext'){ mockGoto(MOCK.idx + 1); render(); return true; }
  if (a === 'mockprev'){ mockGoto(MOCK.idx - 1); render(); return true; }
  if (a === 'mockend'){ stopMockClock(); endModule(); render(); if (MOCK.phase === 'testing') startMockClock(); return true; }
  if (a === 'mockresume'){ mockSkipBreak(); render(); startMockClock(); return true; }
  if (a === 'mockreview'){
    const missed = [];
    for (const m of MOCK.perModule)
      for (const id of m.items){
        const q = ITEMS.find(x => x.id === id);
        const resp = MOCK.answers[id];
        if (q && !(resp !== undefined && isCorrect(q, resp))) missed.push(q);
      }
    stopMockClock();
    MOCK = null;
    go('drill', { label:'Mock review', total: Math.max(1, missed.length), pool: missed });
    return true;
  }
  return false;
}

/* ── boot ────────────────────────────────────────────────────────────── */
document.querySelectorAll('nav button').forEach(b => b.onclick = () => go(b.dataset.go));
go('home');
