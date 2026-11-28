/* ============================================================
   LaunchLane landing page - home.js
   Vanilla JS: theme, nav, mini demo, billing toggle.
   Data comes from js/data.js (window.LAUNCHLANE_DATA).
   ============================================================ */
'use strict';

(function () {
  /* ---------- Theme ---------- */
  function storedTheme() {
    try { return localStorage.getItem('ll_theme') || 'light'; } catch (e) { return 'light'; }
  }
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('ll_theme', theme); } catch (e) { /* ignore */ }
  }
  applyTheme(storedTheme());

  const themeBtn = document.querySelector('[data-theme-toggle]');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  /* ---------- Sticky nav shadow ---------- */
  const nav = document.getElementById('siteNav');
  window.addEventListener('scroll', function () {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });

  /* ---------- Mobile menu ---------- */
  const burger = document.getElementById('navBurger');
  const menu = document.getElementById('mobileMenu');
  if (burger && menu) {
    burger.addEventListener('click', function () { menu.classList.toggle('open'); });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') menu.classList.remove('open');
    });
  }

  /* ---------- Billing toggle ---------- */
  const sw = document.getElementById('billSwitch');
  if (sw) {
    sw.addEventListener('click', function () {
      const yearly = !sw.classList.contains('on');
      sw.classList.toggle('on', yearly);
      document.querySelectorAll('[data-m][data-y]').forEach(function (s) {
        s.textContent = yearly ? s.getAttribute('data-y') : s.getAttribute('data-m');
      });
      document.querySelectorAll('[data-per]').forEach(function (p) {
        p.textContent = yearly ? 'per month, billed yearly' : 'per month, billed monthly';
      });
    });
  }

  /* ---------- Mini demo (channel match preview) ---------- */
  var CHANNEL_POOL = [
    { name: 'Bottom-funnel SEO & AI answers', why: 'Buyers search "X alternative" and ask ChatGPT - comparison pages catch them ready to pay.' },
    { name: 'Niche directories & launch platforms', why: 'Product Hunt-style sites send first visitors, backlinks and social proof in week one.' },
    { name: 'LinkedIn outreach', why: 'For $100+/mo offers, 30 personalized DMs a week lands early B2B customers directly.' },
    { name: 'Short-form video (Reels / TikTok)', why: 'Visual and consumer products get cheap organic reach from native-feeling videos.' },
    { name: 'Community answers (Reddit & forums)', why: 'People already asking about your exact problem convert faster than any ad.' },
    { name: 'Referral partnerships', why: 'Agencies and adjacent freelancers already own your audience - borrow it with a rev-share.' }
  ];

  function hash(str) {
    var h = 5381, i;
    for (i = 0; i < str.length; i++) { h = ((h << 5) + h + str.charCodeAt(i)) >>> 0; }
    return h;
  }

  var form = document.getElementById('miniForm');
  var input = document.getElementById('miniInput');
  var btn = document.getElementById('miniBtn');
  var status = document.getElementById('miniStatus');
  var result = document.getElementById('miniResult');
  var cta = document.getElementById('miniCta');
  var busy = false;

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (busy) return;
      var value = (input.value || '').trim() || 'your product';
      busy = true;
      btn.disabled = true;
      result.classList.remove('show');
      cta.style.display = 'none';
      status.classList.add('show');
      status.firstChild.textContent = 'Matching channels for "' + value + '"';

      setTimeout(function () {
        var h = hash(value.toLowerCase());
        var picks = [];
        var used = {};
        while (picks.length < 2) {
          var idx = h % CHANNEL_POOL.length;
          if (!used[idx]) { used[idx] = true; picks.push(CHANNEL_POOL[idx]); }
          h = Math.floor(h / 7) + 13 + picks.length * 31;
        }
        var html = picks.map(function (c, i) {
          var fit = 84 + ((h + i * 17) % 13); // 84-96
          return '<div class="md-channel"><span class="md-rank">' + (i + 1) + '</span>' +
            '<div class="md-body"><b>' + c.name + '</b><span>' + c.why + '</span></div>' +
            '<div class="md-fit"><b>' + fit + '%</b><span>fit</span></div></div>';
        }).join('');
        result.innerHTML = html;
        status.classList.remove('show');
        result.classList.add('show');
        cta.style.display = 'block';
        btn.disabled = false;
        busy = false;
      }, 1200);
    });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById('footYear');
  if (year) year.textContent = 'LaunchLane demo - ' + new Date().getFullYear() + '. Plain HTML, CSS and JavaScript. All data simulated.';
})();
