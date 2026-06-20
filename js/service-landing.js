/**
 * Service hub landing page interactions: scroll-spy, tabs, FAQ accordion.
 */
(function () {
  'use strict';

  function init() {
    var root = document.getElementById('melior-service-landing');
    if (!root) return;

    initSmoothScroll(root);
    initScrollSpy(root);
    initTabs(root);
    initFaq(root);
  }

  function initSmoothScroll(root) {
    root.querySelectorAll('.melior-svc-nav a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var id = link.getAttribute('href').slice(1);
        var target = document.getElementById(id);
        if (!target) return;
        e.preventDefault();
        var navHeight = root.querySelector('.melior-svc-nav-wrap');
        var offset = navHeight ? navHeight.offsetHeight + 16 : 80;
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      });
    });
  }

  function initScrollSpy(root) {
    var navLinks = root.querySelectorAll('.melior-svc-nav a[href^="#"]');
    if (!navLinks.length) return;

    var sections = [];
    navLinks.forEach(function (link) {
      var id = link.getAttribute('href').slice(1);
      var el = document.getElementById(id);
      if (el) sections.push({ id: id, el: el, link: link });
    });

    function updateActive() {
      var navWrap = root.querySelector('.melior-svc-nav-wrap');
      var offset = navWrap ? navWrap.offsetHeight + 100 : 120;
      var scrollY = window.pageYOffset + offset;
      var current = sections[0];

      sections.forEach(function (s) {
        if (s.el.offsetTop <= scrollY) current = s;
      });

      navLinks.forEach(function (l) { l.classList.remove('is-active'); });
      if (current) current.link.classList.add('is-active');
    }

    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();
  }

  function initTabs(root) {
    var tabBtns = root.querySelectorAll('.melior-svc-tab-btn');
    var panels = root.querySelectorAll('.melior-svc-tab-panel');
    if (!tabBtns.length) return;

    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = btn.getAttribute('data-tab');
        tabBtns.forEach(function (b) { b.classList.remove('is-active'); });
        panels.forEach(function (p) { p.classList.remove('is-active'); });
        btn.classList.add('is-active');
        var panel = root.querySelector('.melior-svc-tab-panel[data-tab="' + idx + '"]');
        if (panel) panel.classList.add('is-active');
      });
    });
  }

  function initFaq(root) {
    var items = root.querySelectorAll('.melior-svc-faq-item');
    items.forEach(function (item) {
      var btn = item.querySelector('.melior-svc-faq-q');
      if (!btn) return;
      btn.addEventListener('click', function () {
        var wasOpen = item.classList.contains('is-open');
        items.forEach(function (i) { i.classList.remove('is-open'); });
        if (!wasOpen) item.classList.add('is-open');
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
