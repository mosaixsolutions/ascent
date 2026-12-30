/* ==========================================================================
   RENDERERS — math notation and diagrams.

   Both produce plain HTML/SVG strings. No dependencies, no network: the whole
   app stays one file that works offline.
   ========================================================================== */

const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ── math: a small LaTeX subset ──────────────────────────────────────────
   Supports \frac{a}{b}, \sqrt{x}, ^{...}, _{...}, and a symbol table.
   Anything unrecognised passes through as text, so a plain stem is safe. */

const SYM = {
  '\\pi':'π', '\\le':'≤', '\\ge':'≥', '\\ne':'≠', '\\pm':'±', '\\mp':'∓',
  '\\cdot':'·', '\\times':'×', '\\div':'÷', '\\degree':'°', '\\infty':'∞',
  '\\theta':'θ', '\\alpha':'α', '\\beta':'β', '\\Delta':'Δ', '\\approx':'≈',
  '\\rightarrow':'→', '\\ldots':'…'
};

/** Read a {...} group starting at s[i] (which must be '{'). Returns [inner, nextIndex]. */
function group(s, i){
  if (s[i] !== '{') return [s[i] ?? '', i + 1];
  let depth = 0, start = ++i;
  while (i < s.length){
    if (s[i] === '{') depth++;
    else if (s[i] === '}'){ if (!depth) return [s.slice(start, i), i + 1]; depth--; }
    i++;
  }
  return [s.slice(start), i];
}

function mathToHtml(src){
  let out = '', i = 0;
  while (i < src.length){
    const c = src[i];
    if (c === '\\'){
      const m = src.slice(i).match(/^\\[a-zA-Z]+/);
      const cmd = m ? m[0] : '\\';
      if (cmd === '\\frac'){
        let a, b; [a, i] = group(src, i + 5); [b, i] = group(src, i);
        out += `<span class="frac"><span class="n">${mathToHtml(a)}</span><span class="d">${mathToHtml(b)}</span></span>`;
        continue;
      }
      if (cmd === '\\sqrt'){
        let a; [a, i] = group(src, i + 5);
        out += `<span class="sqrt"><span class="rad">√</span><span class="arg">${mathToHtml(a)}</span></span>`;
        continue;
      }
      if (SYM[cmd]){ out += SYM[cmd]; i += cmd.length; continue; }
      out += esc(cmd); i += cmd.length; continue;
    }
    if (c === '^' || c === '_'){
      let a; [a, i] = group(src, i + 1);
      out += c === '^' ? `<sup>${mathToHtml(a)}</sup>` : `<sub>${mathToHtml(a)}</sub>`;
      continue;
    }
    out += esc(c); i++;
  }
  return out;
}

/** Render a string that may contain $…$ math spans mixed with prose. */
function md(text){
  if (text == null) return '';
  return String(text).split(/(\$[^$]*\$)/).map(part =>
    part.startsWith('$') && part.endsWith('$') && part.length > 1
      ? `<span class="mq">${mathToHtml(part.slice(1, -1))}</span>`
      : esc(part)
  ).join('');
}

/* ── annotated derivations ───────────────────────────────────────────── */
function renderSteps(steps){
  if (!steps || !steps.length) return '';
  return `<div class="steps">` + steps.map(s => {
    let m = md(s.math);
    if (s.hi){ // highlight the part that changed
      const h = md(s.hi);
      if (m.includes(h)) m = m.replace(h, `<span class="hi">${h}</span>`);
    }
    return `<div class="step"><div class="rail"><span class="dot"></span></div>
      <div><div class="mth">${m}</div>${s.note ? `<div class="nte">${md(s.note)}</div>` : ''}</div></div>`;
  }).join('') + `</div>`;
}

/* ── diagrams ────────────────────────────────────────────────────────── */
const C = { ink:'#E8EDF2', dim:'#7C8B9C', line:'rgba(255,255,255,.14)',
            gold:'#E8B33D', good:'#4FD6C4', bad:'#FF6B6B', violet:'#A57CFF' };

