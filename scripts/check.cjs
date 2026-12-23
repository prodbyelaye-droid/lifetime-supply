#!/usr/bin/env node
/* The one check for the sales page. Run it after any change:   node scripts/check.cjs
   It checks: the Stripe links are real (it fails loudly while one is still a placeholder), the prices and the date,
   the switch at the end date, every link and file on the page, the words, and then in a real browser at five widths on
   light and dark devices: no sideways scroll, the same look on both, the first screen, the page length and its weight.
   It never opens a Stripe link. The browser part needs playwright (npm i -D playwright). */
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const root = path.join(__dirname, '..');
process.chdir(root);
const { OFFER, getOffer, buyable } = require('../lib/offer');
const { render } = require('../api/landing');

const fails = [];
const notes = [];
const ok = (cond, msg) => { if (!cond) fails.push(msg); return cond; };
const end = Date.parse(OFFER.ends);
const text = html => html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();

/* 1. the offer file */
for (const plan of ['lifetime', 'after', 'monthly']) {
  const link = OFFER[plan].link;
  ok(buyable(link), `lib/offer.js: the ${plan} link is not a Stripe link yet ("${link}"). Put the real link in. Until then that button sends people to the DM instead of the checkout.`);
}
ok(new Set(['lifetime', 'after', 'monthly'].map(p => OFFER[p].link)).size === 3, 'lib/offer.js: two plans share the same link.');
ok(OFFER.lifetime.price === 350 && OFFER.after.price === 1199 && OFFER.monthly.price === 150, 'lib/offer.js: the prices are not 350 / 1,199 / 150.');
ok(OFFER.ends === '2027-01-01T05:00:00Z', 'lib/offer.js: the end date is not midnight New York as 31 December 2026 ends.');

/* 2. the page before and after the end date */
const launch = render(end - 1), after = render(end);
for (const [name, html] of [['launch', launch], ['after', after]]) {
  ok(!/\{\{\w+\}\}/.test(html), `${name}: a {{value}} was left unfilled.`);
  ok(!/<!--\/?(launch|after)-->/.test(html), `${name}: a launch/after marker was left in.`);
  ok(!/<(s|del|strike)\b|line-through/i.test(html), `${name}: there is a strike-through.`);
  ok(!/\bwas (US)?\$?1,?199|save (US)?\$|spots? left|countdown/i.test(text(html)), `${name}: "was", "save", "spots left" or a countdown is on the page.`);
  ok(html.includes(`href="${OFFER.monthly.link}"`) && text(html).includes('US$150'), `${name}: the monthly plan (US$150 and its link) is missing.`);
  ok(html.includes('href="' + OFFER.dm + '"'), `${name}: the DM button is missing.`);
}
ok(launch.includes(`href="${OFFER.lifetime.link}"`) && !launch.includes(OFFER.after.link), 'launch: the main button does not go to the US$350 link.');
ok(text(launch).includes('US$350') && text(launch).includes('350 until 1 january. then 1,199.'), 'launch: "US$350" or "350 until 1 january. then 1,199." is missing.');
ok(text(launch).includes('final launch. no discounts in 2027.'), 'launch: "final launch. no discounts in 2027." is missing.');
ok(launch.includes('name="offer-refresh-at"'), 'launch: open tabs would not reload at the end date.');
ok(after.includes(`href="${OFFER.after.link}"`) && !after.includes(OFFER.lifetime.link), 'after: the main button does not go to the US$1,199 link.');
ok(text(after).includes('US$1,199') && !/\b350\b/.test(text(after)), 'after: US$1,199 is missing, or 350 is still on the page.');
ok(!after.includes('name="offer-refresh-at"'), 'after: the reload marker is still there.');
ok(getOffer(end - 1).launch && !getOffer(end).launch, 'the switch does not happen exactly at the end date.');

/* 3. links and files */
const must = ['https://portal.elaye.store/login', 'https://elaye.store/license', 'https://elaye.store/terms', 'https://elaye.store/privacy', 'https://elaye.store/refund-policy',
  'Lifetime-Supply-mac.dmg', 'Lifetime-Supply-windows.exe', 'mailto:hi@elaye.store', '/_vercel/insights/script.js', '2265272528', '2265357845', '2265337055'];
