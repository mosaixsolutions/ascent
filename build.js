#!/usr/bin/env node
/* Concatenates src/ parts into the single-file app. */
const fs = require('fs'), path = require('path');
const SRC = path.join(__dirname, 'src');
const OUT = path.join(__dirname, 'ascent.html');
const { order, assertOrder } = require('./build-order');
assertOrder();
const missing = order.filter(f => !fs.existsSync(path.join(SRC, f)));
if (missing.length){ console.error('Missing parts:', missing.join(', ')); process.exit(1); }
const out = order.map(f => fs.readFileSync(path.join(SRC, f), 'utf8')).join('\n');
fs.writeFileSync(OUT, out);
console.log('Built', path.relative(process.cwd(), OUT), '—',
  (out.length / 1024).toFixed(1) + 'KB,', out.split('\n').length, 'lines');
