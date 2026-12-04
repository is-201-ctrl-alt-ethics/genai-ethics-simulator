// UI: builds the stakeholders, controls, dashboard, audit trail, trade-offs, rules tables and references
// from data/*.json. Styling is Tailwind (css/input.css -> css/site.css); keep class names as full strings
// so the Tailwind CLI can find them.
'use strict';

const PRESETS = {
  'Cautious ban': { usage: 'ban', detect: 'sole', tools: 'byo', assess: 'unchanged', data: 'default', literacy: 'none', admin: 'none', gov: 'admin', model: 'largest' },
  'Open adoption': { usage: 'full', detect: 'flag', tools: 'byo', assess: 'unchanged', data: 'default', literacy: 'optional', admin: 'high', gov: 'admin', model: 'largest' },
  'Guided integration': { usage: 'full', detect: 'flag', tools: 'tutor', assess: 'partly', data: 'nopii', literacy: 'mandatory', admin: 'low', gov: 'rep', model: 'right' },
  'Middle path': { usage: 'disclose', detect: 'none', tools: 'licensed', assess: 'partly', data: 'pia', literacy: 'optional', admin: 'low', gov: 'consult', model: 'right' },
};

const STAKEHOLDERS = [
  { name: 'Students', note: 'Including those on phones and free tiers, and those writing in a second language', inds: ['EQ', 'FA', 'LE', 'PR'] },
  { name: 'Faculty', note: 'Redesign assessment, review flagged work and learn the tools', inds: ['FW', 'AV'] },
  { name: 'Administrators and staff', note: 'Run the systems and answer for automated decisions', inds: ['AC', 'PR'] },
  { name: 'The university', note: 'Stays accountable for student data and the fairness of its findings', inds: ['AC', 'PR', 'AV'] },
  { name: 'AI vendors', note: 'Set default terms on data, training and retention', inds: ['PR'] },
  { name: 'Parents and the public', note: 'Trust that grades and degrees mean what they say', inds: ['AV', 'AC'] },
  { name: 'The environment', note: 'Bears the energy and water of every query', inds: ['SU'] },
  { name: 'Senior high graduates', note: 'Arrive with uneven AI habits formed before university', inds: ['LE', 'EQ'] },
];

const TRADEOFFS = [
  { title: 'Learning or faculty time', inds: ['LE', 'AV', 'FW'], preset: 'Guided integration',
    body: 'Tutor-mode tools and redesigned assessment give the best learning and validity scores in the model, and the lowest faculty workload capacity. Who should carry that cost?' },
  { title: 'Catching misuse or treating students fairly', inds: ['AV', 'FA'], preset: 'Cautious ban',
    body: 'A ban enforced with detector findings looks strict, but detectors flag non-native English writers far more often, and CHED bars them as sole evidence. Fairness falls furthest here.' },
  { title: 'Access, privacy and footprint', inds: ['EQ', 'PR', 'SU'], preset: 'Open adoption',
    body: 'Requiring AI without providing it widens the gap between students who can pay and those who cannot, and leaves their data on consumer terms. Providing it costs energy and money.' },
  { title: 'Efficiency or accountability', inds: ['FW', 'AC'], preset: 'Open adoption',
    body: 'Automating grading or admissions frees staff time but removes the human review CHED and the NPC require for high-impact decisions, unless oversight is shared.' },
];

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

let model, refs, refIndex, ind, decisions, pinned = null;

// ---------- small renderers ----------
function effectText(effects) {
  // A wrapping row: each effect stays on one line, and the row breaks between effects.
  return el('span', { class: 'inline-flex max-w-full flex-wrap gap-x-3 gap-y-0.5 tabular-nums' },
    effects.map((e) => el('span', { class: 'whitespace-nowrap', title: `${ind[e.indicator].name}, Tier ${e.tier}: ${model.meta.tiers[e.tier].label}` },
      el('span', { class: 'text-ink-2' }, `${e.indicator} `),
      el('span', { class: e.points > 0 ? 'text-gain-ink font-medium' : 'text-loss-ink font-medium' }, signed(e.points)),
      el('span', { class: 'ml-1 tracking-[1px] text-[11px] text-ink-3' }, tierDots(e.tier)))));
}
function sourceLinks(ids) {
  return ids.map((id, i) => [i ? ', ' : '', el('a', { href: `#ref-${id}`, class: 'underline decoration-ink/20 underline-offset-2 transition-colors hover:decoration-ink/60' }, refIndex[id].short)]);
}
function presetName(d) {
  const hit = Object.entries(PRESETS).find(([, p]) => model.variables.every((v) => p[v.id] === d[v.id]));
  return hit ? hit[0] : 'Custom policy';
}

