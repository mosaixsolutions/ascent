#!/usr/bin/env node
/* ==========================================================================
   ASCENT — content verifier

   A wrong answer key is a build failure, not something a student discovers.

   For every Math item, `verify` recomputes the answer independently from the
   numbers in the stem and must agree with the keyed answer. For every item of
   any kind, structural rules from research/BANK-PLAN.md are enforced.

   Usage:  node verify-content.js [--dist]
   Exit 0 = every item passed. Exit 1 = at least one failure.
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');

const SRC = path.join(__dirname, 'src');

/* ---------- math helpers available inside `verify` expressions ---------- */
const HELPERS = {
  /** solve a*x + b = c*x + d */
  lin2: (a, b, c, d) => (d - b) / (a - c),
  /** solve a*x + b = 0 */
  lin: (a, b) => -b / a,
  /** real roots of a*x^2 + b*x + c, ascending */
  quad: (a, b, c) => {
    const disc = b * b - 4 * a * c;
    if (disc < 0) return [];
    const r = Math.sqrt(disc);
    return [(-b - r) / (2 * a), (-b + r) / (2 * a)].sort((x, y) => x - y);
  },
  /** solve { a*x + b*y = c ; d*x + e*y = f } -> [x, y] */
  sys: (a, b, c, d, e, f) => {
    const det = a * e - b * d;
    return [(c * e - b * f) / det, (a * f - c * d) / det];
  },
  dist: (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1),
  slope: (x1, y1, x2, y2) => (y2 - y1) / (x2 - x1),
  mean: a => a.reduce((s, x) => s + x, 0) / a.length,
  median: a => {
    const s = [...a].sort((x, y) => x - y), m = s.length >> 1;
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  },
  /** population standard deviation */
  sdp: a => {
    const m = HELPERS.mean(a);
    return Math.sqrt(a.reduce((s, x) => s + (x - m) ** 2, 0) / a.length);
  },
  pct: (part, whole) => (part / whole) * 100,
  pctChange: (from, to) => ((to - from) / from) * 100,
  /** apply a percent change: grow(200, -15) -> 170 */
  grow: (base, pctChange) => base * (1 + pctChange / 100),
  round: (x, n = 0) => Number(Math.round(x + 'e' + n) + 'e-' + n),
  deg: r => (r * 180) / Math.PI,
  rad: d => (d * Math.PI) / 180,
  sin: d => Math.sin(HELPERS.rad(d)),
  cos: d => Math.cos(HELPERS.rad(d)),
  tan: d => Math.tan(HELPERS.rad(d)),
  hyp: (a, b) => Math.hypot(a, b),
  /** third side of a right triangle given hypotenuse and one leg */
  leg: (hypotenuse, knownLeg) => Math.sqrt(hypotenuse ** 2 - knownLeg ** 2),
  circleArea: r => Math.PI * r * r,
  Math
};

/** Approximate the width a choice actually renders at.
    Source length counts LaTeX the student never sees: "$\\frac{2}{3}$" is 13
    characters of source and about three of rendered width, which made a
    perfectly even set of Math choices look like a 6.5x spread. */
function renderedLength(s) {
  return String(s)
    .replace(/\$/g, '')
    .replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2')
    .replace(/\\sqrt\{([^{}]*)\}/g, '\u221a$1')
    .replace(/\^\{([^{}]*)\}/g, '^$1')
    .replace(/_\{([^{}]*)\}/g, '_$1')
    .replace(/\\[a-zA-Z]+/g, 'x')          // any other command is one glyph
    .replace(/[{}]/g, '')
    .length;
}

/* ---------- load the bank ---------- */
function loadBank() {
  // Not a glob: alphabetical order once put the balancer ahead of an item
  // file, and the bank was verified in a form the app never shipped.
  const { order, assertOrder } = require('./build-order');
  assertOrder();
  const files = order.filter(f => /^\d+-(taxonomy|concepts|tactics|items|balance).*\.js$/.test(f));
  const missing = files.filter(f => !fs.existsSync(path.join(SRC, f)));
  if (missing.length) {
    console.error('Parts named in build-order.js are missing:', missing.join(', '));
    process.exit(1);
  }
  // `const`/`let` at top level of a vm script stay in lexical scope and never
  // become properties of the context object, so hand them out explicitly.
  const code = files.map(f => fs.readFileSync(path.join(SRC, f), 'utf8')).join('\n')
    + '\n;globalThis.__ITEMS = ITEMS; globalThis.__SKILL_INDEX = SKILL_INDEX;'
    + ' globalThis.__CONCEPTS = CONCEPTS; globalThis.__TACTICS = TACTICS;';
  const ctx = vm.createContext({ console });
  try {
    vm.runInContext(code, ctx, { filename: 'bank' });
  } catch (e) {
    console.error('Bank failed to parse:', e.message);
    process.exit(1);
  }
  return { ITEMS: ctx.__ITEMS, SKILL_INDEX: ctx.__SKILL_INDEX,
           CONCEPTS: ctx.__CONCEPTS, TACTICS: ctx.__TACTICS };
}

