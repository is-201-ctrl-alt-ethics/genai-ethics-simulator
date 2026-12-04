// UI: builds the controls, dashboard, fired-rules list, rules tables and references from data/*.json.
'use strict';

const PRESETS = {
  'Cautious ban': { usage: 'ban', detect: 'sole', tools: 'byo', assess: 'unchanged', data: 'default', literacy: 'none', admin: 'none', gov: 'admin', model: 'largest' },
  'Open adoption': { usage: 'full', detect: 'flag', tools: 'byo', assess: 'unchanged', data: 'default', literacy: 'optional', admin: 'high', gov: 'admin', model: 'largest' },
  'Guided integration': { usage: 'full', detect: 'flag', tools: 'tutor', assess: 'partly', data: 'nopii', literacy: 'mandatory', admin: 'low', gov: 'rep', model: 'right' },
  'Middle path': { usage: 'disclose', detect: 'none', tools: 'licensed', assess: 'partly', data: 'pia', literacy: 'optional', admin: 'low', gov: 'consult', model: 'right' },
};

const el = (tag, attrs = {}, ...children) => {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') node.className = v;
    else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  }
  for (const c of children.flat(Infinity)) node.append(c instanceof Node ? c : document.createTextNode(String(c)));
  return node;
};
const signed = (n) => (n > 0 ? `+${n}` : `${n}`.replace('-', '−'));

let model, refs, refIndex, decisions;

function effectChips(effects) {
  return effects.map((e) => el('span', { class: `chip ${e.points > 0 ? 'up' : 'down'} tier${e.tier}`,
    title: `Tier ${e.tier}: ${model.meta.tiers[e.tier].label}` }, `${e.indicator} ${signed(e.points)}`));
}
function sourceLinks(ids) {
  return ids.map((id, i) => [i ? ', ' : '', el('a', { href: `#ref-${id}` }, refIndex[id].short)]);
}

function buildControls() {
  const form = document.getElementById('controls');
  for (const v of model.variables) {
    const select = el('select', { id: `var-${v.id}`, onchange: (ev) => { decisions[v.id] = ev.target.value; render(); } },
      v.options.map((o) => el('option', { value: o.id }, o.label)));
    form.append(el('div', { class: 'control' },
      el('label', { for: `var-${v.id}` }, v.name), el('p', { class: 'hint' }, v.description), select));
  }
  const presets = document.getElementById('presets');
  presets.append(el('span', { class: 'muted' }, 'Try a scenario: '));
  for (const [name, d] of Object.entries(PRESETS)) {
    presets.append(el('button', { type: 'button', onclick: () => { decisions = { ...d }; render(); } }, name));
  }
  presets.append(el('button', { type: 'button', class: 'secondary',
    onclick: () => { decisions = Engine.defaultDecisions(model); render(); } }, 'Reset'));
}

function render() {
  for (const v of model.variables) document.getElementById(`var-${v.id}`).value = decisions[v.id];
  const { scores, fired } = Engine.evaluate(model, decisions);

  const dash = document.getElementById('dashboard');
  dash.replaceChildren(...model.indicators.map((ind) => {
    const s = scores[ind.id];
    const delta = s - model.meta.base;
    return el('div', { class: 'indicator', title: ind.highMeans },
      el('div', { class: 'ind-head' }, el('span', {}, `${ind.name} (${ind.id})`),
        el('span', { class: 'score' }, `${s}`, el('span', { class: `delta ${delta >= 0 ? 'up' : 'down'}` }, ` ${signed(delta)}`))),
      el('div', { class: 'bar', role: 'meter', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(s), 'aria-label': ind.name },
        el('div', { class: `fill ${s < 35 ? 'low' : s < 65 ? 'mid' : 'high'}`, style: `width:${s}%` }),
        el('div', { class: 'base-mark', style: `left:${model.meta.base}%` })),
      el('div', { class: 'dim' }, ind.dimension === 'other' ? 'Other dimension' : `Dimension: ${ind.dimension}`));
  }));

  document.getElementById('fired').replaceChildren(...fired.map((f) => el('li', { class: f.kind },
    el('div', { class: 'fired-head' }, el('strong', {}, f.label), ' ', effectChips(f.effects)),
    el('p', {}, f.justification),
    f.sources.length ? el('p', { class: 'sources' }, 'Sources: ', sourceLinks(f.sources)) : '')));
}