// ---------- overview ----------
function buildStakeholders() {
  document.getElementById('stakeholders').replaceChildren(...STAKEHOLDERS.map((s) => el('li', { class: 'bg-sheet p-5' },
    el('p', { class: 'font-medium' }, s.name),
    el('p', { class: 'mt-1 text-[14px] text-ink-2' }, s.note),
    el('p', { class: 'mt-3 text-[12px] text-ink-3' }, s.inds.map((i) => ind[i].name).join(' · ')))));
}

// ---------- decisions ----------
function buildControls() {
  const form = document.getElementById('controls');
  for (const v of model.variables) {
    form.append(el('fieldset', {},
      el('legend', { class: 'text-[15px] font-medium' }, v.name),
      el('p', { class: 'mb-3 text-[13px] text-ink-3' }, v.description),
      el('div', { class: 'grid gap-1.5' }, v.options.map((o) => el('label', {
        class: 'opt group grid cursor-pointer grid-cols-[16px_1fr] items-start gap-2.5 rounded-[10px] border border-ink/10 bg-sheet px-3 py-2.5 text-[14px] transition-colors hover:bg-sheet-2 has-[:checked]:border-maroon has-[:checked]:bg-maroon-tint has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-maroon',
      },
        el('input', { type: 'radio', name: v.id, value: o.id, class: 'peer sr-only', onchange: () => { decisions[v.id] = o.id; render(); } }),
        el('span', { class: 'mt-[3px] size-4 rounded-full border-[1.5px] border-ink/25 transition-[border-width,border-color] peer-checked:border-[5px] peer-checked:border-maroon', 'aria-hidden': 'true' }),
        el('span', {}, o.label))))));
  }

  const presets = document.getElementById('presets');
  presets.append(el('span', { class: 'mr-1 text-[13px] text-ink-3' }, 'Start from'));
  for (const name of Object.keys(PRESETS)) {
    presets.append(el('button', { type: 'button', 'data-preset': name,
      class: 'preset inline-flex h-9 items-center rounded-lg border border-ink/15 bg-sheet px-3 text-[14px] transition-colors hover:bg-sheet-2 aria-pressed:border-maroon aria-pressed:bg-maroon-tint aria-pressed:text-maroon',
      onclick: () => applyPreset(name) }, name));
  }
  presets.append(el('button', { type: 'button', class: 'inline-flex h-9 items-center rounded-lg px-3 text-[14px] text-ink-2 transition-colors hover:text-ink',
    onclick: () => { decisions = Engine.defaultDecisions(model); render(); } }, 'Reset'));

  document.getElementById('pin').addEventListener('click', () => {
    if (pinned) pinned = null;
    else pinned = { name: presetName(decisions), scores: Engine.evaluate(model, decisions).scores };
    render();
  });

  const sheet = document.getElementById('decisions-sheet');
  const openBtn = document.getElementById('open-sheet');
  openBtn.addEventListener('click', () => sheet.classList.remove('translate-y-full'));
  // On phones, offer the decisions button only while the simulator is on screen.
  new IntersectionObserver(([entry]) => {
    openBtn.classList.toggle('opacity-0', !entry.isIntersecting);
    openBtn.classList.toggle('pointer-events-none', !entry.isIntersecting);
  }, { rootMargin: '-30% 0px -30% 0px' }).observe(document.getElementById('simulator'));
  document.getElementById('close-sheet').addEventListener('click', () => sheet.classList.add('translate-y-full'));
}

function applyPreset(name) {
  decisions = { ...PRESETS[name] };
  render();
}

// ---------- dashboard + audit trail ----------
function buildDashboard() {
  document.getElementById('dashboard').replaceChildren(...model.indicators.map((i) => el('div', {
    class: 'grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 border-b border-ink/10 py-3 last:border-b-0 sm:grid-cols-[minmax(120px,220px)_minmax(0,1fr)_96px]', title: i.highMeans,
  },
    el('div', { class: 'min-w-0' },
      el('p', { class: 'truncate text-[14px]' }, i.name),
      el('p', { class: 'text-[12px] text-ink-3' }, el('span', { class: 'font-medium text-ink-2' }, i.id), ` · ${i.dimension === 'other' ? dimLabel(i) : cap(i.dimension)}`)),
    el('div', { class: 'relative order-3 col-span-2 h-5 sm:order-none sm:col-span-1', 'aria-hidden': 'true' },
      el('span', { class: 'absolute inset-x-0 top-[9px] h-0.5 rounded-[1px] bg-sheet-2' }),
      el('span', { class: 'absolute left-1/2 top-[-4px] bottom-[-4px] w-px bg-ink-3/50' }),
      el('span', { 'data-bar': i.id, class: 'absolute top-1 h-3 w-1/2 origin-left rounded-[3px] transition-[transform,background-color] duration-300 ease-out-soft' }),
      el('span', { 'data-pin': i.id, class: 'absolute top-px hidden h-[18px] w-0.5 rounded-[1px] bg-ink/60' })),
    el('div', { class: 'text-right tabular-nums' },
      el('p', { 'data-score': i.id, class: 'text-[17px] font-medium leading-tight' }),
      el('p', { 'data-delta': i.id, class: 'text-[12px]' })))));
}

