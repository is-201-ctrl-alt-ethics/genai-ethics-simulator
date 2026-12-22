// Simulator page: decision controls, dashboard, live ethical explanation, audit trail, tensions.
// All numbers come from data/model.json through Engine; nothing is scored here.
'use strict';

const PRESETS = {
  'Cautious ban': { usage: 'ban', detect: 'sole', tools: 'byo', assess: 'unchanged', data: 'default', literacy: 'none', admin: 'none', gov: 'admin', model: 'largest' },
  'Open adoption': { usage: 'full', detect: 'flag', tools: 'byo', assess: 'unchanged', data: 'default', literacy: 'optional', admin: 'high', gov: 'admin', model: 'largest' },
  'Guided integration': { usage: 'full', detect: 'flag', tools: 'tutor', assess: 'partly', data: 'nopii', literacy: 'mandatory', admin: 'low', gov: 'rep', model: 'right' },
  'Middle path': { usage: 'disclose', detect: 'none', tools: 'licensed', assess: 'partly', data: 'pia', literacy: 'optional', admin: 'low', gov: 'consult', model: 'right' },
};

// Draft analysis for the group to review; the numbers behind each claim are in the model.
const TRADEOFFS = [
  { title: 'Learning or faculty time', inds: ['LE', 'AV', 'FW'], preset: 'Guided integration',
    body: 'Tutor-mode tools and redesigned assessment give the best learning and validity scores in the model, and the lowest faculty workload capacity. Who should carry that cost?',
    lens: 'Professional responsibility',
    analysis: 'Counting benefits alone favours the policy with the largest learning gain. A professional-responsibility view asks whether faculty can honestly deliver it. The cost lands on them, and the model does not price the support they would need.' },
  { title: 'Catching misuse or treating students fairly', inds: ['AV', 'FA'], preset: 'Cautious ban',
    body: 'A ban enforced with detector findings looks strict, but detectors flag non-native English writers far more often, and CHED bars them as sole evidence. Fairness falls furthest here.',
    lens: 'Fairness and due process',
    analysis: 'Catching misuse protects honest students and the meaning of grades. A detector-led process puts the risk of false accusation on non-native English writers. Due process says a finding needs evidence the student can contest, which CHED CMO 21 also requires.' },
  { title: 'Access, privacy and footprint', inds: ['EQ', 'PR', 'SU'], preset: 'Open adoption',
    body: 'Requiring AI without providing it widens the gap between students who can pay and those who cannot, and leaves their data on consumer terms. Providing it costs energy and money.',
    lens: 'Justice in access and data rights',
    analysis: 'Providing tools closes the access gap and protects data, at a cost in energy and money. Leaving students to bring their own saves the university that cost and moves it onto those who can least afford it, and onto their data.' },
  { title: 'Efficiency or accountability', inds: ['FW', 'AC'], preset: 'Open adoption',
    body: 'Automating grading or admissions frees staff time but removes the human review CHED and the NPC require for high-impact decisions, unless oversight is shared.',
    lens: 'Accountability and the right to contest',
    analysis: 'Automating high-impact decisions saves staff time. The people affected lose someone they can question and a route to contest the outcome. Shared oversight restores part of that, at some cost in speed.' },
];

let decisions;
let pinned = null;

const dimLabel = (i) => ({ LE: 'Learning', AV: 'Academic integrity', FW: 'Professional responsibility' }[i.id] || 'Other');
function presetName(d) {
  const hit = Object.entries(PRESETS).find(([, p]) => S.model.variables.every((v) => p[v.id] === d[v.id]));
  return hit ? hit[0] : 'Custom policy';
}