function buildModelSection() {
  document.getElementById('base').textContent = model.meta.base;
  document.getElementById('tiers').replaceChildren(...Object.entries(model.meta.tiers).map(([t, d]) =>
    el('li', {}, el('span', { class: `chip tier${t}` }, `Tier ${t}`), ` ${d.label}: up to ±${d.maxPoints} points`)));

  const head = el('tr', {}, el('th', {}, 'Decision'), el('th', {}, 'Option'),
    model.indicators.map((i) => el('th', { title: i.name }, i.id)), el('th', {}, 'Why'));
  const rows = [];
  for (const v of model.variables) {
    v.options.forEach((o, idx) => {
      const byInd = Object.fromEntries(o.effects.map((e) => [e.indicator, e]));
      rows.push(el('tr', {},
        idx === 0 ? el('th', { rowspan: String(v.options.length), scope: 'rowgroup' }, v.name) : '',
        el('td', {}, o.label),
        model.indicators.map((i) => el('td', { class: 'num' }, byInd[i.id] ? effectChips([byInd[i.id]]) : '')),
        el('td', { class: 'why' }, o.justification, o.sources.length ? [' (', sourceLinks(o.sources), ')'] : '')));
    });
  }
  document.getElementById('rules-table').replaceChildren(el('thead', {}, head), el('tbody', {}, rows));

  const vName = Object.fromEntries(model.variables.map((v) => [v.id, v]));
  const optLabel = (vid, oid) => vName[vid].options.find((o) => o.id === oid).label;
  const ihead = el('tr', {}, el('th', {}, '#'), el('th', {}, 'Pair'), el('th', {}, 'When'), el('th', {}, 'Effect'), el('th', {}, 'Why'));
  const irows = model.interactions.map((inter) => el('tr', {},
    el('td', {}, inter.id),
    el('td', {}, inter.pair.map((p) => vName[p].name).join(' × ')),
    el('td', {}, inter.cases.map((c) => el('div', {}, Object.entries(c.when).map(([vid, opts]) =>
      `${vName[vid].name}: ${opts.map((o) => optLabel(vid, o)).join(' or ')}`).join(' + ')))),
    el('td', { class: 'num' }, inter.cases.map((c) => el('div', {}, effectChips(c.effects)))),
    el('td', { class: 'why' }, inter.justification, ' (', sourceLinks(inter.sources), ')')));
  document.getElementById('inter-table').replaceChildren(el('thead', {}, ihead), el('tbody', {}, irows));
}

function buildReferences() {
  const groups = {};
  for (const r of refs) (groups[r.contributor] ||= []).push(r);
  document.getElementById('refs').replaceChildren(...Object.entries(groups).map(([who, list]) => el('div', { class: 'ref-group' },
    el('h3', {}, who),
    el('ul', {}, list.map((r) => el('li', { id: `ref-${r.id}` }, r.citation, ' ',
      r.url ? el('a', { href: r.url, rel: 'noopener' }, r.url) : '',
      el('div', { class: 'backs' }, `Backs: ${r.backs}`)))))));
}

async function main() {
  try {
    [model, { references: refs }] = await Promise.all(['data/model.json', 'data/references.json']
      .map((u) => fetch(u).then((r) => { if (!r.ok) throw new Error(`${u}: HTTP ${r.status}`); return r.json(); })));
  } catch (err) {
    document.getElementById('simulator').append(el('p', { class: 'error' },
      `Could not load the model (${err.message}). If you opened this file directly, run a local server instead, e.g. "npx serve" or "python -m http.server".`));
    return;
  }
  refIndex = Object.fromEntries(refs.map((r) => [r.id, r]));
  decisions = Engine.defaultDecisions(model);
  buildControls();
  buildModelSection();
  buildReferences();
  render();
}

main();
