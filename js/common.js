// Shared by all four pages: DOM helper, data loading, header and footer, small renderers.
// Styling is Tailwind (css/input.css -> css/site.css); keep class names as full strings so the Tailwind CLI finds them.
'use strict';

const REPO_URL = 'https://github.com/is-201-ctrl-alt-ethics/genai-ethics-simulator';

const PAGES = [
  { href: 'index.html', label: 'Home', page: 'home' },
  { href: 'simulator.html', label: 'Simulator', page: 'simulator' },
  { href: 'model.html', label: 'How the model works', short: 'The model', page: 'model' },
  { href: 'references.html', label: 'References', page: 'references' },
];

const CONCEPTS = {
  equity: { label: 'Equity and social justice', core: true },
  governance: { label: 'Technology governance and responsible innovation', core: true },
  sustainability: { label: 'Computing and sustainability', core: true },
  ethics: { label: 'Ethical frameworks and professional responsibility' },
  privacy: { label: 'Privacy, data and digital rights' },
  ai: { label: 'Artificial intelligence' },
};

const el = (tag, attrs = {}, ...children) => {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') node.className = v;
    else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat(Infinity)) {
    if (c == null || c === false || c === '') continue;
    node.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return node;
};
const signed = (n) => (n > 0 ? `+${n}` : n < 0 ? `−${Math.abs(n)}` : '0');
const tierDots = (t) => '●'.repeat(4 - t) + '○'.repeat(t - 1);
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// Loaded data, shared by the page scripts.
const S = { model: null, refs: null, refIndex: null, ind: null, site: null };
const DATA_CACHE_KEY = 'genai-ethics-data:v1';

let loadingTimer = 0;
let lastLoadingMessage = '';
let loadStartedAt = 0;
let loadedFromCache = false;

function hydrateData(model, refData, site) {
  S.model = model;
  S.refs = refData.references;
  S.site = site;
  S.refIndex = Object.fromEntries(S.refs.map((r) => [r.id, r]));
  S.ind = Object.fromEntries(model.indicators.map((i) => [i.id, i]));
}

function readCachedData() {
  try {
    const raw = sessionStorage.getItem(DATA_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.model && parsed?.refData && parsed?.site ? parsed : null;
  } catch (_) {
    return null;
  }
}

function writeCachedData(model, refData, site) {
  try {
    sessionStorage.setItem(DATA_CACHE_KEY, JSON.stringify({ model, refData, site }));
  } catch (_) { /* storage unavailable or full */ }
}

function startLoadingStatus(message = 'Loading page data…') {
  const status = document.getElementById('loading-status');
  if (!status) return;
  clearTimeout(loadingTimer);
  // Delay announcement slightly so instant loads don't interrupt screen readers.
  loadingTimer = setTimeout(() => {
    let text = message;
    if (text === lastLoadingMessage) text += '\u00A0';
    lastLoadingMessage = text;
    status.textContent = text;
  }, 120);
}

function shouldAnimateReveal() {
  return !loadedFromCache && !document.prerendering && (performance.now() - loadStartedAt) >= 80;
}

function revealLoaded() {
  clearTimeout(loadingTimer);
  const status = document.getElementById('loading-status');
  if (status) status.textContent = '';
  // Only animate skeleton -> content fade if skeletons were actually visible long enough to perceive.
  // Skipping the opacity-0 dip on cached/instant navigations prevents double-fading during view transitions.
  const animateReveal = shouldAnimateReveal();
  for (const node of document.querySelectorAll('.skeleton[aria-busy="true"]')) {
    node.removeAttribute('aria-busy');
    node.removeAttribute('inert');
    node.removeAttribute('aria-hidden');
    if (animateReveal) node.classList.add('skeleton-revealed');
  }
}

function loadDataBundle() {
  if (window.__SITE_DATA__) return Promise.resolve(window.__SITE_DATA__);
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'data/bundle.js';
    script.onload = () => (window.__SITE_DATA__ ? resolve(window.__SITE_DATA__) : reject(new Error('data/bundle.js did not initialize')));
    script.onerror = () => reject(new Error('Could not load data/bundle.js'));
    document.head.append(script);
  });
}

