/* ==========================================================================
   Indra·Varuni — landing page interactions
   No dependencies. Every feature degrades gracefully if JS is unavailable.
   ========================================================================== */
(function () {
  'use strict';

  var THEME_KEY = 'iv-theme';
  var root = document.documentElement;

  /* ------------------------------------------------------------------------
     Theme toggle
     ------------------------------------------------------------------------ */
  function initTheme() {
    var toggle = document.getElementById('theme-toggle');
    if (!toggle) return;

    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (e) { /* ignore storage failures */ }
      toggle.setAttribute('aria-label', next === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
    });
  }

  /* ------------------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------------------ */
  function initNav() {
    var toggle = document.getElementById('nav-toggle');
    var nav = document.getElementById('site-nav');
    if (!toggle || !nav) return;

    function close() {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
    }

    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });

    // Close when a link is chosen.
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) close();
    });

    // Close on Escape.
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        close();
        toggle.focus();
      }
    });

    // Close when the viewport grows past the mobile breakpoint.
    window.addEventListener('resize', function () {
      if (window.innerWidth > 780) close();
    });
  }

  /* ------------------------------------------------------------------------
     Header elevation on scroll
     ------------------------------------------------------------------------ */
  function initHeaderScroll() {
    var header = document.getElementById('site-header');
    if (!header) return;

    var ticking = false;
    function update() {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });

    update();
  }

  /* ------------------------------------------------------------------------
     Scroll reveal
     ------------------------------------------------------------------------ */
  function initReveal() {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var targets = document.querySelectorAll(
      '.feature-card, .step, .about-list li, .faq-item, .stat, .cta-card, .section-head, .about-copy'
    );

    targets.forEach(function (el, i) {
      el.classList.add('reveal');
      el.style.transitionDelay = Math.min((i % 6) * 60, 240) + 'ms';
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    targets.forEach(function (el) { observer.observe(el); });
  }

  /* ------------------------------------------------------------------------
     FAQ accordion
     ------------------------------------------------------------------------ */
  function initFaq() {
    var items = document.querySelectorAll('.faq-item');
    if (!items.length) return;

    items.forEach(function (item) {
      var button = item.querySelector('.faq-question');
      if (!button) return;

      button.addEventListener('click', function () {
        var isOpen = item.classList.contains('is-open');

        // Close any other open item (single-open accordion).
        items.forEach(function (other) {
          if (other !== item && other.classList.contains('is-open')) {
            other.classList.remove('is-open');
            var ob = other.querySelector('.faq-question');
            if (ob) ob.setAttribute('aria-expanded', 'false');
          }
        });

        item.classList.toggle('is-open', !isOpen);
        button.setAttribute('aria-expanded', String(!isOpen));
      });
    });
  }

  /* ------------------------------------------------------------------------
     Code tabs
     ------------------------------------------------------------------------ */
  function initCodeTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.code-tab'));
    if (!tabs.length) return;

    var panels = Array.prototype.slice.call(document.querySelectorAll('.code-panel'));
    var label = document.getElementById('code-tab-label');
    var labels = { 'tab-install': 'Terminal', 'tab-usage': 'app.js', 'tab-config': 'indra.config.js' };

    function select(tab, focus) {
      tabs.forEach(function (t) {
        var active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
        t.tabIndex = active ? 0 : -1;
      });

      panels.forEach(function (p) {
        var active = p.id === tab.getAttribute('aria-controls');
        p.hidden = !active;
        p.classList.toggle('is-active', active);
      });

      if (label && labels[tab.id]) label.textContent = labels[tab.id];
      if (focus) tab.focus();
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(tab, false); });

      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        else if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === 'Home') next = tabs[0];
        else if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) {
          e.preventDefault();
          select(next, true);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Copy to clipboard
     ------------------------------------------------------------------------ */
  function initCopy() {
    var button = document.getElementById('copy-btn');
    if (!button) return;

    var text = button.querySelector('.copy-btn-text');
    var resetTimer = null;

    button.addEventListener('click', function () {
      var panel = document.querySelector('.code-panel:not([hidden]) .code-block');
      if (!panel) return;

      var value = panel.innerText.trim();

      var done = function () {
        button.classList.add('is-copied');
        if (text) text.textContent = 'Copied';
        clearTimeout(resetTimer);
        resetTimer = setTimeout(function () {
          button.classList.remove('is-copied');
          if (text) text.textContent = 'Copy';
        }, 1800);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done).catch(function () { fallback(value, done); });
      } else {
        fallback(value, done);
      }
    });

    function fallback(value, done) {
      var area = document.createElement('textarea');
      area.value = value;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try { document.execCommand('copy'); done(); } catch (e) { /* nothing else to try */ }
      document.body.removeChild(area);
    }
  }

  /* ------------------------------------------------------------------------
     Animated stat counters
     ------------------------------------------------------------------------ */
  function initCounters() {
    var values = document.querySelectorAll('.stat-value[data-count-to]');
    if (!values.length) return;

    function render(el, n) {
      var prefix = el.getAttribute('data-prefix') || '';
      var suffix = el.getAttribute('data-suffix') || '';
      el.textContent = prefix + n + suffix;
    }

    function animate(el) {
      var target = parseFloat(el.getAttribute('data-count-to')) || 0;
      if (target === 0) { render(el, 0); return; }

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        render(el, target);
        return;
      }

      var duration = 1100;
      var start = null;

      function step(ts) {
        if (start === null) start = ts;
        var progress = Math.min((ts - start) / duration, 1);
        // easeOutCubic
        var eased = 1 - Math.pow(1 - progress, 3);
        render(el, Math.round(target * eased));
        if (progress < 1) window.requestAnimationFrame(step);
      }

      window.requestAnimationFrame(step);
    }

    if (!('IntersectionObserver' in window)) {
      values.forEach(animate);
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animate(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    values.forEach(function (el) {
      render(el, 0);
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     Footer year
     ------------------------------------------------------------------------ */
  function initYear() {
    var year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  function init() {
    initTheme();
    initNav();
    initHeaderScroll();
    initReveal();
    initFaq();
    initCodeTabs();
    initCopy();
    initCounters();
    initYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
