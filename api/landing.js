// serves the page. reads index.html, fills in the offer from offer.js, and swaps the price at the end date.
// the clock is the server's, so a phone with the wrong time still sees the right price.
const fs = require('node:fs');
const path = require('node:path');
const offer = require('../offer');

const template = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf8');
const MONTHS = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const money = n => n.toLocaleString('en-US');
const at = (ms, zone, options) => new Intl.DateTimeFormat('en-GB', {timeZone: zone, ...options}).format(ms).toLowerCase();
const day = (ms, zone) => at(ms, zone, {day: 'numeric', month: 'long'});

// "midnight in new york as 31 december ends", or "3pm in new york on 4 january" if he picks another hour
function moment(ms, place, zone) {
  const time = at(ms, zone, {hour: 'numeric', minute: '2-digit', hour12: true}).replace(':00', '').replace(/\s/g, '');
  const midnight = at(ms, zone, {hour: '2-digit', minute: '2-digit', hourCycle: 'h23'}) === '00:00';
  return midnight ? `midnight in ${place} as ${day(ms - 1, zone)} ends` : `${time} in ${place} on ${day(ms, zone)}`;
}

function words(now, o) {
  const ends = Date.parse(o.ends);
  const before = now < ends;
  const price = before ? o.lifetime : o.lifetimeAfter;
  const months = Math.floor(price / o.monthly) + 1;
  return {
    before,
    price: money(price),
    price_plain: String(price),
    price_wide: (.979 + .486 * String(price).length + (price > 999 ? .218 : 0)).toFixed(3), // how wide "us$350" is, in letters
    price_after: money(o.lifetimeAfter),
    monthly: money(o.monthly),
    monthly_plain: String(o.monthly),
    month_it_passes: MONTHS[months - 1] || String(months),
    end_day: day(ends, 'America/New_York'),
    end_year: at(ends, 'America/New_York', {year: 'numeric'}),
    end_moment: moment(ends, 'new york', 'America/New_York'),
    end_sydney: moment(ends, 'sydney', 'Australia/Sydney'),
    ends_iso: new Date(ends).toISOString(),
    red_line: (before ? o.redLine : o.redLineAfter).replace(/\. (?=\S)/g, '. <br>'),
    link_lifetime: before ? o.lifetimeLink : o.lifetimeAfterLink,
    link_monthly: o.monthlyLink,
    link_dm: o.dmLink,
    dm_word: o.dmWord,
    email: o.email,
    stamp_width: String(Math.min(520, 74 * ('us$' + money(price)).length + 40)),
    ms_left: String(before ? ends - now : 0),
  };
}

function render(now = Date.now(), o = offer, html = template) {
  const w = words(now, o);
  const gone = w.before ? 'after' : 'before';
  return html
    .replace(new RegExp(`<!--${gone}-->[\\s\\S]*?<!--/${gone}-->`, 'g'), '')
    .replace(/<!--\/?(?:before|after)-->/g, '')
    .replace(/\{\{(\w+)\}\}/g, (_, key) => {
      if (typeof w[key] !== 'string') throw new Error(`index.html asks for {{${key}}}, which offer.js and api/landing.js do not know`);
      return w[key];
    });
}

module.exports = function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).end();
  }
  const now = Date.now();
  // kept at the edge for up to a minute, never past the moment the price changes
  const left = Math.floor((Date.parse(offer.ends) - now) / 1000);
  const keep = left > 0 ? Math.min(60, left) : 60;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', `public, max-age=0, s-maxage=${keep}, must-revalidate`);
  return res.status(200).send(req.method === 'HEAD' ? '' : render(now));
};
module.exports.render = render;
module.exports.words = words;