// ---------- decisions ----------
function buildControls() {
  const form = document.getElementById('controls');
  form.replaceChildren(...S.model.variables.map((v) => el('fieldset', {},
    el('legend', { class: 'text-[15px] font-medium' }, v.name),
    el('p', { class: 'mb-3 text-[13px] text-ink-3' }, v.description),
    el('div', { class: 'grid gap-1.5' }, v.options.map((o) => el('label', {
      class: 'opt group relative grid cursor-pointer grid-cols-[16px_1fr] items-start gap-2.5 rounded-[10px] border border-ink/10 bg-sheet px-3 py-2.5 text-[14px] transition-colors hover:bg-sheet-2 has-[:checked]:border-maroon has-[:checked]:bg-maroon-tint has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-maroon',
    },
      el('input', { type: 'radio', name: v.id, value: o.id, class: 'peer sr-only', onchange: () => { decisions[v.id] = o.id; render(); } }),
      el('span', { class: 'mt-[3px] size-4 rounded-full border-[1.5px] border-ink-3/80 transition-[border-width,border-color] peer-checked:border-[5px] peer-checked:border-maroon', 'aria-hidden': 'true' }),
      el('span', {}, o.label)))))));

  const presets = document.getElementById('presets');
  presets.replaceChildren(
    el('span', { class: 'flex items-center text-[13px] text-ink-3 sm:mr-1' }, 'Start from'),
    el('button', { type: 'button', class: 'inline-flex h-8 items-center justify-self-end rounded-lg px-2 text-[13px] text-ink-2 transition-colors hover:text-ink sm:order-last sm:h-9 sm:px-3 sm:text-[14px]',
      onclick: () => { decisions = Engine.defaultDecisions(S.model); render(); } }, 'Reset'),
    ...Object.keys(PRESETS).map((name) => el('button', { type: 'button', 'data-preset': name,
      class: 'preset inline-flex h-10 items-center justify-center rounded-lg border border-ink/15 bg-sheet px-3 text-[13.5px] transition-colors hover:bg-sheet-2 aria-pressed:border-maroon aria-pressed:bg-maroon-tint aria-pressed:text-maroon sm:h-9 sm:text-[14px]',
      onclick: () => applyPreset(name) }, name)),
  );

  document.getElementById('pin').addEventListener('click', () => {
    if (pinned) pinned = null;
    else pinned = { name: presetName(decisions), scores: Engine.evaluate(S.model, decisions).scores };
    render();
  });

  setupMobileSheet();
}

function setupMobileSheet() {
  const sheet = document.getElementById('decisions-sheet');
  const backdrop = document.getElementById('sheet-backdrop');
  const header = document.getElementById('sheet-header');
  const body = document.getElementById('sheet-body');
  const openBtn = document.getElementById('open-sheet');
  const closeBtn = document.getElementById('close-sheet');
  const desktopMq = window.matchMedia('(min-width: 1024px)');
  let isOpen = false;

  const openSheet = () => {
    if (desktopMq.matches || isOpen) return;
    isOpen = true;
    sheet.classList.remove('translate-y-full');
    backdrop.classList.remove('opacity-0', 'pointer-events-none');
    backdrop.classList.add('opacity-100');
    openBtn.setAttribute('aria-expanded', 'true');
  };

  const closeSheet = () => {
    if (!isOpen) return;
    isOpen = false;
    sheet.classList.add('translate-y-full');
    backdrop.classList.add('opacity-0', 'pointer-events-none');
    backdrop.classList.remove('opacity-100');
    openBtn.setAttribute('aria-expanded', 'false');
    if (sheet.contains(document.activeElement)) openBtn.focus({ preventScroll: true });
  };

  openBtn.addEventListener('click', openSheet);
  closeBtn.addEventListener('click', closeSheet);
  backdrop.addEventListener('click', closeSheet);
  backdrop.addEventListener('wheel', (e) => { if (isOpen) e.preventDefault(); }, { passive: false });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) closeSheet();
  });
  desktopMq.addEventListener('change', (e) => {
    if (e.matches && isOpen) closeSheet();
  });

  // On phones, offer the decisions button only while the simulator is on screen.
  new IntersectionObserver(([entry]) => {
    openBtn.classList.toggle('opacity-0', !entry.isIntersecting);
    openBtn.classList.toggle('pointer-events-none', !entry.isIntersecting);
    document.body.classList.toggle('has-open-sheet', entry.isIntersecting);
  }, { rootMargin: '-30% 0px -30% 0px' }).observe(document.getElementById('simulator'));

  // Fallback for browsers without CSS scroll-driven header elevation: observe a 1px top sentinel.
  if (!CSS.supports('(animation-timeline: scroll()) and (timeline-scope: --sheet-scroll)')) {
    const sentinel = el('div', { 'aria-hidden': 'true', class: 'h-px w-full -mb-px pointer-events-none' });
    body.prepend(sentinel);
    new IntersectionObserver(([entry]) => {
      sheet.classList.toggle('is-scrolled', !entry.isIntersecting);
    }, { root: body, threshold: 1 }).observe(sentinel);
  }

  // Swipe / drag downward on the header grabber (or from top of body) to dismiss smoothly.
  let dragStartY = 0;
  let dragDy = 0;
  let sheetHeight = 1;
  let lastY = 0;
  let lastT = 0;
  let velocity = 0;
  let dragging = false;

  const beginDrag = (clientY) => {
    dragging = true;
    dragStartY = clientY;
    dragDy = 0;
    sheetHeight = Math.max(sheet.offsetHeight, 1);
    lastY = clientY;
    lastT = performance.now();
    velocity = 0;
    sheet.style.transition = 'none';
    backdrop.style.transition = 'none';
  };

  const moveDrag = (clientY) => {
    const now = performance.now();
    const dt = now - lastT;
    if (dt >= 4) {
      velocity = velocity * 0.55 + ((clientY - lastY) / dt) * 0.45;
      lastY = clientY;
      lastT = now;
    }
    dragDy = Math.max(0, clientY - dragStartY);
    sheet.style.transform = `translate3d(0, ${dragDy}px, 0)`;
    backdrop.style.opacity = Math.max(0, 1 - dragDy / sheetHeight).toFixed(3);
  };

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    const dismiss = dragDy > Math.min(120, sheetHeight * 0.28) || (velocity > 0.6 && dragDy > 36);
    sheet.style.transition = '';
    backdrop.style.transition = '';
    requestAnimationFrame(() => {
      sheet.style.transform = '';
      backdrop.style.opacity = '';
      if (dismiss) closeSheet();
    });
  };

  // Pointer drag anywhere on the mobile sheet header (except the Done button).
  header.addEventListener('pointerdown', (e) => {
    if (desktopMq.matches || !isOpen || e.button !== 0 || e.target.closest('button')) return;
    header.setPointerCapture(e.pointerId);
    beginDrag(e.clientY);
  });
  header.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    moveDrag(e.clientY);
  });
  header.addEventListener('pointerup', endDrag);
  header.addEventListener('pointercancel', endDrag);

  // Pull down from the very top of #sheet-body on touch devices to dismiss seamlessly.
  let bodyTouchStartY = 0;
  let bodyTracking = false;
  body.addEventListener('touchstart', (e) => {
    if (desktopMq.matches || !isOpen || e.touches.length !== 1 || body.scrollTop > 0) {
      bodyTracking = false;
      return;
    }
    bodyTracking = true;
    bodyTouchStartY = e.touches[0].clientY;
  }, { passive: true });
  body.addEventListener('touchmove', (e) => {
    if (!bodyTracking || e.touches.length !== 1) return;
    const y = e.touches[0].clientY;
    if (!dragging) {
      if (y - bodyTouchStartY > 6 && body.scrollTop <= 0) {
        beginDrag(y);
      } else if (y - bodyTouchStartY < -4) {
        bodyTracking = false;
        return;
      } else {
        return;
      }
    }
    e.preventDefault();
    moveDrag(y);
  }, { passive: false });
  body.addEventListener('touchend', () => {
    bodyTracking = false;
    endDrag();
  });
  body.addEventListener('touchcancel', () => {
    bodyTracking = false;
    endDrag();
  });
}

