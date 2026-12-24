/* 5 Dec merge: the L3 section (#inside, #stats, #features) is folded into #flow (PAGE.md section 4); this now checks that it is gone.
 * Before: redesign 1112: the old #features evervault cards are gone; #inside, #stats and #features are one L3 section.
 * This checks that section: the three ids land inside it, the published areas are tabs with one open, the counter keeps
 * "3,500+ sounds." for readers, and nothing scrolls sideways at 1440, 390 and 320. Serves the worktree itself. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
process.chdir(path.join(__dirname, '..'));
const types = {'.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp4': 'video/mp4', '.woff2': 'font/woff2'};
const server = http.createServer((req, res) => {
  let pathname = new URL(req.url, 'http://localhost').pathname;
  if (pathname === '/') pathname = '/index.html';
  const file = path.join(process.cwd(), decodeURIComponent(pathname));
  if (!file.startsWith(process.cwd() + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, {'Content-Type': types[path.extname(file)] || 'text/html'});
  fs.createReadStream(file).pipe(res);
});
(async () => {
  server.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  const base = process.env.TEST_URL || `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch({headless: true, channel: process.env.PW_CHANNEL || undefined});
  try {
    for (const width of [1440, 390, 320]) {
      const context = await browser.newContext({viewport: {width, height: width < 700 ? 844 : 900}, reducedMotion: 'reduce'});
      const page = await context.newPage(), errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto(base, {waitUntil: 'load'});
      // 5 Dec merge: PAGE.md section 4 (his yes, 2 Dec 17:31) folds "everything. day one." (#inside, #stats, #features) into #flow, so the block is gone and the nav lands on #flow
      assert.equal(await page.locator('#inside, #stats, #features').count(), 0, 'the L3 block is folded into #flow');
      assert.equal(await page.locator('#flow').count(), 1);
      assert.equal(await page.locator('nav.nav a[href="#everything"]').count(), 1, 'what\'s inside lands on #everything (24 Dec)');
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false, 'no sideways scroll at ' + width);
      assert.deepEqual(errors, []);
      console.log(`PASS L3 folded ${width}`); await context.close();
    }
  } finally { await browser.close(); server.close(); }
})().catch((error) => { console.error(error); process.exit(1); });