async function loadData(statusEl) {
  loadStartedAt = performance.now();
  loadedFromCache = false;
  try {
    const navType = performance.getEntriesByType?.('navigation')?.[0]?.type;
    if (location.protocol !== 'file:' && navType !== 'reload') {
      const cached = readCachedData();
      if (cached) {
        loadedFromCache = true;
        hydrateData(cached.model, cached.refData, cached.site);
        return true;
      }
    }
    startLoadingStatus();
    let model, refData, site;
    if (location.protocol === 'file:') {
      ({ model, refData, site } = await loadDataBundle());
    } else {
      const urls = ['data/model.json', 'data/references.json', 'data/site.json'];
      [model, refData, site] = await Promise.all(urls.map((u) => fetch(u).then((r) => {
        if (!r.ok) throw new Error(`${u}: HTTP ${r.status}`);
        return r.json();
      })));
      writeCachedData(model, refData, site);
    }
    hydrateData(model, refData, site);
    return true;
  } catch (err) {
    revealLoaded();
    (statusEl || document.querySelector('main')).prepend(el('p', { class: 'mx-auto max-w-[1440px] px-4 py-6 text-[14px] text-loss-ink sm:px-8' },
      `Could not load the data (${err.message}). Open the page through a server, for example "python -m http.server", not as a file.`));
    return false;
  }
}

// Run onReady synchronously when sessionStorage already has the site data so
// cross-document view transitions snapshot the real DOM instead of skeletons.
function bootPage(statusEl, onReady) {
  loadStartedAt = performance.now();
  loadedFromCache = false;
  const navType = performance.getEntriesByType?.('navigation')?.[0]?.type;
  if (location.protocol !== 'file:' && navType !== 'reload') {
    const cached = readCachedData();
    if (cached) {
      loadedFromCache = true;
      hydrateData(cached.model, cached.refData, cached.site);
      onReady();
      return;
    }
  }
  loadData(statusEl).then((ok) => { if (ok) onReady(); });
}

// ---------- tooltips ----------
// Text that carries a tooltip: a faded dotted underline (.tip in css/input.css) marks it. The bubble itself is one shared
// element, built by setupTips(): it shows on mouse hover and keyboard focus, and on a tap for touch screens (a tap anywhere
// else, or Escape, hides it). Body text may hold line breaks; each line becomes a paragraph. Pass focus: false for a tip that
// repeats what a neighbouring focusable tip already says.
function tipped(content, title, body, { cls = '', focus = true } = {}) {
  return el('span', { class: `tip ${cls}`.trim(), tabindex: focus ? '0' : null, 'data-tip-title': title, 'data-tip': body }, content);
}

