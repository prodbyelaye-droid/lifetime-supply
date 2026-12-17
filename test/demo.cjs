/* The click-around portal window on the sales page (js/l4-live-2211.js, css/l4-live-2211.css), as brought up to the
 * portal of Thu 17 Dec 2026: the one menu, the tools page and his "POLISHING. COMING ASAP. BUG FIXES" cards, community
 * boards, and each page added since 10 Dec under its own line.
 * It checks: the one menu line by line, each line opening its page and lit there, its top lines kept in view · every one
 * of the 36 concepts is on the tools home, word for word as the script's PORTAL block holds it
 * (test/demo-portal-words.cjs --check proves that block against the portal's files) · his card carries no link · every
 * "open" lands on a page · adding an artist works in the page · dark mode · no button in the window is a dead click · no
 * name from the portal's pictures,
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
// the portal's one menu tonight (lib/one-menu.ts at main 47ff9bb0, read into PORTAL.menu by test/demo-portal-words.cjs):
// the three lines kept at its top, each job's heading over its lines, then all tools and the app at its foot
const ONE_MENU = ['home', 'your day', 'the week’s work', 'make', 'vault', 'kits', 'loop renamer', 'the board', 'briefs', 'match to the brief', 'my board', 'community boards', 'send & follow up', 'submissions', 'pack check', 'follow-ups due', 'contacts', 'sends & packs', 'post', 'name & tag', 'beat to video', 'get paid', 'business', 'learn', 'mentorship', 'guides', 'the room', 'the room', 'weekly flip', 'ideas', 'all tools', 'the app'];
assert.deepEqual([...PORTAL.menu.top.map((l) => l.label), ...PORTAL.menu.groups.flatMap((g) => [g.title, ...g.lines.map((l) => l.label)]), ...PORTAL.menu.foot.map((l) => l.label)], ONE_MENU);
// his card for members tonight: everything not on yet (the live tools page, 17 Dec)
const MUST_BE_SOON = ['upload scheduler', 'the phone app'];
const BZ_MENU = ['all pages', 'money', 'invoices', 'people', 'clients', 'contacts', 'songs', 'placements', 'splits', 'your business'];
const MUST_BE_OPEN = ['pack check', 'sends & follow-ups', 'follow-ups due', 'the vault', 'kits', 'loop renamer', 'name & tag', 'the board', 'match to the brief', 'community boards', 'the community tab', 'your day', 'the app', 'the classes', 'business', 'the room', 'collabs & splits', 'vote on what\'s next', 'hear it over your beat', 'beat to video', 'timestamped notes', 'the weekly flip', 'the rest of your day', 'your own board', 'update your send', 'pack link', 'your member page', 'the week’s work', 'your path'];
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
// (the portal's own placeholder in the link field reads "https://drive.google.com/…": words in an empty field, never opened; it is taken out before the count)
assert.ok(source.includes(PORTAL.more.brief.linkPh) && source.split('drive.google.com').length === 2, 'drive.google.com is in the script outside the link field\'s placeholder');
assert.deepEqual([...new Set(source.split(PORTAL.more.brief.linkPh).join('').match(/https?:\/\/[a-z0-9.-]+/g))].sort(), ['https://api.soundcloud.com', 'https://w.soundcloud.com']);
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

      // 1. the portal's one menu as it is tonight: the same names in the same order; each line opens its own page and is the
      // lit one there (business opens its own menu, as in the portal); the top lines stay at the top while the rest scrolls,
      // and a lit line low in the menu is scrolled into view under them
      await openMenu();
      assert.deepEqual(await text(menu + ' .ltw-nav :is(button, p)'), ONE_MENU);
      assert.equal(await w.locator(menu + ' .ltw-one-top').evaluate((el) => getComputedStyle(el).position), 'sticky');
      await keep();
      const lineIds = await w.locator(menu + ' .ltw-nav [data-line]').evaluateAll((els) => els.map((el) => [el.getAttribute('data-line'), el.textContent.trim()]));
      assert.equal(lineIds.length, 25);
      for (const [id, label] of lineIds) {
        await openMenu();
        await w.locator(menu + ' [data-line="' + id + '"]').click();
        if (id !== 'home') assert.notEqual(await pageId(), 'home', label + ' went nowhere');
        assert.ok((await text('.ltw-page :is(h2, .ltw-big, .ltw-h3)')).join('').length > 2, label + ' opened an empty page');
        await openMenu();
        const lit = await text(menu + ' .ltw-nav [aria-current="page"]');
        assert.deepEqual(lit, [id === 'business' ? PORTAL.more.bz.menu.invoices : label], label + ' is not the lit line on its page');
        const seen = await w.locator(menu + ' .ltw-nav').evaluate((nav) => {
          const on = nav.querySelector('[aria-current="page"]').getBoundingClientRect(), box = nav.getBoundingClientRect(), top = nav.querySelector('.ltw-one-top');
          return on.top >= (top && !top.contains(nav.querySelector('[aria-current="page"]')) ? top.getBoundingClientRect().bottom - 1 : box.top - 1) && on.bottom <= box.bottom + 1;
        });
        assert.ok(seen, 'the lit line ' + label + ' is not in view in the menu');
        await closeMenu();
        await home();
      }

      // 2. the tools home: the menu's "all tools" line
      await go('tools');
      assert.equal(await pageId(), 'tools');
      assert.equal((await text('.ltw-tm > .ltw-big'))[0], PORTAL.menu.foot.find((l) => l.id === 'all-tools').label);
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
      // a long typed name keeps to its own row on the card (Bugbot on #61)
      const fit = await w.locator('.ltw-cb-card .ltw-cb-typed').first().evaluate((el) => { const n = el.getBoundingClientRect(), via = el.closest('.ltw-cb-card').querySelector('.ltw-cb-via').getBoundingClientRect(); return n.bottom <= via.top + 1; });
      assert.ok(fit, 'a typed name runs over the via line');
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
      // back from a member's board to the room view and then to everyone's board shows everyone's again (Bugbot on #61)
      if (!phone) {
        const all = await w.locator('.ltw-cb-card2').count();
        await w.locator('[data-cbby]').first().click();
        assert.equal(await pageId(), 'boards');
        const mine = await w.locator('.ltw-cb-card').count();
        await w.locator('.ltw-hist').first().click();
        assert.equal(await pageId(), 'boards-room');
        await w.locator('.ltw-hist').first().click();
        assert.equal(await pageId(), 'boards');
        assert.ok(await w.locator('.ltw-cb-card').count() > mine, 'back shows the member\'s board, not everyone\'s');
        assert.ok(all >= 1);
        // the board that was picked is where "back" from an artist returns to (Bugbot on #62)
        const every = await w.locator('.ltw-cb-card').count();
        await w.locator('[data-act="cbby"]').click();
        const mineOnly = await w.locator('.ltw-cb-card').count();
        assert.ok(mineOnly >= 1 && mineOnly < every);
        await w.locator('.ltw-cb-card').first().click();
        assert.equal(await pageId(), 'boards-artist');
        await w.locator('.ltw-hist').first().click();
        assert.equal(await pageId(), 'boards');
        assert.equal(await w.locator('.ltw-cb-card').count(), mineOnly, 'back from an artist opens a different board');
        await w.locator('[data-act="cbby"]').click();
        assert.equal(await w.locator('.ltw-cb-card').count(), every);
      }
      // and the side menu's "community boards" is everyone's board, also right after one member's board was open
      if (await pageId() !== 'boards-room') await w.getByRole('button', {name: B.roomLink + ' ›', exact: true}).click();
      await w.locator('[data-cbby]').first().click();
      assert.equal(await pageId(), 'boards');
      const oneBoard = await w.locator('.ltw-cb-card').count();
      await go('boards');
      assert.equal(await pageId(), 'boards');
      assert.ok(await w.locator('.ltw-cb-card').count() > oneBoard, 'the side menu opens the member\'s board, not everyone\'s');
      await keep();
      await home();

      // 3b. business: its own side menu, and each page's title and line as the portal has them; every name a blur bar
      const M = PORTAL.more;
      await go('business');
      assert.equal(await pageId(), 'bz-invoices');
      await openMenu();
      assert.deepEqual(await text(menu + ' .ltw-nav > :is(button, p)'), BZ_MENU);
      for (const k of ['invoices', 'clients', 'contacts', 'placements', 'splits', 'settings']) {
        await go('bz-' + k);
        assert.equal(await pageId(), 'bz-' + k);
        assert.deepEqual(await text('.ltw-bz-head :is(h2, .ltw-sub)'), [M.bz[k].title + '.', M.bz[k].line]);
        assert.ok(await w.locator('.ltw-page .ltw-blur').count() >= 1, k + ' shows no made-up row');
        await keep();
      }
      await go('bz-invoices');
      assert.equal(await w.locator('.ltw-bz-tr:not(.ltw-bz-th)').count(), 3);
      assert.equal(await w.locator('.ltw-bz-tr:not(.ltw-bz-th) > :first-child .ltw-blur').count(), 3, 'a client name is not a blur bar');
      await w.locator('[data-act="bzhide"]').click();
      assert.equal(await w.locator('.ltw-bz-amt .ltw-blur').count(), 3);
      assert.deepEqual(await text('[data-act="bzhide"]'), [M.bz.invoices.show]);
      await w.locator('[data-act="bzhide"]').click();
      await go('home');
      assert.equal(await pageId(), 'home');

      // 3c. your day: "open" on sends & follow-ups shows the send form, which saves in the page; follow-ups due has its own view
      await go('tools'); await closeMenu();
      await w.locator('.ltw-tm-go', {hasText: PORTAL.groups.flatMap((g) => g.concepts).find((c) => c.id === 'sends-follow-ups').name}).first().click();
      assert.equal(await pageId(), 'day');
      assert.equal(await w.locator('[data-form="logsend"]').count(), 1);
      await w.locator('[data-sendwho]').fill('Someone <i>typed</i>');
      await w.locator('[data-sendwhat]').fill('three loops');
      await w.locator('[data-pick="where:1"]').click();
      await w.getByRole('button', {name: M.day.save, exact: true}).click();
      assert.equal(await w.locator('[data-form="logsend"]').count(), 0);
      assert.ok((await text('.ltw-day .ltw-cb-msg'))[0].startsWith(M.day.saved.split('{who}')[0] + 'Someone <i>typed</i>'));
      assert.equal(await w.locator('.ltw-day .ltw-cb-msg i').count(), 0);
      assert.ok((await text('[data-act="sendopen"]'))[0].includes('1 ' + M.day.sentToday));
      await keep();
      await go('tools'); await closeMenu();
      await w.locator('.ltw-tm-go', {hasText: PORTAL.tool['follow-ups'].name}).first().click();
      assert.equal(await pageId(), 'day');
      assert.deepEqual(await text('.ltw-day .ltw-h3'), [M.day.due.title]);
      assert.deepEqual(await text('.ltw-due-intro'), [M.day.due.intro]);
      assert.equal(await w.locator('.ltw-due').count(), 2);
      assert.equal(await w.locator('.ltw-due > p:first-child .ltw-blur').count(), 3, 'a name on follow-ups due is not a blur bar');
      await keep();
      if (!phone) {
        // back from another page returns to follow-ups due, not to today (Bugbot on #62)
        await go('guides');
        assert.equal(await pageId(), 'guides');
        await w.locator('.ltw-hist').first().click();
        assert.equal(await pageId(), 'day');
        assert.deepEqual(await text('.ltw-day .ltw-h3'), [M.day.due.title]);
        assert.equal(await w.locator('.ltw-due').count(), 2);
      }
      await w.locator('[data-due]').first().click();
      assert.equal(await w.locator('.ltw-due').count(), 1);
      await w.locator('.ltw-day .ltw-back').click();
      assert.equal(await w.locator('.ltw-due').count(), 0);
      await home();

      // 3d. the room: the door, the six channels, share a win, the directory, a split draft that saves in the page
      await go('room'); await closeMenu();
      assert.deepEqual(await text('.ltw-page > :is(h2, .ltw-sub)'), [M.room.title, M.room.blurb]);
      assert.deepEqual(await text('.ltw-rm-h'), [M.room.wins, M.room.share, M.room.dir, M.room.drafts]);
      const winsBefore = await w.locator('.ltw-rm-card').nth(1).locator('.ltw-row').count();
      await w.locator('[data-act="win"]').click();
      assert.equal(await w.locator('.ltw-rm-card').nth(1).locator('.ltw-row').count(), winsBefore + 1);
      assert.equal(await w.locator('.ltw-rm-row').count(), 4);
      assert.equal(await w.locator('.ltw-rm-row .ltw-rm-who .ltw-blur').count(), 4, 'a member in the directory is not a blur bar');
      await w.locator('[data-draft="0"]').click();
      await w.locator('[data-drafttitle]').fill('A <b>Song</b>');
      await w.getByRole('button', {name: M.room.save, exact: true}).click();
      assert.deepEqual(await text('.ltw-rm-draft .ltw-cb-typed'), ['A <b>Song</b>']);
      assert.equal(await w.locator('.ltw-rm-draft b').count(), 0);
      await keep();
      await go('guides'); await closeMenu();
      assert.deepEqual(await text('.ltw-guide'), M.guides.list);
      await keep();
      await home();

      // 3f. the briefs number the demo carries is his public line, 230+, on home and on the board's corner
      assert.ok((await w.locator('.ltw-page').innerText()).includes('230+ live'), 'home does not say 230+ live');
      await go('briefs'); await closeMenu();
      assert.ok((await w.locator('.ltw-page').innerText()).includes('230+ live briefs'), 'the board does not say 230+ live briefs');
      assert.ok(!source.includes('160+'), 'the old 160+ is still in the script');
      await home();

      // 3e. a brief's send card: the portal's own words with uploads on and zip off; a file, then a link, both to the end
      {
        const F = M.brief;
        await go('briefs'); await closeMenu();
        await w.locator('.ltw-bcard').first().click();
        assert.equal(await pageId(), 'brief');
        assert.deepEqual(await text('.ltw-send-h'), [F.title]);
        assert.deepEqual(await text('.ltw-send-line'), [F.line]);
        assert.deepEqual(await text('.ltw-send-src .ltw-chip'), F.sources);
        assert.deepEqual(await text('.ltw-dropz > span, .ltw-dropz > small'), [F.drop, F.kinds]);
        assert.equal(await w.locator('[data-file]').getAttribute('accept'), '.mp3,.wav,audio/mpeg,audio/wav');
        assert.deepEqual(await text('.ltw-send .ltw-field > span'), [F.ig, F.type, F.bpm, F.key, F.notes, F.credits]);
        assert.deepEqual(await w.locator('[data-sv="type"] option').allTextContents(), [''].concat(F.types));
        assert.deepEqual(await w.locator('[data-sv="key"] option').allTextContents(), [''].concat(F.keys));
        assert.equal(await w.locator('[data-sv="ig"]').inputValue(), '', 'the instagram handle is filled in for the visitor');
        assert.equal(await w.locator('[data-sv="ig"]').getAttribute('placeholder'), F.igPh);
        assert.equal(await w.locator('[data-sv="notes"]').getAttribute('placeholder'), F.notesPh);
        assert.equal(await w.locator('[data-sv="credits"]').getAttribute('placeholder'), F.creditsPh);
        assert.deepEqual(await text('.ltw-mine'), [F.mine + ' ' + F.mineSub]);
        assert.deepEqual(await text('.ltw-submit'), [F.submit]);
        assert.deepEqual(await text('.ltw-send-foot'), [F.foot]);
        assert.ok(!/zip/i.test(await w.locator('.ltw-page').innerText()), 'a brief names zip, which members do not have tonight');
        assert.ok(await w.locator('.ltw-submit').isDisabled());
        await keep();
        // a file dropped on the card while notes are being typed: it is taken, and the caret stays in notes with what was typed
        await w.locator('[data-sv="notes"]').fill('warm keys');
        await page.evaluate(() => { const dt = new DataTransfer(); dt.items.add(new File(['x'], 'dropped.wav', {type: 'audio/wav'})); document.querySelector('.ltw [data-drop]').dispatchEvent(new DragEvent('drop', {bubbles: true, cancelable: true, dataTransfer: dt})); });
        assert.deepEqual(await text('.ltw-chosen b'), ['dropped.wav']);
        assert.equal(await page.evaluate(() => document.activeElement && document.activeElement.getAttribute('data-sv')), 'notes', 'a repaint takes the caret out of the field being typed in');
        assert.equal(await w.locator('[data-sv="notes"]').inputValue(), 'warm keys');
        // a zip is turned away in the portal's words; an mp3 is taken, by its name only
        await w.locator('[data-file]').setInputFiles({name: 'stems.zip', mimeType: 'application/zip', buffer: Buffer.from('x')});
        assert.deepEqual(await text('.ltw-send-err'), [F.wrongKind]);
        assert.ok(await w.locator('.ltw-submit').isDisabled());
        await w.locator('[data-file]').setInputFiles({name: 'my beat <b>1</b>.mp3', mimeType: 'audio/mpeg', buffer: Buffer.from('x')});
        assert.deepEqual(await text('.ltw-chosen b'), ['my beat <b>1</b>.mp3']);
        assert.equal(await w.locator('.ltw-chosen b b').count(), 0);
        assert.deepEqual(await text('.ltw-dropz > small'), [F.ready, F.another]);
        assert.equal(await w.locator('.ltw-send-err').count(), 0);
        // the tick is asked for before it sends
        await w.locator('.ltw-submit').click();
        assert.deepEqual(await text('[data-minemiss]'), [F.mineMissing]);
        assert.equal(await w.locator('.ltw-receipt').count(), 0);
        await w.locator('[data-mine]').check();
        assert.equal(await w.locator('[data-minemiss]').count(), 0);
        await w.locator('.ltw-submit').click();
        // while it sends the card holds still: the other side cannot be picked, and what goes in is the file that was sent
        await w.locator('[data-sendsrc="link"]').click();
        assert.deepEqual(await text('.ltw-send-src .ltw-chip.is-on'), [F.sources[0]]);
        await w.locator('.ltw-receipt').waitFor();
        assert.deepEqual(await text('.ltw-receipt-h'), [F.done.replace('{n}', '3')]);
        assert.deepEqual(await text('.ltw-receipt > .ltw-dim'), [F.doneLine]);
        assert.deepEqual(await text('.ltw-receipt .ltw-pill'), [F.track]);
        await keep();
        await w.locator('.ltw-receipt .ltw-pill').click();
        assert.equal(await pageId(), 'subs');
        assert.ok((await text('.ltw-subdet > .ltw-dim'))[0].startsWith('#3,'), 'my submissions gives the send another number than its card did');
        assert.ok((await w.locator('.ltw-subdet').innerText()).includes('my beat'), 'my submissions does not name the file that was sent');
        // the link side, on another brief; what was typed stays when the side is switched
        await go('briefs'); await closeMenu();
        await w.locator('.ltw-bcard').nth(1).click();
        await w.locator('[data-sendsrc="link"]').click();
        assert.deepEqual(await text('.ltw-send .ltw-field > span'), [F.ig, F.link, F.type, F.bpm, F.key, F.notes, F.credits]);
        assert.equal(await w.locator('[data-link]').getAttribute('placeholder'), F.linkPh);
        assert.deepEqual(await text('.ltw-send-help'), [F.linkHelp]);
        assert.ok(await w.locator('.ltw-submit').isDisabled());
        await w.locator('[data-sv="ig"]').fill('@a_visitor');
        await w.locator('[data-sv="type"]').selectOption(F.types[1]);
        await w.locator('[data-sv="bpm"]').fill('9o5');
        assert.equal(await w.locator('[data-sv="bpm"]').inputValue(), '95');
        await w.locator('[data-link]').fill('https://example.com/pack');
        await w.locator('[data-mine]').check();
        await keep();
        await w.locator('[data-sendsrc="upload"]').click();
        assert.ok(await w.locator('.ltw-submit').isDisabled());
        await w.locator('[data-sendsrc="link"]').click();
        assert.equal(await w.locator('[data-sv="ig"]').inputValue(), '@a_visitor');
        assert.equal(await w.locator('[data-sv="type"]').inputValue(), F.types[1]);
        assert.equal(await w.locator('[data-link]').inputValue(), 'https://example.com/pack');
        assert.ok(await w.locator('[data-mine]').isChecked());
        await w.locator('.ltw-submit').click();
        await w.locator('.ltw-receipt').waitFor();
        assert.deepEqual(await text('.ltw-receipt-h'), [F.done.replace('{n}', '4')]);
        await home();
      }

      // 4. dark mode keeps working
      await w.locator('.ltw-theme').click();
      assert.equal(await w.getAttribute('data-theme'), 'dark');
      await w.locator('.ltw-theme').click();
      assert.equal(await w.getAttribute('data-theme'), 'light');

      // 5. no dead click: on every page, every button changes what the window shows
      const routes = {
        home: [], day: ['day'], week: ['week'], matcher: ['matcher'], mine: ['mine'], contacts: ['contacts'], packs: ['packs'], flip: ['flip'], ideas: ['ideas'], 'tool:pack-check': ['tool:pack-check'], briefs: ['briefs'], subs: ['subs'], vault: ['vault'], kits: ['kits'], mentor: ['mentor'], guides: ['guides'], room: ['room'], app: ['app'],
        'bz-invoices': ['business'], 'bz-clients': ['business', 'bz-clients'], 'bz-contacts': ['business', 'bz-contacts'], 'bz-placements': ['business', 'bz-placements'], 'bz-splits': ['business', 'bz-splits'], 'bz-settings': ['business', 'bz-settings'],
        tools: ['tools'], 'tool:session': ['tools', '>tool:session'], boards: ['boards'], 'boards-add': ['boards', '>boards-add'], 'boards-room': ['boards', '>boards-room'], brief: ['briefs', '>>.ltw-bcard'], 'boards-artist': ['boards', '>>.ltw-cb-card'],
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
            const info = await button.evaluate((el) => ({off: el.disabled || !el.getClientRects().length, current: el.getAttribute('aria-current') === 'page', what: (el.getAttribute('data-go') || el.getAttribute('data-act') || el.className) + ' "' + el.textContent.trim().slice(0, 30) + '"', submit: el.type === 'submit', play: el.hasAttribute('data-play'), go: el.getAttribute('data-go'), picked: el.matches('.ltw-chip.is-on:is([data-pick], [data-bzf], [data-bzt], [data-bzs], [data-sendsrc])')}));
            // a line for the page you are on, the choice already picked, a form's button with nothing typed and the audio buttons are not dead clicks
            if (info.off || info.current || info.picked || info.submit || info.play || info.go === id || (id === 'home' && info.go === 'home')) continue;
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
    console.log('demo: the one menu (25 lines, each lit on its page), the tools page (36 concepts), community boards, business, your day\'s sends, the room, guides, a brief\'s send card, dark mode, every click, recording-safe: ok at 1440 and 390');
  } catch (error) {
    if (page && process.env.SHOTS_DIR) await page.screenshot({path: path.join(process.env.SHOTS_DIR, 'demo-failure.png')}).catch(() => {});
    throw error;
  } finally {
    await browser.close();
    server.close();
  }
})().catch((error) => { console.error(error); process.exit(1); });
