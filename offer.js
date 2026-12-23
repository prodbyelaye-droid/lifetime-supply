// every price, date and link on the page comes from this file.
// change it here and the whole page follows, buttons and words.

module.exports = {
  // the lifetime, one payment, until the end date below
  lifetime: 350,
  lifetimeLink: 'https://buy.stripe.com/bJe4gA14o68c5Ybam69AA0g',
  redLine: 'final launch. no discounts in 2027.',

  // midnight in new york as 31 december ends. in sydney that is 4pm on 1 january.
  ends: '2027-01-01T05:00:00Z',

  // the lifetime from that moment on. the page swaps to this by itself.
  lifetimeAfter: 1199,
  lifetimeAfterLink: 'https://buy.stripe.com/fZubJ29AU2W0gCPbqa9AA0f',
  redLineAfter: 'no discounts in 2027.',

  // the monthly, same price before and after
  monthly: 150,
  monthlyLink: 'https://buy.stripe.com/bJecN63cweEIaereCm9AA0h',

  // the second button. people send the word in.
  dmLink: 'https://ig.me/m/elxyee',
  dmWord: 'IN',

  email: 'hi@elaye.store',
};
