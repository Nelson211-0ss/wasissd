(function () {
  const headerPlaceholder = document.getElementById('header-placeholder');
  const footerPlaceholder = document.getElementById('footer-placeholder');

  function replaceFeather() {
    if (typeof feather !== 'undefined') feather.replace();
  }

  function initMobileMenu() {
    var btn = document.getElementById('hamburger-btn');
    var menu = document.getElementById('mobile-menu');
    if (!btn || !menu) return;

    function setOpen(open) {
      menu.classList.toggle('hidden', !open);
      menu.setAttribute('aria-hidden', !open ? 'true' : 'false');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) document.body.style.overflow = 'hidden';
      else document.body.style.overflow = '';
      replaceFeather();
    }

    btn.addEventListener('click', function () {
      var isOpen = !menu.classList.contains('hidden');
      setOpen(!isOpen);
    });

    menu.querySelectorAll('.mobile-nav-link').forEach(function (link) {
      link.addEventListener('click', function () { setOpen(false); });
    });

    document.addEventListener('click', function (e) {
      if (!menu.classList.contains('hidden') && !menu.contains(e.target) && !btn.contains(e.target)) {
        setOpen(false);
      }
    });
  }

  function loadComponent(url, placeholder, callback) {
    if (!placeholder) return;
    fetch(url)
      .then(function (res) { return res.text(); })
      .then(function (html) {
        placeholder.outerHTML = html;
        replaceFeather();
        if (callback) callback();
        if (url.indexOf('header') !== -1) initMobileMenu();
      })
      .catch(function () {
        placeholder.outerHTML = '<!-- Failed to load: ' + url + ' -->';
      });
  }

  loadComponent('components/header.html', headerPlaceholder);
  loadComponent('components/footer.html', footerPlaceholder, function () {
    var yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  });
})();
