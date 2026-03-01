(function () {
  'use strict';

  var style = document.createElement('style');
  style.textContent = [
    '.animate-on-scroll { opacity: 0; transform: translateY(24px); transition: opacity 0.6s ease-out, transform 0.6s ease-out; }',
    '.animate-on-scroll.in-view { opacity: 1; transform: translateY(0); }',
    '.animate-on-scroll.animate-fade { transform: none; }',
    '.animate-on-scroll.animate-scale { transform: translateY(24px) scale(0.98); }',
    '.animate-on-scroll.animate-scale.in-view { transform: translateY(0) scale(1); }',
    '.animate-on-scroll.delay-1 { transition-delay: 0.1s; }',
    '.animate-on-scroll.delay-2 { transition-delay: 0.2s; }',
    '.animate-on-scroll.delay-3 { transition-delay: 0.3s; }',
    '.animate-on-scroll.delay-4 { transition-delay: 0.4s; }',
    '.animate-on-scroll.delay-5 { transition-delay: 0.5s; }',
    '.animate-on-scroll.duration-slow { transition-duration: 0.9s; }'
  ].join('\n');
  document.head.appendChild(style);

  function init() {
    var elements = document.querySelectorAll('.animate-on-scroll');
    if (!elements.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Re-run when dynamically loaded content (e.g. header) might have added new elements
  setTimeout(init, 100);
})();
