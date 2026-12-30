#!/usr/bin/env node
/* ==========================================================================
   MOBILE BUILD

   Produces mobile/www from the same src/ the web build uses. There is no fork:
   `node build.js` makes the browser file, this makes the app payload, and both
   read the same item bank, engine and views.

   The payload is two documents rather than one:

     index.html  a loader that restores progress from native storage into
                 localStorage and only then hands over to the app
     app.html    the app itself, byte-identical to the web build apart from one
                 injected <script> for the native bridge

   Two documents because the app's `load()` is synchronous and runs the moment
   its script evaluates, while native storage is async. Restoring in a separate
   document that redirects when it is done means the app never has to know that
   native storage exists, and the web build stays exactly as it is. Both
   documents share an origin, so they share localStorage.

   Usage: node build-mobile.js
   ========================================================================== */
'use strict';
const fs = require('fs'), path = require('path');

const ROOT = __dirname;
const WWW  = path.join(ROOT, 'mobile', 'www');

/* the web build is the single source of truth for the app itself */
const appHtml = path.join(ROOT, 'ascent.html');
if (!fs.existsSync(appHtml)) {
  console.error('ascent.html is missing — run `node build.js` first.');
  process.exit(1);
}
fs.mkdirSync(WWW, { recursive: true });

const native = fs.readFileSync(path.join(ROOT, 'mobile', 'native.js'), 'utf8');
let app = fs.readFileSync(appHtml, 'utf8');

/* The bridge must patch Storage.prototype before the app's own script runs, so
   it goes ahead of the first <script> rather than at the end of the document. */
const marker = '<script>';
const at = app.indexOf(marker);
if (at < 0) { console.error('no <script> found in ascent.html'); process.exit(1); }
app = app.slice(0, at) + '<script>\n' + native + '\n</script>\n' + app.slice(at);

fs.writeFileSync(path.join(WWW, 'app.html'), app);

/* ── the loader ─────────────────────────────────────────────────────────── */
const loader = `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Ascent</title>
<style>
  html,body{margin:0;height:100%;background:#0B1016;color:#E8EDF2;
    font-family:-apple-system,system-ui,sans-serif}
  .c{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px}
  svg{width:56px;height:56px}
  p{font-size:13px;color:#7C8B9C;margin:0}
  @media (prefers-reduced-motion:no-preference){
    svg{animation:p 1.8s ease-in-out infinite}
    @keyframes p{0%,100%{opacity:.55}50%{opacity:1}}
  }
</style></head>
<body>
<div class="c">
  <svg viewBox="0 0 64 64" fill="none" aria-label="Ascent">
    <path d="M12 46 L32 16 L52 46 Z" stroke="#E8B33D" stroke-width="5" stroke-linejoin="round"/>
  </svg>
  <p id="msg">Loading your progress&hellip;</p>
</div>
<script>
/* Restore progress from native storage into localStorage, then hand over.

   localStorage is the app's synchronous store and is fast, but iOS can evict a
   WKWebView's localStorage under storage pressure. Native Preferences is not
   evicted, so it is the durable copy. On every launch the newer of the two
   wins, which also repairs a device whose web storage was cleared.

   If anything here fails the app still loads — it would simply start from
   whatever localStorage holds, which is the browser build's own behaviour. */
(async function () {
  const KEY = 'ascent';
  const go = () => location.replace('app.html');

  try {
    const Cap = window.Capacitor;
    if (!Cap || !Cap.isNativePlatform || !Cap.isNativePlatform()) return go();
    const Pref = (Cap.Plugins || {}).Preferences;
    if (!Pref) return go();

    const { value: native } = await Pref.get({ key: KEY });
    const web = localStorage.getItem(KEY);

    if (native && !web) {
      localStorage.setItem(KEY, native);                 // web storage was evicted
    } else if (native && web && native !== web) {
      // Both exist and disagree. Prefer whichever recorded more answers; a
      // count can only go up, so this cannot silently discard newer work.
      const count = s => { try {
        return Object.values(JSON.parse(s).items || {})
          .reduce((n, r) => n + (r.n || 0), 0);
      } catch (e) { return -1; } };
      if (count(native) > count(web)) localStorage.setItem(KEY, native);
    } else if (web && !native) {
      await Pref.set({ key: KEY, value: web });           // first run after update
    }
  } catch (e) {
    document.getElementById('msg').textContent = 'Starting\\u2026';
  }
  go();
})();
</script>
</body></html>
`;
fs.writeFileSync(path.join(WWW, 'index.html'), loader);

const kb = n => (fs.statSync(path.join(WWW, n)).size / 1024).toFixed(0) + 'KB';
console.log(`Built mobile/www — index.html ${kb('index.html')}, app.html ${kb('app.html')}`);
