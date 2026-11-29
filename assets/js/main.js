// Small progressive enhancements. The page works without any of this.
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');

  // ----- Theme toggle -----
  // Dark (ink + sun) is the site's identity, so it is the default.
  function currentTheme() {
    return root.dataset.theme || 'dark';
  }
  var toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  // ----- Header border once the page scrolls -----
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ----- Reveal sections as they enter the viewport -----
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  // ----- Highlight the nav link for the section in view -----
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('nav a[href^="#"]'));
  var targets = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);
  if ('IntersectionObserver' in window && targets.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    targets.forEach(function (t) { spy.observe(t); });
  }

  // ----- Copy buttons -----
  var toast = document.querySelector('.toast');
  var toastTimer;
  function notify(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 1800);
  }
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      if (!navigator.clipboard) { notify(text); return; }
      navigator.clipboard.writeText(text).then(
        function () { notify('Copied to clipboard'); },
        function () { notify(text); }
      );
    });
  });

  // ----- Certificate viewer -----
  var dialog = document.querySelector('.viewer');
  var dialogImg = dialog && dialog.querySelector('img');
  document.querySelectorAll('[data-cert]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var src = btn.getAttribute('data-cert');
      var title = btn.querySelector('.row-title');
      var name = title ? title.firstChild.textContent.trim() : 'Certificate';
      if (dialog && typeof dialog.showModal === 'function') {
        dialogImg.src = src;
        dialogImg.alt = name + ' certificate';
        dialog.showModal();
      } else {
        window.open(src, '_blank', 'noopener');
      }
    });
  });
  if (dialog) {
    // Close when clicking the backdrop.
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) dialog.close();
    });
  }

  // ----- Footer year -----
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