/* ---------- numeric comparison ---------- */
const EPS = 1e-9;
/** Parse a choice label into a number when it plainly is one ("-7", "3/4", "0.25"). */
function parseNum(s) {
  if (typeof s === 'number') return s;
  const t = String(s).trim().replace(/[$,\s]/g, '').replace(/%$/, '');
  if (/^-?\d+(\.\d+)?$/.test(t)) return Number(t);
  const frac = t.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
  if (frac) return Number(frac[1]) / Number(frac[2]);
  return null;
}
const near = (a, b, tol) => Math.abs(a - b) <=
  (tol !== undefined ? tol : Math.max(EPS, Math.abs(b) * 1e-9));

/* ---------- style (research/STYLE.md) ---------- */

/** Framework §2.3.10: a "word" is six characters of any kind, so count = chars / 6. */
const sixCharWords = s => Math.round(String(s).length / 6);

const CONTRACTION = /\b(don't|doesn't|isn't|aren't|wasn't|weren't|can't|won't|shouldn't|couldn't|wouldn't|didn't|hasn't|haven't|it's|that's|they're|you're|we're|there's|let's)\b/i;
const IMPERATIVE  = /\b(solve for|find the value|calculate the|figure out|work out)\b/i;
const SECOND_PER  = /\b(you|your|yours)\b/i;
// Explanations must identify a choice by its content, never by its position.
// Choices are permuted at load time (src/39-balance.js), so "the second option"
// and "Choice B" silently point at the wrong answer once shipped.
const POSITION_REF = /\b(choice|option)s?\s+[A-D]\b|\b(the|The)\s+(first|second|third|fourth)\s+(choice|option)\b/;

function styleLint(q, fail, warn) {
  const stem = q.stem || '', passage = q.passage || '';
  const prose = stem + ' ' + passage;

  if (SECOND_PER.test(prose)) fail('second person ("you") — the test never addresses the student');
  if (CONTRACTION.test(prose)) fail('contraction — the test does not use them');
  if (IMPERATIVE.test(stem)) fail('imperative stem ("solve for"/"calculate") — use "What is the value of…?"');
  if (/!/.test(prose)) fail('exclamation point');

  for (const f of ['why', 'trap', 'rule'])
    if (q[f] && POSITION_REF.test(q[f]))
      fail(`${f} identifies a choice by position — choices are reordered at load ` +
           `time, so quote the choice's wording instead`);

  if (Array.isArray(q.choices)) {
    for (const c of q.choices) {
      if (/\b(all|none) of the above\b/i.test(c)) fail('"all/none of the above" — not used on the SAT');
      if (SECOND_PER.test(c)) fail('second person in an answer choice');
    }
    // A key that is conspicuously longer than its distractors gives itself away.
    if (q.sec === 'RW') {
      const lens = q.choices.map(renderedLength);
      const spread = Math.max(...lens) / Math.max(1, Math.min(...lens));
      if (spread > 2.5) warn(`answer choice lengths vary ${spread.toFixed(1)}× — length can leak the key`);
    }
  }

  if (q.viz) {
    if (!q.viz.kind) fail('viz has no kind');
    // Framework §2.3.11 restricts R&W question GRAPHICS to tables, bar graphs,
    // and line graphs. `clauses` and `grid` are answer-review teaching aids that
    // never appear as a question stimulus, so they are exempt.
    // These are RENDERER names mapping onto the graphic types the framework
    // permits: table -> tables, bars -> bar graphs, xy -> line graphs. The
    // earlier list named 'bar' and 'line', which are not renderers at all, so a
    // legitimate data-graphic item would have been rejected.
    const RW_STIMULUS_OK = ['table', 'bars', 'xy'];
    const REVIEW_ONLY = ['clauses', 'grid'];
    if (q.sec === 'RW' && !RW_STIMULUS_OK.includes(q.viz.kind) && !REVIEW_ONLY.includes(q.viz.kind))
      fail(`viz kind "${q.viz.kind}" not allowed in Reading and Writing ` +
           `(framework allows ${RW_STIMULUS_OK.join(', ')} as stimulus)`);
  }
}

/* ---------- Reading and Writing: boundary logic ----------------------
   Reading comprehension cannot be machine-solved, but sentence boundaries are
   deterministic. An item declares the clause structure it rests on, and the
   verifier derives which punctuation is legal from that structure alone — it
   never consults the answer key. Then it checks the key against the derivation.
   -------------------------------------------------------------------- */

/** Classify the joiner between the two halves of a boundary choice. */
function classifyJoiner(choice) {
  const t = String(choice)
    .replace(/\s(however|therefore|moreover|nevertheless|thus|consequently|instead|meanwhile),$/i,
             ' $1');
  // A choice may stop at its punctuation — "today," with the following word
  // supplied by the passage. Requiring whitespace after the mark read those as
  // having no punctuation at all, so every mark accepts end-of-string below.
  //
  // One trailing comma is not a joiner: in "node however," the comma belongs
  // after the conjunctive adverb and sits inside the second clause, leaving
  // the two clauses spliced by nothing at all. Drop it before classifying.
  if (/,\s+(and|but|or|so|for|yet|nor),(\s|$)/i.test(t)) return 'comma_conj_comma';
  if (/;\s+(and|but|or|so|for|yet|nor)(\s|$)/i.test(t))  return 'semicolon_conj';
  if (/,\s+(and|but|or|so|for|yet|nor)(\s|$)/i.test(t))  return 'comma_fanboys';
  if (/;(\s|$)/.test(t)) return 'semicolon';
  if (/:(\s|$)/.test(t)) return 'colon';
  if (/,(\s|$)/.test(t)) return 'comma';
  return 'none';
}

/** Which paired marks open and close a supplement choice. */
function supplementPair(choice) {
  const t = String(choice).trim();
  const mark = c => (c === ',' ? 'comma' : c === '—' || c === '–' ? 'dash'
                   : c === '(' || c === ')' ? 'paren' : null);
  return { open: mark(t[0]), close: mark(t[t.length - 1]) };
}

/** LEGAL / ILLEGAL / UNDETERMINED for one choice under a declared structure.
    Only universal rules produce a verdict; anything requiring judgment about
    meaning returns UNDETERMINED rather than pretending. */
function boundaryVerdict(choice, b) {
  if (b.supplement) {
    const { open, close } = supplementPair(choice);
    if (open && close && open === close) return 'LEGAL';
    return 'ILLEGAL';                    // half a pair, mismatched, or none
  }
  const j = classifyJoiner(choice);
  const bothIndependent = b.left === 'independent' && b.right === 'independent';

  if (j === 'comma_conj_comma' || j === 'semicolon_conj') return 'ILLEGAL';
  if (j === 'semicolon') return b.right === 'independent' ? 'LEGAL' : 'ILLEGAL';
  if (j === 'colon')     return b.left === 'independent'
                                ? (bothIndependent && !b.colonOk ? 'ILLEGAL' : 'LEGAL')
                                : 'ILLEGAL';
  if (bothIndependent) {
    if (j === 'comma') return 'ILLEGAL';         // comma splice
    if (j === 'none')  return 'ILLEGAL';         // run-on
    if (j === 'comma_fanboys') return 'LEGAL';
  }
  return 'UNDETERMINED';
}

function checkBoundary(q, fail, warn) {
  const b = q.boundary;
  if (!b) { warn('boundary item does not declare its clause structure'); return; }
  const verdicts = q.choices.map(c => boundaryVerdict(c, b));
  const keyVerdict = verdicts[q.ans];

  if (keyVerdict === 'ILLEGAL')
    fail(`KEYED CHOICE IS ILLEGAL under the declared structure ` +
         `(${b.supplement ? 'supplement' : b.left + ' + ' + b.right}): ` +
         `"${q.choices[q.ans]}"`);
  else if (keyVerdict === 'UNDETERMINED')
    warn('keyed choice cannot be settled mechanically — relies on meaning');

  // more than one provably legal choice means the item has two right answers
  const legal = verdicts.map((v, i) => v === 'LEGAL' ? i : -1).filter(i => i >= 0);
  if (legal.length > 1)
    fail(`AMBIGUOUS — ${legal.length} choices are legal under the declared ` +
         `structure: ${legal.map(i => `"${q.choices[i]}"`).join(', ')}`);

  // an item with no mechanically wrong distractor is not testing boundaries
  const illegal = verdicts.filter(v => v === 'ILLEGAL').length;
  if (illegal === 0) warn('no distractor is mechanically illegal — is this really a boundary item?');
}

/* ---------- checks ---------- */
function verifyBank(ctx) {
  const items = ctx.ITEMS || [];
  const SKILL_INDEX = ctx.SKILL_INDEX || {};
  const concepts = ctx.CONCEPTS || [], tactics = ctx.TACTICS || [];
  const fails = [], warns = [], seen = new Set();
  const conceptIds = new Set(concepts.map(c => c.id));

  // -- the teaching layer --
  const cSeen = new Set();
  for (const c of concepts) {
    const at = c.id || '(concept with no id)';
    if (!c.id) { fails.push('concept missing id'); continue; }
    if (cSeen.has(c.id)) fails.push(`${at}: duplicate concept id`);
    cSeen.add(c.id);
    if (!c.name) fails.push(`${at}: missing name`);
    if (!c.idea) fails.push(`${at}: missing idea (the rule)`);
    if (!c.deep) fails.push(`${at}: missing deep (WHY the rule is true) — the whole point of a concept`);
    else if (c.deep.length < 200) warns.push(`${at}: deep explanation is only ${c.deep.length} chars — is it really explaining why?`);
    if (!c.misread) warns.push(`${at}: no misread — name the wrong mental model students carry`);
    for (const k of (c.skills || [])) if (!SKILL_INDEX[k]) fails.push(`${at}: unknown skill "${k}"`);
    if (!(c.skills || []).length) fails.push(`${at}: attached to no skill`);
  }

  // -- answer position must not leak the key --
  // The bank shipped 90% of its keys at position A before this check existed.
  {
    const mc = items.filter(q => q.fmt === 'MC');
    if (mc.length >= 40) {
      const pos = [0, 0, 0, 0];
      mc.forEach(q => pos[q.ans]++);
      const worst = Math.max(...pos) / mc.length;
      const line = pos.map((n, i) => `${'ABCD'[i]} ${(n / mc.length * 100).toFixed(1)}%`).join(', ');
      if (worst > 0.32)
        fails.push(`answer position is skewed — ${line}. A student could guess the ` +
                   `most common position and score ${(worst * 100).toFixed(0)}%.`);
      else if (worst > 0.29) warns.push(`answer position drifting — ${line}`);
    }
  }

  // -- answer length must not leak the key --
  // "Pick the longest answer" is a widely taught heuristic. If it works on this
  // bank, a student can score without reading.
  {
    const mc = items.filter(q => q.fmt === 'MC' && Array.isArray(q.choices));
    if (mc.length >= 40) {
      // Measure what a student could actually exploit: on items with a single
      // longest choice, how often is that choice the key? Counting ties
      // overstates the problem, since nobody detects a one-character margin.
      let hits = 0, eligible = 0, wide = 0;
      for (const q of mc) {
        const L = q.choices.map(renderedLength);
        const max = Math.max(...L);
        if (L.filter(x => x === max).length !== 1) continue;  // no single longest
        eligible++;
        if (L[q.ans] === max) {
          hits++;
          const next = Math.max(...L.filter((_, i) => i !== q.ans));
          if (max - next >= 8) wide++;                        // perceptible margin
        }
      }
      /* An item whose stem IS an equation can carry `eq`, the same equation
         written for the machine. Substituting the keyed answer must balance it.

         This closes a gap the other checks cannot: `verify` and the key can
         agree with each other while both disagree with the question. One item
         reached this bank whose stem distributed to 6x + 21 = 3x + 43 while its
         verify encoded 6x + 7 = 3x + 43 — self-consistent, and wrong. */
      for (const q of items) {
        if (!q.eq) continue;
        const x = q.fmt === 'SPR' ? Number(String(q.ans).includes('/')
              ? String(q.ans).split('/').reduce((a, b) => a / b) : q.ans)
            : q.val;
        if (!Number.isFinite(x)) { fails.push(`${q.id}: eq given but no numeric key`); continue; }
        const halves = String(q.eq).split('=');
        if (halves.length !== 2) { fails.push(`${q.id}: eq must have exactly one '='`); continue; }
        let L, R;
        try {
          L = vm.runInNewContext(halves[0], { x, Math });
          R = vm.runInNewContext(halves[1], { x, Math });
        } catch (e) { fails.push(`${q.id}: eq threw — ${e.message}`); continue; }
        if (!near(L, R, 1e-9))
          fails.push(`${q.id}: the keyed answer does not satisfy the stem's own ` +
                     `equation — at x = ${x} the sides are ${L} and ${R}`);
      }

      /* A stem that points at a table or graph must be answerable from what is
         on screen when it is asked. q.viz used to render only in the review
         card, so 17 items asked students to "use data from the table" and
         showed the table only after they had already answered. */
      /* "the graph of f" names a graph the equation in the stem already defines;
         the student does not need to see one. That distinction matters more
         than it looks: on a Math item the viz usually plots the answer — the
         vertex, the intercepts — so marking one of these stimulus would hand
         the key over before the student answers. A display reference needs a
         displayed object (a table, a figure) or an explicit "shown". */
      /* A stimulus figure renders before the student answers, so its caption
         is part of the question, not part of the explanation. Three Math items
         reached this bank captioned "The graph crosses at −2 and 6; the
         question asks for the positive one" while asking for that intercept. */
      for (const q of items) {
        if (!q.stimulus || !q.viz || !q.viz.caption) continue;
        const cap = String(q.viz.caption);
        const key = q.fmt === 'MC' && Array.isArray(q.choices)
          ? String(q.choices[q.ans]) : (q.ans !== undefined ? String(q.ans) : '');
        const bare = key.replace(/[$\\]|\{|\}/g, '').trim();
        if (bare && cap.includes(bare))
          fails.push(`${q.id}: the stimulus caption states the answer (${bare}), ` +
                     `and the caption is shown before the student answers`);
        if (/\b(means|because|so the|the question asks|remember)\b/i.test(cap))
          fails.push(`${q.id}: stimulus caption reads like an explanation — ` +
                     `it is shown before the student answers, so it is part of ` +
                     `the question and must be a neutral label`);
      }

      const DISPLAYED = /\bthe (table|chart|figure|diagram)\b|\b(graph|figure|table|data) (shown|above|preceding)\b|\bas displayed\b/i;
      for (const q of items) {
        const text = `${q.stem} ${q.passage || ''}`;
        if (!DISPLAYED.test(text)) continue;
        if (!q.viz) {
          fails.push(`${q.id}: stem refers to a table or figure but the item has no viz`);
        } else if (!q.stimulus) {
          fails.push(`${q.id}: stem refers to a graphic but viz is not marked ` +
                     `stimulus:true, so it renders only after the student answers`);
        }
      }

      const rate = eligible ? hits / eligible : 0;
      const msg = `always picking the single longest choice would score ` +
                  `${(rate * 100).toFixed(1)}% on the ${eligible} items that have one ` +
                  `(chance is 25%); ${wide} of those win by 8+ characters`;
      if (rate > 0.45) warns.push(`ANSWER LENGTH TELL: ${msg}`);
      else if (rate > 0.34) warns.push(`answer length drifting: ${msg}`);

      // The figure above dilutes with items whose longest choice wins by one or
      // two characters, which no student can see. Restricting to margins a
      // reader could actually notice makes the bias worse, not better, so both
      // numbers are reported and the visible one governs.
      let vEl = 0, vHit = 0;
      for (const q of items) {
        if (q.fmt !== 'MC' || !Array.isArray(q.choices)) continue;
        const L = q.choices.map(renderedLength);
        const s = L.slice().sort((a, b) => b - a);
        if (s[0] - s[1] < 4) continue;                 // margin is invisible
        vEl++;
        if (L[q.ans] === s[0]) vHit++;
      }
      const vRate = vEl ? vHit / vEl : 0;
      const vMsg = `on the ${vEl} items whose longest choice wins by 4+ characters ` +
                   `— a margin a reader can see — the longest choice is right ` +
                   `${(vRate * 100).toFixed(1)}% of the time`;
      if (vRate > 0.45) warns.push(`VISIBLE LENGTH TELL: ${vMsg}`);
      else if (vRate > 0.34) warns.push(`visible length drifting: ${vMsg}`);
    }
  }

  // -- the strategy layer --
  const tSeen = new Set();
  for (const t of tactics) {
    const at = t.id || '(tactic with no id)';
    if (!t.id) { fails.push('tactic missing id'); continue; }
    if (tSeen.has(t.id)) fails.push(`${at}: duplicate tactic id`);
    tSeen.add(t.id);
    for (const f of ['name', 'when', 'why', 'sourced'])
      if (!t[f]) fails.push(`${at}: missing ${f}`);
    if (!Array.isArray(t.how) || !t.how.length) fails.push(`${at}: missing how (the steps)`);
  }

  for (const q of items) {
    const at = q.id || '(no id)';
    const fail = m => fails.push(`${at}: ${m}`);
    const warn = m => warns.push(`${at}: ${m}`);

    // -- structure --
    if (!q.id) { fail('missing id'); continue; }
    if (seen.has(q.id)) fail('duplicate id');
    seen.add(q.id);
    if (!['M', 'RW'].includes(q.sec)) fail(`bad sec "${q.sec}"`);
    if (!SKILL_INDEX[`${q.dom}.${q.skill}`]) fail(`unknown skill "${q.dom}.${q.skill}"`);
    if (![1, 2, 3].includes(q.band)) fail(`bad band "${q.band}"`);
    if (!q.stem) fail('missing stem');
    if (!q.why) fail('missing explanation (why)');
    if (q.sec === 'RW' && !q.passage && ['INF', 'CRF'].includes(q.dom))
      fail('RW comprehension item has no passage');
    if (q.passage) {
      const w = sixCharWords(q.passage);
      if (w < 25 || w > 150) fail(`passage is ${w} words (spec: 25–150)`);
    }
    // Framework §2.3.10: in-context Math questions are typically ≤50 six-char words.
    if (q.sec === 'M') {
      const w = sixCharWords(q.stem || '');
      if (w > 65) fail(`math stem is ${w} words (spec: typically ≤50)`);
      else if (w > 50) warn(`math stem is ${w} words (spec: typically ≤50)`);
    }
    if (q.sec === 'RW' && q.skill === 'BND') checkBoundary(q, fail, warn);

    // universal R&W hygiene
    if (q.sec === 'RW') {
      if (!q.rule) fail('R&W item does not name the rule it tests');
      if (q.why && q.trap && q.why === q.trap) fail('why and trap are identical');
      if (Array.isArray(q.choices)) {
        const norm = q.choices.map(c => String(c).toLowerCase().replace(/\s+/g, ' ').trim());
        if (new Set(norm).size !== norm.length)
          fail('two answer choices are the same once whitespace and case are ignored');
      }
    }

    styleLint(q, fail, warn);
    if (q.fmt === 'SPR' && q.sec !== 'M') fail('SPR outside the Math section');

    // -- answer format --
    if (q.fmt === 'MC') {
      if (!Array.isArray(q.choices) || q.choices.length !== 4) fail('MC needs exactly 4 choices');
      else if (new Set(q.choices.map(String)).size !== 4) fail('MC has duplicate choices');
      if (!Number.isInteger(q.ans) || q.ans < 0 || q.ans > 3) fail(`MC ans "${q.ans}" not 0–3`);
    } else if (q.fmt === 'SPR') {
      const a = String(q.ans);
      if (a.length > 6) fail(`SPR answer "${a}" is ${a.length} chars (max 6)`);
      if (a.includes('-') && a.indexOf('-') !== 0) fail('SPR negative sign must lead');
    } else fail(`bad fmt "${q.fmt}"`);

    // -- the real check: does the math hold up --
    if (q.sec === 'M') {
      // Interpretation items ("what does 45 represent in this context?") have no
      // numeric answer to recompute. They are exempt from `verify` but flagged
      // every run so they stay on the human-review list.
      if (q.interp) {
        if (q.verify) fail('interp item should not carry a verify expression');
        warn('INTERP — no machine check possible, needs human review');
        continue;
      }
      if (!q.verify) { fail('Math item has no verify expression'); continue; }
      let got;
      try {
        got = vm.runInNewContext(q.verify, { ...HELPERS });
      } catch (e) {
        fail(`verify threw: ${e.message}`);
        continue;
      }
      // Equivalence items ("which expression is equivalent to…") have an
      // expression as the answer, not a number. `verifyKey` evaluates the KEYED
      // CHOICE at the same probe value that `verify` evaluates the stem at; if
      // the two disagree, the key is wrong.
      let expected;
      if (q.verifyKey !== undefined) {
        try {
          expected = Number(vm.runInNewContext(q.verifyKey, { ...HELPERS }));
        } catch (e) { fail(`verifyKey threw: ${e.message}`); continue; }
        if (Number.isNaN(expected)) { fail('verifyKey produced a non-number'); continue; }
      } else {
        expected = q.val !== undefined ? q.val
          : q.fmt === 'MC' ? parseNum(q.choices[q.ans])
          : parseNum(q.ans);
      }
      if (expected === null || expected === undefined) {
        warn(`answer "${q.fmt === 'MC' ? q.choices[q.ans] : q.ans}" is not plainly numeric — ` +
             `add a numeric \`val\` field so verify can be checked`);
        continue;
      }
      const gotNum = Array.isArray(got) ? null : Number(got);
      if (gotNum === null || Number.isNaN(gotNum)) fail(`verify produced non-numeric ${JSON.stringify(got)}`);
      else if (!near(gotNum, expected, q.tol))
        fail(`ANSWER KEY WRONG — verify says ${gotNum}, key says ${expected}`);
    }

    // -- visual explanation --
    // The diagram must be built from THIS item's numbers. Concept diagrams are
    // generic and are shown only in the Learn library, never beside a problem.
    if (q.sec === 'M' && !q.steps && !q.viz)
      fail('no visual explanation — every math item needs steps or a viz using its own numbers');

    // -- teaching links --
    if (!Array.isArray(q.concepts) || !q.concepts.length)
      fail('item teaches no concept — every item must name the idea underneath it');
    else for (const c of q.concepts)
      if (!conceptIds.has(c)) fail(`references unknown concept "${c}"`);

    // -- coaching fields --
    if (!q.trap && q.band >= 2) warn('no trap note (band 2+ items should name their distractor bait)');
    if (q.sec === 'RW' && ['SEC', 'EXP'].includes(q.dom) && !q.rule) warn('convention item does not name its rule');
  }
  return { items, concepts, tactics, fails, warns };
}

/* ---------- distribution report ---------- */
function distribution(items) {
  const by = (k) => items.reduce((m, q) => (m[q[k]] = (m[q[k]] || 0) + 1, m), {});
  console.log('\n  by section: ', JSON.stringify(by('sec')));
  console.log('  by domain:  ', JSON.stringify(by('dom')));
  console.log('  by band:    ', JSON.stringify(by('band')));
  console.log('  by format:  ', JSON.stringify(by('fmt')));
  const math = items.filter(q => q.sec === 'M');
  if (math.length) {
    const spr = math.filter(q => q.fmt === 'SPR').length;
    console.log(`  SPR share of Math: ${(spr / math.length * 100).toFixed(1)}% (target ≈25%)`);
  }
}

/* ---------- main ---------- */
const ctx = loadBank();
const { items, concepts, tactics, fails, warns } = verifyBank(ctx);

console.log(`\nAscent content check — ${items.length} items, ` +
            `${concepts.length} concepts, ${tactics.length} tactics\n`);
if (warns.length) {
  console.log(`  ${warns.length} warning(s):`);
  warns.slice(0, 40).forEach(w => console.log('    ~ ' + w));
  if (warns.length > 40) console.log(`    … and ${warns.length - 40} more`);
}
if (fails.length) {
  console.log(`\n  ${fails.length} FAILURE(S):`);
  fails.forEach(f => console.log('    ✗ ' + f));
}
if (process.argv.includes('--dist')) distribution(items);

if (fails.length) { console.log('\n  FAILED\n'); process.exit(1); }
// Every skill that has items should have at least one concept teaching it.
const taught = new Set(concepts.flatMap(c => c.skills || []));
const withItems = new Set(items.map(q => `${q.dom}.${q.skill}`));
const untaught = [...withItems].filter(k => !taught.has(k));
if (untaught.length) console.log(`  note: skills with items but no concept — ${untaught.join(', ')}`);

console.log(`\n  All ${items.length} items passed.\n`);