function fig(inner, caption, vb='0 0 400 200'){
  return `<div class="fig"><svg viewBox="${vb}" role="img">${inner}</svg>` +
         (caption ? `<div class="cap">${md(caption)}</div>` : '') + `</div>`;
}

/** number line: either ordered pairs, or a solution ray from a boundary point */
function vizNumberline(v){
  const W = 400, PAD = 24;
  // The window must contain whatever is being shown. A hardcoded range silently
  // pushed a 58-to-66 interval far outside the viewBox.
  let lo = v.lo, hi = v.hi;
  if (lo === undefined || hi === undefined){
    if (v.range){
      const [a, b] = v.range, pad = Math.max(2, (b - a) * 0.6);
      lo = Math.floor(a - pad); hi = Math.ceil(b + pad);
    } else if (v.point !== undefined && Math.abs(v.point) > 6){
      const span = Math.max(6, Math.abs(v.point) * 0.35);
      lo = Math.floor(v.point - span); hi = Math.ceil(v.point + span);
    } else { lo = -8; hi = 8; }
  }
  const step = (hi - lo) / 8;
  const X = n => PAD + ((n - lo) / (hi - lo)) * (W - 2 * PAD);
  const y = v.pairs ? 108 : 76;
  let s = `<line x1="${PAD}" y1="${y}" x2="${W - PAD}" y2="${y}" stroke="${C.line}" stroke-width="2"/>`;
  for (let i = 0; i <= 8; i++){
    const n = lo + step * i, label = Number.isInteger(n) ? n : n.toFixed(1);
    s += `<line x1="${X(n)}" y1="${y - 5}" x2="${X(n)}" y2="${y + 5}" stroke="${C.line}" stroke-width="1.5"/>
          <text x="${X(n)}" y="${y + 22}" fill="${C.dim}" font-size="11" text-anchor="middle">${label}</text>`;
  }
  if (v.range){
    const [a, b] = v.range;
    s += `<line x1="${X(a)}" y1="${y}" x2="${X(b)}" y2="${y}" stroke="${C.gold}" stroke-width="6" stroke-linecap="round"/>
          <circle cx="${X(a)}" cy="${y}" r="6" fill="${C.gold}"/>
          <circle cx="${X(b)}" cy="${y}" r="6" fill="${C.gold}"/>
          <text x="${X(a)}" y="${y - 15}" fill="${C.gold}" font-size="12" font-weight="700" text-anchor="middle">${esc(a)}</text>
          <text x="${X(b)}" y="${y - 15}" fill="${C.gold}" font-size="12" font-weight="700" text-anchor="middle">${esc(b)}</text>`;
    return fig(s, v.caption, '0 0 400 110');
  }
  if (v.pairs){
    const cols = [C.gold, C.good];
    v.pairs.forEach((pr, k) => {
      const yy = 48 + k * 60;
      s += `<line x1="${PAD}" y1="${yy}" x2="${W - PAD}" y2="${yy}" stroke="${C.line}" stroke-width="1.5"/>`;
      pr.forEach(n => {
        s += `<circle cx="${X(n)}" cy="${yy}" r="6.5" fill="${cols[k]}"/>
              <text x="${X(n)}" y="${yy - 13}" fill="${cols[k]}" font-size="13" font-weight="700" text-anchor="middle">${n}</text>`;
      });
      s += `<text x="${W - PAD}" y="${yy - 13}" fill="${C.dim}" font-size="11" text-anchor="end">${
        pr[0] < pr[1] ? `${pr[0]} &lt; ${pr[1]}` : `${pr[0]} &gt; ${pr[1]}`}</text>`;
    });
    return fig(s, v.caption, '0 0 400 140');
  }
  const px = X(v.point), toEdge = v.dir === 'left' ? PAD : W - PAD;
  s += `<line x1="${px}" y1="${y}" x2="${toEdge}" y2="${y}" stroke="${C.gold}" stroke-width="4" stroke-linecap="round"/>
        <polygon points="${toEdge},${y} ${toEdge + (v.dir==='left'?12:-12)},${y-6} ${toEdge + (v.dir==='left'?12:-12)},${y+6}" fill="${C.gold}"/>
        <circle cx="${px}" cy="${y}" r="7" fill="${v.open ? '#080B14' : C.gold}" stroke="${C.gold}" stroke-width="3"/>`;
  return fig(s, v.caption, '0 0 400 110');
}