function setupTips() {
  const bubble = el('div', { id: 'tip', role: 'tooltip', class: 'tip-bubble', 'aria-hidden': 'true' });
  document.body.append(bubble);
  const GAP = 8; // space between the text and the bubble, and the minimum margin to the screen edge
  let current = null;
  let hideTimer = 0;

  const place = (target) => {
    const r = target.getBoundingClientRect();
    const w = bubble.offsetWidth;
    const h = bubble.offsetHeight;
    const minTop = (document.getElementById('site-header')?.getBoundingClientRect().bottom || 0) + GAP; // stay clear of the sticky header
    const below = r.top - h - GAP < minTop && r.bottom + h + GAP < innerHeight; // flip under the text when there is no room above
    const left = Math.max(GAP, Math.min(r.left + r.width / 2 - w / 2, innerWidth - w - GAP));
    bubble.style.left = `${left}px`;
    bubble.style.top = `${below ? r.bottom + GAP : r.top - h - GAP}px`;
    bubble.style.setProperty('--tip-arrow-x', `${Math.max(10, Math.min(r.left + r.width / 2 - left, w - 10))}px`);
    bubble.classList.toggle('is-below', below);
  };
  const show = (target) => {
    clearTimeout(hideTimer);
    if (current === target) return;
    current?.removeAttribute('aria-describedby');
    current = target;
    const lines = (target.dataset.tip || '').split('\n').filter(Boolean);
    bubble.replaceChildren(...[
      target.dataset.tipTitle ? el('p', { class: 'font-medium' }, target.dataset.tipTitle) : null,
      ...lines.map((l) => el('p', { class: 'mt-1 first:mt-0' }, l)),
    ].filter(Boolean));
    target.setAttribute('aria-describedby', 'tip');
    bubble.setAttribute('aria-hidden', 'false');
    bubble.classList.add('is-open');
    place(target);
  };
  const hide = () => {
    clearTimeout(hideTimer);
    if (!current) return;
    current.removeAttribute('aria-describedby');
    current = null;
    bubble.classList.remove('is-open');
    bubble.setAttribute('aria-hidden', 'true');
  };
  // A short delay lets the pointer travel from the text onto the bubble without it vanishing.
  const hideSoon = () => { clearTimeout(hideTimer); hideTimer = setTimeout(hide, 120); };
  const tipOf = (node) => (node instanceof Element ? node.closest('[data-tip]') : null);

  // Mouse: hover. (Touch is handled by the click listener below, so pointerType is checked here.)
  document.addEventListener('pointerover', (e) => {
    if (e.pointerType !== 'mouse') return;
    const t = tipOf(e.target);
    if (t) show(t);
    else if (bubble.contains(e.target)) clearTimeout(hideTimer);
  });
  document.addEventListener('pointerout', (e) => {
    if (e.pointerType !== 'mouse' || !current) return;
    const to = e.relatedTarget;
    if (tipOf(e.target) === current && tipOf(to) !== current && !bubble.contains(to)) hideSoon();
    else if (bubble.contains(e.target) && !bubble.contains(to) && tipOf(to) !== current) hideSoon();
  });
  // Keyboard: focus. A tap also focuses the text, but then :focus-visible is false and the click listener takes over.
  document.addEventListener('focusin', (e) => {
    const t = tipOf(e.target);
    if (t && t.matches(':focus-visible')) show(t);
  });
  document.addEventListener('focusout', (e) => { if (tipOf(e.target) === current) hide(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
  // Touch: a tap on the text toggles its bubble; a tap anywhere else hides it.
  document.addEventListener('click', (e) => {
    const t = tipOf(e.target);
    const touch = e.pointerType ? e.pointerType !== 'mouse' : matchMedia('(hover: none)').matches;
    if (t && touch) {
      e.preventDefault(); // a tip inside a link or label should explain itself, not trigger it
      if (current === t) hide(); else show(t);
    } else if (!t && (touch || !bubble.contains(e.target))) hide(); // on touch, tapping the bubble dismisses it too
  });
  // The bubble is fixed to the screen, so keep it on its text while the page scrolls or resizes.
  const follow = () => {
    if (!current) return;
    const r = current.getBoundingClientRect();
    if (!current.isConnected || r.bottom < 0 || r.top > innerHeight) hide(); else place(current);
  };
  addEventListener('scroll', follow, { passive: true, capture: true });
  addEventListener('resize', follow);
}

// ---------- shared renderers ----------
// Each effect reads "EQ −10 ●●○". The code explains the indicator; the dots explain the evidence tier.
function effectText(effects) {
  // A wrapping row: each effect stays on one line, and the row breaks between effects.
  return el('span', { class: 'inline-flex max-w-full flex-wrap gap-x-3 gap-y-0.5 tabular-nums' },
    effects.map((e) => {
      const ind = S.ind[e.indicator];
      const tier = S.model.meta.tiers[e.tier];
      const capLine = `A rule at this tier moves a score by at most ±${tier.maxPoints} points.`;
      return el('span', { class: 'whitespace-nowrap' },
        tipped(e.indicator, ind.name, `High score: ${ind.highMeans}\nEvidence tier ${e.tier}: ${tier.label.toLowerCase()}. ${capLine}`, { cls: 'text-ink-2' }), ' ',
        el('span', { class: e.points > 0 ? 'text-gain-ink font-medium' : 'text-loss-ink font-medium' }, signed(e.points)),
        tipped(tierDots(e.tier), `Evidence tier ${e.tier}`, `${tier.label}.\n${capLine}`,
          { cls: 'ml-1 tracking-[1px] text-[11px] text-ink-3', focus: false }));
    }));
}

function sourceLinks(ids) {
  return ids.map((id, i) => [i ? ', ' : '', el('a', { href: `references.html#ref-${id}`, class: 'underline decoration-ink/20 underline-offset-2 transition-colors hover:decoration-ink/60' }, S.refIndex[id].short)]);
}

// One line that explains how to read an effect; shown where effects appear.
// data-effect-key="reading" gives only the reading line, for a page that already lists the tiers (How the model works).
function buildEffectKeys() {
  const example = { indicator: 'FA', points: -5, tier: 2 };
  for (const box of document.querySelectorAll('[data-effect-key]')) {
    const readingOnly = box.dataset.effectKey === 'reading';
    box.replaceChildren(...[
      el('p', { class: 'text-[13px] text-ink-3' },
        el('span', { class: 'mr-1 text-ink-2' }, effectText([example])),
        readingOnly
          ? `means ${S.ind.FA.name} down 5 points, backed by tier 2 evidence`
          : `means ${S.ind.FA.name} down 5 points`),
      readingOnly ? null : el('p', { class: 'mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-ink-3' },
        el('span', {}, 'Evidence'),
        [1, 2, 3].map((t) => el('span', { class: 'whitespace-nowrap' },
          el('span', { class: 'mr-1 tracking-[1px] text-ink-2' }, tierDots(t)), ['study or law', 'guidance', 'assumption'][t - 1]))),
    ].filter(Boolean));
  }
}

function conceptChips(ids) {
  return el('ul', { class: 'flex flex-wrap gap-1.5' }, ids.map((id) => el('li', {
    class: `rounded-full border px-2.5 py-0.5 text-[12px] ${CONCEPTS[id].core ? 'border-maroon/30 bg-maroon-tint text-maroon' : 'border-ink/15 bg-sheet text-ink-2'}`,
  }, CONCEPTS[id].label)));
}

// ---------- header and footer ----------
const NAV_LINK = 'whitespace-nowrap transition-colors hover:text-ink aria-[current=page]:text-ink';

function buildShell() {
  const current = document.body.dataset.page;
  const header = document.getElementById('site-header');
  header.className = 'sticky top-0 z-30 border-b border-ink/10 bg-paper/95 backdrop-blur-sm';
  header.replaceChildren(el('div', { class: 'mx-auto flex max-w-[1440px] flex-col px-4 sm:px-8 md:h-14 md:flex-row md:items-center md:gap-6' },
    el('a', { href: 'index.html', class: 'flex h-12 items-baseline gap-2 pt-3.5 md:h-auto md:pt-0' },
      el('span', { class: 'font-serif text-[18px] leading-none' }, 'GenAI Ethics Simulator'),
      el('span', { class: 'hidden text-[12px] text-ink-3 sm:inline' }, 'Ctrl+Alt+Ethics · IS 201')),
    el('nav', { id: 'section-nav', class: 'relative flex h-10 items-center gap-6 text-[14px] text-ink-2 md:ml-auto md:h-full', 'aria-label': 'Pages' },
      PAGES.map((p) => el('a', { href: p.href, class: NAV_LINK, 'aria-current': p.page === current ? 'page' : null },
        p.short ? [el('span', { class: 'md:hidden' }, p.short), el('span', { class: 'hidden md:inline' }, p.label)] : p.label)),
      // Slides under the current page's link; morphs natively via View Transitions where supported
      el('span', { id: 'nav-indicator', class: 'pointer-events-none absolute -bottom-px left-0 h-0.5 rounded-[1px] bg-maroon opacity-0 transition-[left,width,opacity] duration-300 ease-out-soft', 'aria-hidden': 'true' }))));

  const footer = document.getElementById('site-footer');
  footer.className = 'border-t border-ink/10';
  footer.replaceChildren(el('div', { class: 'mx-auto flex max-w-[1440px] flex-wrap justify-between gap-2 px-4 py-6 pb-24 text-[13px] text-ink-3 sm:px-8 lg:pb-6' },
    el('span', {},
      'Ctrl+Alt+Ethics · IS 201, UP Open University · 2026 · ',
      el('a', {
        href: REPO_URL,
        target: '_blank',
        rel: 'noopener noreferrer',
        class: 'underline decoration-ink/25 underline-offset-3 transition-colors hover:text-ink',
      }, 'GitHub ↗')),
    el('span', {}, 'Hypothetical model for teaching. Not a prediction of real outcomes')));

  setupNavIndicator();
  setupBackToTop();
}

function setupBackToTop() {
  if (document.getElementById('back-to-top')) return;
  const btn = el('button', {
    id: 'back-to-top',
    type: 'button',
    class: 'back-to-top',
    'aria-label': 'Back to top',
    title: 'Back to top',
  });
  btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>';
  btn.addEventListener('click', () => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'instant' : 'smooth' });
    const topTarget = document.getElementById('top');
    if (topTarget) {
      if (!topTarget.hasAttribute('tabindex')) topTarget.setAttribute('tabindex', '-1');
      topTarget.focus({ preventScroll: true });
    }
  });
  // If the button hides while focused (e.g. user scrolled to top via Home/PageUp), move focus cleanly to main.
  btn.addEventListener('focusout', (e) => {
    if (!e.relatedTarget && window.scrollY <= 2) {
      const topTarget = document.getElementById('top');
      if (topTarget) {
        if (!topTarget.hasAttribute('tabindex')) topTarget.setAttribute('tabindex', '-1');
        topTarget.focus({ preventScroll: true });
      }
    }
  });
  document.body.append(btn);

  // Progressive fallback for browsers without CSS container scroll-state queries (Safari, Firefox).
  if (!CSS.supports('container-type', 'scroll-state')) {
    const sentinel = el('div', {
      'aria-hidden': 'true',
      class: 'pointer-events-none absolute top-0 left-0 h-2 w-px',
    });
    document.body.prepend(sentinel);
    new IntersectionObserver(([entry]) => {
      document.documentElement.classList.toggle('is-scrolled', !entry.isIntersecting);
    }).observe(sentinel);
  }
}

