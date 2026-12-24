/* the everything screen: tap any part of it and the portal window above opens on that page.
   and a page left open past the end of the launch price reloads itself, so nobody sees an old price. */
(function () {
  'use strict';
  var s = document.getElementById('everything'), win = document.getElementById('portal');
  if (s && win) s.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-ev-go]');
    if (!b) return;
    document.dispatchEvent(new CustomEvent('ltw:go', {detail: b.getAttribute('data-ev-go')}));
    var box = win.querySelector('[data-ltw]') || win, still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var r = box.getBoundingClientRect(), y = Math.max(0, r.top + window.pageYOffset - Math.max(16, (window.innerHeight - r.height) / 2));
    window.scrollTo({top: y, behavior: still ? 'auto' : 'smooth'});
    box.setAttribute('tabindex', '-1');
    try { box.focus({preventScroll: true}); } catch (x) {}
  });
  /* the first box carries the board's live count (js/brief-count.js reads it). no count, no number: it stays "artist briefs" */
  var src = document.querySelector('[data-open-briefs]'), box1 = document.querySelector('[data-ev-briefs]');
  function count() { var t = src.textContent.match(/^(\d[\d,]*\+?) live briefs?$/); if (t) box1.textContent = t[1] + ' briefs'; }
  if (src && box1) { count(); if ('MutationObserver' in window) new MutationObserver(count).observe(src, {childList: true, characterData: true, subtree: true}); }
  var m = document.querySelector('meta[name="launch-ends"]'), ms = m ? Date.parse(m.content) - Date.now() : 0;
  if (ms > 0 && ms < 2147483647) setTimeout(function () { location.reload(); }, ms + 1500);
})();