function applyPreset(name) {
  decisions = { ...PRESETS[name] };
  render();
}

// ---------- dashboard ----------
function buildDashboard() {
  document.getElementById('dashboard').replaceChildren(...S.model.indicators.map((i) => el('div', {
    class: 'grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 border-b border-ink/10 py-3 last:border-b-0 sm:grid-cols-[minmax(120px,220px)_minmax(0,1fr)_96px]',
  },
    el('div', { class: 'min-w-0' },
      el('p', { class: 'truncate text-[14px]' }, i.name),
      el('p', { class: 'text-[12px] text-ink-3' }, tipped(i.id, i.name, `High score: ${i.highMeans}`, { cls: 'font-medium text-ink-2' }), ` · ${i.dimension === 'other' ? dimLabel(i) : cap(i.dimension)}`)),
    el('div', { class: 'relative order-3 col-span-2 h-5 sm:order-none sm:col-span-1', 'aria-hidden': 'true' },
      el('span', { class: 'absolute inset-x-0 top-[9px] h-0.5 rounded-[1px] bg-sheet-2' }),
      el('span', { class: 'absolute left-1/2 top-[-4px] bottom-[-4px] w-px bg-ink-3/50' }),
      el('span', { 'data-bar': i.id, class: 'absolute top-1 h-3 w-1/2 origin-left rounded-[3px] transition-[transform,background-color] duration-300 ease-out-soft' }),
      el('span', { 'data-pin': i.id, class: 'absolute top-px hidden h-[18px] w-0.5 rounded-[1px] bg-ink/60' })),
    el('div', { class: 'text-right tabular-nums' },
      el('p', { 'data-score': i.id, class: 'text-[17px] font-medium leading-tight' }),
      el('p', { 'data-delta': i.id, class: 'text-[12px]' })))));
}