for (const m of must) ok(launch.includes(m), `the page is missing ${m}`);
const local = [...launch.matchAll(/(?:href|src|data-src)="(\/[^"#?]*)/g)].map(m => m[1]).filter(u => u !== '/' && !u.startsWith('/_vercel/') && !u.startsWith('/assets/voice/'));
for (const u of new Set(local)) {
  const f = path.join(root, u.endsWith('/') ? u + 'index.html' : u);
  ok(fs.existsSync(f), `the page points at ${u}, which is not in the repo.`);
}
const css = fs.readFileSync('css/supply.css', 'utf8');
for (const m of css.matchAll(/url\((\/[^)"']+)\)/g)) ok(fs.existsSync(path.join(root, m[1])), `css/supply.css points at ${m[1]}, which is not in the repo.`);
ok((launch.match(/<link[^>]+rel="stylesheet"/g) || []).length === 1, 'the page loads more than one stylesheet.');

/* 4. the words */
const before = text(launch.slice(launch.indexOf('<body'), launch.indexOf('id="questions"')).replace(/<details class="full"[\s\S]*?<\/details>/, ' '));
const foldout = text((launch.match(/<details class="full"[\s\S]*?<\/details>/) || [''])[0]);
const count = s => (s.match(/[A-Za-z0-9$][A-Za-z0-9$'’,.+&-]*/g) || []).length;
notes.push(`${count(before)} words before the questions (limit 900), plus ${count(foldout)} in the closed fold-out`);
ok(count(before) <= 900, `there are ${count(before)} words before the questions. the limit is 900.`);
const all = text(launch.slice(launch.indexOf('<body')));
ok(!/!/.test(all), 'there is an exclamation mark on the page.');
ok(!/[\u2013\u2014]/.test(all), 'there is a long dash on the page.');
ok(!/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(all), 'there is an emoji in the page text.');
const caps = (all.match(/\b[A-Z][A-Za-z]*\b/g) || []).filter(w => !['ELAYE', 'US', 'IN'].includes(w));
ok(caps.length === 0, 'these words are not lowercase: ' + [...new Set(caps)].join(', '));
for (const no of ['guarantee', '3000', '3,000', 'placement service']) ok(!all.toLowerCase().includes(no), `"${no}" is on the page.`);
// the board's number is said plainly: never 'live', 'open' or 'right now' on it. example briefs carry no bpm and no closing date
for (const no of ['live briefs', 'open briefs', 'right now', 'closes in', 'days left', 'bpm', 'with references', 'brief deadlines']) ok(!all.toLowerCase().includes(no), `"${no}" is on the page. the board is not described that way.`);
// the board demo is part of the page, so its words follow the same rules
const demoSrc = fs.readFileSync('portal-demo/board/index.html', 'utf8');
ok(!/[\u2013\u2014]/.test(demoSrc), 'there is a long dash in the board demo.');
for (const no of ['hrs ago', 'hr ago', 'each one', 'guarantee', 'live briefs', 'open briefs', 'right now', 'days left', 'day left', 'closes ']) ok(!demoSrc.includes(no), `"${no}" is in the board demo.`);

/* 5. in a browser */
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) { try { ({ chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright-core')); } catch (e2) {} }
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.m4a': 'audio/mp4' };
const server = http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  if (u.pathname === '/') { res.writeHead(200, { 'Content-Type': types['.html'] }); return res.end(render(u.searchParams.get('when') === 'after' ? end : end - 864e5)); }
  if (u.pathname.startsWith('/_vercel/')) { res.writeHead(200, { 'Content-Type': types['.js'] }); return res.end(''); }
  let f = path.join(root, decodeURIComponent(u.pathname));
  if (f.startsWith(root) && fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!f.startsWith(root) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
});

(async () => {
  if (!chromium) fails.push('the browser part did not run: playwright is not installed here (npm i -D playwright).');
  else {
    await new Promise(r => server.listen(0, '127.0.0.1', r));
    const base = 'http://127.0.0.1:' + server.address().port;
    const browser = await chromium.launch();
    const looks = {};
    for (const [w, h] of [[360, 640], [390, 660], [430, 760], [768, 1024], [1440, 900]]) for (const scheme of ['light', 'dark']) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, colorScheme: scheme, isMobile: w < 700, hasTouch: w < 700 });
      const page = await ctx.newPage();
      const errors = []; let bytes = 0; const reading = [];
      page.on('pageerror', e => errors.push(e.message));
      page.on('response', r => { if (!r.url().startsWith(base)) return;
        if (r.status() >= 400 && !r.url().includes('/assets/voice/')) errors.push(r.status() + ' ' + r.url().replace(base, ''));
        reading.push(r.body().then(b => { bytes += b.length; }, () => {})); });
      await page.route(u => !u.href.startsWith(base), route => route.abort());      // nothing outside the repo is opened, ever
      await page.goto(base + '/', { waitUntil: 'load' });
      await page.waitForLoadState('networkidle').catch(() => {});
      await page.waitForTimeout(400);
      await Promise.all(reading);                 // every file the first screen pulled in, before any scrolling
      const tag = `${w}px ${scheme}`;
      const first = await page.evaluate(() => {
        const out = { bg: getComputedStyle(document.body).backgroundColor, color: getComputedStyle(document.body).color, vh: innerHeight, low: {} };
        for (const [k, sel] of Object.entries({ headline: 'h1', price: '[data-first="price"]', date: '[data-first="date"]', 'main button': '[data-where="first"][data-press^="buy"]', 'DM button': '[data-where="first"][data-press="dm"]' })) {
          const el = document.querySelector(sel); out.low[k] = el ? Math.round(el.getBoundingClientRect().bottom) : null;
        }
        return out;
      });
      const firstLoad = bytes;
      if (scheme === 'light') looks[w] = first.bg + first.color; else ok(looks[w] === first.bg + first.color, `${tag}: the page looks different on a dark device.`);
      for (const [k, bottom] of Object.entries(first.low)) ok(bottom !== null && bottom <= first.vh + 1, `${tag}: the ${k} is not on the first screen (${bottom === null ? 'missing' : 'ends at ' + bottom + 'px of ' + first.vh}).`);
      if (w === 390 && scheme === 'light') { notes.push(`first load on a phone: ${(firstLoad / 1024).toFixed(0)} KB (limit 1,536)`); ok(firstLoad < 1.5 * 1024 * 1024, `the first load is ${(firstLoad / 1048576).toFixed(2)} MB. the limit is 1.5.`); }
      // scroll the whole page, then measure
      const total = await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * .8) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } return { h: document.documentElement.scrollHeight, w: document.documentElement.scrollWidth, vw: innerWidth }; });
      ok(total.w <= total.vw, `${tag}: the page scrolls sideways (${total.w}px wide in a ${total.vw}px window).`);
      if (w === 390 && scheme === 'light') { notes.push(`${(total.h / h).toFixed(1)} phone screens (limit 12)`); ok(total.h / h <= 12, `the page is ${(total.h / h).toFixed(1)} phone screens long. the limit is 12.`); }
      const demo = page.frames().find(f => f.url().includes('/portal-demo/board/'));
      if (ok(!!demo, `${tag}: the board demo did not load.`)) {
        ok(await demo.evaluate(() => getComputedStyle(document.body).backgroundColor) === 'rgb(255, 255, 255)', `${tag}: the board demo went dark with the device.`);
        ok(await demo.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${tag}: the board demo scrolls sideways.`);
        if (w === 390 && scheme === 'light') {
          const shown = await demo.evaluate(() => (document.body.innerText.match(/[A-Za-z0-9$][A-Za-z0-9$'’,.+&-]*/g) || []).length);
          notes.push(`the board demo shows ${shown} more words on its first screen (${count(before) + shown} with the page's, limit 900)`);
          ok(count(before) + shown <= 900, `with the demo's first screen there are ${count(before) + shown} words before the questions. the limit is 900.`);
        }
      }
      ok(errors.length === 0, `${tag}: ${errors.join(' | ')}`);
      await ctx.close();
    }
    // after the end date, in the browser too
    const ctx = await browser.newContext({ viewport: { width: 390, height: 660 }, isMobile: true });
    const page = await ctx.newPage();
    await page.route(u => !u.href.startsWith(base), route => route.abort());
    await page.goto(base + '/?when=after', { waitUntil: 'load' });
    const late = await page.evaluate(() => ({ w: document.documentElement.scrollWidth, price: (document.querySelector('[data-first="price"]') || {}).textContent || '' }));
    ok(late.w <= 390 && late.price.includes('1,199'), 'after the end date: the first screen does not show US$1,199, or it scrolls sideways.');
    await browser.close(); server.close();
  }
  for (const n of notes) console.log('  ' + n);
  if (fails.length) { console.error('\nFAILED\n' + fails.map(f => '  x ' + f).join('\n') + '\n'); process.exit(1); }
  console.log('\nall good: links, prices, the date switch, no sideways scroll, light and dark devices.\n');
})();
