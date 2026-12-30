/* ==========================================================================
   CHOICE BALANCING

   Items are authored with the correct choice written first, which is natural
   to write and catastrophic to ship: it left 90% of keys at position A, so a
   student who always guessed A would have scored 90% without reading.

   Each multiple-choice item is permuted by a hash of its own id, so the key
   lands in a stable but unpredictable position. Deterministic, identical in
   the app and in every test, and automatic for items added later.
   ========================================================================== */

/** Small stable string hash. Deterministic across runs and platforms. */
function idHash(s){
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function balanceChoices(items){
  for (const q of items){
    if (q.fmt !== 'MC' || !Array.isArray(q.choices) || q.choices.length !== 4) continue;
    const target = idHash(q.id) % 4;
    if (target === q.ans) continue;
    const c = q.choices.slice();
    [c[q.ans], c[target]] = [c[target], c[q.ans]];
    // the trap moves with the swap
    if (q.trapAns === q.ans)      q.trapAns = target;
    else if (q.trapAns === target) q.trapAns = q.ans;
    q.choices = c;
    q.ans = target;
  }
  return items;
}

balanceChoices(ITEMS);
