// Fails (exit 1) if data/model.json drops below the brief's minimums or breaks the model's own rules.
// Run: node tools/check-model.js
'use strict';
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const model = JSON.parse(fs.readFileSync(path.join(root, 'data/model.json'), 'utf8'));
const refs = JSON.parse(fs.readFileSync(path.join(root, 'data/references.json'), 'utf8')).references;

const errors = [];
const fail = (msg) => errors.push(msg);
const refIds = new Set(refs.map((r) => r.id));
const indIds = new Set(model.indicators.map((i) => i.id));
const varIds = new Set(model.variables.map((v) => v.id));
const tiers = model.meta.tiers;

// Brief minimums (docs/requirements/final-req.md)
if (model.variables.length < 5) fail(`Need 5+ variables, found ${model.variables.length}`);
if (model.indicators.length < 5) fail(`Need 5+ indicators, found ${model.indicators.length}`);
if (model.interactions.length < 4) fail(`Need 4+ interactions, found ${model.interactions.length}`);
for (const dim of ['equity', 'governance', 'sustainability']) {
  if (!model.indicators.some((i) => i.dimension === dim)) fail(`No indicator covers required dimension "${dim}"`);
}

function checkEffects(where, effects) {
  for (const eff of effects) {
    if (!indIds.has(eff.indicator)) fail(`${where}: unknown indicator "${eff.indicator}"`);
    const tier = tiers[String(eff.tier)];
    if (!tier) fail(`${where}: unknown tier "${eff.tier}"`);
    else if (Math.abs(eff.points) > tier.maxPoints) {
      fail(`${where}: ${eff.points} points on ${eff.indicator} exceeds the Tier ${eff.tier} cap of ${tier.maxPoints}`);
    }
  }
}
function checkSources(where, sources, needed) {
  if (needed && sources.length === 0) fail(`${where}: has effects but no sources`);
  for (const s of sources) if (!refIds.has(s)) fail(`${where}: unknown source "${s}"`);
}

// Variables and options
const touched = {};
for (const ind of indIds) touched[ind] = new Set();
for (const v of model.variables) {
  if (v.options.length < 2) fail(`Variable "${v.id}" needs 2+ options`);
  if (!v.options.some((o) => o.id === v.default)) fail(`Variable "${v.id}": default "${v.default}" is not an option`);
  for (const o of v.options) {
    const where = `${v.id}.${o.id}`;
    if (!o.justification || !o.justification.trim()) fail(`${where}: missing justification`);
    checkEffects(where, o.effects);
    // Options with only Tier 3 effects may rest on reasoning alone; anything stronger needs a source.
    checkSources(where, o.sources, o.effects.some((eff) => eff.tier < 3));
    for (const eff of o.effects) touched[eff.indicator]?.add(v.id);
  }
}

// Interactions: each on a different pair, each justified
const pairs = new Set();
for (const inter of model.interactions) {
  const key = [...inter.pair].sort().join('+');
  if (inter.pair.length !== 2 || inter.pair[0] === inter.pair[1]) fail(`${inter.id}: needs two different variables`);
  for (const v of inter.pair) if (!varIds.has(v)) fail(`${inter.id}: unknown variable "${v}"`);
  if (pairs.has(key)) fail(`${inter.id}: pair ${key} is already used by another interaction`);
  pairs.add(key);
  if (!inter.justification || !inter.justification.trim()) fail(`${inter.id}: missing justification`);
  checkSources(inter.id, inter.sources, true);
  inter.cases.forEach((c, i) => {
    const where = `${inter.id} case ${i + 1}`;
    const keys = Object.keys(c.when).sort().join('+');
    if (keys !== key) fail(`${where}: conditions must use exactly the pair ${key}`);
    checkEffects(where, c.effects);
  });
}

// Several variables per indicator
for (const [ind, vars] of Object.entries(touched)) {
  if (vars.size < 2) fail(`Indicator ${ind} is moved by ${vars.size} variable(s); needs several`);
}

if (errors.length) {
  console.error(`Model check failed (${errors.length}):\n- ` + errors.join('\n- '));
  process.exit(1);
}
console.log(`Model check passed: ${model.variables.length} variables, ${model.indicators.length} indicators, ` +
  `${model.interactions.length} interactions on distinct pairs, ${refs.length} references.`);
