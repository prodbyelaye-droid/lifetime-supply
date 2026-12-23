// the page works without this file. it adds the brief count, the demo, the voice note, the kit previews and the visit counts.
(() => {
const $ = (s, r = document) => r.querySelector(s), all = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// visit counts, vercel web analytics
window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
const seen = new Set();
const count = (name, once) => { if (once && seen.has(name)) return; seen.add(name); window.va('event', {name}); };
document.addEventListener('click', e => { const b = e.target.closest('[data-ev]'); if (b) count(b.dataset.ev); });

// press the beat on the first screen and it flies down to the board
const hold = $('.hold');
if (hold && !calm) hold.addEventListener('click', e => {
  e.preventDefault(); hold.classList.add('off');
  setTimeout(() => $('#board').scrollIntoView({behavior: 'smooth'}), 400);
  setTimeout(() => hold.classList.remove('off'), 1600);
});

// the board demo
const demo = $('[data-demo]');
if (demo) {
  const pick = $('.pick', demo), track = $('.track', demo), go = $('.go', demo), fly = $('.fly', demo), live = $('.live', demo), rows = all('.track li', demo);
  let file = null, timers = [];
  const move = (el, y) => { const d = y - el.getBoundingClientRect().top; if (!calm && el.animate && d) el.animate([{transform: `translateY(${d}px)`}, {transform: 'none'}], {duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)'}); };
  const rise = (el, i) => { if (!calm && el.animate) el.animate([{transform: 'translateY(24px)', opacity: 0}, {transform: 'none', opacity: 1}], {duration: 280, delay: 60 + i * 45, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards'}); };
  const beat = () => { fly.classList.remove('up'); void fly.offsetWidth; fly.classList.add('up'); };
  const to = i => { if (i) beat(); fly.style.transform = `translateY(${rows[i].offsetTop}px)`; rows.forEach((r, k) => { r.classList.toggle('lit', k <= i); r.classList.toggle('at', k === i); }); live.textContent = $('b', rows[i]).textContent; };
  demo.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.matches('.bf')) {
      const y = b.getBoundingClientRect().top;
      demo.style.minHeight = demo.offsetHeight + 'px';
      b.closest('li').classList.add('on'); demo.dataset.step = 2; pick.hidden = false;
      move(b, y); [...pick.children].forEach(rise); count('used the demo', true);
      if (!e.detail) $('.fl', pick).focus();
    } else if (b.matches('.fl')) {
      all('.fl', pick).forEach(f => f.classList.toggle('on', f === b)); pick.classList.add('has'); file = b; go.disabled = false;
    } else if (b === go && file) {
      const from = file.getBoundingClientRect(), kind = file.classList[1];
      fly.className = 'fly ' + kind; $('use', fly).setAttribute('href', '#wave-' + kind);
      pick.hidden = true; track.hidden = false; demo.dataset.step = 3; to(0);
      const now = fly.getBoundingClientRect();
      if (!calm && fly.animate) { fly.animate([{transform: `translateY(${from.top - now.top}px)`}, {transform: 'none'}], {duration: 620, easing: 'cubic-bezier(.5,0,.2,1)'}); beat(); }
      timers = [setTimeout(to, 2000, 1), setTimeout(to, 4000, 2)];
      if (!e.detail) $('.again', track).focus({preventScroll: true});
    } else if (b.matches('.again')) {
      timers.forEach(clearTimeout); track.hidden = true; all('.on', demo).forEach(x => x.classList.remove('on')); pick.classList.remove('has'); go.disabled = true; file = null; demo.dataset.step = 1;
      if (demo.getBoundingClientRect().top < 0) demo.scrollIntoView({behavior: calm ? 'auto' : 'smooth'});
    }
  });
}

// kit previews: nothing loads from soundcloud until someone presses play
all('[data-sc]').forEach(b => b.addEventListener('click', () => {
  const list = b.closest('.kits'); let f = $('.player');
  if (!f) { f = document.createElement('iframe'); f.className = 'player'; f.allow = 'autoplay'; list.after(f); }
  f.title = b.getAttribute('aria-label');
  f.src = 'https://w.soundcloud.com/player/?url=' + encodeURIComponent('https://api.soundcloud.com/playlists/' + b.dataset.sc) + '&color=%230f3bd0&auto_play=true&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=false';
  all('li', list).forEach(li => li.classList.toggle('on', li.contains(b)));
}));

// the voice note: hidden until the file is there
const voice = $('[data-voice]');
if (voice) fetch(voice.dataset.voice, {method: 'HEAD'}).then(r => {
  if (!r.ok || !/audio|mp4|octet/.test(r.headers.get('content-type') || '')) return;
  const a = new Audio(); a.preload = 'none'; a.src = voice.dataset.voice; voice.hidden = false;
  const fill = $('.f', voice), b = $('button', voice);
  const show = () => { voice.classList.toggle('on', !a.paused); b.setAttribute('aria-label', a.paused ? 'play the voice note' : 'pause the voice note'); };
  b.addEventListener('click', () => { a.paused ? a.play() : a.pause(); count('played the voice note', true); });
  a.addEventListener('play', show); a.addEventListener('pause', show); a.addEventListener('ended', show);
  a.addEventListener('timeupdate', () => { fill.style.clipPath = `inset(0 ${100 - 100 * a.currentTime / (a.duration || 1)}% 0 0)`; });
}).catch(() => {});

// the number of briefs, from the portal. if the board can't be reached, or the count is old, the page keeps the number it came with
const spots = all('[data-briefs]'), minute = 60000;
if (spots.length) {
  const day = new Intl.DateTimeFormat('en-CA', {timeZone: 'Australia/Sydney'}), stop = new AbortController();
  setTimeout(() => stop.abort(), 8000);
  fetch('https://portal.elaye.store/api/public/brief-count', {credentials: 'omit', cache: 'no-store', signal: stop.signal}).then(r => r.ok ? r.json() : {}).then(({open, checkedAt, countedAt}) => {
    const now = Date.now();
    if (![open, checkedAt, countedAt].every(Number.isSafeInteger) || open < 10 || checkedAt > countedAt || countedAt > now + minute || now - checkedAt >= 10 * minute || now - countedAt >= 5 * minute || day.format(countedAt) !== day.format(now)) return;
    spots.forEach(s => { s.textContent = Math.floor(open / 10) * 10 + '+'; });
  }).catch(() => {});
}

// streams, asked for once a day through api/muso. if that's down, the number in the page stays
const streams = $('[data-streams]');
if (streams) fetch('/api/muso').then(r => r.ok ? r.json() : {}).then(d => { const m = Math.floor(d.streams / 1e6); if (m >= 171 && m < 1000) streams.textContent = m + ' million'; }).catch(() => {});

// things that happen when you scroll to them
if ('IntersectionObserver' in window) {
  const once = (el, share, run) => { if (!el) return; const io = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { io.disconnect(); run(); } }, {threshold: share}); io.observe(el); };
  once($('.ticket'), .5, () => count('saw the price', true));
  const one = $('.one');
  if (one) { one.classList.add('wait'); once($('.stamp', one), .7, () => { one.classList.remove('wait'); one.classList.add('hit'); }); }
  const strip = $('.strip'), near = new Set();
  const io = new IntersectionObserver(list => { list.forEach(x => near[x.isIntersecting ? 'add' : 'delete'](x.target)); strip.classList.toggle('up', !near.size); });
  if (strip) all('.hero .btns, .track .btns, .one, .price, footer').forEach(x => io.observe(x));
}

// when the price changes while the page is open, load it again. the server decides the price, not the phone's clock
const left = Number(document.documentElement.dataset.left);
if (left > 0) {
  const end = Date.now() + left + 3000, look = () => { if (Date.now() >= end) location.reload(); else if (end - Date.now() < 864e5) setTimeout(look, end - Date.now() + 50); };
  look(); addEventListener('pageshow', look); document.addEventListener('visibilitychange', () => { if (!document.hidden) look(); });
}
})();
