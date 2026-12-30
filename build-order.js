/* The load order of src/ parts. Shared by build.js, verify-content.js, and
   test-app.js so the concatenated app and every test see the same bank.

   This file exists because they used to disagree. verify-content.js globbed
   src/ and sorted alphabetically, which put 39-balance.js ahead of
   41-items-rw-f.js — so 48 items were verified in their unbalanced,
   author-order form while the shipped app balanced them. One list now, and
   assertOrder() below refuses an order the balancer could not cover. */

const order = [
  '01-head.html', '02-body.html',
  '10-taxonomy.js', '11-concepts-inf.js', '12-concepts.js', '13-concepts-adv.js',
  '15-concepts-sec.js', '16-concepts-geo.js', '17-concepts-psd.js',
  '18-concepts-exp.js', '19-concepts-crf.js', '14-tactics.js',
  '20-items-alg.js', '21-items-inf.js', '22-items-adv.js', '23-items-crf.js',
  '24-items-sec.js', '25-items-exp.js', '26-items-geo.js',
  '27-items-foundation-m.js', '28-items-psd.js', '29-items-foundation-rw.js',
  '31-items-rw-b.js', '33-items-rw-c.js', '35-items-rw-d.js', '37-items-rw-e.js',
  '41-items-rw-f.js', '43-items-rw-g.js', '47-items-rw-h.js', '49-items-m-a.js', '51-items-m-b.js', '53-items-m-c.js', '55-items-m-d.js', '57-items-m-e.js', '59-items-m-f.js',
  '39-balance.js',
  '30-render.js', '40-engine.js', '41-stamps.js', '45-mock.js', '50-views.js', '51-views-study.js', '53-views-summit.js', '52-views-mock.js',
  '99-foot.html'
];

/* The balancer permutes whatever is already in ITEMS, so every file that
   pushes items must load before it. Throws rather than warns: an item that
   misses the balancer keeps the position it was drafted in, and items are
   drafted with the key first. */
function assertOrder() {
  const balance = order.indexOf('39-balance.js');
  if (balance < 0) throw new Error('build order has no balancer');
  const late = order.filter((f, i) => i > balance && /-items-/.test(f));
  if (late.length) {
    throw new Error(
      'these item files load after 39-balance.js and would ship unbalanced: ' +
      late.join(', '));
  }
  return true;
}

module.exports = { order, assertOrder };
