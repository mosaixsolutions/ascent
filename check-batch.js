#!/usr/bin/env node
/* ==========================================================================
   POST-WRITE BATCH CHECK

   verify-content.js proves each item's key agrees with its own `verify`
   expression. That cannot catch a transcription error made consistently in
   both places — writing the wrong expression AND the matching wrong key.

   This compares the item file as written against the plan that was validated
   before any prose existed: same expression, same expected value, same key.

   Usage: node check-batch.js src/51-items-m-b.js plan2.json
   where the plan is [[idSuffix, expectedValue, verifyExpression], ...]
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');

const [, , itemFile, planFile] = process.argv;
if (!itemFile || !planFile) {
  console.error('Usage: node check-batch.js <item file> <plan.json>');
  process.exit(2);
}

/* the same helper set the content gate uses */
const src = fs.readFileSync(path.join(__dirname, 'verify-content.js'), 'utf8');
const HELPERS = (() => {
  const i = src.indexOf('const HELPERS'), j = src.indexOf('/* ---------- load the bank');
  const box = vm.createContext({ Math });
  vm.runInContext(src.slice(i, j) + ';globalThis.__H = HELPERS;', box);
  return box.__H;
})();

/* load only this batch's items */
const { order } = require('./build-order');
const SRC = path.join(__dirname, 'src');
const base = order.filter(f => /^\d+-(taxonomy|concepts|tactics)/.test(f))
  .map(f => fs.readFileSync(path.join(SRC, f), 'utf8')).join('\n');
const ctx = vm.createContext({ console });
// The taxonomy already declares ITEMS; empty it so only this batch is loaded.
vm.runInContext(base + '\nITEMS.length = 0;\n' +
  fs.readFileSync(itemFile, 'utf8') + '\n;globalThis.__I = ITEMS;', ctx, { filename: itemFile });
const items = ctx.__I;
const byTail = {};
for (const q of items) byTail[q.id.split('-').slice(-2).join('-')] = q;

const plan = JSON.parse(fs.readFileSync(planFile, 'utf8'));
const near = (a, b) => Math.abs(a - b) <= Math.max(1e-9, Math.abs(b) * 1e-9);

let fails = 0, checked = 0;
const fail = m => { console.log('  ✗ ' + m); fails++; };

for (const [tail, want, expr] of plan) {
  const isKeyPart = !tail.endsWith('k');            // "...k" rows are verifyKey probes
  const q = byTail[isKeyPart ? tail : tail.slice(0, -1)];
  if (!q) { fail(`${tail}: no item in ${path.basename(itemFile)} with this id`); continue; }
  checked++;

  // 1. the expression in the file is the one that was validated
  const written = isKeyPart ? q.verify : q.verifyKey;
  if (written !== expr)
    fail(`${q.id}: ${isKeyPart ? 'verify' : 'verifyKey'} in the file is ` +
         `${JSON.stringify(written)}, plan validated ${JSON.stringify(expr)}`);

  // 2. it still evaluates to the value that was validated
  let got;
  try { got = vm.runInNewContext(expr, { ...HELPERS }); }
  catch (e) { fail(`${q.id}: expression threw — ${e.message}`); continue; }
  if (!near(got, want)) fail(`${q.id}: expression gives ${got}, plan expected ${want}`);

  // 3. the key actually written into the item is that value
  if (isKeyPart) {
    const keyed = q.fmt === 'SPR'
      ? Number(String(q.ans).includes('/')
          ? String(q.ans).split('/').reduce((a, b) => a / b)
          : q.ans)
      : (q.val !== undefined ? q.val : NaN);
    if (q.verifyKey !== undefined) {
      // An equivalence item keys an expression, not a number. Its key is
      // checked by comparing verify against verifyKey, which the content gate
      // does; there is no `val` to compare here and that is correct.
    } else if (Number.isNaN(keyed))
      fail(`${q.id}: no numeric key to compare (an MC item needs val)`);
    else if (!near(keyed, want))
      fail(`${q.id}: keyed answer is ${keyed}, plan expected ${want}`);
    if (q.fmt === 'MC' && Array.isArray(q.choices)) {
      const shown = q.choices[q.ans];
      if (shown === undefined) fail(`${q.id}: ans index ${q.ans} is out of range`);
    }
  }
}

console.log(`\nBatch transcription check — ${checked} rows, ${fails} problem(s)\n`);
process.exit(fails ? 1 : 0);
