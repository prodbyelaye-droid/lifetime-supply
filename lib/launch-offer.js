// The launch price, in one place (24 Dec 2026). index.html is written for the sale; when it ends the server serves
// the full price by itself: no push, no person. Midnight new york going into friday 1 january = 4pm friday 1 january sydney.
const ENDS = Date.parse('2027-01-01T05:00:00Z');
const SALE = {price: 350, link: 'https://buy.stripe.com/bJe4gA14o68c5Ybam69AA0g'};
const FULL = {price: 1199, link: 'https://buy.stripe.com/fZubJ29AU2W0gCPbqa9AA0f'};
const MONTHLY = {price: 150, link: 'https://buy.stripe.com/bJecN63cweEIaereCm9AA0h'};

function applyLaunch(html, now = Date.now()) {
  if (now < ENDS) return html; // the page as written
  return html
    .replace(/<!--sale:start-->[\s\S]*?<!--sale:end-->/g, '')
    .replace(/<!--after:([\s\S]*?):after-->/g, '$1')
    .replace(/<meta name="launch-ends"[^>]*>/, '')
    .replace(/(data-once[^>]*>)\$350</g, (_, open) => open + '$1,199<')
    .replaceAll('"price": "350.00"', '"price": "1199.00"')
    .replaceAll(SALE.link, FULL.link);
}
module.exports = {applyLaunch, ENDS, SALE, FULL, MONTHLY};
