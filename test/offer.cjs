const assert = require('node:assert/strict');
const path = require('node:path');
process.chdir(path.join(__dirname, '..'));
const {getOffer, PRICE_CHANGE, CHECKOUT_599} = require('../lib/offer');
const {render} = require('../api/landing');

assert.equal(new Date(PRICE_CHANGE).toISOString(), '2026-10-11T09:00:00.000Z');
assert.equal(getOffer(PRICE_CHANGE - 1).price, 599);
assert.equal(getOffer(PRICE_CHANGE).price, 699);
assert.equal(getOffer(PRICE_CHANGE - 1).refreshAt, PRICE_CHANGE);
assert.equal(getOffer(PRICE_CHANGE, CHECKOUT_599).checkoutUrl, 'https://instagram.com/elxyee');
assert.equal(getOffer(PRICE_CHANGE, 'https://example.com').checkoutUrl, 'https://instagram.com/elxyee');
assert.equal(getOffer(PRICE_CHANGE, 'javascript:alert(1)').checkoutUrl, 'https://instagram.com/elxyee');
const next = 'https://buy.stripe.com/Verified699TestLink'; // fixture, never served
assert.equal(getOffer(PRICE_CHANGE, next).checkoutUrl, next);
// The assembly embeds the verified current live offer. Legacy schedule helpers
// above remain tested, but cannot replace the assembled template's live links.
const fs = require('node:fs');
const template = fs.readFileSync('index.html', 'utf8');
const liveCheckout = 'https://buy.stripe.com/bJe4gA14o68c5Ybam69AA0g';
const {ENDS} = require('../lib/launch-offer');
for (const now of [PRICE_CHANGE - 1, PRICE_CHANGE, ENDS - 1]) {
  const html = render(now, next);
  assert.equal(html, template, 'snapshot must survive historical transition logic');
  const schema = JSON.parse(html.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)[1]);
  assert.equal(schema.offers.priceCurrency, 'USD');
  assert.equal(Number(schema.offers.price), 350);
  assert.equal(schema.offers.url, liveCheckout);
  const checkouts = [...html.matchAll(/href="([^"]+)" data-checkout/g)].map(x => x[1]);
  assert.equal(checkouts.length, 3); // the everything screen, the price band, the close (24 Dec)
  assert(checkouts.every(url => url === liveCheckout));
  assert(html.includes('<div class="l8-price" data-price=""><span class="l8-price__n" data-once>$350</span><span class="l8-price__u">usd</span></div>'), 'redesign 1112: the price band');
  // the sale ended 4pm Mon 7 Dec Sydney: its end line and its full-price line are off the hero and the price band (15 Dec)
  assert.equal(html.split("until 4pm monday 7 december, sydney time. in the us that's monday 12am est (sunday night).").length - 1, 0, 'sale end line: off the hero and price band');
  assert.equal(html.split("full price today is $999. it goes to $1,199 after the sale. no discounts or sales again after this one.").length - 1, 0, 'full price line: off the hero and price band');
  assert(!html.includes('it goes up again next week.'));
  assert(html.includes('https://instagram.com/elxyee'));
  assert(!html.includes('$599'));
  assert(!html.includes('offer-refresh-at'));
}
const handler = require('../api/landing');
for (const method of ['GET', 'HEAD', 'POST']) {
  const result = {headers:{}};
  const res = {setHeader(k,v){result.headers[k]=v;},status(n){result.status=n;return this;},send(body){result.body=body;},end(){result.ended=true;}};
  handler({method},res);
  assert.equal(result.status, method==='POST'?405:200);
  if(method==='GET'&&Date.now()<ENDS)assert.equal(result.body,template);
  if(method==='HEAD')assert.equal(result.body,'');
  if(method==='POST')assert.equal(result.headers.Allow,'GET, HEAD');
}
console.log('Legacy helper boundaries, assembled live offer, schema, three checkout CTAs and HTTP methods: passed.');
