#!/usr/bin/env node
/* ==========================================================================
   ASCENT — tests for the verifier's own logic

   test-app.js tests the app. This tests the thing that guards the content, so
   a silently broken gate cannot pass a broken bank.

   Usage: node test-verifier.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');

/* Load verify-content.js far enough to reach its function declarations without
   running its main pass, by stubbing the pieces that touch the filesystem. */
const src = fs.readFileSync(path.join(__dirname, 'verify-content.js'), 'utf8');
const body = src.slice(0, src.indexOf('/* ---------- main ---------- */'));
const ctx = vm.createContext({ console, require, process, __dirname });
vm.runInContext(body + `
;globalThis.__v = { classifyJoiner, supplementPair, boundaryVerdict,
                    sixCharWords, parseNum, near };`, ctx, { filename: 'verifier' });
const V = ctx.__v;

let pass = 0; const fails = [];
const eq = (name, got, want) =>
  Object.is(got, want) ? pass++ : fails.push(`${name} — got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);
const ok = (name, cond, d = '') => cond ? pass++ : fails.push(`${name}${d ? ' — ' + d : ''}`);

/* ── joiner classification ───────────────────────────────────────────── */
eq('semicolon',            V.classifyJoiner('hours; the'), 'semicolon');
eq('bare comma',           V.classifyJoiner('hours, the'), 'comma');
eq('no punctuation',       V.classifyJoiner('hours the'), 'none');
eq('comma + FANBOYS',      V.classifyJoiner('year, but some'), 'comma_fanboys');
eq('semicolon + conj',     V.classifyJoiner('sun; and the'), 'semicolon_conj');

/* A choice may end at its conjunction — "load, so" — with the rest of the
   clause supplied by the passage. The classifier once demanded a trailing
   space and read these as bare comma splices, failing correctly keyed items. */
eq('FANBOYS ends choice',  V.classifyJoiner('load, so'), 'comma_fanboys');
eq('comma ends choice',    V.classifyJoiner('today,'), 'comma');
eq('semicolon ends choice',V.classifyJoiner('today;'), 'semicolon');
eq('colon ends choice',    V.classifyJoiner('shell:'), 'colon');
eq('no mark is still none',V.classifyJoiner('today'), 'none');
eq('digit comma is not a joiner', V.classifyJoiner('1,150 parts'), 'none');
eq('bare comma splices two independents',
   V.boundaryVerdict('today,', { left:'independent', right:'independent' }), 'ILLEGAL');

eq('and ends choice',      V.classifyJoiner('weeks, and'), 'comma_fanboys');
eq('conj ends after semi', V.classifyJoiner('sun; and'), 'semicolon_conj');
eq('however is not FANBOYS', V.classifyJoiner('resist; however,'), 'semicolon');
eq('"some" is not "so"',   V.classifyJoiner('rock, some drift'), 'comma');
eq('trailing conj joins two independents',
   V.boundaryVerdict('load, so', { left:'independent', right:'independent' }), 'LEGAL');
eq('comma conj comma',     V.classifyJoiner('hours, and, the'), 'comma_conj_comma');
eq('colon',                V.classifyJoiner('mattered: gear'), 'colon');
// a trailing comma belongs to the adverb, not to the joiner
eq('trailing comma is not a joiner', V.classifyJoiner('range however,'), 'none');
eq('semicolon before adverb',        V.classifyJoiner('range; however,'), 'semicolon');
eq('comma before adverb',            V.classifyJoiner('range, however,'), 'comma');

/* ── supplement pairs ────────────────────────────────────────────────── */
eq('matched commas', V.supplementPair(', a phrase,').open, 'comma');
eq('matched commas close', V.supplementPair(', a phrase,').close, 'comma');
eq('matched dashes', V.supplementPair('— a phrase —').open, 'dash');
eq('open comma close none', V.supplementPair(', a phrase').close, null);
eq('open none close comma', V.supplementPair(' a phrase,').open, null);

/* ── verdicts: two independent clauses ───────────────────────────────── */
const II = { left:'independent', right:'independent' };
eq('II + comma is a splice',        V.boundaryVerdict('hours, the', II), 'ILLEGAL');
eq('II + nothing is a run-on',      V.boundaryVerdict('hours the', II), 'ILLEGAL');
eq('II + semicolon is legal',       V.boundaryVerdict('hours; the', II), 'LEGAL');
eq('II + comma FANBOYS is legal',   V.boundaryVerdict('year, but some', II), 'LEGAL');
eq('II + semicolon conj illegal',   V.boundaryVerdict('sun; and the', II), 'ILLEGAL');
eq('II + comma conj comma illegal', V.boundaryVerdict('hours, and, the', II), 'ILLEGAL');
eq('II + colon needs a declaration', V.boundaryVerdict('range: however,', II), 'ILLEGAL');
eq('II + colon allowed when declared',
   V.boundaryVerdict('range: however,', { ...II, colonOk:true }), 'LEGAL');

/* ── verdicts: independent then fragment ─────────────────────────────── */
const IF = { left:'independent', right:'fragment' };
eq('IF + semicolon is illegal', V.boundaryVerdict('do; predict', IF), 'ILLEGAL');
eq('IF + colon is legal',       V.boundaryVerdict('do: predict', IF), 'LEGAL');
ok('IF + comma is not decided mechanically',
   V.boundaryVerdict('do, predict', IF) === 'UNDETERMINED');

/* ── verdicts: supplements ───────────────────────────────────────────── */
const SUP = { supplement:true };
eq('matched comma pair legal',  V.boundaryVerdict(', a phrase,', SUP), 'LEGAL');
eq('matched dash pair legal',   V.boundaryVerdict('— a phrase —', SUP), 'LEGAL');
eq('half a pair illegal',       V.boundaryVerdict(', a phrase', SUP), 'ILLEGAL');
eq('other half illegal',        V.boundaryVerdict(' a phrase,', SUP), 'ILLEGAL');
eq('mixed pair illegal',        V.boundaryVerdict('— a phrase,', SUP), 'ILLEGAL');
eq('no marks illegal',          V.boundaryVerdict(' a phrase', SUP), 'ILLEGAL');

/* ── word counting uses the framework definition ─────────────────────── */
eq('six-character words', V.sixCharWords('a'.repeat(60)), 10);

/* ── numeric parsing used by the math gate ───────────────────────────── */
eq('parses a fraction', V.parseNum('3/4'), 0.75);
eq('parses currency',   V.parseNum('$2,320'), 2320);
eq('parses percent',    V.parseNum('96%'), 96);
eq('rejects prose',     V.parseNum('x squared'), null);
ok('near respects an explicit tolerance', V.near(10.392, 10.3923, 0.001));
ok('near rejects outside tolerance',     !V.near(10.392, 10.5, 0.001));

/* ── report ──────────────────────────────────────────────────────────── */
console.log(`\nVerifier logic tests — ${pass} passed, ${fails.length} failed\n`);
if (fails.length){ fails.forEach(f => console.log('  ✗ ' + f)); console.log(''); process.exit(1); }
