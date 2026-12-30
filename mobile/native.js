/* ==========================================================================
   NATIVE BRIDGE

   Injected into the app only in the mobile build. The web build never sees it
   and behaves exactly as it always has.

   It does four things:

     1. Mirrors progress to native storage. This is the one that matters. The
        app keeps localStorage as its synchronous store, but iOS may evict a
        WKWebView's localStorage under storage pressure — losing a student's
        streak and every box in the spaced-repetition schedule. Every write is
        therefore copied to Capacitor Preferences, which is backed by
        UserDefaults on iOS and SharedPreferences on Android and is not
        evicted. index.html restores from there before this app loads.

     2. Schedules the streak reminder. A streak the app cannot remind anyone
        about is the weakest possible retention mechanic, and a local
        notification is the main thing the browser build cannot do.

     3. Adds haptics on answering, which is the cheapest way for a wrapped web
        app to stop feeling like a web page.

     4. Hides the splash screen once the first screen has painted.
   ========================================================================== */
(function () {
  const Cap = window.Capacitor;
  if (!Cap || !Cap.isNativePlatform || !Cap.isNativePlatform()) return;

  const P  = Cap.Plugins || {};
  const Pref = P.Preferences, Notif = P.LocalNotifications,
        Haptics = P.Haptics, Splash = P.SplashScreen, Status = P.StatusBar;
  const KEY = 'ascent';

  /* ── 1. mirror every write to durable native storage ─────────────────── */
  if (Pref) {
    const setItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) {
      setItem.call(this, k, v);
      // Fire and forget: the synchronous localStorage write has already
      // succeeded, so a slow or failed native write must never block the app
      // or throw into the caller.
      if (k === KEY) Pref.set({ key: KEY, value: v }).catch(() => {});
    };

    const removeItem = Storage.prototype.removeItem;
    Storage.prototype.removeItem = function (k) {
      removeItem.call(this, k);
      if (k === KEY) Pref.remove({ key: KEY }).catch(() => {});
    };
  }

  /* ── 2. streak reminder ──────────────────────────────────────────────
     Rescheduled on every launch rather than once, so it follows the student's
     actual habit instead of whatever time they first opened the app. Asking
     for permission on first launch is the wrong moment; we ask only once the
     student has a streak worth protecting. */
  async function scheduleStreakReminder() {
    if (!Notif) return;
    let streak = 0;
    try { streak = (JSON.parse(localStorage.getItem(KEY) || '{}').streak || {}).n || 0; }
    catch (e) { /* nothing saved yet */ }
    if (streak < 2) return;

    try {
      let perm = await Notif.checkPermissions();
      if (perm.display === 'prompt') perm = await Notif.requestPermissions();
      if (perm.display !== 'granted') return;

      await Notif.cancel({ notifications: [{ id: 1 }] });
      const at = new Date();
      at.setHours(18, 30, 0, 0);                      // early evening, daily
      if (at <= new Date()) at.setDate(at.getDate() + 1);

      await Notif.schedule({
        notifications: [{
          id: 1,
          title: `${streak}-day streak`,
          body: 'A short run keeps it alive. Ten questions is enough.',
          schedule: { at, repeats: true, every: 'day' },
          smallIcon: 'ic_stat_icon'
        }]
      });
    } catch (e) { /* notifications are a nicety, never a hard failure */ }
  }

  /* ── 3. haptics ──────────────────────────────────────────────────────
     Bound once on the document rather than per render, because the app
     replaces its entire DOM on every state change. */
  if (Haptics) {
    document.addEventListener('click', ev => {
      const el = ev.target.closest('[data-choice],[data-act],[data-mode],[data-skill]');
      if (!el) return;
      const style = el.matches('[data-choice]') ? 'MEDIUM' : 'LIGHT';
      Haptics.impact({ style }).catch(() => {});
    }, true);
  }

  /* ── 4. chrome and splash ────────────────────────────────────────────── */
  if (Status) Status.setStyle({ style: 'DARK' }).catch(() => {});   // light text on our dark ground

  window.addEventListener('load', () => {
    requestAnimationFrame(() => {
      if (Splash) Splash.hide().catch(() => {});
      scheduleStreakReminder();
    });
  });
})();
