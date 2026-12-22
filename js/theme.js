// Colour theme: "auto" (follows the device, live), "light" or "dark". Loaded in <head> on every page so the first
// paint already has the right colours. The header control lives in common.js; the dark palette in css/input.css.
'use strict';

(() => {
  const KEY = 'genai-ethics-theme';
  const device = matchMedia('(prefers-color-scheme: dark)');
  const valid = (v) => (v === 'light' || v === 'dark' ? v : 'auto');
  const stored = () => {
    try { return valid(localStorage.getItem(KEY)); } catch (_) { return 'auto'; }
  };
  let pref = stored();

  const apply = () => {
    const theme = pref === 'auto' ? (device.matches ? 'dark' : 'light') : pref;
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.dataset.themePref = pref;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#151412' : '#f6f3ed');
    for (const b of document.querySelectorAll('[data-theme-choice]')) b.setAttribute('aria-pressed', String(b.dataset.themeChoice === pref));
  };
  // Another tab, or a page restored or prerendered before the choice changed, re-reads the stored value.
  const sync = () => { pref = stored(); apply(); };

  window.siteTheme = {
    apply,
    set(next) {
      pref = valid(next);
      try { localStorage.setItem(KEY, pref); } catch (_) { /* storage unavailable: the choice lasts for this page */ }
      apply();
    },
  };

  apply();
  device.addEventListener('change', apply);
  addEventListener('storage', (e) => { if (e.key === KEY || e.key === null) sync(); });
  addEventListener('pageshow', (e) => { if (e.persisted) sync(); });
  document.addEventListener('prerenderingchange', sync);
})();
