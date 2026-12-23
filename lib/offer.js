/* The offer. Every price, date and link on the page comes from this one file.
   Change a number or a link here and the page, the share text and the check all follow.
   Run `node scripts/check.cjs` after any change: it fails loudly if a Stripe link is missing or still a placeholder. */

const OFFER = {
  currency: 'US$',

  // lifetime, one payment, while the launch is on
  lifetime: { price: 350, link: 'https://buy.stripe.com/bJe4gA14o68c5Ybam69AA0g' },

  // lifetime, one payment, from the moment the launch ends
  after: { price: 1199, link: 'https://buy.stripe.com/fZubJ29AU2W0gCPbqa9AA0f' },

  // monthly, cancel any time. the same price before and after
  monthly: { price: 150, link: 'https://buy.stripe.com/bJecN63cweEIaereCm9AA0h' },

  // the launch ends at midnight in New York as 31 December 2026 ends
  ends: '2027-01-01T05:00:00Z',
  endsSays: '1 january',
  endsExact: '11:59pm new york time, 31 december',

  // the second button: an instagram DM, with the one word to send
  dm: 'https://ig.me/m/elxyee',
  dmWord: 'IN',
};

const STRIPE_LINK = /^https:\/\/buy\.stripe\.com\/[A-Za-z0-9]+$/;
const buyable = link => STRIPE_LINK.test(link || '');
const says = n => Number(n).toLocaleString('en-US');

/* What the page shows at a given moment. The server calls this on every request, so the page changes itself at the end
   date. A link that is not a real Stripe link never reaches a buy button: that button turns into the DM button instead. */
function getOffer(now = Date.now()) {
  const end = Date.parse(OFFER.ends);
  const launch = now < end;
  const life = launch ? OFFER.lifetime : OFFER.after;
  const side = plan => ({ price: plan.price, says: says(plan.price), buyable: buyable(plan.link), link: buyable(plan.link) ? plan.link : OFFER.dm });
  return {
    launch,
    currency: OFFER.currency,
    lifetime: side(life),
    monthly: side(OFFER.monthly),
    then: launch ? { price: OFFER.after.price, says: says(OFFER.after.price) } : null,
    endsSays: OFFER.endsSays,
    endsExact: OFFER.endsExact,
    ends: OFFER.ends,
    dm: OFFER.dm,
    dmWord: OFFER.dmWord,
    refreshAt: launch ? end : null,
  };
}

module.exports = { OFFER, getOffer, buyable, says };
