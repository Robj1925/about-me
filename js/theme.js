// Theme: dark is the default. A saved choice ("light" or "dark") wins.
(function () {
  var root = document.documentElement;
  try { var saved = localStorage.getItem('theme'); if (saved === 'light') root.dataset.theme = 'light'; } catch (e) {}
  function ready() {
    var slot = document.querySelector('.nav-cta');
    if (!slot || document.querySelector('.theme-toggle')) return;
    var b = document.createElement('button');
    b.className = 'theme-toggle'; b.type = 'button'; b.textContent = '◐';
    b.setAttribute('aria-label', 'Switch between light and dark');
    b.addEventListener('click', function () {
      var light = root.dataset.theme === 'light';
      if (light) delete root.dataset.theme; else root.dataset.theme = 'light';
      try { localStorage.setItem('theme', light ? 'dark' : 'light'); } catch (e) {}
    });
    slot.insertBefore(b, slot.querySelector('.hamburger'));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
})();
