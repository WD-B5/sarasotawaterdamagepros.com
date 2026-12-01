(function () {
  var btn = document.querySelector('.menubtn');
  var menu = document.getElementById('mainmenu');
  if (btn && menu) {
    btn.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
  }
  var drops = document.querySelectorAll('.has-drop > button');
  drops.forEach(function (b) {
    b.addEventListener('click', function (e) {
      var li = b.parentElement;
      var open = li.classList.toggle('open');
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      drops.forEach(function (o) {
        if (o !== b) { o.parentElement.classList.remove('open'); o.setAttribute('aria-expanded', 'false'); }
      });
      e.stopPropagation();
    });
  });
  document.addEventListener('click', function () {
    drops.forEach(function (o) { o.parentElement.classList.remove('open'); o.setAttribute('aria-expanded', 'false'); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      drops.forEach(function (o) { o.parentElement.classList.remove('open'); o.setAttribute('aria-expanded', 'false'); });
    }
  });
})();
