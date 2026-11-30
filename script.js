/* =========================================================================
   Techfest 30 — concept landing page
   Vanilla JS, no dependencies. Every feature is guarded so a missing
   element never throws.
   ========================================================================= */
(function () {
  'use strict';

  var doc = document.documentElement;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var hasIO = 'IntersectionObserver' in window;

  var reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  function motionOK() {
    return !reduceMQ.matches && !doc.classList.contains('motion-off');
  }
  function onMQChange(mq, fn) {
    if (mq.addEventListener) mq.addEventListener('change', fn);
    else if (mq.addListener) mq.addListener(fn);
  }

  /* ---------- Pause / play decorative motion (remembered per browser) ---------- */
  var MOTION_KEY = 'tf30-motion-off';
  var motionBtn = $('#motion-toggle');

  function setMotion(off) {
    doc.classList.toggle('motion-off', off);
    if (motionBtn) motionBtn.setAttribute('aria-pressed', String(off));
  }

  var storedOff = false;
  try { storedOff = window.localStorage.getItem(MOTION_KEY) === '1'; } catch (e) { /* storage blocked */ }
  setMotion(storedOff);

  if (motionBtn) {
    motionBtn.addEventListener('click', function () {
      var off = !doc.classList.contains('motion-off');
      setMotion(off);
      if (off) resetParallax();
      try { window.localStorage.setItem(MOTION_KEY, off ? '1' : '0'); } catch (e) { /* ignore */ }
    });
  }

  /* ---------- Header: scrolled state + hero scroll parallax ---------- */
  var header = $('#site-header');
  var hero = $('.hero');
  var scrollTicking = false;

  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(function () {
      var y = window.scrollY || window.pageYOffset || 0;
      if (header) header.classList.toggle('is-scrolled', y > 8);
      if (hero && motionOK()) {
        var h = hero.offsetHeight || 1;
        hero.style.setProperty('--hs', Math.min(1, Math.max(0, y / h)).toFixed(3));
      }
      scrollTicking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile navigation ---------- */
  var navToggle = $('.nav-toggle');
  var menu = $('#site-menu');

  function isMenuOpen() { return !!header && header.getAttribute('data-open') === 'true'; }
  function setMenu(open) {
    if (!header || !navToggle) return;
    header.setAttribute('data-open', String(open));
    navToggle.setAttribute('aria-expanded', String(open));
  }

  if (navToggle && menu && header) {
    navToggle.addEventListener('click', function () { setMenu(!isMenuOpen()); });

    menu.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isMenuOpen()) {
        setMenu(false);
        navToggle.focus();
      }
    });

    document.addEventListener('click', function (e) {
      if (isMenuOpen() && !header.contains(e.target)) setMenu(false);
    });

    var desktopMQ = window.matchMedia('(min-width: 980px)');
    onMQChange(desktopMQ, function () { if (desktopMQ.matches) setMenu(false); });
  }

  /* ---------- Scrollspy for the in-page nav ---------- */
  var spyLinks = $$('.site-menu__list a[href^="#"]');
  if (hasIO && spyLinks.length) {
    var sectionToLink = new Map();
    spyLinks.forEach(function (a) {
      var target = document.getElementById(a.getAttribute('href').slice(1));
      if (target) sectionToLink.set(target, a);
    });
    if (hero) sectionToLink.set(hero, null);

    var clearActive = function () {
      spyLinks.forEach(function (l) {
        l.classList.remove('is-active');
        l.removeAttribute('aria-current');
      });
    };

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var link = sectionToLink.get(entry.target);
        clearActive();
        if (link) {
          link.classList.add('is-active');
          link.setAttribute('aria-current', 'location');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sectionToLink.forEach(function (_link, section) { spy.observe(section); });
  }

  /* ---------- Countdown to 16 Dec 2026, 09:00 IST ---------- */
  var countdown = $('#countdown');
  if (countdown) {
    var START = Date.parse('2026-12-16T09:00:00+05:30');
    var END = Date.parse('2026-12-19T00:00:00+05:30');
    var units = {
      d: $('[data-cd="d"]', countdown),
      h: $('[data-cd="h"]', countdown),
      m: $('[data-cd="m"]', countdown),
      s: $('[data-cd="s"]', countdown)
    };
    var msg = $('[data-cd-msg]', countdown);
    var label = $('#cd-label');
    var timer = null;
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };

    var setUnit = function (el, value) {
      if (!el || el.textContent === value) return;
      el.textContent = value;
      if (motionOK() && el.animate) {
        el.animate(
          [{ transform: 'translateY(-40%)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }],
          { duration: 380, easing: 'cubic-bezier(.2,.7,.2,1)' }
        );
      }
    };

    var renderCountdown = function () {
      var now = Date.now();
      if (now >= START) {
        var live = now < END;
        countdown.classList.add(live ? 'is-live' : 'is-done');
        if (label) label.textContent = live ? 'Happening now' : 'That’s a wrap';
        if (msg) {
          msg.textContent = live
            ? 'Techfest 30 is live at IIT Bombay. See you on campus!'
            : 'Techfest 30 is a wrap. Thank you for being part of the 30th edition.';
          msg.hidden = false;
        }
        if (timer) window.clearInterval(timer);
        return;
      }
      var t = Math.floor((START - now) / 1000);
      var d = Math.floor(t / 86400); t -= d * 86400;
      var h = Math.floor(t / 3600); t -= h * 3600;
      var m = Math.floor(t / 60);
      var s = t - m * 60;
      setUnit(units.d, d > 99 ? String(d) : pad(d));
      setUnit(units.h, pad(h));
      setUnit(units.m, pad(m));
      setUnit(units.s, pad(s));
    };

    renderCountdown();
    timer = window.setInterval(renderCountdown, 1000);
  }

  /* ---------- Stat counters (Indian number format) ---------- */
  var counters = $$('.count[data-target]');
  var fmt = (window.Intl && Intl.NumberFormat) ? new Intl.NumberFormat('en-IN') : { format: String };

  var finalValue = function (el) { return fmt.format(Number(el.getAttribute('data-target')) || 0); };

  var runCounter = function (el) {
    var target = Number(el.getAttribute('data-target')) || 0;
    if (!motionOK()) { el.textContent = fmt.format(target); return; }
    var duration = target > 1000 ? 1800 : 1300;
    var t0 = null;
    var step = function (now) {
      if (t0 === null) t0 = now;
      var p = Math.min(1, (now - t0) / duration);
      var eased = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt.format(Math.round(target * eased));
      if (p < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  };

  if (counters.length) {
    if (hasIO && motionOK()) {
      counters.forEach(function (el) { el.textContent = '0'; });
      var counterIO = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          runCounter(entry.target);
          obs.unobserve(entry.target);
        });
      }, { threshold: 0.6 });
      counters.forEach(function (el) { counterIO.observe(el); });
    } else {
      counters.forEach(function (el) { el.textContent = finalValue(el); });
    }
  }

  /* ---------- Scroll reveal ---------- */
  var reveals = $$('.reveal');
  var finishReveal = function (el) {
    el.classList.add('is-seen');
    el.classList.remove('reveal', 'is-in');
  };

  if (reveals.length) {
    if (hasIO && !reduceMQ.matches) {
      var revealIO = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          obs.unobserve(el);
          el.classList.add('is-in', 'is-seen');
          var done = false;
          var cleanup = function () {
            if (done) return;
            done = true;
            el.removeEventListener('transitionend', onEnd);
            finishReveal(el);
          };
          var onEnd = function (ev) {
            if (ev.target === el && ev.propertyName === 'transform') cleanup();
          };
          el.addEventListener('transitionend', onEnd);
          window.setTimeout(cleanup, 2000);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
      reveals.forEach(function (el) { revealIO.observe(el); });
    } else {
      reveals.forEach(finishReveal);
    }
  }

  /* ---------- Bento spotlight follows the pointer ---------- */
  $$('.tile').forEach(function (tile) {
    tile.addEventListener('pointermove', function (e) {
      var r = tile.getBoundingClientRect();
      tile.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      tile.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* ---------- Hero pointer parallax (fine pointers only) ---------- */
  function resetParallax() {
    if (!hero) return;
    hero.style.setProperty('--px', '0');
    hero.style.setProperty('--py', '0');
  }

  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  if (hero && finePointer.matches) {
    var raf = 0;
    var px = 0;
    var py = 0;
    hero.addEventListener('pointermove', function (e) {
      if (!motionOK()) return;
      var r = hero.getBoundingClientRect();
      px = ((e.clientX - r.left) / r.width - 0.5) * 2;
      py = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!raf) {
        raf = window.requestAnimationFrame(function () {
          hero.style.setProperty('--px', px.toFixed(3));
          hero.style.setProperty('--py', py.toFixed(3));
          raf = 0;
        });
      }
    });
    hero.addEventListener('pointerleave', resetParallax);
  }

  /* ---------- Schedule tabs (ARIA tabs pattern) ---------- */
  $$('[data-tabs]').forEach(function (root) {
    var tabs = $$('[role="tab"]', root);
    if (!tabs.length) return;
    var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute('aria-controls')); });

    var select = function (index, focus) {
      tabs.forEach(function (tab, i) {
        var on = i === index;
        tab.setAttribute('aria-selected', String(on));
        tab.tabIndex = on ? 0 : -1;
        if (panels[i]) panels[i].hidden = !on;
      });
      if (focus) tabs[index].focus();
    };

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(i, false); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % tabs.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        if (next !== null) {
          e.preventDefault();
          select(next, true);
        }
      });
    });

    // During the fest, open on today's day (dates in IST).
    var initial = 0;
    try {
      var istDate = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit'
      }).format(new Date());
      var festDays = ['2026-12-16', '2026-12-17', '2026-12-18'];
      var todayIdx = festDays.indexOf(istDate);
      if (todayIdx > -1 && todayIdx < tabs.length) initial = todayIdx;
    } catch (e) { /* older browsers: default to Day 1 */ }
    select(initial, false);
  });

  /* ---------- FAQ accordion ---------- */
  $$('.acc-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.acc-item');
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      if (item) item.classList.toggle('is-open', open);
    });
  });

  /* ---------- Copy coupon code ---------- */
  var copyBtn = $('[data-copy]');
  var copyStatus = $('#coupon-status');
  if (copyBtn) {
    var originalLabel = copyBtn.textContent;
    var resetTimer = null;

    var fallbackCopy = function (text) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '0';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      return ok;
    };

    var report = function (ok, code) {
      copyBtn.textContent = ok ? 'Copied!' : 'Copy failed';
      copyBtn.classList.toggle('is-copied', ok);
      if (copyStatus) {
        copyStatus.textContent = ok
          ? 'Coupon code ' + code + ' copied to your clipboard.'
          : 'Could not copy automatically. The code is ' + code + '.';
      }
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(function () {
        copyBtn.textContent = originalLabel;
        copyBtn.classList.remove('is-copied');
        if (copyStatus) copyStatus.textContent = '';
      }, 2600);
    };

    copyBtn.addEventListener('click', function () {
      var code = copyBtn.getAttribute('data-copy') || '';
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(code)
          .then(function () { report(true, code); })
          .catch(function () { report(fallbackCopy(code), code); });
      } else {
        report(fallbackCopy(code), code);
      }
    });
  }

  /* ---------- "30 years" horizontal timeline ---------- */
  var scroller = $('.legacy__scroller');
  if (scroller) {
    var prevBtn = $('[data-legacy="prev"]');
    var nextBtn = $('[data-legacy="next"]');
    var bar = $('.legacy__progress span');
    var legacyTicking = false;

    var updateLegacy = function () {
      var max = scroller.scrollWidth - scroller.clientWidth;
      var x = scroller.scrollLeft;
      var p = max > 0 ? x / max : 1;
      if (bar) bar.style.transform = 'scaleX(' + Math.max(0.08, Math.min(1, p)).toFixed(3) + ')';
      if (prevBtn) prevBtn.setAttribute('aria-disabled', String(x <= 2));
      if (nextBtn) nextBtn.setAttribute('aria-disabled', String(max <= 0 || x >= max - 2));
    };

    var stepSize = function () {
      var card = $('.era', scroller);
      return card ? card.getBoundingClientRect().width + 16 : scroller.clientWidth * 0.8;
    };

    var move = function (dir, btn) {
      if (btn && btn.getAttribute('aria-disabled') === 'true') return;
      scroller.scrollBy({ left: dir * stepSize(), behavior: motionOK() ? 'smooth' : 'auto' });
    };

    if (prevBtn) prevBtn.addEventListener('click', function () { move(-1, prevBtn); });
    if (nextBtn) nextBtn.addEventListener('click', function () { move(1, nextBtn); });

    scroller.addEventListener('scroll', function () {
      if (legacyTicking) return;
      legacyTicking = true;
      window.requestAnimationFrame(function () { updateLegacy(); legacyTicking = false; });
    }, { passive: true });
    window.addEventListener('resize', updateLegacy);
    updateLegacy();
  }

  /* ---------- "Have a question?" bubble ---------- */
  var ask = $('.ask');
  if (ask) {
    if (hasIO) {
      var visible = new Map();
      var watch = [hero, $('#faq'), $('.site-footer')].filter(Boolean);
      var askIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          visible.set(entry.target, entry.intersectionRatio >= 0.15);
        });
        var hide = false;
        visible.forEach(function (v) { if (v) hide = true; });
        ask.classList.toggle('is-hidden', hide);
      }, { threshold: [0, 0.15, 0.3] });
      watch.forEach(function (el) { askIO.observe(el); });
    } else {
      ask.classList.remove('is-hidden');
    }
  }
})();
