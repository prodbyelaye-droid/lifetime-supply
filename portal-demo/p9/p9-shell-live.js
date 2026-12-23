/* The hero window's theme, as frame.js chose it (?t=dark, else light: never the visitor's own setting). The frame itself is static markup now:
   the real P9 shell, cloned from the portal (p9-shell-live.css). */
(function () {
  var t = new URLSearchParams(location.search).get('t');
  var dark = t === 'dark';
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
})();
