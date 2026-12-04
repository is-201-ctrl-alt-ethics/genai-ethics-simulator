// Run: node --test tests/
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const Engine = require('../js/engine.js');
const model = require('../data/model.json');

// The four sample runs from docs/model/model-design-draft.md Section 6 (values after the tier-cap fix).
const SCENARIOS = {
  'A. Cautious ban': {
    d: { usage: 'ban', detect: 'sole', tools: 'byo', assess: 'unchanged', data: 'default', literacy: 'none', admin: 'none', gov: 'admin', model: 'largest' },
    s: { EQ: 40, FA: 23, AC: 25, SU: 45, PR: 20, LE: 50, AV: 37, FW: 45 },
  },
  'B. Open adoption': {
    d: { usage: 'full', detect: 'flag', tools: 'byo', assess: 'unchanged', data: 'default', literacy: 'optional', admin: 'high', gov: 'admin', model: 'largest' },
    s: { EQ: 15, FA: 45, AC: 13, SU: 22, PR: 10, LE: 36, AV: 35, FW: 52 },
  },
  'C. Guided integration': {
    d: { usage: 'full', detect: 'flag', tools: 'tutor', assess: 'partly', data: 'nopii', literacy: 'mandatory', admin: 'low', gov: 'rep', model: 'right' },
    s: { EQ: 70, FA: 55, AC: 65, SU: 52, PR: 63, LE: 61, AV: 63, FW: 25 },
  },
  'D. Middle path': {
    d: { usage: 'disclose', detect: 'none', tools: 'licensed', assess: 'partly', data: 'pia', literacy: 'optional', admin: 'low', gov: 'consult', model: 'right' },
    s: { EQ: 57, FA: 63, AC: 71, SU: 55, PR: 68, LE: 55, AV: 53, FW: 50 },
  },
};

for (const [name, { d, s }] of Object.entries(SCENARIOS)) {
  test(`scenario ${name}`, () => {
    assert.deepEqual(Engine.evaluate(model, d).scores, s);
  });
}

test('no scenario wins on every indicator (real trade-offs)', () => {
  const runs = Object.values(SCENARIOS).map(({ d }) => Engine.evaluate(model, d).scores);
  for (const a of runs) {
    const dominatesAll = runs.every((b) => b === a || model.indicators.every((i) => a[i.id] >= b[i.id]));
    assert.equal(dominatesAll, false);
  }
});

test('interactions fire only when both conditions hold', () => {
  const d = Engine.defaultDecisions(model);
  const ids = (dec) => Engine.evaluate(model, dec).fired.filter((f) => f.kind === 'interaction').map((f) => f.id);
  assert.ok(!ids({ ...d, usage: 'disclose', tools: 'byo' }).includes('I2.1'));
  assert.ok(ids({ ...d, usage: 'full', tools: 'byo' }).includes('I2.1'));
});

test('scores are clamped to 0-100', () => {
  const r = Engine.evaluate(model, SCENARIOS['B. Open adoption'].d);
  for (const v of Object.values(r.scores)) assert.ok(v >= 0 && v <= 100);
});

test('unknown option throws', () => {
  assert.throws(() => Engine.evaluate(model, { ...Engine.defaultDecisions(model), usage: 'nope' }));
});

test('fired interactions carry the story for their case', () => {
  const { fired } = Engine.evaluate(model, { ...Engine.defaultDecisions(model), usage: 'full', tools: 'byo' });
  const i2 = fired.find((f) => f.interaction === 'I2');
  assert.ok(i2 && typeof i2.story === 'string' && i2.story.length > 0);
});
