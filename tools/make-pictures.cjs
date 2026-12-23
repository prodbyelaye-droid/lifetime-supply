#!/usr/bin/env node
/* Makes the pictures that carry a price or a date, straight from lib/offer.js, so they can never disagree with the page.
     node tools/make-pictures.cjs
   Writes into assets/supply/:
     one-picture-1080x1920.png   the one picture of everything, for a story. nothing important in the top 250 or bottom 340 px
     share-launch.jpg            the link preview while the launch is on (1200 x 630)
     share.jpg                   the link preview after it
     icon-64.png, icon-180.png, favicon.ico
   The layouts are the small pages in tools/pictures/. They use the site's own stylesheet and fonts.
   Needs playwright (npm i -D playwright). Run it again whenever a price or the date changes. */
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const root = path.join(__dirname, '..');
process.chdir(root);
const { OFFER, getOffer } = require('../lib/offer');
const { values } = require('../api/landing');
const { chromium } = require('playwright');

const end = Date.parse(OFFER.ends);
const fill = (file, when) => {
  const o = getOffer(when === 'after' ? end : end - 864e5), v = values(o);
  return fs.readFileSync(path.join(__dirname, 'pictures', file), 'utf8')
    .replace(/<!--(launch|after)-->([\s\S]*?)<!--\/\1-->/g, (_, k, inside) => ((k === 'launch') === o.launch ? inside : ''))
    .replace(/\{\{(\w+)\}\}/g, (t, k) => (k in v ? v[k] : t));
};
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  const m = /^\/pictures\/([a-z-]+\.html)$/.exec(u.pathname);
  if (m) { res.writeHead(200, { 'Content-Type': types['.html'] }); return res.end(fill(m[1], u.searchParams.get('when'))); }
  const f = path.join(root, decodeURIComponent(u.pathname));
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
});

/* an .ico file is a small header in front of an ordinary png */
function ico(png, size) {
  const head = Buffer.alloc(22);
  head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4);                 // type: icon, one image
  head.writeUInt8(size, 6); head.writeUInt8(size, 7);                 // width, height
  head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12);              // planes, bits per pixel
  head.writeUInt32LE(png.length, 14); head.writeUInt32LE(22, 18);     // size, offset
  return Buffer.concat([head, png]);
}

(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port + '/pictures/';
  const out = f => path.join(root, 'assets', 'supply', f);
  const browser = await chromium.launch();
  async function shoot(page, file, w, h, scale, opts) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
    const p = await ctx.newPage();
    await p.goto(base + page, { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(400);
    const buf = await p.screenshot(Object.assign({ path: out(file) }, opts || {}));
    await ctx.close();
    console.log('  ' + file.padEnd(28) + (buf.length / 1024).toFixed(0) + ' KB');
    return buf;
  }
  await shoot('story.html', 'one-picture-1080x1920.png', 540, 960, 2);
  await shoot('share.html?when=launch', 'share-launch.jpg', 1200, 630, 1, { type: 'jpeg', quality: 86 });
  await shoot('share.html?when=after', 'share.jpg', 1200, 630, 1, { type: 'jpeg', quality: 86 });
  await shoot('icon.html', 'icon-180.png', 180, 180, 1);
  await shoot('icon.html', 'icon-64.png', 64, 64, 1);
  fs.writeFileSync(out('favicon.ico'), ico(await shoot('icon.html', 'icon-32.png', 32, 32, 1), 32));
  fs.unlinkSync(out('icon-32.png'));
  await browser.close(); server.close();
})();
