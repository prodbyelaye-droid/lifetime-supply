const fs = require('node:fs');
const path = require('node:path');
const {getOffer, CHECKOUT_599, PRICE_LINE} = require('../lib/offer');
const downloads = require('../js/desktop-downloads');
const {applyLaunch} = require('../lib/launch-offer');
const template = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf8');

function render(now, checkout699) {
  // Copy check 4 Nov (row 2, Elaye 18:56): the hero says "in one app" only once the desktop downloads are published.
  const gatedTemplate = applyLaunch(downloads.applyToTemplate(template), now)
    .replace('<span data-app-line>in one place</span>', downloads.enabled ? '<span data-app-line>in one app</span>' : '<span data-app-line>in one place</span>');
  // The assembly contains the verified, rendered live offer. Only run the
  // historical Oct 11 transition on templates that still contain its token.
  if (!gatedTemplate.includes(CHECKOUT_599)) return gatedTemplate;
  const offer = getOffer(now, checkout699);
  // Only the card omits the repeated current amount. Raised-price copy stays intact.
  const cardPriceLine = offer.priceLine.replace(/^\$\d+ USD until (.+) at (.+), then (.+)\. one payment\.$/, 'until $1, $2. then $3.');
  let html = gatedTemplate
    .replaceAll(CHECKOUT_599, offer.checkoutUrl)
    .replaceAll('"price": "599.00"', '"price": "' + offer.price + '.00"')
    .replaceAll('$599 <span class="currency">USD</span>', '$' + offer.price + ' <span class="currency">USD</span>')
    .replaceAll(PRICE_LINE, offer.priceLine)
    .replace(/(<p class="price-sub">)[^<]*(<\/p>)/, (_, open, close) => open + cardPriceLine + close)
    .replaceAll('yes. $599 USD until sunday 11 october 2026 at 8 pm AEDT, then $699 USD. the same Lifetime either way.', offer.priceFaq)
    .replace(/(data-checkout[^>]*>)get lifetime access/g, '$1' + offer.checkoutLabel);
  if (offer.refreshAt) html = html.replace('</head>', '<meta name="offer-refresh-at" content="' + new Date(offer.refreshAt).toISOString() + '" data-delay-ms="' + Math.max(0, offer.refreshAt - (now ?? Date.now())) + '"></head>');
  return html;
}

module.exports = function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).end();
  }
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  return res.status(200).send(req.method === 'HEAD' ? '' : render());
};
module.exports.render = render;
