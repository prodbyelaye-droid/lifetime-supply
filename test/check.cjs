// the one check for this page: node test/check.cjs
// it needs playwright for the half that opens a browser. nothing here talks to stripe, instagram or the portal.
const fs = require('node:fs'), path = require('node:path'), http = require('node:http');
const root = path.join(__dirname, '..');
process.chdir(root);
const offer = require('../offer');
const {render} = require('../api/landing');

let bad = 0;
const check = (ok, what) => { if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`); };
const file = name => fs.readFileSync(path.join(root, name), 'utf8');

// 1. the offer file: a placeholder or a broken link stops everything here
const links = {lifetimeLink: 'LINK_350', lifetimeAfterLink: 'the 1,199 link', monthlyLink: 'LINK_MONTHLY_150'};
for (const [key, name] of Object.entries(links)) {
  if (!/^https:\/\/buy\.stripe\.com\/[A-Za-z0-9]{8,}$/.test(offer[key] || '')) {
    console.error(`\nSTOP. offer.js: ${key} is "${offer[key]}". that button can't take a payment. put the stripe link for ${name} there.\n`);
    process.exit(1);
  }
}
check(new Set(Object.keys(links).map(k => offer[k])).size === 3, 'three different stripe links');

// 2. the page before and after the end date, by the server's clock
const ends = Date.parse(offer.ends), usd = n => n.toLocaleString('en-US');
const words = html => html.replace(/<(script|style)[\s\S]*?<\/\1>|<svg width="0"[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
const body = html => html.slice(html.indexOf('<body>'));
const now = render(ends - 1000), then = render(ends);
const count = (html, text) => html.split(text).length - 1;
check(count(now, `href="${offer.lifetimeLink}"`) >= 4 && !now.includes(offer.lifetimeAfterLink), `until the last second every buy button goes to the ${usd(offer.lifetime)} link`);
check(count(then, `href="${offer.lifetimeAfterLink}"`) >= 4 && !then.includes(offer.lifetimeLink), `from the first second after, every buy button goes to the ${usd(offer.lifetimeAfter)} link`);
check([now, then].every(h => count(h, `href="${offer.monthlyLink}"`) === 1 && count(h, `href="${offer.dmLink}"`) >= 3), 'monthly and the dm button are there on both sides of the date');
check(words(now).includes(offer.redLine) && words(now).includes(`then ${usd(offer.lifetimeAfter)}`), 'before: the red line, and the price said forwards');
check(words(then).includes(offer.redLineAfter) && !words(body(then)).includes('final launch') && !new RegExp(`\\b${offer.lifetime}\\b|until \\d`).test(words(then)), 'after: no old price, no end date, no "final launch"');
check(![now, then].some(h => /\{\{|<!--\/?(before|after)-->/.test(h)), 'nothing left unfilled');
const part = (html, from, to) => html.slice(html.indexOf(from), html.indexOf(to, html.indexOf(from)));
check([[now, offer.redLine], [then, offer.redLineAfter]].every(([h, line]) => words(part(h, 'class="slip"', '</section>')).includes(line)), 'the one picture carries the red line');
const paid = part(now, '<dl class="after">', '</dl>');
check(words(paid).includes("every file is yours the moment you're in, so there are no refunds for change of mind. if your login doesn't work, you get your money back. your australian consumer law rights aren't affected.") && paid.includes('href="https://elaye.store/refund-policy"'), 'refunds are said in full under "after you pay", with the policy linked');

// 3. what the words may not do
const said = words(body(now)), start = said.slice(0, said.indexOf('what people ask.'));
check(start.split(' ').filter(Boolean).length <= 900, `${start.split(' ').filter(Boolean).length} words before the questions (900 at most)`);
check(!/[!\u2013\u2014]|\p{Extended_Pictographic}/u.test(said), 'no exclamation marks, long dashes or emojis');
check(!said.replace(new RegExp(`"${offer.dmWord}"`, 'g'), '').match(/[A-Z]/), 'lowercase all the way');
check(!/was (us)?\$?1,199|<(s|del|strike)\b|\bsave \$|spots left|polishing|coming soon|3,?000\+/i.test(now), 'no was-price, no strike-through, no spots left, nothing unfinished');
check(![now, then].some(h => /\bbpm\b|\bcloses\b|\bago\b|deadline|right now|references|each one says|(open|live) briefs/i.test(h)), 'the example briefs and the brief count only say what the real board says');
check([now, then].every(h => count(h, '>an example<') === 2 && count(h, '>example briefs<') === 1 && words(h).includes('130+ go straight to the artist.')), 'the examples are marked as examples, and the direct count is by the board');

// 4. the links and files that have to be there
for (const url of ['https://portal.elaye.store/login', 'https://elaye.store/license', 'https://elaye.store/terms', 'https://elaye.store/privacy', 'https://elaye.store/refund-policy', 'https://instagram.com/elxyee', `mailto:${offer.email}`, 'Lifetime-Supply-mac.dmg', 'Lifetime-Supply-windows.exe'])
  check(new RegExp(`href="[^"]*${url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`).test(now), `links to ${url}`);
check((now.match(/data-sc="\d+"/g) || []).length === 3, 'three kits can be played');
const used = [...now.matchAll(/(?:src|srcset|href)="(\/[^"?]*)/g)].map(m => m[1]).concat([...file('assets/relaunch/page.css').matchAll(/url\(([\w.-]+)\)/g)].map(m => '/assets/relaunch/' + m[1]), '/assets/relaunch/share.jpg');
const lost = [...new Set(used)].filter(f => !f.startsWith('/_vercel/') && !fs.existsSync(path.join(root, f)));
check(!lost.length, `every file the page asks for exists${lost.length ? ': missing ' + lost.join(', ') : ''}`);
check(JSON.parse(file('vercel.json')).routes.some(r => r.status === 404 && new RegExp(r.src).test('/offer.js')), 'offer.js itself is not served');

// 5. in a browser
const types = {css: 'text/css', js: 'text/javascript', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', woff2: 'font/woff2', svg: 'image/svg+xml'};
let clock = Date.parse('2026-12-24T00:00:00Z');
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname), f = path.join(root, p);
  if (p === '/') { res.setHeader('Content-Type', 'text/html; charset=utf-8'); return res.end(render(clock)); }
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.statusCode = 404; return res.end(); }
  res.setHeader('Content-Type', types[f.split('.').pop()] || 'application/octet-stream'); res.end(fs.readFileSync(f));
});

