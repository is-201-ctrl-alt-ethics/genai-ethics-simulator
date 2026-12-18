// How the model works: tier key, per-rule cards (decisions and interactions), model-wide limits.
// Everything is generated from data/model.json, the same file the simulator runs on.
'use strict';

// "How the weight was set" for one rule, from its effects and the tier caps.
function weightText(effects) {
  const tiers = S.model.meta.tiers;
  return effects.map((e) => {
    const t = tiers[e.tier];
    const pct = Math.round((Math.abs(e.points) / t.maxPoints) * 100);
    const how = e.tier === 3 ? 'an assumption, so it has the lowest cap' : e.tier === 1 ? 'backed by a study or legal text' : 'backed by guidance or precedent';
    return `${e.indicator} ${signed(e.points)}: Tier ${e.tier} (${how}); ${pct}% of the ±${t.maxPoints} cap`;
  });
}

function buildTiers() {
  document.getElementById('base').textContent = S.model.meta.base;
  document.getElementById('tiers').replaceChildren(...Object.entries(S.model.meta.tiers).map(([t, d]) => el('li', { class: 'grid grid-cols-[48px_1fr] gap-2' },
    el('span', { class: 'tracking-[1px] text-ink-2' }, tierDots(Number(t))),
    el('span', {}, el('span', { class: 'font-medium' }, `Tier ${t}`), ` ${d.label}, up to ±${d.maxPoints} points`))));
}

// One labelled row inside a rule card.
const field = (label, ...content) => el('div', { class: 'grid gap-0.5 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-4' },
  el('dt', { class: 'text-[12px] text-ink-3 sm:pt-0.5' }, label),
  el('dd', { class: 'text-[14px] text-ink-2' }, ...content));

function ruleCard({ title, effects, evidence, sources, concepts, assumption, when }) {
  return el('article', { class: 'rounded-2xl border border-ink/10 bg-sheet p-5' },
    el('div', { class: 'flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-ink/10 pb-3' },
      el('h4', { class: 'text-[15px] font-medium' }, title),
      el('div', { class: 'text-[13px]' }, effects.length ? effectText(effects) : el('span', { class: 'text-ink-3' }, 'No effect'))),
    el('dl', { class: 'mt-3 space-y-3' },
      when ? field('What it does', when) : '',
      field('Evidence or reasoning', evidence, sources.length ? el('span', { class: 'text-ink-3' }, ' (', sourceLinks(sources), ')') : ''),
      field('How the weight was set', effects.length
        ? el('ul', { class: 'space-y-0.5' }, weightText(effects).map((w) => el('li', {}, w)))
        : 'No points: this is the baseline.'),
      field('Course concepts', conceptChips(concepts)),
      field('Assumption', assumption)));
}

function buildRules() {
  const { model } = S;
  document.getElementById('rule-list').replaceChildren(...model.variables.map((v, n) => el('div', {},
    el('div', { class: 'mb-3 flex flex-wrap items-baseline gap-x-3' },
      el('h3', { class: 'font-serif text-[22px]' }, v.name),
      el('p', { class: 'text-[13px] text-ink-3' }, v.description)),
    el('div', { class: 'grid gap-4' }, v.options.map((o) => ruleCard({
      title: o.label, effects: o.effects, evidence: o.justification, sources: o.sources, concepts: o.concepts, assumption: o.assumption,
      when: `If ${v.name.toLowerCase()} is "${o.label}"${o.effects.length ? ', these indicators change' : ', nothing changes'}`,
    }))))));
}

function buildInteractions() {
  const { model } = S;
  const vById = Object.fromEntries(model.variables.map((v) => [v.id, v]));
  const optLabel = (vid, oid) => vById[vid].options.find((o) => o.id === oid).label;
  document.getElementById('inter-list').replaceChildren(...model.interactions.map((inter) => {
    const pairNames = inter.pair.map((p) => vById[p].name).join(' × ');
    return el('div', { class: 'rounded-2xl border border-ink/10 bg-sheet p-5' },
      el('div', { class: 'flex flex-wrap items-baseline gap-x-3 border-b border-ink/10 pb-3' },
        el('span', { class: 'rounded-md bg-maroon-tint px-1.5 py-0.5 text-[12px] font-medium text-maroon' }, inter.id),
        el('h3', { class: 'text-[16px] font-medium' }, inter.name),
        el('span', { class: 'text-[13px] text-ink-3' }, pairNames)),
      el('div', { class: 'mt-3 space-y-3' }, inter.cases.map((c) => el('div', { class: 'grid gap-1 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-6' },
        el('div', { class: 'text-[14px]' },
          el('p', { class: 'text-[12px] text-ink-3' }, 'When'),
          el('p', {}, Object.entries(c.when).map(([vid, opts]) => `${vById[vid].name}: ${opts.map((o) => optLabel(vid, o)).join(' or ')}`).join(' and ')),
          el('p', { class: 'mt-1 text-ink-2' }, c.story)),
        el('div', { class: 'text-[13px] sm:text-right' }, effectText(c.effects))))),
      el('dl', { class: 'mt-4 space-y-3 border-t border-ink/10 pt-4' },
        field('Evidence or reasoning', inter.justification, el('span', { class: 'text-ink-3' }, ' (', sourceLinks(inter.sources), ')')),
        field('How the weight was set', el('ul', { class: 'space-y-0.5' }, inter.cases.flatMap((c) => weightText(c.effects)).map((w) => el('li', {}, w)))),
        field('Course concepts', conceptChips(inter.concepts)),
        field('Assumption', inter.assumption)));
  }));
}

function buildLimits() {
  const L = S.site.limitations;
  const groups = [
    ['What the model leaves out', L.leftOut],
    ['What it simplifies', L.simplifications],
    ['Whose perspectives it may miss', L.missingPerspectives],
    ['Which values are hypothetical', L.hypothetical],
  ];
  document.getElementById('limit-list').replaceChildren(...groups.map(([title, items]) => el('div', { class: 'rounded-2xl border border-ink/10 bg-sheet p-6' },
    el('h3', { class: 'font-serif text-[20px]' }, title),
    el('ul', { class: 'mt-3 space-y-2.5 text-[14px] text-ink-2' }, items.map((t) => el('li', { class: 'grid grid-cols-[10px_1fr] gap-2' },
      el('span', { class: 'mt-[9px] size-1 rounded-full bg-ink-3', 'aria-hidden': 'true' }), el('span', {}, t)))))));
}

(async function main() {
  if (!(await loadData(document.getElementById('rules')))) return;
  buildTiers();
  buildEffectKeys();
  buildRules();
  buildInteractions();
  buildLimits();
  revealLoaded();
})();