/** xy-plane with one or more lines.
    Pass `win:[xmin,xmax,ymin,ymax]` for a context problem that lives in the
    first quadrant; otherwise the window auto-sizes symmetrically around the
    marked points. */
function vizXY(v){
  const W = 380, H = 270, PAD = 34;
  const lines = v.lines || (v.line ? [v.line] : []);
  const marks = v.marks || [];
  let xmin, xmax, ymin, ymax;
  if (v.win){
    [xmin, xmax, ymin, ymax] = v.win;
  } else {
    let R = 10;
    marks.forEach(([x, y]) => R = Math.max(R, Math.abs(x) + 2, Math.abs(y) + 2));
    R = Math.ceil(R / 5) * 5;
    xmin = -R; xmax = R; ymin = -R; ymax = R;
  }
  const X = x => PAD + ((x - xmin) / (xmax - xmin)) * (W - 2 * PAD);
  const Y = y => H - PAD - ((y - ymin) / (ymax - ymin)) * (H - 2 * PAD);
  const inWin = (x, y) => x >= xmin - 1e-9 && x <= xmax + 1e-9 && y >= ymin - 1e-9 && y <= ymax + 1e-9;

  let s = '';
  for (let i = 0; i <= 10; i++){
    const gx = xmin + (xmax - xmin) * i / 10, gy = ymin + (ymax - ymin) * i / 10;
    s += `<line x1="${X(gx)}" y1="${Y(ymin)}" x2="${X(gx)}" y2="${Y(ymax)}" stroke="${C.line}" stroke-width=".6"/>
          <line x1="${X(xmin)}" y1="${Y(gy)}" x2="${X(xmax)}" y2="${Y(gy)}" stroke="${C.line}" stroke-width=".6"/>`;
  }
  // axes sit at zero when zero is in view, otherwise at the window edge
  const ax = (ymin <= 0 && 0 <= ymax) ? 0 : ymin;
  const ay = (xmin <= 0 && 0 <= xmax) ? 0 : xmin;
  s += `<line x1="${X(xmin)}" y1="${Y(ax)}" x2="${X(xmax)}" y2="${Y(ax)}" stroke="${C.dim}" stroke-width="1.5"/>
        <line x1="${X(ay)}" y1="${Y(ymin)}" x2="${X(ay)}" y2="${Y(ymax)}" stroke="${C.dim}" stroke-width="1.5"/>
        <text x="${X(xmax)}" y="${Y(ax) + 16}" fill="${C.dim}" font-size="11" text-anchor="end">${esc(v.xlabel || 'x')}</text>
        <text x="${X(ay) + 7}" y="${Y(ymax) + 11}" fill="${C.dim}" font-size="11">${esc(v.ylabel || 'y')}</text>`;

  const cols = [C.gold, C.good, C.violet];

  // parabolas: sample across the window and break the polyline wherever it exits
  (v.curves || []).forEach((q, k) => {
    const col = cols[(k + 1) % 3];
    let run = [];
    const flush = () => {
      if (run.length > 1)
        s += `<polyline points="${run.join(' ')}" fill="none" stroke="${col}"
                stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
      run = [];
    };
    for (let i = 0; i <= 120; i++){
      const x = xmin + (xmax - xmin) * i / 120;
      const y = q.a * x * x + q.b * x + q.c;
      if (y < ymin || y > ymax){ flush(); continue; }
      run.push(`${X(x).toFixed(1)},${Y(y).toFixed(1)}`);
    }
    flush();
  });

  lines.forEach((L, k) => {
    // Clip to the window. Without this a steep line's endpoints land far
    // outside the viewBox and paint across the whole card.
    let x0 = xmin, x1 = xmax;
    if (Math.abs(L.m) > 1e-9){
      const xa = (ymax - L.b) / L.m, xb = (ymin - L.b) / L.m;
      x0 = Math.max(x0, Math.min(xa, xb));
      x1 = Math.min(x1, Math.max(xa, xb));
    } else if (L.b < ymin || L.b > ymax) {
      return;
    }
    if (!(x1 > x0)) return;
    s += `<line x1="${X(x0)}" y1="${Y(L.m * x0 + L.b)}" x2="${X(x1)}" y2="${Y(L.m * x1 + L.b)}"
                stroke="${cols[k % 3]}" stroke-width="2.6" stroke-linecap="round"/>`;
  });
  // scatter points carry no labels — the cloud is the content
  (v.scatter || []).forEach(([x, y]) => {
    if (!inWin(x, y)) return;
    s += `<circle cx="${X(x)}" cy="${Y(y)}" r="3.6" fill="${C.violet}" opacity=".9"/>`;
  });

  marks.forEach(([x, y, label]) => {
    if (!inWin(x, y)) return;
    const right = X(x) < W - 90;
    s += `<circle cx="${X(x)}" cy="${Y(y)}" r="5.5" fill="${C.ink}" stroke="#080B14" stroke-width="2"/>
          <text x="${X(x) + (right ? 9 : -9)}" y="${Y(y) - 9}" fill="${C.ink}" font-size="11.5"
                font-weight="650" text-anchor="${right ? 'start' : 'end'}">${esc(label || `(${x}, ${y})`)}</text>`;
  });
  return fig(s, v.caption, `0 0 ${W} ${H}`);
}

/** part-to-whole bars, for ratios, mixtures, and two-group counts */
function vizBars(v){
  const parts = v.parts || [];
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  const W = 400, BW = 330, X0 = 36;
  const cols = [C.gold, C.good, C.violet, C.bad];
  let x = X0, s = '';
  parts.forEach((p, i) => {
    const w = (p.value / total) * BW;
    s += `<rect x="${x}" y="34" width="${w}" height="46" rx="7"
            fill="${cols[i % 4]}22" stroke="${cols[i % 4]}" stroke-width="1.8"/>
          <text x="${x + w / 2}" y="63" fill="${C.ink}" font-size="15" font-weight="650" text-anchor="middle">${esc(p.value)}</text>
          <text x="${x + w / 2}" y="99" fill="${cols[i % 4]}" font-size="11.5" text-anchor="middle">${esc(p.label)}</text>`;
    x += w;
  });
  s += `<line x1="${X0}" y1="18" x2="${X0 + BW}" y2="18" stroke="${C.dim}" stroke-width="1"/>
        <text x="${X0 + BW / 2}" y="13" fill="${C.dim}" font-size="11" text-anchor="middle">${esc(v.totalLabel || `total ${total}`)}</text>`;
  return fig(s, v.caption, '0 0 400 112');
}

/** area model for distribution: one rectangle cut into two */
function vizAreaModel(v){
  const h = v.height ?? 'a', w = v.widths || ['b', 'c'];
  const Y = 30, HT = 96, X0 = 56, W1 = 130, W2 = 150;
  let s = `<rect x="${X0}" y="${Y}" width="${W1}" height="${HT}" fill="rgba(245,197,66,.16)" stroke="${C.gold}" stroke-width="2"/>
    <rect x="${X0+W1}" y="${Y}" width="${W2}" height="${HT}" fill="rgba(63,214,168,.16)" stroke="${C.good}" stroke-width="2"/>
    <text x="${X0-14}" y="${Y+HT/2+5}" fill="${C.ink}" font-size="15" text-anchor="end">${esc(h)}</text>
    <text x="${X0+W1/2}" y="${Y-10}" fill="${C.gold}" font-size="14" text-anchor="middle">${esc(w[0])}</text>
    <text x="${X0+W1+W2/2}" y="${Y-10}" fill="${C.good}" font-size="14" text-anchor="middle">${esc(w[1])}</text>
    <text x="${X0+W1/2}" y="${Y+HT/2+6}" fill="${C.ink}" font-size="16" text-anchor="middle">${esc(h)}${esc(w[0])}</text>
    <text x="${X0+W1+W2/2}" y="${Y+HT/2+6}" fill="${C.ink}" font-size="16" text-anchor="middle">${esc(h)}${esc(w[1])}</text>
    <text x="${X0+(W1+W2)/2}" y="${Y+HT+28}" fill="${C.dim}" font-size="13" text-anchor="middle">total width ${esc(w[0])} + ${esc(w[1])}</text>`;
  return fig(s, v.caption || `One rectangle, cut in two — the area does not change`, '0 0 400 175');
}

/** balance beam: the two sides are two names for one number */
function vizBalance(v){
  let s = `<line x1="40" y1="60" x2="360" y2="60" stroke="${C.dim}" stroke-width="3" stroke-linecap="round"/>
    <polygon points="200,64 186,96 214,96" fill="${C.dim}"/>
    <rect x="52" y="18" width="130" height="36" rx="9" fill="rgba(245,197,66,.16)" stroke="${C.gold}" stroke-width="1.8"/>
    <rect x="218" y="18" width="130" height="36" rx="9" fill="rgba(63,214,168,.16)" stroke="${C.good}" stroke-width="1.8"/>
    <text x="117" y="42" fill="${C.ink}" font-size="16" text-anchor="middle">${esc(v.left)}</text>
    <text x="283" y="42" fill="${C.ink}" font-size="16" text-anchor="middle">${esc(v.right)}</text>
    <text x="200" y="126" fill="${C.dim}" font-size="12.5" text-anchor="middle">two names for the same number</text>`;
  return fig(s, v.caption, '0 0 400 140');
}

/** function machine: input goes in, rule applies, output comes out */
function vizMachine(v){
  let s = `<rect x="140" y="26" width="120" height="72" rx="14" fill="rgba(165,124,255,.14)" stroke="${C.violet}" stroke-width="2"/>
    <text x="200" y="58" fill="${C.dim}" font-size="11" text-anchor="middle">rule</text>
    <text x="200" y="80" fill="${C.ink}" font-size="17" text-anchor="middle">${esc(v.rule)}</text>
    <circle cx="58" cy="62" r="24" fill="rgba(245,197,66,.16)" stroke="${C.gold}" stroke-width="2"/>
    <text x="58" y="68" fill="${C.gold}" font-size="18" font-weight="700" text-anchor="middle">${esc(v.input)}</text>
    <circle cx="342" cy="62" r="24" fill="rgba(63,214,168,.16)" stroke="${C.good}" stroke-width="2"/>
    <text x="342" y="68" fill="${C.good}" font-size="18" font-weight="700" text-anchor="middle">${esc(v.output)}</text>
    <path d="M86 62 H132" stroke="${C.dim}" stroke-width="2"/><polygon points="140,62 130,57 130,67" fill="${C.dim}"/>
    <path d="M268 62 H310" stroke="${C.dim}" stroke-width="2"/><polygon points="318,62 308,57 308,67" fill="${C.dim}"/>
    <text x="58" y="106" fill="${C.dim}" font-size="11" text-anchor="middle">input</text>
    <text x="342" y="106" fill="${C.dim}" font-size="11" text-anchor="middle">output</text>`;
  return fig(s, v.caption, '0 0 400 122');
}

/** independent vs dependent clause blocks — the visual form of the period test */
function vizClauses(v){
  const parts = v.parts || [];
  const GAP = 46;
  const gaps = Math.max(0, parts.length - 1);

  // The mark shows WHERE the punctuation goes, so it belongs in the gap between
  // clauses. One mark per gap: either supplied per-gap ("— —") or repeated.
  const tokens = Array.isArray(v.mark) ? v.mark
    : typeof v.mark === 'string' && v.mark.trim() ? v.mark.trim().split(/\s+/) : [];
  const marks = tokens.length === gaps ? tokens
    : tokens.length ? Array(gaps).fill(tokens[0]) : [];

  let x = 20, s = '';
  parts.forEach((p, i) => {
    const w = Math.max(70, p.text.length * 7.4);
    const ok = p.independent;
    s += `<rect x="${x}" y="34" width="${w}" height="44" rx="10"
            fill="${ok ? 'rgba(63,214,168,.14)' : 'rgba(165,124,255,.14)'}"
            stroke="${ok ? C.good : C.violet}" stroke-width="1.8"/>
          <text x="${x + w/2}" y="61" fill="${C.ink}" font-size="13" text-anchor="middle">${esc(p.text)}</text>
          <text x="${x + w/2}" y="96" fill="${ok ? C.good : C.violet}" font-size="10.5" text-anchor="middle">${
            ok ? 'stands alone' : 'cannot stand alone'}</text>`;
    if (i < gaps && marks[i])
      s += `<text x="${x + w + GAP / 2}" y="63" fill="${C.gold}" font-size="22"
              font-weight="700" text-anchor="middle">${esc(marks[i])}</text>`;
    x += w + GAP;
  });
  return fig(s, v.caption, `0 0 ${Math.max(400, x - GAP + 20)} 112`);
}

/** 2×2 box for multiplying or factoring two binomials — FOIL made visible */
function vizGrid(v){
  const rows = v.rows || ['x', '+3'], cols = v.cols || ['x', '−5'];
  const cells = v.cells || [['x²','−5x'],['3x','−15']];
  const CH = 50, Y0 = 44, PAD = 14, CHW = 8.4;   // CHW: approximate glyph width
  // Columns are sized to their longest entry. Fixed widths silently clipped
  // long cell text outside the viewBox.
  const labelW = Math.max(40, Math.max(...rows.map(r => String(r).length)) * CHW + 18);
  const colW = cols.map((c, j) => {
    const texts = [String(c), ...cells.map(r => String((r || [])[j] ?? ''))];
    return Math.max(86, Math.max(...texts.map(t => t.length)) * CHW + 24);
  });
  const X0 = PAD + labelW;
  const W = Math.max(400, X0 + colW.reduce((a, b) => a + b, 0) + PAD);
  const colX = j => X0 + colW.slice(0, j).reduce((a, b) => a + b, 0);
  let s = '';
  cols.forEach((c, j) =>
    s += `<text x="${colX(j) + colW[j] / 2}" y="${Y0 - 12}" fill="${C.gold}" font-size="14"
            font-weight="650" text-anchor="middle">${esc(c)}</text>`);
  rows.forEach((r, i) =>
    s += `<text x="${X0 - 12}" y="${Y0 + CH * i + CH / 2 + 5}" fill="${C.good}" font-size="14"
            font-weight="650" text-anchor="end">${esc(r)}</text>`);
  rows.forEach((_, i) => cols.forEach((__, j) =>
    s += `<rect x="${colX(j)}" y="${Y0 + CH * i}" width="${colW[j]}" height="${CH}"
            fill="rgba(255,255,255,.035)" stroke="${C.line}" stroke-width="1.4"/>
          <text x="${colX(j) + colW[j] / 2}" y="${Y0 + CH * i + CH / 2 + 6}" fill="${C.ink}"
            font-size="15" text-anchor="middle">${esc((cells[i] || [])[j] ?? '')}</text>`));
  return fig(s, v.caption, `0 0 ${W} ${Y0 + CH * rows.length + 24}`);
}

/** triangle — either a right triangle drawn to scale, or a generic one with angles */
function vizTriangle(v){
  const W = 440, H = 210, PAD = 56;
  let s = '';
  if (v.mode === 'angles'){
    // generic triangle; the shape is illustrative, the angle labels are the content
    const V1 = [80, 168], V2 = [350, 168], V3 = [208, 42];
    s += `<polygon points="${V1} ${V2} ${V3}" fill="rgba(139,224,78,.10)" stroke="${C.good}" stroke-width="2"/>`;
    const ang = v.angles || [];
    [[V1, 20, 16], [V2, -22, 16], [V3, 0, -12]].forEach(([p, dx, dy], i) => {
      if (ang[i] === undefined) return;
      s += `<text x="${p[0] + dx}" y="${p[1] + dy}" fill="${C.ink}" font-size="14"
              font-weight="650" text-anchor="middle">${esc(ang[i])}</text>`;
    });
    (v.vertexLabels || ['A','B','C']).forEach((L, i) => {
      const p = [V1, V2, V3][i], dx = [-16, 16, 0][i], dy = [14, 14, -20][i];
      s += `<text x="${p[0] + dx}" y="${p[1] + dy}" fill="${C.dim}" font-size="12"
              text-anchor="middle">${esc(L)}</text>`;
    });
    return fig(s, v.caption, `0 0 ${W} ${H}`);
  }
  // right triangle, drawn to scale from its legs
  const [a, b] = v.legs || [3, 4];
  const k = Math.min((W - 2 * PAD) / a, (H - 2 * PAD) / b);
  const x0 = PAD + ((W - 2 * PAD) - a * k) / 2, y1 = H - PAD;
  const x1 = x0 + a * k, y0 = y1 - b * k;
  s += `<polygon points="${x0},${y1} ${x1},${y1} ${x0},${y0}"
          fill="rgba(139,224,78,.10)" stroke="${C.good}" stroke-width="2"/>
        <path d="M${x0 + 13} ${y1} L${x0 + 13} ${y1 - 13} L${x0} ${y1 - 13}"
          fill="none" stroke="${C.dim}" stroke-width="1.6"/>`;
  const L = v.labels || {};
  if (L.a) s += `<text x="${(x0 + x1) / 2}" y="${y1 + 22}" fill="${C.ink}" font-size="14" text-anchor="middle">${esc(L.a)}</text>`;
  if (L.b) s += `<text x="${x0 - 14}" y="${(y0 + y1) / 2 + 5}" fill="${C.ink}" font-size="14" text-anchor="end">${esc(L.b)}</text>`;
  if (L.c) s += `<text x="${(x1 + x0) / 2 + 26}" y="${(y0 + y1) / 2 - 4}" fill="${C.gold}" font-size="14" font-weight="650">${esc(L.c)}</text>`;
  if (L.angle) s += `<text x="${x1 - 34}" y="${y1 - 10}" fill="${C.violet}" font-size="13">${esc(L.angle)}</text>`;
  return fig(s, v.caption, `0 0 ${W} ${H}`);
}

/** circle — radius, optional shaded central sector, optional inscribed angle */
function vizCircle(v){
  const W = 400, H = 230, cx = 200, cy = 116, R = 80;
  let s = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="rgba(79,209,255,.07)"
             stroke="${C.dim}" stroke-width="2"/>`;
  if (v.sector !== undefined){
    const a0 = -Math.PI / 2, a1 = a0 + (v.sector * Math.PI) / 180;
    const p0 = [cx + R * Math.cos(a0), cy + R * Math.sin(a0)];
    const p1 = [cx + R * Math.cos(a1), cy + R * Math.sin(a1)];
    s += `<path d="M${cx} ${cy} L${p0} A${R} ${R} 0 ${v.sector > 180 ? 1 : 0} 1 ${p1} Z"
            fill="rgba(245,197,66,.20)" stroke="${C.gold}" stroke-width="2"/>
          <text x="${cx + 26}" y="${cy - 10}" fill="${C.gold}" font-size="13"
            font-weight="650">${esc(v.sector)}°</text>`;
  }
  s += `<circle cx="${cx}" cy="${cy}" r="3.5" fill="${C.ink}"/>`;
  if (v.rLabel !== undefined){
    s += `<line x1="${cx}" y1="${cy}" x2="${cx - R}" y2="${cy}" stroke="${C.ink}" stroke-width="2"/>
          <text x="${cx - R / 2}" y="${cy - 8}" fill="${C.ink}" font-size="13"
            text-anchor="middle">${esc(v.rLabel)}</text>`;
  }
  if (v.inscribed !== undefined){
    // vertex on the far side, subtending the same arc
    const vx = cx, vy = cy + R;
    const a0 = -Math.PI / 2, a1 = a0 + (v.inscribed * 2 * Math.PI) / 180;
    const p0 = [cx + R * Math.cos(a0), cy + R * Math.sin(a0)];
    const p1 = [cx + R * Math.cos(a1), cy + R * Math.sin(a1)];
    s += `<path d="M${p0} A${R} ${R} 0 0 1 ${p1}" fill="none" stroke="${C.gold}" stroke-width="4"/>
          <line x1="${vx}" y1="${vy}" x2="${p0[0]}" y2="${p0[1]}" stroke="${C.violet}" stroke-width="2"/>
          <line x1="${vx}" y1="${vy}" x2="${p1[0]}" y2="${p1[1]}" stroke="${C.violet}" stroke-width="2"/>
          <circle cx="${vx}" cy="${vy}" r="3.5" fill="${C.violet}"/>`;
  }
  return fig(s, v.caption, `0 0 ${W} ${H}`);
}

/** data table — including two-way frequency tables, where highlighting the row
    or column a question restricts to is the whole explanation */
function vizTable(v){
  const head = v.head || [], rows = v.rows || [];
  const cols = Math.max(head.length, ...rows.map(r => r.length), 1);
  const W = 400, PAD = 12, CW = (W - 2 * PAD) / cols, RH = 30;
  const H = RH * (rows.length + (head.length ? 1 : 0)) + 24;
  let s = '', y = 12;

  if (head.length){
    head.forEach((h, j) =>
      s += `<text x="${PAD + CW * j + CW / 2}" y="${y + 20}" fill="${C.dim}" font-size="12"
              font-weight="700" text-anchor="middle">${esc(h)}</text>`);
    y += RH;
    s += `<line x1="${PAD}" y1="${y - 6}" x2="${W - PAD}" y2="${y - 6}" stroke="${C.line}" stroke-width="1.4"/>`;
  }
  rows.forEach((r, i) => {
    const lit = v.highlightRow === i;
    if (lit) s += `<rect x="${PAD - 4}" y="${y - 4}" width="${W - 2 * PAD + 8}" height="${RH}"
                     rx="7" fill="rgba(245,197,66,.14)" stroke="${C.gold}" stroke-width="1.4"/>`;
    r.forEach((cell, j) => {
      const litCell = v.highlightCol === j;
      s += `<text x="${PAD + CW * j + CW / 2}" y="${y + 20}"
              fill="${lit || litCell ? C.gold : (j ? C.ink : C.dim)}" font-size="13"
              font-weight="${j ? '600' : '500'}" text-anchor="middle">${esc(cell)}</text>`;
    });
    y += RH;
  });
  return fig(s, v.caption, `0 0 ${W} ${H}`);
}

const VIZ = { numberline:vizNumberline, xy:vizXY, areamodel:vizAreaModel,
              balance:vizBalance, machine:vizMachine, clauses:vizClauses,
              bars:vizBars, grid:vizGrid, triangle:vizTriangle, circle:vizCircle,
              table:vizTable };

function renderViz(v){
  if (!v || !VIZ[v.kind]) return '';
  try { return VIZ[v.kind](v); } catch(e){ return ''; }
}