function dimLabel(i) {
  return { LE: 'Learning', AV: 'Academic integrity', FW: 'Professional responsibility' }[i.id] || 'Other';
}
function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

function render() {
  for (const v of model.variables) {
    const input = document.querySelector(`input[name="${v.id}"][value="${decisions[v.id]}"]`);
    if (input) input.checked = true;
  }
  const name = presetName(decisions);
  document.getElementById('policy-name').textContent = pinned ? `${name} · compared with ${pinned.name}` : name;
  document.querySelectorAll('.preset').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.preset === name)));

  const { scores, fired } = Engine.evaluate(model, decisions);
  const base = model.meta.base;
  for (const i of model.indicators) {
    const s = scores[i.id];
    const d = s - base;
    const bar = document.querySelector(`[data-bar="${i.id}"]`);
    // The bar is half the track wide and anchored on the centre line; a negative scale grows it leftwards.
    bar.style.left = '50%';
    bar.style.transformOrigin = 'left center';
    bar.style.transform = `scaleX(${d / 50})`;
    bar.classList.toggle('bg-gain', d >= 0);
    bar.classList.toggle('bg-loss', d < 0);
    document.querySelector(`[data-score="${i.id}"]`).textContent = s;
    const delta = document.querySelector(`[data-delta="${i.id}"]`);
    delta.replaceChildren(
      el('span', { class: d > 0 ? 'text-gain-ink' : d < 0 ? 'text-loss-ink' : 'text-ink-3' }, signed(d)),
      pinned && pinned.scores[i.id] !== s ? el('span', { class: 'text-ink-3' }, ` · was ${pinned.scores[i.id]}`) : '');
    delta.className = 'whitespace-nowrap text-[12px]';
    const pin = document.querySelector(`[data-pin="${i.id}"]`);
    pin.classList.toggle('hidden', !pinned);
    if (pinned) pin.style.left = `calc(${pinned.scores[i.id]}% - 1px)`;
  }
  document.getElementById('pin-label').textContent = pinned ? 'Unpin' : 'Pin for comparison';
  document.getElementById('pin').setAttribute('aria-pressed', String(!!pinned));
  const legendPin = document.getElementById('legend-pin');
  legendPin.classList.toggle('hidden', !pinned);
  legendPin.classList.toggle('inline-flex', !!pinned);
  if (pinned) document.getElementById('legend-pin-text').textContent = `Pinned: ${pinned.name}`;

  const nInter = fired.filter((f) => f.kind === 'interaction').length;
  document.getElementById('fired-count').textContent = `${fired.length - nInter} decisions · ${nInter} interaction${nInter === 1 ? '' : 's'}`;
  document.getElementById('fired').replaceChildren(...fired.map((f) => el('li', { class: 'grid gap-1 py-4 sm:grid-cols-[minmax(0,240px)_minmax(0,1fr)] sm:gap-6' },
    el('div', {},
      el('p', { class: 'text-[14px] font-medium' }, f.kind === 'interaction' ? `Interaction ${f.interaction}` : model.variables.find((v) => v.id === f.variable).name),
      el('p', { class: 'text-[13px] text-ink-2' }, f.kind === 'interaction' ? f.label.replace(/^I\d+: /, '') : f.label.split(': ').slice(1).join(': ')),
      el('div', { class: 'mt-1 text-[13px]' }, effectText(f.effects))),
    el('div', {},
      el('p', { class: 'text-[14px] text-ink-2' }, f.justification),
      f.sources.length ? el('p', { class: 'mt-1 text-[12px] text-ink-3' }, 'Sources: ', sourceLinks(f.sources)) : ''))));
}

