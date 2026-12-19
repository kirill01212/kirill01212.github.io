// Phone menu: one toggle button + #site-nav panel. Keyboard: Enter/Space toggles, Escape closes and
// returns focus to the button. Without JS the links simply wrap under the brand (see .no-js in style.css).
(function () {
  var btn = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (!btn || !nav) return;

  function setOpen(open, focusButton) {
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    nav.classList.toggle('is-open', open);
    if (!open && focusButton) btn.focus();
  }

  btn.addEventListener('click', function () {
    var open = btn.getAttribute('aria-expanded') !== 'true';
    setOpen(open);
    if (open) { var first = nav.querySelector('a'); if (first) first.focus(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') setOpen(false, true);
  });
  // close after choosing a link or clicking outside the header
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('click', function (e) {
    if (btn.getAttribute('aria-expanded') === 'true' && !e.target.closest('.masthead')) setOpen(false);
  });
  // leaving the menu with Tab closes it
  nav.addEventListener('focusout', function (e) {
    if (e.relatedTarget && !nav.contains(e.relatedTarget) && e.relatedTarget !== btn) setOpen(false);
  });
  // back to the desktop layout: reset state
  var mq = window.matchMedia('(min-width: 721px)');
  (mq.addEventListener ? mq.addEventListener.bind(mq, 'change') : mq.addListener.bind(mq))(function (ev) {
    if (ev.matches) setOpen(false);
  });
})();
