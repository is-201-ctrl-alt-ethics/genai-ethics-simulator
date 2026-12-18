// Fails (exit 1) if data/model.json drops below the brief's minimums or breaks the model's own rules.
// Run: node tools/check-model.js
'use strict';
const fs = require('fs');
const path = require('path');
const { generateBundle } = require('./build-data');

const root = path.join(__dirname, '..');
const model = JSON.parse(fs.readFileSync(path.join(root, 'data/model.json'), 'utf8'));
const refs = JSON.parse(fs.readFileSync(path.join(root, 'data/references.json'), 'utf8')).references;

const errors = [];
const fail = (msg) => errors.push(msg);
const refIds = new Set(refs.map((r) => r.id));
const indIds = new Set(model.indicators.map((i) => i.id));
const varIds = new Set(model.variables.map((v) => v.id));
const tiers = model.meta.tiers;
const site = JSON.parse(fs.readFileSync(path.join(root, 'data/site.json'), 'utf8'));
const conceptIds = new Set(['equity', 'governance', 'sustainability', 'ethics', 'privacy', 'ai']);
const text = (s) => typeof s === 'string' && s.trim().length > 0;

// A reference with a "links" list (a set of documents) must give each one a label and an https URL.
for (const r of refs) {
  if (r.links === undefined) continue;
  if (!Array.isArray(r.links) || r.links.length === 0) fail(`Reference "${r.id}": "links" must be a non-empty list`);
  else r.links.forEach((l, i) => {
    if (!text(l.label) || !/^https:\/\/\S+$/.test(l.url || '')) fail(`Reference "${r.id}" link ${i + 1}: needs a label and an https URL`);
  });
}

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
function checkConcepts(where, concepts) {
  if (!Array.isArray(concepts) || concepts.length === 0) fail(`${where}: needs course concepts`);
  else for (const c of concepts) if (!conceptIds.has(c)) fail(`${where}: unknown course concept "${c}"`);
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
    // Page 2 explains who gains and loses; Page 3 shows the rule's concepts and assumption.
    for (const f of ['gains', 'loses', 'assumption']) if (!text(o[f])) fail(`${where}: missing "${f}" text`);
    checkConcepts(where, o.concepts);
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
  if (!text(inter.assumption)) fail(`${inter.id}: missing "assumption" text`);
  checkConcepts(inter.id, inter.concepts);
  inter.cases.forEach((c, i) => {
    const where = `${inter.id} case ${i + 1}`;
    const keys = Object.keys(c.when).sort().join('+');
    if (keys !== key) fail(`${where}: conditions must use exactly the pair ${key}`);
    checkEffects(where, c.effects);
    if (!text(c.story)) fail(`${where}: missing "story" text`);
  });
}

// Every indicator names the value it stands for (used in the trade-off line on Page 2)
for (const i of model.indicators) if (!text(i.value)) fail(`Indicator ${i.id}: missing "value" text`);

// Site content the brief requires on Pages 1 and 4
if (!text(site.group)) fail('site.json: missing group name');
if (!Array.isArray(site.members) || site.members.length < 4 || site.members.length > 5) fail('site.json: needs 4 or 5 members');
for (const m of site.members || []) if (!m.contributions || m.contributions.length === 0) fail(`site.json: member ${m.surname} has no contributions`);
if (!site.aiUse || !site.aiUse.tools?.length || !site.aiUse.verification?.length) fail('site.json: AI-use declaration needs tools and verification');
for (const k of ['leftOut', 'simplifications', 'missingPerspectives', 'hypothetical']) {
  if (!site.limitations?.[k]?.length) fail(`site.json: limitations.${k} is empty`);
}

// Several variables per indicator
for (const [ind, vars] of Object.entries(touched)) {
  if (vars.size < 2) fail(`Indicator ${ind} is moved by ${vars.size} variable(s); needs several`);
}

// Keep file:// fallback bundle in sync with data/*.json
const bundlePath = path.join(root, 'data/bundle.js');
if (!fs.existsSync(bundlePath) || fs.readFileSync(bundlePath, 'utf8').replace(/\r\n/g, '\n') !== generateBundle(root)) {
  fail('data/bundle.js is out of sync with data/*.json; run "npm run build:data"');
}

if (errors.length) {
  console.error(`Model check failed (${errors.length}):\n- ` + errors.join('\n- '));
  process.exit(1);
}
console.log(`Model check passed: ${model.variables.length} variables, ${model.indicators.length} indicators, ` +
  `${model.interactions.length} interactions on distinct pairs, ${refs.length} references.`);
