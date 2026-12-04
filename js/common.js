// Shared by all four pages: DOM helper, data loading, header and footer, small renderers.
// Styling is Tailwind (css/input.css -> css/site.css); keep class names as full strings so the Tailwind CLI finds them.
'use strict';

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

async function loadData(statusEl) {
  try {
    const urls = ['data/model.json', 'data/references.json', 'data/site.json'];
    const [model, refData, site] = await Promise.all(urls.map((u) => fetch(u).then((r) => {
      if (!r.ok) throw new Error(`${u}: HTTP ${r.status}`);
      return r.json();
    })));
    S.model = model;
    S.refs = refData.references;
    S.site = site;
    S.refIndex = Object.fromEntries(S.refs.map((r) => [r.id, r]));
    S.ind = Object.fromEntries(model.indicators.map((i) => [i.id, i]));
    return true;
  } catch (err) {
    (statusEl || document.querySelector('main')).prepend(el('p', { class: 'mx-auto max-w-[1440px] px-4 py-6 text-[14px] text-loss-ink sm:px-8' },
      `Could not load the data (${err.message}). Open the page through a server, for example "python -m http.server", not as a file.`));
    return false;
  }
}

// ---------- shared renderers ----------
function effectText(effects) {
  // A wrapping row: each effect stays on one line, and the row breaks between effects.
  return el('span', { class: 'inline-flex max-w-full flex-wrap gap-x-3 gap-y-0.5 tabular-nums' },
    effects.map((e) => el('span', { class: 'whitespace-nowrap', title: `${S.ind[e.indicator].name}, Tier ${e.tier}: ${S.model.meta.tiers[e.tier].label}` },
      el('span', { class: 'text-ink-2' }, `${e.indicator} `),
      el('span', { class: e.points > 0 ? 'text-gain-ink font-medium' : 'text-loss-ink font-medium' }, signed(e.points)),
      el('span', { class: 'ml-1 tracking-[1px] text-[11px] text-ink-3' }, tierDots(e.tier)))));
}

function sourceLinks(ids) {
  return ids.map((id, i) => [i ? ', ' : '', el('a', { href: `references.html#ref-${id}`, class: 'underline decoration-ink/20 underline-offset-2 transition-colors hover:decoration-ink/60' }, S.refIndex[id].short)]);
}

// One line that explains how to read an effect; shown where effects appear.
function buildEffectKeys() {
  const example = { indicator: 'FA', points: -5, tier: 2 };
  for (const box of document.querySelectorAll('[data-effect-key]')) {
    box.replaceChildren(el('p', { class: 'flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-ink-3' },
      el('span', { class: 'text-[13px]' }, effectText([example])),
      el('span', {}, `means ${S.ind.FA.name} down 5 points`),
      el('span', { class: 'ml-2 text-ink-3' }, 'Evidence'),
      [1, 2, 3].map((t) => el('span', { class: 'whitespace-nowrap' },
        el('span', { class: 'mr-1 tracking-[1px] text-ink-2' }, tierDots(t)), ['study or law', 'guidance', 'assumption'][t - 1]))));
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
      // Slides under the current page's link; moved with transform only
      el('span', { id: 'nav-indicator', class: 'pointer-events-none absolute -bottom-px left-0 h-0.5 w-px origin-left rounded-[1px] bg-maroon opacity-0 transition-[transform,opacity] duration-300 ease-out-soft', 'aria-hidden': 'true' })),
    el('span', { class: 'hidden text-[12px] text-ink-3 lg:inline' }, 'Draft model, 4 Dec 2026')));

  const footer = document.getElementById('site-footer');
  footer.className = 'border-t border-ink/10';
  footer.replaceChildren(el('div', { class: 'mx-auto flex max-w-[1440px] flex-wrap justify-between gap-2 px-4 py-6 pb-24 text-[13px] text-ink-3 sm:px-8 lg:pb-6' },
    el('span', {}, 'Ctrl+Alt+Ethics · IS 201 Computer Ethics · 2026'),
    el('span', {}, 'Hypothetical model for teaching. Not a prediction of real outcomes')));

  setupNavIndicator();
}

// The bar slides from the previous page's link to this page's link.
function setupNavIndicator() {
  const nav = document.getElementById('section-nav');
  const bar = document.getElementById('nav-indicator');
  const links = [...nav.querySelectorAll('a')];
  const idx = PAGES.findIndex((p) => p.page === document.body.dataset.page);
  const place = (link) => {
    bar.style.transform = `translateX(${link.offsetLeft}px) scaleX(${link.offsetWidth})`;
    bar.style.opacity = '1';
  };
  let from = -1;
  try { from = Number(sessionStorage.getItem('navFrom') ?? -1); sessionStorage.setItem('navFrom', String(idx)); } catch (_) { /* storage blocked: no slide */ }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const start = () => {
    const first = from >= 0 && from !== idx && !reduce ? links[from] : links[idx];
    bar.style.transition = 'none';
    place(first);
    void bar.offsetWidth; // commit the starting position before animating
    bar.style.transition = '';
    if (first !== links[idx]) requestAnimationFrame(() => place(links[idx]));
  };
  start();
  // Fonts change link widths once loaded; re-measure without animating.
  const resettle = () => { bar.style.transition = 'none'; place(links[idx]); void bar.offsetWidth; bar.style.transition = ''; };
  if (document.fonts) document.fonts.ready.then(resettle);
  window.addEventListener('resize', resettle);
}

document.addEventListener('DOMContentLoaded', buildShell);
