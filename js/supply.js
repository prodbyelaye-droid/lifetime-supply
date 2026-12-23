/* lifetime supply: the page's one script. Nothing here is needed to read the page or to buy.
   It counts five things, keeps the brief count live, runs the voice note and the kit previews,
   and reloads an open tab the moment the launch ends. */
(function () {
  'use strict';
  var doc = document;

  /* 1. counting (Vercel Web Analytics). Five events: saw the price, pressed buy lifetime, pressed buy monthly,
        pressed DM, used the demo. Calls queue up until the analytics script has loaded. */
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  var once = {};
  function count(name, data, onlyOnce) {
    if (onlyOnce) { if (once[name]) return; once[name] = 1; }
    try { window.va('event', { name: name, data: data || {} }); } catch (e) {}
  }
  doc.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-press]') : null;
    if (!el) return;
    var what = el.getAttribute('data-press');           // "buy lifetime" | "buy monthly" | "dm"
    count(what === 'dm' ? 'pressed DM' : 'pressed ' + what, { where: el.getAttribute('data-where') || '' });
  });
  var price = doc.getElementById('price');
  if (price && 'IntersectionObserver' in window) {
    var seen = new IntersectionObserver(function (entries) {
      if (entries.some(function (x) { return x.isIntersecting; })) { count('saw the price', null, true); seen.disconnect(); }
    }, { threshold: 0.35 });
    seen.observe(price);
  }

  /* the top bar gets its buy button once the first screen's own button has scrolled away,
     and steps aside while the one picture fills the screen, so the picture is clean */
  (function () {
    var bar = doc.getElementById('top'), first = doc.querySelector('[data-where="first"]'), pic = doc.getElementById('all');
    if (!bar || !first || !('IntersectionObserver' in window)) return;
    var leaving;
    new IntersectionObserver(function (es) {
      var e = es[es.length - 1], on = !e.isIntersecting && e.boundingClientRect.top < 0;
      clearTimeout(leaving);
      if (on) { bar.classList.remove('is-out'); bar.classList.add('is-on'); return; }
      if (!bar.classList.contains('is-on')) return;
      bar.classList.add('is-out');                       // slide away, then hand the bar back to the first screen
      leaving = setTimeout(function () { bar.classList.remove('is-on', 'is-out'); }, 200);
    }).observe(first);
    if (pic) new IntersectionObserver(function (es) {
      bar.classList.toggle('is-off', es[es.length - 1].intersectionRatio >= 0.6);
    }, { threshold: [0.5, 0.6, 0.7] }).observe(pic);
  })();

  /* 2. the board demo sits in a frame. it tells us when someone uses it, and we pass it the live brief count. */
  var demo = doc.getElementById('demo-frame');
  var briefs = '';
  function tellDemo() { if (demo && briefs) try { demo.contentWindow.postMessage({ ls: 'count', text: briefs }, '*'); } catch (e) {} }
  window.addEventListener('message', function (e) {
    var d = e.data;
    if (!d || d.ls !== 'demo' || !demo || e.source !== demo.contentWindow) return;
    if (d.ready) return tellDemo();
    if (d.step === 1) count('used the demo', null, true);
    if (d.done) count('finished the demo', null, true);
  });

  /* 3. the live brief count, from the portal. Anything odd, slow or stale and the page keeps saying 230+. */
  (function () {
    var spots = doc.querySelectorAll('[data-briefs]');
    if (!spots.length || !window.fetch) return;
    var minute = 60000;
    var ctl = 'AbortController' in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 8000);
    fetch('https://portal.elaye.store/api/public/brief-count', { credentials: 'omit', cache: 'no-store', signal: ctl ? ctl.signal : undefined })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        clearTimeout(timer);
        var now = Date.now();
        if (!j || !Number.isSafeInteger(j.open) || j.open < 10 || !Number.isSafeInteger(j.checkedAt) || !Number.isSafeInteger(j.countedAt) ||
            j.checkedAt > j.countedAt || j.countedAt > now + minute || now - j.checkedAt >= 10 * minute || now - j.countedAt >= 5 * minute) return;
        briefs = Math.floor(j.open / 10) * 10 + '+';
        for (var i = 0; i < spots.length; i++) spots[i].textContent = briefs;
        tellDemo();
      })
      .catch(function () {});
  })();

  /* 4. the voice note. The player stays hidden until assets/voice/elaye.m4a is really there. */
  (function () {
    var box = doc.getElementById('voice');
    if (!box || !window.fetch) return;
    var src = box.getAttribute('data-src');
    fetch(src, { method: 'HEAD' }).then(function (r) {
      var type = r.headers.get('content-type') || '';
      if (!r.ok || !/^(audio|video)\//.test(type)) return;
      var audio = new Audio(); audio.preload = 'metadata'; audio.src = src;
      var btn = box.querySelector('[data-voice-play]'), bar = box.querySelector('[data-voice-bar]'), time = box.querySelector('[data-voice-time]');
      function clock(s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
      function draw() {
        var d = audio.duration, t = audio.currentTime;
        if (bar && d) bar.style.transform = 'scaleX(' + Math.min(1, t / d) + ')';
        if (time && isFinite(d)) time.textContent = clock(audio.paused && !t ? d : d - t);
      }
      btn.addEventListener('click', function () {
        if (audio.paused) { audio.play().catch(function () {}); count('played the voice note', null, true); } else audio.pause();
      });
      audio.addEventListener('play', function () { box.classList.add('is-playing'); btn.setAttribute('aria-label', 'pause the voice note'); });
      audio.addEventListener('pause', function () { box.classList.remove('is-playing'); btn.setAttribute('aria-label', 'play the voice note'); });
      audio.addEventListener('ended', function () { audio.currentTime = 0; draw(); });
      audio.addEventListener('timeupdate', draw);
      audio.addEventListener('loadedmetadata', draw);
      box.hidden = false;
    }).catch(function () {});
  })();

  /* 5. kit previews. The SoundCloud player only loads when someone asks to hear a kit. */
  doc.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-hear]') : null;
    if (!b) return;
    var slot = doc.getElementById('kit-player');
    if (!slot) return;
    var id = b.getAttribute('data-hear');
    slot.innerHTML = '';
    var f = doc.createElement('iframe');
    f.title = b.getAttribute('data-title') + ' previews';
    f.allow = 'autoplay; encrypted-media';
    f.src = 'https://w.soundcloud.com/player/?url=' + encodeURIComponent('https://api.soundcloud.com/playlists/' + id) +
      '&color=%23e2481f&auto_play=true&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=false';
    slot.appendChild(f);
    slot.hidden = false;
    var all = doc.querySelectorAll('[data-hear]');
    for (var i = 0; i < all.length; i++) all[i].setAttribute('aria-pressed', all[i] === b ? 'true' : 'false');
    count('heard a kit', { kit: b.getAttribute('data-title') || '' });
  });

  /* 6. the launch ends on the server's clock. An open tab reloads itself at that moment to show the new price. */
  (function () {
    var mark = doc.querySelector('meta[name="offer-refresh-at"]');
    if (!mark) return;
    var wait = Number(mark.getAttribute('data-delay-ms')), began = performance.now();
    if (!(wait >= 0)) return;
    function go() { if (performance.now() - began >= wait) location.reload(); }
    setTimeout(go, Math.min(wait + 1000, 2147483647));
    doc.addEventListener('visibilitychange', function () { if (!doc.hidden) go(); });
  })();
})();
