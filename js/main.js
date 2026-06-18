/* ── Grain texture ── */
(function () {
  var c = document.createElement('canvas');
  c.width = c.height = 220;
  var ctx = c.getContext('2d');
  var img = ctx.createImageData(220, 220);
  var d = img.data;
  for (var i = 0; i < d.length; i += 4) {
    var v = Math.random() * 255 | 0;
    d[i] = d[i + 1] = d[i + 2] = v;
    d[i + 3] = 18;
  }
  ctx.putImageData(img, 0, 0);
  var el = document.getElementById('grain');
  el.style.backgroundImage = 'url(' + c.toDataURL() + ')';
  el.style.backgroundSize = '220px 220px';
}());

/* ── Navbar scroll state ── */
var nav = document.getElementById('nav');
window.addEventListener('scroll', function () {
  nav.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

/* ── Mobile menu toggle ── */
var hamburger = document.getElementById('hamburger');
var navLinks  = document.getElementById('nav-links');

hamburger.addEventListener('click', function () {
  var open = navLinks.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
});

navLinks.querySelectorAll('a').forEach(function (a) {
  a.addEventListener('click', function () {
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});
