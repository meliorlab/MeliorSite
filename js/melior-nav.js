(function () {
  // Toggle dark glassmorphism on the nav bar once the page is scrolled.
  function initScrolledNav() {
    var nav = document.querySelector('.nav-bar-section');
    if (!nav) return;
    function scrollTop() {
      return window.pageYOffset ||
        (document.scrollingElement && document.scrollingElement.scrollTop) ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;
    }
    function onScroll() {
      nav.classList.toggle('scrolled', scrollTop() > 20);
    }
    // Native scroll (Webflow pages) — capture phase catches non-window scrollers too.
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('scroll', onScroll, { passive: true, capture: true });
    // Lenis smooth-scroll (the dotlogics service pages) drives scroll via rAF,
    // so hook its event too. `typeof` guard avoids a ReferenceError elsewhere.
    try {
      var lenisInstance = (typeof lenis !== 'undefined' && lenis) ||
        (window.lenis) || null;
      if (lenisInstance && typeof lenisInstance.on === 'function') {
        lenisInstance.on('scroll', onScroll);
      }
    } catch (e) {}
    onScroll();
  }

  // Hover-activated services mega-menu. The panel is relocated to <body>
  // so the scrolled nav's backdrop-filter doesn't break its positioning.
  function initMegaMenu() {
    var nav = document.querySelector('.nav-bar-section');
    document.querySelectorAll('.melior-nav-dropdown').forEach(function (dd) {
      var panel = dd.querySelector('.melior-megamenu');
      var trigger = dd.querySelector('.melior-megamenu__trigger');
      if (!panel) return;
      document.body.appendChild(panel);
      var closeTimer;

      function position() {
        var top = nav ? nav.getBoundingClientRect().bottom : 72;
        panel.style.top = (top + 10) + 'px';
      }
      function open() {
        clearTimeout(closeTimer);
        position();
        panel.classList.add('is-open');
        dd.classList.add('is-open');
        if (trigger) trigger.setAttribute('aria-expanded', 'true');
      }
      function scheduleClose() {
        closeTimer = setTimeout(function () {
          panel.classList.remove('is-open');
          dd.classList.remove('is-open');
          if (trigger) trigger.setAttribute('aria-expanded', 'false');
        }, 140);
      }

      [dd, panel].forEach(function (el) {
        el.addEventListener('mouseenter', open);
        el.addEventListener('mouseleave', scheduleClose);
        el.addEventListener('focusin', open);
      });
      document.addEventListener('focusin', function (e) {
        if (!dd.contains(e.target) && !panel.contains(e.target)) scheduleClose();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') scheduleClose();
      });
      window.addEventListener('resize', function () {
        if (panel.classList.contains('is-open')) position();
      });
      window.addEventListener('scroll', function () {
        if (panel.classList.contains('is-open')) position();
      }, { passive: true });
    });
  }

  // Mobile menu toggle for pages that don't load Webflow's interaction
  // engine (e.g. the service pages). On Webflow pages the lottie hamburger
  // is handled by webflow.js, so we skip this to avoid double-handling.
  function initMobileFallback() {
    if (window.Webflow) return;
    var nav = document.querySelector('.nav-bar-section');
    if (!nav) return;
    var burger = nav.querySelector('.hamburger-wrap');
    var menu = nav.querySelector('.nav-menu-bg');
    if (!burger || !menu) return;
    document.documentElement.classList.add('melior-native-nav');
    function toggle() { nav.classList.toggle('melior-mobile-open'); }
    burger.addEventListener('click', toggle);
    burger.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('melior-mobile-open'); });
    });
    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target)) nav.classList.remove('melior-mobile-open');
    });
  }

  function boot() {
    initScrolledNav();
    initMegaMenu();
    initMobileFallback();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