(async () => {
  let chromium;
  try { ({chromium} = require('playwright')); } catch { console.error('\nSTOP. playwright is not installed, so the browser half did not run.\n'); process.exit(1); }
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  const home = `http://127.0.0.1:${server.address().port}/`, browser = await chromium.launch(), errors = [];
  const open = async (width, height, colorScheme) => {
    const context = await browser.newContext({viewport: {width, height}, colorScheme, reducedMotion: 'reduce', hasTouch: width < 900, isMobile: width < 900});
    const page = await context.newPage();
    page.weight = 0;
    page.on('pageerror', e => errors.push(`${width} ${colorScheme}: ${e.message}`));
    page.on('response', async r => { if (!r.url().startsWith(home)) return; const size = (await r.body().catch(() => '')).length; page.weight += size; });
    await page.route(u => !u.href.startsWith(home), r => r.abort());
    await page.goto(home); await page.evaluate(() => document.fonts.ready);
    return page;
  };
  // words that touch the edge of the screen, and anything that makes the page scroll sideways
  const edges = page => page.evaluate(() => {
    const out = [], walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), range = document.createRange();
    for (let t; (t = walk.nextNode());) {
      if (!t.data.trim() || t.parentElement.closest('.live, script, svg') || getComputedStyle(t.parentElement).visibility === 'hidden') continue;
      range.selectNodeContents(t); const r = range.getBoundingClientRect();
      if (r.width && (r.right > innerWidth - 4 || r.left < 4)) out.push(t.data.trim());
    }
    if (document.documentElement.scrollWidth > innerWidth) out.push(`the page is ${document.documentElement.scrollWidth} wide`);
    return out;
  });
  // words that something else sits on top of, or that a box cuts off
  const covered = page => page.evaluate(() => {
    const out = new Set(), walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), range = document.createRange(), words = [];
    for (let t; (t = walk.nextNode());) if (t.data.trim() && !t.parentElement.closest('.live, .strip, script, svg, details:not([open]) > ul')) words.push(t);
    const paints = e => /^(img|svg|use|path|picture)$/i.test(e.tagName) || getComputedStyle(e).backgroundImage !== 'none' || !/, 0\)$/.test(getComputedStyle(e).backgroundColor);
    for (const t of words) {
      const el = t.parentElement;
      range.selectNodeContents(t); if (!range.getBoundingClientRect().width) continue;
      el.scrollIntoView({block: 'center', behavior: 'instant'});
      for (const r of range.getClientRects()) for (const x of [r.left + 3, (r.left + r.right) / 2, r.right - 3]) {
        const hit = document.elementFromPoint(x, (r.top + r.bottom) / 2);
        if (hit && !el.contains(hit) && !hit.contains(el) && paints(hit)) out.add(t.data.trim());
      }
    }
    window.scrollTo(0, 0);
    return [...out];
  });
  for (const [width, height] of [[360, 640], [390, 660], [430, 740], [768, 1024], [1440, 900]]) {
    const shots = [];
    for (const scheme of ['light', 'dark']) {
      const page = await open(width, height, scheme);
      if (width === 390 && scheme === 'light') {
        await page.waitForTimeout(400);
        check(page.weight < 1.5e6, `first load on a phone is ${(page.weight / 1e6).toFixed(2)} MB (1.5 at most)`);
        const tall = await page.evaluate(() => document.documentElement.scrollHeight);
        check(tall <= 12 * height, `${(tall / height).toFixed(1)} phone screens at ${height} px (12 at most)`);
        const first = await page.$$eval('.hero h1, .hero .card, .hero .pr, .hero .btns', l => l.map(e => e.getBoundingClientRect().bottom));
        check(first.length === 4 && Math.max(...first) <= height, 'headline, brief, price, date and buttons are all on the first phone screen');
        const one = await page.$eval('.one', e => e.getBoundingClientRect().height);
        check(one <= height, 'the one picture fits one phone screen');
      }
      await page.evaluate(async () => { for (const i of document.images) i.loading = 'eager'; await Promise.all([...document.images].map(i => i.decode().catch(() => {}))); });
      const wide = await edges(page);
      check(!wide.length, `${width} ${scheme}: no sideways scroll, no words touching the edge${wide.length ? ': ' + wide.join(' / ') : ''}`);
      shots.push((await page.screenshot({fullPage: true})).toString('base64'));
      if (scheme === 'light') { const under = await covered(page); check(!under.length, `${width}: every word can be read, nothing on top of it${under.length ? ': ' + under.join(' / ') : ''}`); }
      await page.context().close();
    }
    check(shots[0] === shots[1], `${width}: looks the same on a light and a dark device`);
  }

  // small phones inside instagram: the price and both buttons have to be whole on the first screen
  for (const [width, height] of [[360, 600], [375, 553], [390, 600], [320, 568]]) {
    const p = await open(width, height, 'light');
    const low = await p.$$eval('.hero .pr, .hero .btn', l => l.map(e => e.getBoundingClientRect().bottom));
    check(low.length === 3 && Math.max(...low) <= height, `${width}x${height}: the price and both buttons are fully on the first screen`);
    await p.context().close();
  }

  const page = await open(390, 660, 'dark');
  await page.tap('.bf'); await page.tap('.fl'); await page.tap('.go');
  await page.waitForFunction(() => document.querySelectorAll('.track li.lit').length === 3, null, {timeout: 8000}).then(() => check(true, 'the demo: open, pick, send, and it moves to "sent to artist"'), () => check(false, 'the demo stops moving'));
  await page.evaluate(() => document.querySelector('.ticket').scrollIntoView({block: 'center'})); await page.waitForTimeout(300);
  await page.evaluate(() => document.addEventListener('click', e => e.preventDefault(), true));
  for (const name of ['buy lifetime', 'buy monthly', 'dm']) await page.tap(`.price [data-ev="${name}"]`);
  const events = await page.evaluate(() => (window.vaq || []).map(a => a[1].name));
  check(['used the demo', 'saw the price', 'buy lifetime', 'buy monthly', 'dm'].every(n => events.includes(n)), `counted: ${events.join(', ')}`);
  check(await page.$eval('.voice', e => e.hidden) !== fs.existsSync(path.join(root, 'assets/voice/elaye.m4a')), 'the voice note shows only when assets/voice/elaye.m4a exists');
  await page.context().close();

  // the widths in between, and every width again once the price has changed
  for (const [when, sizes] of [['before', [[600, 900], [900, 1200], [1024, 768], [1280, 720], [1920, 1080]]], ['after', [[360, 600], [360, 640], [390, 660], [600, 900], [768, 1024], [1024, 768], [1280, 720], [1440, 900]]]]) {
    if (when === 'after') clock = ends;
    for (const [width, height] of sizes) {
      const p = await open(width, height, 'light');
      await p.evaluate(async () => { for (const i of document.images) i.loading = 'eager'; await Promise.all([...document.images].map(i => i.decode().catch(() => {}))); });
      const wrong = [...await edges(p), ...await covered(p)];
      check(!wrong.length, `${width} ${when} the date: everything fits and can be read${wrong.length ? ': ' + wrong.join(' / ') : ''}`);
      await p.context().close();
    }
  }

  check(!errors.length, `no script errors${errors.length ? ': ' + errors.join('; ') : ''}`);
  await browser.close(); server.close();
  console.log(bad ? `\n${bad} FAILED` : '\nall good');
  process.exit(bad ? 1 : 0);
})();