// ---------- key for reading an effect ----------
// One line in the audit trail; codes are already on the dashboard rows, and How it works lists the tiers.
function buildEffectKeys() {
  const example = { indicator: 'FA', points: -5, tier: 2 };
  for (const box of document.querySelectorAll('[data-effect-key]')) {
    box.replaceChildren(el('p', { class: 'flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-ink-3' },
      el('span', { class: 'text-[13px]' }, effectText([example])),
      el('span', {}, `means ${ind.FA.name} down 5 points`),
      el('span', { class: 'ml-2 text-ink-3' }, 'Evidence'),
      [1, 2, 3].map((t) => el('span', { class: 'whitespace-nowrap' },
        el('span', { class: 'mr-1 tracking-[1px] text-ink-2' }, tierDots(t)), ['study or law', 'guidance', 'assumption'][t - 1]))));
  }
  const howto = document.getElementById('effect-howto');
  if (howto) howto.replaceChildren('In the tables, ', el('span', { class: 'text-ink-2' }, effectText([{ indicator: 'AC', points: 8, tier: 2 }])),
    ' means Accountability up 8 points on Tier 2 evidence. Codes match the dashboard');
}

// ---------- trade-offs ----------
function buildTradeoffs() {
  document.getElementById('tradeoff-list').replaceChildren(...TRADEOFFS.map((t) => el('article', { class: 'flex flex-col rounded-2xl border border-ink/10 bg-sheet p-6' },
    el('p', { class: 'text-[12px] text-ink-3' }, t.inds.map((i) => ind[i].name).join(' · ')),
    el('h3', { class: 'mt-2 font-serif text-[24px] leading-tight' }, t.title),
    el('p', { class: 'mt-3 text-[15px] text-ink-2' }, t.body),
    el('div', { class: 'mt-4 rounded-xl border border-dashed border-ink/20 px-4 py-3 text-[13px] text-ink-3' },
      'Ethical analysis to be written by the group: which framework applies, who bears the cost, and what the evidence can and cannot tell us'),
    el('div', { class: 'mt-5 pt-1' },
      el('a', { href: '#simulator', class: 'inline-flex h-9 items-center rounded-lg border border-ink/15 px-3 text-[14px] transition-colors hover:bg-sheet-2',
        onclick: () => applyPreset(t.preset) }, `See it: ${t.preset}`)))));
}

// ---------- how the model works ----------
function buildModelSection() {
  document.getElementById('base').textContent = model.meta.base;
  document.getElementById('tiers').replaceChildren(...Object.entries(model.meta.tiers).map(([t, d]) => el('li', { class: 'grid grid-cols-[48px_1fr] gap-2' },
    el('span', { class: 'tracking-[1px] text-ink-2' }, tierDots(Number(t))),
    el('span', {}, el('span', { class: 'font-medium' }, `Tier ${t}`), ` ${d.label}, up to ±${d.maxPoints} points`))));

  const th = (txt, extra = '') => el('th', { class: `border-b border-ink/10 px-3 py-2.5 text-left text-[12px] font-medium text-ink-3 ${extra}`, scope: 'col' }, txt);
  const td = (extra, ...c) => el('td', { class: `border-b border-ink/10 px-3 py-3 align-top ${extra}` }, ...c);

  const rows = [];
  for (const v of model.variables) {
    v.options.forEach((o, idx) => rows.push(el('tr', {},
      idx === 0 ? el('th', { rowspan: String(v.options.length), scope: 'rowgroup', class: 'border-b border-ink/10 px-3 py-3 text-left align-top text-[13px] font-medium' }, v.name) : '',
      td('min-w-[160px]', o.label),
      td('min-w-[170px]', o.effects.length ? effectText(o.effects) : el('span', { class: 'text-ink-3' }, 'No effect')),
      td('min-w-[320px] text-ink-2', o.justification, o.sources.length ? el('span', { class: 'text-ink-3' }, ' (', sourceLinks(o.sources), ')') : ''))));
  }
  document.getElementById('rules-table').replaceChildren(
    el('thead', {}, el('tr', {}, th('Decision'), th('Option'), th('Effect'), th('Why'))), el('tbody', {}, rows));

  const vById = Object.fromEntries(model.variables.map((v) => [v.id, v]));
  const optLabel = (vid, oid) => vById[vid].options.find((o) => o.id === oid).label;
  const irows = model.interactions.map((inter) => el('tr', {},
    td('font-medium', inter.id),
    td('min-w-[160px]', inter.pair.map((p) => vById[p].name).join(' × ')),
    td('min-w-[240px]', inter.cases.map((c) => el('div', { class: 'grid gap-0.5 py-0.5' },
      el('span', { class: 'text-ink-2' }, Object.entries(c.when).map(([vid, opts]) => `${opts.map((o) => optLabel(vid, o)).join(' or ')}`).join(' + ')),
      el('span', {}, effectText(c.effects))))),
    td('min-w-[320px] text-ink-2', inter.justification, el('span', { class: 'text-ink-3' }, ' (', sourceLinks(inter.sources), ')'))));
  document.getElementById('inter-table').replaceChildren(
    el('thead', {}, el('tr', {}, th('#'), th('Pair'), th('When and effect'), th('Why'))), el('tbody', {}, irows));
}