// ---------- live ethical explanation ----------
function renderTradeoffLine(scores) {
  const base = S.model.meta.base;
  const sorted = S.model.indicators.map((i) => ({ i, s: scores[i.id] })).sort((a, b) => b.s - a.s);
  const hi = sorted[0];
  const lo = sorted[sorted.length - 1];
  const line = document.getElementById('tradeoff-line');
  const strong = (t) => el('strong', { class: 'font-medium' }, t);
  if (hi.s - base < 5 && base - lo.s < 5) {
    line.replaceChildren('No value moves far from its starting point, so this policy changes little for anyone. It neither protects nor harms much.');
  } else if (lo.s >= base) {
    line.replaceChildren('Nothing falls below its starting point. The policy does most for ', strong(hi.i.value.toLowerCase()), ` (${hi.i.name} ${hi.s}) and least for `, strong(lo.i.value.toLowerCase()), ` (${lo.i.name} ${lo.s}).`);
  } else if (hi.s <= base) {
    line.replaceChildren('Nothing rises above its starting point. The policy costs most in ', strong(lo.i.value.toLowerCase()), ` (${lo.i.name} ${lo.s}) and least in `, strong(hi.i.value.toLowerCase()), ` (${hi.i.name} ${hi.s}).`);
  } else {
    line.replaceChildren('This policy trades ', strong(lo.i.value.toLowerCase()), ` (${lo.i.name} ${lo.s}) for `, strong(hi.i.value.toLowerCase()), ` (${hi.i.name} ${hi.s}). It does most for the second and costs most in the first.`);
  }
}

function renderExplanation(fired) {
  document.getElementById('explain').replaceChildren(...S.model.variables.map((v) => {
    const o = v.options.find((x) => x.id === decisions[v.id]);
    return el('li', { class: 'grid gap-2 py-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)] sm:gap-6' },
      el('div', {},
        el('p', { class: 'text-[12px] text-ink-3' }, v.name),
        el('p', { class: 'text-[14px] font-medium' }, o.label)),
      el('div', { class: 'space-y-1 text-[14px]' },
        el('p', {}, el('span', { class: 'mr-2 font-medium text-gain-ink' }, 'Gains'), el('span', { class: 'text-ink-2' }, o.gains)),
        el('p', {}, el('span', { class: 'mr-2 font-medium text-loss-ink' }, 'Loses'), el('span', { class: 'text-ink-2' }, o.loses))));
  }));

  const stories = fired.filter((f) => f.kind === 'interaction');
  document.getElementById('explain-inter').classList.toggle('hidden', stories.length === 0);
  document.getElementById('explain-inter-list').replaceChildren(...stories.map((f) => el('li', {},
    el('span', { class: 'mr-2 font-medium text-ink' }, `${f.interaction} ${f.label.replace(/^I\d+: /, '')}.`), f.story)));
}

// ---------- render ----------
function render() {
  const { model } = S;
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

  renderTradeoffLine(scores);
  renderExplanation(fired);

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

// ---------- tensions ----------
function buildTradeoffs() {
  document.getElementById('tradeoff-list').replaceChildren(...TRADEOFFS.map((t) => el('article', { class: 'flex flex-col rounded-2xl border border-ink/10 bg-sheet p-6' },
    el('p', { class: 'text-[12px] text-ink-3' }, t.inds.map((i) => S.ind[i].name).join(' · ')),
    el('h3', { class: 'mt-2 font-serif text-[24px] leading-tight' }, t.title),
    el('p', { class: 'mt-3 text-[15px] text-ink-2' }, t.body),
    el('div', { class: 'mt-4 rounded-xl bg-sheet-2 px-4 py-3 text-[14px]' },
      el('p', { class: 'text-[12px] font-medium text-ink-2' }, `Lens: ${t.lens}`),
      el('p', { class: 'mt-1 text-ink-2' }, t.analysis)),
    el('div', { class: 'mt-auto pt-5' },
      el('a', { href: '#simulator', class: 'inline-flex h-10 w-full items-center justify-center rounded-lg border border-ink/15 px-3 text-[14px] transition-colors hover:bg-sheet-2 sm:h-9 sm:w-auto',
        onclick: () => applyPreset(t.preset) }, `See it: ${t.preset}`)))));
}

bootPage(document.getElementById('dashboard'), () => {
  decisions = Engine.defaultDecisions(S.model);
  buildControls();
  buildDashboard();
  buildEffectKeys();
  buildTradeoffs();
  render();
  revealLoaded();
});
