// Generates data/bundle.js from data/model.json, data/references.json, and data/site.json
// so all four pages work when opened directly from disk (file://) without a local web server.
// Run: npm run build:data
'use strict';
const fs = require('fs');
const path = require('path');

function generateBundle(root) {
  const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8'));
  const payload = {
    model: readJson('data/model.json'),
    refData: readJson('data/references.json'),
    site: readJson('data/site.json'),
  };
  const json = JSON.stringify(payload).replace(/<\//g, '<\\/');
  return [
    '// Generated from data/model.json, data/references.json, and data/site.json by tools/build-data.js.',
    '// Used only as a file:// fallback when pages are opened directly from disk. Do not edit by hand.',
    `window.__SITE_DATA__ = ${json};`,
    '',
  ].join('\n');
}

if (require.main === module) {
  const root = path.join(__dirname, '..');
  const outPath = path.join(root, 'data', 'bundle.js');
  const content = generateBundle(root);
  fs.writeFileSync(outPath, content, 'utf8');
  console.log(`Wrote data/bundle.js (${(Buffer.byteLength(content, 'utf8') / 1024).toFixed(1)} KB)`);
}

module.exports = { generateBundle };
