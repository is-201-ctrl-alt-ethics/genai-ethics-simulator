// Pure model engine: (model, decisions) -> indicator scores and the rules that fired.
// No DOM access, so the same file runs in the browser and in Node (tests, CI).
(function (root) {
  'use strict';

  function defaultDecisions(model) {
    const decisions = {};
    for (const v of model.variables) decisions[v.id] = v.default;
    return decisions;
  }

  function matches(when, decisions) {
    return Object.keys(when).every((varId) => when[varId].includes(decisions[varId]));
  }

  function evaluate(model, decisions) {
    const { base, min, max } = model.meta;
    const raw = {};
    for (const ind of model.indicators) raw[ind.id] = base;
    const fired = [];

    for (const v of model.variables) {
      const opt = v.options.find((o) => o.id === decisions[v.id]);
      if (!opt) throw new Error(`Unknown option "${decisions[v.id]}" for variable "${v.id}"`);
      if (opt.effects.length === 0) continue;
      for (const eff of opt.effects) raw[eff.indicator] += eff.points;
      fired.push({ kind: 'main', id: `${v.id}.${opt.id}`, variable: v.id, option: opt.id,
        label: `${v.name}: ${opt.label}`, effects: opt.effects,
        justification: opt.justification, sources: opt.sources });
    }

    for (const inter of model.interactions) {
      inter.cases.forEach((c, i) => {
        if (!matches(c.when, decisions)) return;
        for (const eff of c.effects) raw[eff.indicator] += eff.points;
        fired.push({ kind: 'interaction', id: `${inter.id}.${i + 1}`, interaction: inter.id,
          label: `${inter.id}: ${inter.name}`, effects: c.effects, story: c.story,
          justification: inter.justification, sources: inter.sources });
      });
    }

    const scores = {};
    for (const id of Object.keys(raw)) scores[id] = Math.max(min, Math.min(max, raw[id]));
    return { scores, raw, fired };
  }

  const api = { evaluate, defaultDecisions };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Engine = api;
})(typeof window !== 'undefined' ? window : globalThis);
