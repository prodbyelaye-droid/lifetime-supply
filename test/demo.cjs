/* The click-around portal window on the sales page (js/l4-live-2211.js, css/l4-live-2211.css), as brought up to the
 * portal of Sun 6 Dec 2026: the side menu, the tools page with its own menu and his "POLISHING. COMING ASAP. BUG FIXES"
 * cards, community boards.
 * It checks: the two side menus line by line · every one of the 36 concepts is on the tools home, word for word as the
 * script's PORTAL block holds it (test/demo-portal-words.cjs --check proves that block against the portal's files) ·
 * his card carries no link · every "open" lands on a page · a quiet "polishing" line lands on its own card · adding an
 * artist works in the page · dark mode · no button in the window is a dead click · no name from the portal's pictures,
 * no artist he has produced for and no email is in the window or its files · the script cannot send anything.
 * Run: node test/demo.cjs (set PLAYWRIGHT_MODULE / PW_CHANNEL=chrome if needed; SHOTS_DIR for a picture on failure). */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
process.chdir(path.join(__dirname, '..'));
const {render} = require('../api/landing');

const source = fs.readFileSync('js/l4-live-2211.js', 'utf8');
const styles = fs.readFileSync('css/l4-live-2211.css', 'utf8');
const block = source.slice(source.indexOf('var PORTAL = ') + 'var PORTAL = '.length, source.indexOf(';\n  /* PORTAL-WORDS:END */'));
const PORTAL = JSON.parse(block);
const SOON = 'POLISHING. COMING ASAP. BUG FIXES';
const MAIN = ['home', 'your day', 'the board', 'briefs', 'community boards', 'submissions', 'your library', 'vault', 'kits', 'your membership', 'mentorship', 'guides', 'the tools', 'the room', 'the app', 'business'];
// what every member has in the tools' own menu tonight (the manager's STATE file, 6 Dec 19:09, and his yes at 19:31 for
// the sending and pack tools): only what stays in the tools
const TOOLS_MENU = ['all pages', 'the tools', 'the right sound', 'loop renamer', 'ready to post', 'name & tag', 'send it properly', 'pack check', 'what to make', 'what should i work on?', 'your first session', 'set up today', 'templates', 'see one done', 'the business side', 'rights and money sheets', 'polishing'];
// his card for members tonight: everything not on yet
const MUST_BE_SOON = ['pack link', 'match to the brief', 'beat to video', 'upload scheduler', 'the weekly flip', 'the phone app'];
const MUST_BE_NOWHERE = ['the week’s work']; /* off for members and it has no concept, so no card at all (the manager, 6 Dec 20:05) */
const MUST_BE_OPEN = ['pack check', 'sends & follow-ups', 'follow-ups due', 'the vault', 'kits', 'loop renamer', 'name & tag', 'the board', 'community boards', 'your day', 'the app', 'the classes', 'business', 'the room', 'collabs & splits'];
// recording-safe: every artist and member name in the portal pictures the builder opened, the artists on this page's own
// trusted-by strip (test/landing.cjs), and no email at all
const SHOT_NAMES = ['test artist', 'check tester', 'ivy marlowe', 'arc & ember', 'juno vale', 'lumen', 'night drive', 'owner probe', 'sable ward', 'cold light', 'kofi', 'mara j', 'ic tester', 'check three', 'check owner'];
const landing = fs.readFileSync('test/landing.cjs', 'utf8');
const TRUSTED = eval(landing.slice(landing.indexOf('const TRUSTED = [') + 'const TRUSTED = '.length, landing.indexOf('];', landing.indexOf('const TRUSTED = [')) + 1));
assert.equal(TRUSTED.length, 33);
const banned = (text, where) => {
  const low = text.toLowerCase();
  for (const name of [...SHOT_NAMES, ...TRUSTED.map((n) => n.toLowerCase())]) {
    const at = name.length <= 3 ? low.search(new RegExp('(^|[^a-z0-9])' + name.replace(/[.*+?^$()|[\]\\]/g, '\\$&') + '($|[^a-z0-9])')) : low.indexOf(name);
    assert.equal(at, -1, where + ' holds the name "' + name + '"');
  }
  assert.ok(!/[a-z0-9._-]+@[a-z0-9-]+\.[a-z]{2,}/i.test(text), where + ' holds an email address');
};
// the script cannot send anything or reach the portal: the only address it knows is the SoundCloud player it already used
for (const word of ['fetch(', 'XMLHttpRequest', 'sendBeacon', 'WebSocket', 'EventSource', 'portal.elaye', 'localStorage', 'document.cookie', 'gtag', 'analytics']) assert.ok(!source.includes(word), 'the demo script holds "' + word + '"');
assert.deepEqual([...new Set(source.match(/https?:\/\/[a-z0-9.-]+/g))].sort(), ['https://api.soundcloud.com', 'https://w.soundcloud.com']);
banned(source.replace(block, ''), 'js/l4-live-2211.js');
banned(JSON.stringify(PORTAL), 'the portal words block');
banned(styles, 'css/l4-live-2211.css');

