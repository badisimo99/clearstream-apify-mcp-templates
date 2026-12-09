'use strict';
const assert = require('node:assert/strict');
const { ClearstreamData, ClearstreamApifyApi } = require('../dist/index.js');

new ClearstreamApifyApi();
const node = new ClearstreamData();
assert.ok(
  node.description.description.includes('$0.09–$4.90/1k'),
  `Expected live pricing range in description, got: ${node.description.description}`,
);
const opts = node.description.properties[0].options;
assert.equal(opts.length, 20, 'Expected exactly 20 Clearstream actors');

const stalePriceRe = /\$(0\.07|0\.15|0\.19|0\.20|0\.25|0\.29|0\.30|0\.35|0\.39|0\.49)\b/;
for (const opt of opts) {
  assert.equal(opt.name.includes('(+'), false, `Nested parens in option: ${opt.name}`);
  assert.equal(stalePriceRe.test(opt.name), false, `Stale legacy price in option: ${opt.name}`);
}

console.log('PASS: 20 Clearstream actors + live $0.09-$4.90/1k pricing verified in n8n node');
