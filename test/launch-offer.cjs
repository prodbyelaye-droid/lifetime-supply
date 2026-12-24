/* 24 Dec 2026 · the launch price ends by itself on the server, and nothing of it stays on the page after. */
const assert = require('node:assert/strict');
const path = require('node:path');
process.chdir(path.join(__dirname, '..'));
const {render} = require('../api/landing');
const {ENDS, SALE, FULL, MONTHLY} = require('../lib/launch-offer');
const count = (h, x) => h.split(x).length - 1;
assert.equal(new Date(ENDS).toISOString(), '2027-01-01T05:00:00.000Z', 'midnight new york, 4pm fri 1 jan sydney');
const on = render(ENDS - 1), off = render(ENDS), words = (h) => h.replace(/<!--[\s\S]*?-->/g, '');
assert.equal(count(on, SALE.link), 4, 'three buttons and the schema'); assert.equal(count(on, FULL.link), 0);
assert.equal(count(words(on), 'this is the final, final launch.'), 3); assert.equal(count(words(on), 'has the price gone up?'), 0); assert.equal(count(words(on), 'class="cut"'), 3, 'the slash: first screen, everything screen, price band'); assert.equal(count(on, '1,199'), 0);
assert.equal(count(off, SALE.link), 0); assert.equal(count(off, FULL.link), 4);
for (const gone of ['350', '1,199', 'class="cut"', 'until 1 january', 'final, final', 'how long is it', '<!--sale', '<!--after', 'launch-ends']) assert.equal(count(off, gone), 0, 'after the end: no ' + gone);
assert.equal(count(off, 'data-once>$1,200<'), 3); assert.equal(count(off, 'has the price gone up?'), 1);
for (const h of [on, off]) { assert.equal(count(h, MONTHLY.link), 2); JSON.parse(h.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)[1]); }
const go = [...on.matchAll(/data-ev-go="([^"]+)"/g)].map((m) => m[1]), demo = require('node:fs').readFileSync('js/l4-live-2211.js', 'utf8');
assert.equal(new Set(go).size, 20, 'twenty parts, each opens its own page of the window'); assert(demo.includes("addEventListener('ltw:go'"));
console.log('Launch offer: $350 until ' + new Date(ENDS).toISOString() + ', then $1,200 with no sale words and no slash left: passed.');