// ---------- references ----------
function buildReferences() {
  const groups = {};
  for (const r of refs) (groups[r.contributor] ||= []).push(r);
  const focus = { Baysac: 'Policy, law and cases', Nierras: 'AI detection and integrity', Ramos: 'Privacy and vendor terms',
    Susada: 'Sustainability', Pastoril: 'Learning outcomes and senior high policy' };
  // Contributors in alphabetical order of surname; within each, sources by first author's last name (APA style).
  const byName = (x, y) => x.localeCompare(y, 'en', { sensitivity: 'base' });
  for (const list of Object.values(groups)) list.sort((x, y) => byName(x.citation, y.citation));
  const ordered = Object.entries(groups).sort(([a], [b]) => byName(a, b));
  document.getElementById('refs').replaceChildren(...ordered.map(([who, list]) => el('div', {},
    el('div', { class: 'flex items-baseline justify-between border-b border-ink/10 pb-2' },
      el('h3', { class: 'font-serif text-[22px]' }, who),
      el('p', { class: 'text-[12px] text-ink-3' }, `${focus[who] || ''} · ${list.length} sources`)),
    el('ul', { class: 'divide-y divide-ink/10' }, list.map((r) => el('li', { id: `ref-${r.id}`, class: 'scroll-mt-20 py-3 text-[14px] target:bg-maroon-tint' },
      el('p', {}, r.citation),
      r.url ? el('a', { href: r.url, rel: 'noopener', class: 'mt-0.5 block break-all text-[13px] text-maroon underline decoration-maroon/30 underline-offset-2' }, r.url) : '',
      el('p', { class: 'mt-1 text-[12px] text-ink-3' }, `Backs: ${r.backs}`)))))));
}

// ---------- top-nav position indicator ----------
function setupNavIndicator() {
  const nav = document.getElementById('section-nav');
  const bar = document.getElementById('nav-indicator');
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href')));
  const headerH = () => document.querySelector('header').offsetHeight;
  let active = null;
  let ticking = false;

  function place(link) {
    if (!link) { bar.style.opacity = '0'; return; }
    // Measure the link against the nav; translate and scale a 1px bar so only transform animates.
    const x = link.offsetLeft;
    const w = link.offsetWidth;
    bar.style.transform = `translateX(${x}px) scaleX(${w})`;
    bar.style.opacity = '1';
  }

  function update() {
    ticking = false;
    const line = headerH() + window.innerHeight * 0.25; // a section counts once it reaches the upper quarter
    let idx = 0;
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top <= line) idx = i; });
    // At the very bottom, the last section is the one in view even if it is short.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) idx = sections.length - 1;
    const link = links[idx];
    if (link !== active) {
      links.forEach((l) => l.setAttribute('aria-current', String(l === link)));
      active = link;
    }
    place(active);
  }
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };

  // First placement without a slide in from the left edge.
  bar.style.transition = 'none';
  update();
  requestAnimationFrame(() => { bar.style.transition = ''; });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  if (document.fonts) document.fonts.ready.then(onScroll);
  return onScroll;
}

// ---------- boot ----------
async function main() {
  const refreshNav = setupNavIndicator();
  try {
    [model, { references: refs }] = await Promise.all(['data/model.json', 'data/references.json']
      .map((u) => fetch(u).then((r) => { if (!r.ok) throw new Error(`${u}: HTTP ${r.status}`); return r.json(); })));
  } catch (err) {
    document.getElementById('dashboard').append(el('p', { class: 'py-4 text-[14px] text-loss-ink' },
      `Could not load the model (${err.message}). Open the page through a server, for example "python -m http.server", not as a file.`));
    return;
  }
  refIndex = Object.fromEntries(refs.map((r) => [r.id, r]));
  ind = Object.fromEntries(model.indicators.map((i) => [i.id, i]));
  decisions = Engine.defaultDecisions(model);
  buildStakeholders();
  buildControls();
  buildDashboard();
  buildEffectKeys();
  buildTradeoffs();
  buildModelSection();
  buildReferences();
  render();
  refreshNav(); // sections grew once the data rendered
}

main();
