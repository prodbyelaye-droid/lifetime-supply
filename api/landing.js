/* Serves "/" : index.html, filled in for this moment.
   The server's clock decides which offer shows, so the page changes itself when the launch ends (lib/offer.js holds
   every price, date and link). In index.html:
     {{name}}                       a value from the list below
     <!--launch--> … <!--/launch-->   kept only while the launch is on
     <!--after--> … <!--/after-->     kept only once it has ended */
const fs = require('node:fs');
const path = require('node:path');
const { getOffer } = require('../lib/offer');
const template = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf8');

function values(o) {
  const c = o.currency;
  return {
    // prices, as the page says them
    price: c + o.lifetime.says,
    price_bare: o.lifetime.says,
    price_number: String(o.lifetime.price),
    then: o.then ? o.then.says : '',
    monthly: c + o.monthly.says,
    monthly_bare: o.monthly.says,
    monthly_number: String(o.monthly.price),
    until: o.endsSays,
    ends_exact: o.endsExact,
    ends: o.ends,
    ends_day: o.ends.slice(0, 10),
    // the main button buys on Stripe. if its link is not a real Stripe link it becomes the DM button, never a dead one
    buy: o.lifetime.link,
    buy_says: o.lifetime.buyable ? 'get in for life · ' + c + o.lifetime.says : 'dm me "' + o.dmWord + '" to get in · ' + c + o.lifetime.says,
    buy_short: o.lifetime.buyable ? 'get in · ' + c + o.lifetime.says : 'dm me "' + o.dmWord + '"',
    buy_event: o.lifetime.buyable ? 'buy lifetime' : 'dm',
    buy_monthly: o.monthly.link,
    buy_monthly_says: o.monthly.buyable ? 'go monthly · ' + c + o.monthly.says + ' a month' : 'dm me "' + o.dmWord + '" for monthly',
    buy_monthly_event: o.monthly.buyable ? 'buy monthly' : 'dm',
    dm: o.dm,
    word: o.dmWord,
  };
}

function render(now = Date.now()) {
  const o = getOffer(now);
  const v = values(o);
  let html = template
    .replace(/<!--(launch|after)-->([\s\S]*?)<!--\/\1-->/g, (_, when, inside) => ((when === 'launch') === o.launch ? inside : ''))
    .replace(/\{\{(\w+)\}\}/g, (token, name) => (name in v ? v[name] : token));
  // an open tab reloads itself the moment the launch ends (js/supply.js reads this)
  if (o.refreshAt) html = html.replace('</head>', '<meta name="offer-refresh-at" content="' + new Date(o.refreshAt).toISOString() + '" data-delay-ms="' + Math.max(0, o.refreshAt - now) + '">\n</head>');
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
module.exports.values = values;