const types = {'.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp4': 'video/mp4', '.webm': 'video/webm', '.woff2': 'font/woff2', '.json': 'application/json'};
const server = http.createServer((req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  if (pathname === '/' || pathname === '/index.html') { res.writeHead(200, {'Content-Type': 'text/html'}); res.end(render()); return; }
  const file = path.join(process.cwd(), decodeURIComponent(pathname));
  if (!file.startsWith(process.cwd() + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, {'Content-Type': types[path.extname(file)] || 'application/octet-stream'});
  fs.createReadStream(file).pipe(res);
});

(async () => {
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  const origin = 'http://127.0.0.1:' + server.address().port;
  const browser = await chromium.launch({channel: process.env.PW_CHANNEL || undefined, headless: true});
  let page;
  try {
    for (const width of [1440, 390]) {
      const phone = width < 700;
      const context = await browser.newContext({viewport: {width, height: 900}});
      page = await context.newPage();
      const errors = [];
      page.on('pageerror', (e) => errors.push(String(e)));
      // no sound and no outside page while the test clicks every button
      await page.route(/soundcloud\.com|sndcdn\.com/, (route) => route.abort());
      await page.goto(origin + '/', {waitUntil: 'load'});
      await page.waitForSelector('.ltw.is-ready');
      await page.locator('#portal').scrollIntoViewIfNeeded();
      const w = page.locator('.ltw');
      const text = (sel) => w.locator(sel).evaluateAll((els) => els.map((el) => el.textContent.replace(/\s+/g, ' ').trim()));
      const pageId = () => w.locator('.ltw-page').getAttribute('data-page');
      const menu = phone ? '.ltw-drawer' : '.ltw-side';
      const openMenu = async () => { if (phone && !(await w.locator('.ltw-drawer').isVisible())) await w.locator('.ltw-burger').click(); };
      const go = async (id) => { await openMenu(); await w.locator(menu + ' [data-go="' + id + '"]').first().click(); };
      const closeMenu = async () => { if (phone && await w.locator('.ltw-drawer').isVisible()) await w.locator('.ltw-drawer-x').click(); };
      const home = async () => { await closeMenu(); await w.locator('.ltw-homeb').click(); };
      const seen = [];
      const keep = async () => seen.push(await w.locator('.ltw-shell').innerText());

      // 1. the portal's side menu as it is tonight
      await openMenu();
      assert.deepEqual(await text(menu + ' .ltw-nav > :is(button, p)'), MAIN);
      await keep();

      // 2. the tools: their own side menu, and the tools home
      await go('tools');
      assert.equal(await pageId(), 'tools');
      await openMenu();
      const lines = await text(menu + ' .ltw-nav > :is(button, p)');
      const soonLines = await text(menu + ' .ltw-nav > .ltw-navi-soon');
      assert.deepEqual(lines.slice(0, TOOLS_MENU.length), TOOLS_MENU);
      assert.deepEqual(lines.slice(TOOLS_MENU.length), soonLines);
      await closeMenu();
      assert.equal((await text('.ltw-tm > .ltw-big'))[0], PORTAL.tools.title);
      assert.equal((await text('.ltw-tm-lead'))[0], PORTAL.tools.lead);
      assert.deepEqual(await text('.ltw-tm-lane-h'), PORTAL.groups.map((g) => g.heading));
      const cells = await w.locator('.ltw-tm-cell').evaluateAll((els) => els.map((el) => ({
        soon: el.classList.contains('is-soon'), label: (el.querySelector('.ltw-tm-soon') || {}).textContent || '', name: el.querySelector('.ltw-tm-name').textContent,
        line: el.querySelector('.ltw-tm-line').textContent, feats: [...el.querySelectorAll('.ltw-tm-feats li')].map((li) => li.textContent),
        links: el.querySelectorAll('a, button').length, open: (el.querySelector('.ltw-tm-open') || {}).textContent || '',
      })));
      const concepts = PORTAL.groups.flatMap((g) => g.concepts);
      assert.equal(concepts.length, 36);
      for (const c of concepts) {
        const cell = cells.find((x) => x.name === c.name);
        assert.ok(cell, 'no card for "' + c.name + '"');
        if (cell.soon) {
          assert.equal(cell.label, SOON); assert.equal(cell.line, c.line); assert.deepEqual(cell.feats, [...c.features]);
          assert.equal(cell.links, 0, 'his card for "' + c.name + '" carries a link');
        } else {
          assert.ok(c.line.startsWith(cell.line), 'the line on "' + c.name + '" is not the portal\'s'); assert.equal(cell.open, PORTAL.tools.open); assert.equal(cell.links, 1);
        }
      }
      for (const name of MUST_BE_SOON) assert.equal(cells.find((x) => x.name === name).soon, true, name + ' should be his card for members tonight');
      for (const name of MUST_BE_OPEN) assert.equal(cells.find((x) => x.name === name).soon, false, name + ' should be a working tool');
      for (const name of MUST_BE_NOWHERE) assert.equal(cells.some((x) => x.name === name), false, name + ' should show nowhere on the tools home');
      assert.deepEqual(soonLines, cells.filter((x) => x.soon).map((x) => x.name));
      assert.equal(await w.locator('.ltw-tm a').count(), 0);
      await keep();
      // every "open" lands on a page of the demo that is not the tools home, and never leaves the sales page
      const opens = await w.locator('.ltw-tm-go, .ltw-tm-row, .ltw-tm-first button').count();
      assert.ok(opens >= 25);
      for (let i = 0; i < opens; i++) {
        await go('tools');
        await closeMenu();
        await w.locator('.ltw-tm-go, .ltw-tm-row, .ltw-tm-first button').nth(i).click();
        const at = await pageId();
        assert.notEqual(at, 'tools', 'open number ' + i + ' went nowhere');
        assert.ok((await text('.ltw-page :is(h2, .ltw-big)')).join('').length > 2);
        assert.equal(new URL(page.url()).origin, origin);
        await keep();
        await home();
      }
      // a quiet line opens nothing but its own card
      await go('tools'); await openMenu();
      await w.locator(menu + ' [data-card="pack-link"]').click();
      assert.equal(await pageId(), 'tools');
      assert.deepEqual(await text('.ltw-tm-cell.is-landed .ltw-tm-name'), ['pack link']);
      const box = await w.locator('.ltw-tm-cell.is-landed').boundingBox(), view = await w.locator('.ltw-scroll').boundingBox();
      assert.ok(box.y >= view.y - 1 && box.y < view.y + view.height - 40, 'the card is not in view');
      await home();

      // 3. community boards: the page, adding an artist in the page, the room view
      await go('boards');
      const B = PORTAL.boards;
      assert.equal((await text('.ltw-cb-head .ltw-big'))[0], B.title);
      assert.equal((await text('.ltw-cb-dek'))[0], B.dek);
      const before = await w.locator('.ltw-cb-card').count();
      assert.ok(before >= 8);
      assert.equal(await w.locator('.ltw-cb-card .ltw-blur').count(), before + await w.locator('.ltw-cb-card .ltw-cb-via .ltw-blur').count(), 'an artist on the boards is not a blur bar');
      await keep();
      await w.getByRole('button', {name: B.add, exact: true}).click();
      assert.equal((await text('.ltw-page .ltw-big'))[0], B.addTitle);
      await w.locator('[data-cbartist]').fill('A Visitor <b>Types</b> This');
      await w.locator('[data-cbgenre]').fill('Soul');
      await w.locator('[data-cbnew="urgent"]').click();
      await w.getByRole('button', {name: B.addSave, exact: true}).click();
      assert.equal(await pageId(), 'boards');
      assert.equal(await w.locator('.ltw-cb-card').count(), before + 1);
      assert.deepEqual(await text('.ltw-cb-typed'), ['A Visitor <b>Types</b> This']);
      assert.equal(await w.locator('.ltw-cb-typed b').count(), 0);
      assert.ok((await text('.ltw-cb-msg'))[0].startsWith(B.messages.added));
      await w.locator('.ltw-cb-card').first().click();
      assert.equal(await pageId(), 'boards-artist');
      await w.locator('[data-cbnote]').fill('a note');
      await w.getByRole('button', {name: B.send, exact: true}).click();
      assert.deepEqual(await text('.ltw-note p'), ['a note']);
      await go('boards');
      await w.getByRole('button', {name: B.roomLink + ' ›', exact: true}).click();
      assert.equal((await text('.ltw-page .ltw-big'))[0], B.roomTitle);
      assert.deepEqual((await text('.ltw-cb-cardh h3')).map((t) => t.replace(/ \d+$/, '')), [B.overlapsHeading, B.boardsHeading, B.genresHeading]);
      await keep();
      await home();

      // 4. dark mode keeps working
      await w.locator('.ltw-theme').click();
      assert.equal(await w.getAttribute('data-theme'), 'dark');
      await w.locator('.ltw-theme').click();
      assert.equal(await w.getAttribute('data-theme'), 'light');

      // 5. no dead click: on every page, every button changes what the window shows
      const routes = {
        home: [], day: ['day'], briefs: ['briefs'], subs: ['subs'], vault: ['vault'], kits: ['kits'], mentor: ['mentor'], guides: ['guides'], room: ['room'], app: ['app'], business: ['business'],
        tools: ['tools'], 'tool:session': ['tools', 'tool:session'], boards: ['boards'], 'boards-add': ['boards', '>boards-add'], 'boards-room': ['boards', '>boards-room'], brief: ['briefs', '>>.ltw-bcard'], 'boards-artist': ['boards', '>>.ltw-cb-card'],
      };
      const walk = async (steps) => {
        await home();
        for (const s of steps) {
          if (s.startsWith('>>')) await w.locator('.ltw-page ' + s.slice(2)).first().click();
          else if (s.startsWith('>')) await w.locator('.ltw-page [data-go="' + s.slice(1) + '"]').first().click();
          else await go(s);
        }
        await closeMenu();
      };
      const sig = () => w.evaluate((el) => el.getAttribute('data-theme') + el.querySelector('.ltw-shell').innerHTML.replace(/<span class="ltw-mb-clock"[^<]*<\/span>/, '') + el.querySelectorAll('.ltw-flash').length);
      const dead = [];
      const scopes = phone ? ['.ltw-main'] : ['.ltw-main', '.ltw-side'];
      for (const [id, steps] of Object.entries(routes)) {
        const started = Date.now();
        await walk(steps);
        assert.equal(await pageId(), id, 'the walk to ' + id + ' ended on ' + (await pageId()));
        let changed = false;
        for (const scope of scopes) {
          const count = await w.locator(scope + ' button').count();
          for (let i = 0; i < count; i++) {
            if (changed) { await walk(steps); changed = false; }
            if (i >= await w.locator(scope + ' button').count()) break;
            const button = w.locator(scope + ' button').nth(i);
            const info = await button.evaluate((el) => ({off: el.disabled || !el.getClientRects().length, current: el.getAttribute('aria-current') === 'page', what: (el.getAttribute('data-go') || el.getAttribute('data-act') || el.className) + ' "' + el.textContent.trim().slice(0, 30) + '"', submit: el.type === 'submit', play: el.hasAttribute('data-play'), go: el.getAttribute('data-go')}));
            // a line for the page you are on, a form's button with nothing typed and the audio buttons are not dead clicks
            if (info.off || info.current || info.submit || info.play || info.go === id || (id === 'home' && info.go === 'home')) continue;
            const was = await sig();
            try { await button.click({timeout: 2000}); } catch (e) { dead.push(id + ': COVERED ' + info.what); changed = true; continue; }
            if (await sig() === was) dead.push(id + ': ' + info.what); else changed = true;
          }
        }
        await keep();
        if (process.env.DEMO_TIMES) console.log(width, id, Date.now() - started, 'ms');
      }
      assert.deepEqual(dead, []);

      banned(seen.join('\n'), 'the window at ' + width);
      assert.deepEqual(errors, []);
      await context.close();
    }
    console.log('demo: the side menus, the tools page (36 concepts), community boards, dark mode, every click, recording-safe: ok at 1440 and 390');
  } catch (error) {
    if (page && process.env.SHOTS_DIR) await page.screenshot({path: path.join(process.env.SHOTS_DIR, 'demo-failure.png')}).catch(() => {});
    throw error;
  } finally {
    await browser.close();
    server.close();
  }
})().catch((error) => { console.error(error); process.exit(1); });