// The bar glides from the previous page's link to this page's link.
// Browsers with Cross-Document View Transitions morph #nav-indicator natively; others use sessionStorage.
function setupNavIndicator() {
  const nav = document.getElementById('section-nav');
  const bar = document.getElementById('nav-indicator');
  const links = [...nav.querySelectorAll('a')];
  const idx = PAGES.findIndex((p) => p.page === document.body.dataset.page);
  const place = (link) => {
    bar.style.left = `${link.offsetLeft}px`;
    bar.style.width = `${link.offsetWidth}px`;
    bar.style.opacity = '1';
  };
  const nativeVT = 'onpagereveal' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const run = () => {
    let from = -1;
    try { from = Number(sessionStorage.getItem('navFrom') ?? -1); sessionStorage.setItem('navFrom', String(idx)); } catch (_) { /* storage blocked */ }
    if (nativeVT) {
      bar.style.transition = 'none';
      place(links[idx]);
      return;
    }
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const first = from >= 0 && from !== idx && !reduce ? links[from] : links[idx];
    bar.style.transition = 'none';
    place(first);
    void bar.offsetWidth; // commit the starting position before animating
    bar.style.transition = '';
    if (first !== links[idx]) requestAnimationFrame(() => place(links[idx]));
  };
  // Defer sessionStorage + fallback slide until a prerendered page is actually activated.
  if (document.prerendering) {
    bar.style.transition = 'none';
    place(links[idx]);
    document.addEventListener('prerenderingchange', run, { once: true });
  } else {
    run();
  }
  // Fonts change link widths once loaded; re-measure without animating.
  const resettle = () => { bar.style.transition = 'none'; place(links[idx]); void bar.offsetWidth; bar.style.transition = ''; };
  if (document.fonts) document.fonts.ready.then(resettle);
  window.addEventListener('resize', resettle);
}

// Prefetch eagerly and prerender on hover/pointerdown for near-instant navigation between the 4 static HTML pages.
function setupSpeculationRules() {
  if (location.protocol === 'file:') return;
  if (!HTMLScriptElement.supports?.('speculationrules')) return;
  const pageMatch = {
    and: [
      { href_matches: '/*' },
      { selector_matches: 'a[href$=".html"], a[href*=".html#"]' },
    ],
  };
  const rules = {
    prefetch: [{ tag: 'site-prefetch', where: pageMatch, eagerness: 'eager' }],
    prerender: [{ tag: 'site-prerender', where: pageMatch, eagerness: 'moderate' }],
  };
  const script = document.createElement('script');
  script.type = 'speculationrules';
  script.textContent = JSON.stringify(rules);
  document.head.append(script);
}

// Build header/footer synchronously when scripts run at the end of <body> so the
// first paint and cross-document view-transition snapshot never capture an empty shell.
if (document.getElementById('site-header')) {
  buildShell();
  setupTips();
  setupSpeculationRules();
} else {
  document.addEventListener('DOMContentLoaded', buildShell);
  document.addEventListener('DOMContentLoaded', setupTips);
  document.addEventListener('DOMContentLoaded', setupSpeculationRules);
}
