/* ============================================================
   LaunchLane dashboard - app.js
   Vanilla JS. Hash router + one render function per screen.
   Data: fetch('data.json') with inline <script> fallback
   (window.LAUNCHLANE_DATA) so file:// never crashes.
   ============================================================ */
'use strict';

/* ---------- Tiny helpers ---------- */
const byId = (id) => document.getElementById(id);
const qs = (sel, root) => (root || document).querySelector(sel);
const qsa = (sel, root) => Array.from((root || document).querySelectorAll(sel));

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function el(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

async function copyText(text, msg) {
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; }
  catch (e) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;top:-100px;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      ok = true;
    } catch (e2) { ok = false; }
  }
  toast(ok ? (msg || 'Copied to clipboard') : 'Copy blocked by browser - select the text manually');
}

let toastMax = 0;
function toast(msg) {
  const wrap = byId('toast-wrap');
  if (!wrap) return;
  const last = wrap.lastElementChild;
  if (last && last.textContent === msg) return; // don't stack identical messages
  toastMax++;
  const t = el('<div class="toast">' + esc(msg) + '</div>');
  wrap.appendChild(t);
  setTimeout(() => { t.classList.add('hide'); setTimeout(() => t.remove(), 300); }, 2400);
}

function openModal(title, bodyHtml) {
  closeModal();
  const back = el(
    '<div class="modal-back" role="dialog" aria-modal="true">' +
      '<div class="modal">' +
        '<div class="modal-head"><h3>' + esc(title) + '</h3>' +
        '<button class="modal-x" aria-label="Close">&#215;</button></div>' +
        '<div class="modal-body">' + bodyHtml + '</div>' +
      '</div>' +
    '</div>'
  );
  back.addEventListener('click', (e) => { if (e.target === back) closeModal(); });
  qs('.modal-x', back).addEventListener('click', closeModal);
  document.body.appendChild(back);
}
function closeModal() { qsa('.modal-back').forEach((m) => m.remove()); }

/* ---------- Icons (inline SVG, stroke style) ---------- */
const ICON_PATHS = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>',
  message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
  package: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18"/>',
  store: '<path d="M4 7 5.5 3h13L20 7"/><path d="M4 7v13h16V7"/><path d="M9 20v-6h6v6"/>',
  loop: '<path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 14v3M12 9v8M17 12v5"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  alert: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  edit: '<path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/>',
  refresh: '<path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>'
};
function icon(name, size) {
  const s = size || 18;
  return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICON_PATHS[name] || '') + '</svg>';
}

/* ---------- Constants ---------- */
const LS_STATE = 'll_state_v2';
const LS_THEME = 'll_theme';

const NAV = [
  { label: 'Foundation', items: [
    { id: 'setup', label: 'Setup', icon: 'sliders' },
    { id: 'audit', label: 'Website Audit', icon: 'search', num: '01' }
  ] },
  { label: 'Find customers', items: [
    { id: 'channels', label: 'Channel Match', icon: 'target', num: '02' },
    { id: 'buyers', label: 'Buyer Finder', icon: 'message', num: '03' },
    { id: 'outreach', label: 'Outreach', icon: 'send', num: '04' }
  ] },
  { label: 'Get listed', items: [
    { id: 'pack', label: 'Launch Pack', icon: 'package', num: '05' },
    { id: 'seo', label: 'SEO & GEO', icon: 'globe', num: '06' },
    { id: 'marketplaces', label: 'Marketplaces', icon: 'store', num: '07' }
  ] },
  { label: 'Grow', items: [
    { id: 'loops', label: 'Growth Loops', icon: 'loop', num: '08' },
    { id: 'plan', label: 'Daily Plan', icon: 'calendar', num: '09' },
    { id: 'scoreboard', label: 'Scoreboard', icon: 'chart', num: '09' }
  ] },
  { label: 'Account', items: [
    { id: 'settings', label: 'Settings', icon: 'gear' }
  ] }
];

const SCREEN_TITLES = {
  setup: 'Setup', audit: 'Website Audit', channels: 'Channel Match', buyers: 'Buyer Finder',
  outreach: 'Outreach', pack: 'Launch Pack', seo: 'SEO & GEO', marketplaces: 'Marketplaces',
  loops: 'Growth Loops', plan: 'Daily Plan', scoreboard: 'Scoreboard', settings: 'Settings'
};

/* ---------- State ---------- */
let DATA = null;
let state = null;

const DEFAULT_STATE = {
  ex: 'fokus',
  setup: null,     // {exampleId, productName, description, customer, price, businessType, hours, budget, site}
  tasks: {},       // [ex]['d-i'] = true
  buyer: {},       // [ex][postId] = status
  pack: {},        // [ex][dirName] = [bool, ...]
  edits: {},       // [ex][postId] = edited reply
  results: {},     // [ex] = [rows]
  mode: {},        // [ex] = 'a' | 'b'
  viewed: {}       // [screenId] = true
};

function loadState() {
  try {
    const raw = localStorage.getItem(LS_STATE);
    if (raw) {
      const parsed = JSON.parse(raw);
      return Object.assign({}, DEFAULT_STATE, parsed);
    }
  } catch (e) { /* corrupted or unavailable storage - fall through */ }
  return JSON.parse(JSON.stringify(DEFAULT_STATE));
}

function saveState() {
  try { localStorage.setItem(LS_STATE, JSON.stringify(state)); } catch (e) { /* private mode */ }
}

function currentExample() {
  if (!DATA) return null;
  return DATA.examples.find((x) => x.id === state.ex) || DATA.examples[0];
}

function mod(key) { return DATA && DATA[key] ? DATA[key][state.ex] : null; }

/* ---------- Theme ---------- */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try { localStorage.setItem(LS_THEME, theme); } catch (e) { /* ignore */ }
  qsa('[data-theme-toggle]').forEach((b) => { b.innerHTML = icon(theme === 'dark' ? 'sun' : 'moon', 17); });
}
function storedTheme() {
  try { return localStorage.getItem(LS_THEME) || 'light'; } catch (e) { return 'light'; }
}

/* ---------- Shell (sidebar / topbar / onboarding) ---------- */
function renderSidebar() {
  const groups = NAV.map((g) =>
    '<div class="nav-group"><div class="nav-group-label">' + esc(g.label) + '</div>' +
    g.items.map((it) =>
      '<a class="nav-item" href="#/' + it.id + '" data-nav="' + it.id + '">' + icon(it.icon, 17) +
      '<span>' + esc(it.label) + '</span>' +
      (it.num ? '<span class="nav-num">' + it.num + '</span>' : '') +
      '</a>'
    ).join('') + '</div>'
  ).join('');

  const side = byId('sidebar');
  side.innerHTML =
    '<div class="sidebar-head">' +
      '<a class="logo" href="index.html"><span class="logo-mark">' + icon('rocket', 16) + '</span>LaunchLane</a>' +
      '<button class="sidebar-close" aria-label="Close menu">&#215;</button>' +
    '</div>' +
    groups +
    '<div class="sidebar-foot"><div class="card"><h4>All data is simulated</h4>' +
    '<p>This demo never calls an AI or crawls a site. Every screen runs on local sample data.</p>' +
    '<a class="btn btn-soft btn-sm btn-block" href="index.html">' + icon('home', 14) + 'Back to landing page</a></div></div>';

  qs('.sidebar-close', side).addEventListener('click', () => side.classList.remove('open'));
}

function renderTopbar() {
  const ex = currentExample();
  const name = (state.setup && state.setup.productName) || (ex ? ex.productName : 'Demo');
  const tb = byId('topbar');
  tb.innerHTML =
    '<button class="burger" aria-label="Open menu">' + icon('menu', 18) + '</button>' +
    '<div class="topbar-project"><b>' + esc(name) + '</b>' +
    '<span class="badge badge-muted">' + esc(ex ? ex.businessType : '') + ' &middot; ' + esc(ex ? ex.price : '') + '</span></div>' +
    '<span class="demo-badge"><i></i><span>Demo mode: data is simulated</span></span>' +
    '<div class="topbar-right">' +
      '<button class="theme-btn" data-theme-toggle aria-label="Toggle dark mode">' + icon(storedTheme() === 'dark' ? 'sun' : 'moon', 17) + '</button>' +
      '<div class="avatar" title="' + esc(name) + '">' + esc((name || 'L').charAt(0).toUpperCase()) + '</div>' +
    '</div>';
  qs('.burger', tb).addEventListener('click', () => byId('sidebar').classList.add('open'));
  qs('[data-theme-toggle]', tb).addEventListener('click', () => {
    applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });
}

const ONBOARD = [
  { id: 'setup', label: 'Setup', done: () => !!state.setup },
  { id: 'audit', label: 'Audit', done: () => !!state.viewed.audit },
  { id: 'channels', label: 'Channels', done: () => !!state.viewed.channels },
  { id: 'plan', label: 'Plan', done: () => taskDoneCount() > 0 },
  { id: 'scoreboard', label: 'Results', done: () => (state.results[state.ex] || []).length > 0 }
];

function taskDoneCount() {
  const t = state.tasks[state.ex] || {};
  return Object.keys(t).filter((k) => t[k]).length;
}

function renderOnboard() {
  const bar = byId('onboard');
  const curIdx = ONBOARD.findIndex((s) => !s.done());
  bar.innerHTML = ONBOARD.map((s, i) => {
    const done = s.done();
    const current = i === curIdx;
    return '<a class="ob-step' + (done ? ' done' : '') + (current ? ' current' : '') + '" href="#/' + s.id + '">' +
      '<i>' + (done ? '&#10003;' : (i + 1)) + '</i>' + esc(s.label) + '</a>' +
      (i < ONBOARD.length - 1 ? '<span class="ob-arrow">&#8250;</span>' : '');
  }).join('');
}

/* ---------- Router ---------- */
const SCREENS = {
  setup: { render: renderSetup, needsSetup: false },
  audit: { render: renderAudit, needsSetup: true },
  channels: { render: renderChannels, needsSetup: true },
  buyers: { render: renderBuyers, needsSetup: true },
  outreach: { render: renderOutreach, needsSetup: true },
  pack: { render: renderPack, needsSetup: true },
  seo: { render: renderSeo, needsSetup: true },
  marketplaces: { render: renderMarketplaces, needsSetup: true },
  loops: { render: renderLoops, needsSetup: true },
  plan: { render: renderPlan, needsSetup: true },
  scoreboard: { render: renderScoreboard, needsSetup: true },
  settings: { render: renderSettings, needsSetup: false }
};

function currentRoute() {
  const h = location.hash.replace(/^#\/?/, '');
  return SCREENS[h] ? h : 'setup';
}

function navigate() {
  if (!DATA) return;
  let route = currentRoute();

  if (SCREENS[route].needsSetup && !state.setup) {
    toast('Start by describing your product first');
    route = 'setup';
    history.replaceState(null, '', '#/setup');
  }

  state.viewed[route] = true;
  saveState();

  const screen = byId('screen');
  screen.innerHTML = '';
  try {
    SCREENS[route].render(screen);
  } catch (err) {
    screen.innerHTML =
      '<div class="card fatal"><h2>Something went wrong</h2>' +
      '<p>This screen failed to render, but your demo data is safe. Try resetting the demo in Settings.</p>' +
      '<a class="btn btn-primary" href="#/setup">Back to Setup</a></div>';
  }

  qsa('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('data-nav') === route);
  });
  renderTopbar();
  renderOnboard();
  byId('sidebar').classList.remove('open');
  window.scrollTo(0, 0);
  document.title = SCREEN_TITLES[route] + ' - LaunchLane';
}

/* ---------- Shared UI builders ---------- */
function screenHead(kicker, title, lede, actionsHtml) {
  return '<div class="screen-head"><div class="screen-head-row"><div>' +
    '<span class="kicker">' + esc(kicker) + '</span>' +
    '<h2>' + esc(title) + '</h2>' +
    (lede ? '<p class="lede">' + lede + '</p>' : '') +
    '</div>' + (actionsHtml || '') + '</div></div>';
}

function noteBanner(kind, text) {
  return '<div class="note-banner ' + (kind === 'info' ? 'info' : '') + '">' +
    icon(kind === 'info' ? 'info' : 'alert', 16) + '<span>' + text + '</span></div>';
}

function copyBtn(text, label, msg) {
  return '<button class="copy-btn" data-copy="' + esc(text) + '"' +
    (msg ? ' data-copy-msg="' + esc(msg) + '"' : '') + '>' + esc(label || 'Copy') + '</button>';
}

function bindCopy(root) {
  qsa('[data-copy]', root).forEach((b) => {
    b.addEventListener('click', () => {
      copyText(b.getAttribute('data-copy') || '', b.getAttribute('data-copy-msg') || undefined);
    });
  });
}

function fitRing(score) {
  const r = 26, c = 2 * Math.PI * r;
  const filled = (c * Math.min(100, Math.max(0, score))) / 100;
  return '<div class="fit-ring" title="Channel fit ' + score + '/100">' +
    '<svg width="64" height="64" viewBox="0 0 64 64">' +
    '<circle cx="32" cy="32" r="' + r + '" fill="none" stroke="var(--bg-soft)" stroke-width="7"/>' +
    '<circle cx="32" cy="32" r="' + r + '" fill="none" stroke="var(--accent)" stroke-width="7" ' +
    'stroke-linecap="round" stroke-dasharray="' + filled.toFixed(1) + ' ' + c.toFixed(1) + '"/>' +
    '</svg><div class="fit-val">' + score + '<sup>/100</sup></div></div>';
}

function badgeFor(text) {
  const t = String(text || '').toLowerCase();
  if (t === 'high' || t === 'done' || t === 'got customers') return 'badge-green';
  if (t === 'medium' || t === 'replied' || t === 'saved') return 'badge-amber';
  if (t === 'low' || t === 'found') return 'badge-muted';
  return 'badge-accent';
}

/* ============================================================
   SCREEN: Setup
   ============================================================ */
function renderSetup(root) {
  const ex = currentExample();
  const s = state.setup && state.setup.exampleId === state.ex ? state.setup : null;

  const examplesRow = DATA.examples.map((x) =>
    '<button class="ex-chip' + (x.id === state.ex ? ' active' : '') + '" data-example="' + x.id + '">' +
    icon('zap', 14) + esc(x.productName) + ' <span class="badge badge-muted">' + esc(x.businessType) + '</span></button>'
  ).join('');

  root.innerHTML =
    screenHead('Step 1 of 5 - Foundation', 'Describe your product',
      'The analyzer matches channels, buyers and copy to your price point and audience. No signup, no backend - everything stays in your browser.') +
    noteBanner('info', 'Loading an example swaps the whole dashboard to that product\'s simulated data. Your own edits here are saved locally.') +
    '<div class="card">' +
      '<div class="subhead" style="margin-top:0">Load an example (or edit below)</div>' +
      '<div class="examples-row">' + examplesRow + '</div>' +

      '<div class="input-row">' +
        '<div class="field"><label for="su-name">Product name</label>' +
          '<input class="input" id="su-name" maxlength="60" value="' + esc(s ? s.productName : ex.productName) + '">' +
          '<div class="error-text" id="err-name">Please enter a product name.</div></div>' +
        '<div class="field"><label for="su-site">Website (optional)</label>' +
          '<input class="input" id="su-site" placeholder="yourapp.com" value="' + esc(s ? (s.site || '') : ex.site) + '">' +
          '<div class="hint">The real product would scan this page; the demo simulates it.</div></div>' +
      '</div>' +

      '<div class="field"><label for="su-desc">One-sentence description</label>' +
        '<textarea class="textarea" id="su-desc" rows="2" maxlength="280">' + esc(s ? s.description : ex.description) + '</textarea>' +
        '<div class="error-text" id="err-desc">A short description helps every module write better drafts.</div></div>' +

      '<div class="input-row">' +
        '<div class="field"><label for="su-customer">Target customer</label>' +
          '<input class="input" id="su-customer" maxlength="120" value="' + esc(s ? s.customer : ex.customer) + '">' +
          '<div class="error-text" id="err-customer">Who exactly is this for?</div></div>' +
        '<div class="field"><label for="su-price">Price point</label>' +
          '<input class="input" id="su-price" maxlength="40" value="' + esc(s ? s.price : ex.price) + '">' +
          '<div class="error-text" id="err-price">Needed to match channels to your budget.</div></div>' +
      '</div>' +

      '<div class="input-row">' +
        '<div class="field"><label for="su-type">Business type</label>' +
          '<select class="select" id="su-type">' +
            ['SaaS', 'E-commerce', 'Service', 'Course', 'App'].map((t) =>
              '<option' + ((s ? s.businessType : ex.businessType) === t ? ' selected' : '') + '>' + t + '</option>'
            ).join('') +
          '</select></div>' +
        '<div class="field"><label for="su-budget">Monthly marketing budget</label>' +
          '<select class="select" id="su-budget">' +
            ['Free - $0 only', '$0-100', '$100-500', '$500+'].map((b) => {
              const cur = s ? s.budget : ex.budget;
              const val = b.startsWith('$0-100') ? '$0-100' : (b.startsWith('Free') ? 'Free' : (b.startsWith('$100') ? '$100-500' : '$500+'));
              return '<option value="' + val + '"' + (cur === val ? ' selected' : '') + '>' + b + '</option>';
            }).join('') +
          '</select></div>' +
      '</div>' +

      '<div class="field"><label>Time you can invest weekly: <span class="range-val" id="hours-val">' + (s ? s.hours : ex.hours) + ' h</span></label>' +
        '<div class="range-wrap"><input type="range" id="su-hours" min="1" max="30" value="' + (s ? s.hours : ex.hours) + '"><span class="hint" style="min-width:130px">1 = weekends only, 30 = full time</span></div></div>' +

      '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:20px">' +
        '<button class="btn btn-primary btn-lg" id="su-run">' + icon('zap', 17) + (s ? 'Save &amp; re-run analysis' : 'Analyze my product') + '</button>' +
        (s ? '<a class="btn btn-ghost btn-lg" href="#/audit">Open dashboard</a>' : '') +
      '</div>' +
    '</div>';

  // example chips
  qsa('[data-example]', root).forEach((b) => {
    b.addEventListener('click', () => {
      const id = b.getAttribute('data-example');
      if (id === state.ex) return;
      state.ex = id;
      state.setup = null;
      saveState();
      toast('Example loaded - press "Analyze my product"');
      navigate();
    });
  });

  const hours = qs('#su-hours', root);
  hours.addEventListener('input', () => { qs('#hours-val', root).textContent = hours.value + ' h'; });

  qs('#su-run', root).addEventListener('click', () => {
    const name = qs('#su-name', root).value.trim();
    const desc = qs('#su-desc', root).value.trim();
    const customer = qs('#su-customer', root).value.trim();
    const price = qs('#su-price', root).value.trim();
    let bad = false;
    [['err-name', name], ['err-desc', desc], ['err-customer', customer], ['err-price', price]].forEach((p) => {
      qs('#' + p[0], root).classList.toggle('show', !p[1]);
      if (!p[1]) bad = true;
    });
    if (bad) return;

    state.setup = {
      exampleId: state.ex,
      productName: name,
      description: desc,
      customer: customer,
      price: price,
      businessType: qs('#su-type', root).value,
      budget: qs('#su-budget', root).value,
      hours: Number(hours.value),
      site: qs('#su-site', root).value.trim()
    };
    saveState();
    runAnalyzing(() => { location.hash = '#/audit'; });
  });
}

function runAnalyzing(done) {
  const msgs = DATA.analyzingMessages;
  const overlay = el(
    '<div class="analyzing"><div class="analyzing-box">' +
      '<div class="spinner"></div><h3>AI is analyzing your product</h3>' +
      '<div class="analyzing-msg">' + esc(msgs[0]) + '</div>' +
      '<div class="analyzing-bar"><i></i></div>' +
    '</div></div>'
  );
  document.body.appendChild(overlay);
  const msgEl = qs('.analyzing-msg', overlay);
  const barEl = qs('.analyzing-bar i', overlay);
  let i = 0;
  const step = 3000 / msgs.length;
  const timer = setInterval(() => {
    i++;
    if (i < msgs.length) {
      msgEl.style.opacity = '0';
      setTimeout(() => { msgEl.textContent = msgs[i]; msgEl.style.opacity = '1'; }, 120);
      barEl.style.width = Math.round((i / msgs.length) * 100) + '%';
    } else {
      clearInterval(timer);
      overlay.remove();
      done();
      toast('Analysis ready - all data simulated');
    }
  }, step);
  barEl.style.width = '12%';
}

/* ============================================================
   SCREEN: Website Audit (Feature 01)
   ============================================================ */
function renderAudit(root) {
  const a = mod('analysis');
  const ex = currentExample();

  const rewrites = a.rewrites.map((r, i) =>
    '<div class="rewrite-item"><span class="rw-num">' + (i + 1) + '</span>' +
    '<p>' + esc(r) + '</p>' + copyBtn(r, 'Copy') + '</div>'
  ).join('');

  const icp = a.icp.map((p) =>
    '<div class="card card-hover"><h3>' + esc(p.name) + '</h3>' +
    '<p style="font-size:.86rem;margin:8px 0"><b style="color:var(--text)">Who:</b> ' + esc(p.traits) + '</p>' +
    '<p style="font-size:.86rem;margin-bottom:10px"><b style="color:var(--text)">Pain:</b> ' + esc(p.pains) + '</p>' +
    '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
    p.where.map((w) => '<span class="chip">' + esc(w) + '</span>').join('') +
    '</div></div>'
  ).join('');

  const comps = a.competitors.map((c) =>
    '<div class="card card-hover comp-card">' +
      '<div class="cc-head"><h3>' + esc(c.name) + '</h3><span class="badge badge-muted">' + esc(c.pricing) + '</span></div>' +
      '<div class="cc-pos">' + esc(c.positioning) + '</div>' +
      '<div class="cc-line"><b class="s">Strength</b><span>' + esc(c.strength) + '</span></div>' +
      '<div class="cc-line"><b class="w">Weakness</b><span>' + esc(c.weakness) + '</span></div>' +
      '<div class="cc-gap"><b>Your gap</b>' + esc(c.yourGap) + '</div>' +
    '</div>'
  ).join('');

  root.innerHTML =
    screenHead('Feature 01', 'Website positioning & competitor analyzer',
      'A simulated scan of ' + esc(ex.site) + ': the 5-second messaging test, sharper headlines, defined buyer profiles and your direct competitors.') +
    noteBanner('warn', 'This is a simulated scan of <b>' + esc(ex.site) + '</b>. In the real product your live site is crawled the same way - verify every suggestion before shipping.') +

    '<div class="subhead">The 5-second test</div>' +
    '<div class="card">' +
      '<div class="bad-headline">' + esc(a.currentHeadline) + '</div>' +
      '<div class="verdict"><b>Verdict:</b> ' + esc(a.verdict) + '</div>' +
    '</div>' +

    '<div class="subhead">Rewritten headlines</div>' +
    '<div class="card">' + rewrites + '</div>' +

    '<div class="subhead">Clear customer profiles</div>' +
    '<div class="grid-2">' + icp + '</div>' +

    '<div class="subhead">Direct competitors (' + a.competitors.length + ' found)</div>' +
    '<div class="grid-2">' + comps + '</div>' +

    '<div class="subhead">Your positioning statement</div>' +
    '<div class="copy-block" style="font-size:.95rem">' + esc(a.positioning) + copyBtn(a.positioning, 'Copy statement') + '</div>';

  bindCopy(root);
}

/* ============================================================
   SCREEN: Channel Match (Feature 02)
   ============================================================ */
function renderChannels(root) {
  const ch = mod('channels');

  const top = ch.top.map((c) =>
    '<div class="channel-card"><span class="rank-badge">Top pick #' + c.rank + '</span>' +
    fitRing(c.fit) +
    '<div style="flex:1">' +
      '<h3>' + esc(c.name) + '</h3>' +
      '<div class="channel-meta">' +
        '<span class="chip">Effort: ' + esc(c.effort) + '</span>' +
        '<span class="chip">First result: ' + esc(c.timeToResult) + '</span>' +
        '<span class="chip">Cost: ' + esc(c.cost) + '</span>' +
      '</div>' +
      '<p class="channel-why">' + esc(c.why) + '</p>' +
    '</div></div>'
  ).join('');

  const rejected = ch.rejected.map((r) =>
    '<div class="cc-line" style="padding:8px 0;border-top:1px solid var(--border)">' +
    '<b class="w">' + esc(r.name) + '</b><span>' + esc(r.reason) + '</span></div>'
  ).join('');

  root.innerHTML =
    screenHead('Feature 02', 'Channel-fit & buyer match engine',
      'Your price point and audience, matched to the two channels that deserve 100% of your effort this month - and the ones to skip.') +
    noteBanner('info', 'Focus rule: beginners fail by doing everything at once. Run these two channels for 30 days before touching anything else.') +
    top +
    '<details class="week-block" style="margin-top:18px">' +
      '<summary>' + icon('x', 15) + 'Why not the others? <span class="wk-goal">' + ch.rejected.length + ' channels rejected with reasons</span></summary>' +
      '<div class="week-days" style="padding:6px 18px">' + rejected + '</div>' +
    '</details>' +
    '<div style="display:flex;gap:10px;margin-top:22px;flex-wrap:wrap">' +
      '<a class="btn btn-primary btn-lg" href="#/plan">' + icon('calendar', 17) + 'Build my 30-day plan</a>' +
      '<a class="btn btn-ghost btn-lg" href="#/audit">Back to audit</a>' +
    '</div>';
}

/* ============================================================
   SCREEN: Buyer Finder (Feature 03)
   ============================================================ */
const BUYER_STATUSES = ['Found', 'Saved', 'Replied', 'Got customers'];

function renderBuyers(root) {
  const b = mod('buyers');
  const statuses = state.buyer[state.ex] || {};

  const posts = b.posts.map((p) => {
    const st = statuses[p.id] || 'Found';
    const reply = (state.edits[state.ex] && state.edits[state.ex][p.id]) || p.reply;
    return '<div class="card card-hover post-card" data-post="' + p.id + '">' +
      '<div class="pc-meta">' +
        '<span class="badge badge-accent">' + esc(p.platform) + '</span>' +
        '<span class="chip">' + esc(p.where) + '</span>' +
        '<span class="badge ' + (p.intent === 'High' ? 'badge-green' : 'badge-amber') + '">' + esc(p.intent) + ' intent</span>' +
        '<span style="margin-left:auto;font-size:.8rem;color:var(--muted)">' + esc(p.author) + '</span>' +
      '</div>' +
      '<div class="post-text">&ldquo;' + esc(p.text) + '&rdquo;</div>' +
      '<div class="post-signal"><b>Why this fits:</b> ' + esc(p.signal) + '</div>' +
      '<div class="reply-wrap">' +
        '<div class="reply-label">Suggested reply (non-spammy)</div>' +
        '<div class="copy-block reply-block">' + esc(reply) + copyBtn(reply, 'Copy reply') + '</div>' +
        '<div class="post-actions">' +
          '<button class="btn btn-ghost btn-sm" data-edit-reply="' + p.id + '">' + icon('edit', 13) + 'Edit before sending</button>' +
          '<label class="hint" style="margin:0 4px">Status</label>' +
          '<select class="select" data-status="' + p.id + '">' +
            BUYER_STATUSES.map((x) => '<option' + (st === x ? ' selected' : '') + '>' + x + '</option>').join('') +
          '</select>' +
        '</div>' +
        '<textarea class="textarea reply-editor" data-editor="' + p.id + '" style="display:none"></textarea>' +
      '</div>' +
    '</div>';
  }).join('');

  root.innerHTML =
    screenHead('Feature 03', 'High-intent buyer & community finder',
      'People already asking for what you sell - with a helpful, non-spammy reply drafted for each. Answer first, link second.') +
    noteBanner('warn', 'Simulated social listening. In the real product, posts are live; here they are realistic samples. Always read a thread before replying.') +
    '<div class="subhead">' + b.posts.length + ' posts matching your exact problem</div>' +
    '<div class="stack">' + posts + '</div>';

  bindCopy(root);

  qsa('[data-status]', root).forEach((sel) => {
    sel.addEventListener('change', () => {
      const pid = sel.getAttribute('data-status');
      if (!state.buyer[state.ex]) state.buyer[state.ex] = {};
      state.buyer[state.ex][pid] = sel.value;
      saveState();
      toast('Marked as "' + sel.value + '"');
    });
  });

  qsa('[data-edit-reply]', root).forEach((btn) => {
    btn.addEventListener('click', () => {
      const pid = btn.getAttribute('data-edit-reply');
      const card = qs('[data-post="' + pid + '"]', root);
      const block = qs('.reply-block', card);
      const editor = qs('[data-editor="' + pid + '"]', card);
      if (editor.style.display === 'none') {
        editor.value = (state.edits[state.ex] && state.edits[state.ex][pid]) ||
          mod('buyers').posts.find((p) => p.id === pid).reply;
        block.style.display = 'none';
        editor.style.display = 'block';
        btn.innerHTML = icon('check', 13) + 'Save edit';
        editor.focus();
      } else {
        if (!state.edits[state.ex]) state.edits[state.ex] = {};
        state.edits[state.ex][pid] = editor.value.trim() || p_defaultReply(pid);
        saveState();
        renderBuyers(root);
        toast('Reply saved locally');
      }
    });
  });

  function p_defaultReply(pid) {
    return mod('buyers').posts.find((p) => p.id === pid).reply;
  }
}

/* ============================================================
   SCREEN: Launch Pack (Feature 04)
   ============================================================ */
function renderPack(root) {
  const p = mod('launchPack');
  const checks = state.pack[state.ex] || {};

  const fullListing = p.taglines[0] + '\n\n' + p.shortDescription + '\n\n' +
    p.featureBullets.map((b) => '- ' + b).join('\n');

  const dirs = p.directories.map((d) => {
    const arr = checks[d.name] || d.checklist.map(() => false);
    const done = arr.filter(Boolean).length;
    return '<div class="card card-hover dir-card">' +
      '<div class="dir-head"><h3>' + esc(d.name) + '</h3>' +
      '<span class="dir-fit badge ' + badgeFor(d.fit) + '">' + esc(d.fit) + ' fit</span></div>' +
      '<span class="dir-url">' + icon('link', 12) + ' ' + esc(d.url) + '</span>' +
      '<p class="dir-why">' + esc(d.why) + '</p>' +
      '<ul class="checklist">' +
      d.checklist.map((item, i) =>
        '<li><label class="check-row"><input type="checkbox" data-dir="' + esc(d.name) + '" data-i="' + i + '"' + (arr[i] ? ' checked' : '') + '>' +
        '<span class="check-box">' + icon('check', 12) + '</span>' +
        '<span class="cr-text">' + esc(item) + '</span></label></li>'
      ).join('') +
      '</ul>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px">' +
      '<span class="dir-progress" data-progress="' + esc(d.name) + '">' + done + '/' + d.checklist.length + ' done</span>' +
      copyBtn(d.checklist.map((c, i) => '[' + (arr[i] ? 'x' : ' ') + '] ' + c).join('\n'), 'Copy list') +
      '</div></div>';
  }).join('');

  root.innerHTML =
    screenHead('Feature 04', 'Directory & launch pack generator',
      'A ready-to-paste kit for launch sites: taglines, descriptions, feature bullets and a submission checklist per directory.') +
    noteBanner('info', 'Directories are the fastest free win: early visitors, social proof and Google-trust backlinks in a single afternoon of submissions.') +

    '<div class="subhead">Your launch copy</div>' +
    '<div class="grid-2">' +
      '<div class="card"><h3 style="margin-bottom:10px">Taglines (pick one)</h3>' +
        p.taglines.map((t) => '<div class="rewrite-item"><p style="font-weight:500">' + esc(t) + '</p>' + copyBtn(t, 'Copy') + '</div>').join('') +
      '</div>' +
      '<div class="card"><h3 style="margin-bottom:10px">Short description</h3>' +
        '<div class="copy-block" style="font-size:.86rem">' + esc(p.shortDescription) + copyBtn(p.shortDescription, 'Copy') + '</div>' +
        '<div class="subhead">Feature bullets</div>' +
        '<ul style="margin-left:18px;font-size:.86rem;color:var(--text-2)">' +
          p.featureBullets.map((b) => '<li style="padding:3px 0">' + esc(b) + '</li>').join('') +
        '</ul>' + copyBtn(p.featureBullets.map((b) => '- ' + b).join('\n'), 'Copy all bullets') +
      '</div>' +
    '</div>' +

    '<div class="subhead" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">' +
    '<span>Directory submission checklists</span>' +
    '<button class="btn btn-soft btn-sm" id="copy-full">' + icon('package', 14) + 'Copy full launch listing</button></div>' +
    '<div class="grid-2">' + dirs + '</div>';

  bindCopy(root);
  qs('#copy-full', root).addEventListener('click', () => copyText(fullListing, 'Full launch listing copied'));

  qsa('[data-dir]', root).forEach((cb) => {
    cb.addEventListener('change', () => {
      const name = cb.getAttribute('data-dir');
      const i = Number(cb.getAttribute('data-i'));
      const dir = p.directories.find((x) => x.name === name);
      if (!state.pack[state.ex]) state.pack[state.ex] = {};
      const arr = state.pack[state.ex][name] || dir.checklist.map(() => false);
      arr[i] = cb.checked;
      state.pack[state.ex][name] = arr;
      saveState();
      const done = arr.filter(Boolean).length;
      const prog = qs('[data-progress="' + CSS.escape(name) + '"]', root);
      if (prog) prog.textContent = done + '/' + dir.checklist.length + ' done';
      if (done === dir.checklist.length) toast(name + ' checklist complete!');
    });
  });
}

/* ============================================================
   SCREEN: SEO & GEO (Feature 05)
   ============================================================ */
function renderSeo(root) {
  const s = mod('seo');

  const faqSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: s.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a }
    }))
  }, null, 2);

  const compCards = s.comparisons.map((c) =>
    '<div class="card page-card" style="margin-bottom:14px">' +
      '<h3>' + esc(c.title) + '</h3>' +
      '<div class="pg-keyword" style="margin-top:8px"><span class="chip">Target keyword: ' + esc(c.keyword) + '</span></div>' +
      '<div class="subhead" style="margin-top:14px">Meta description</div>' +
      '<div class="copy-block" style="font-size:.82rem">' + esc(c.meta) + copyBtn(c.meta, 'Copy meta') + '</div>' +
      '<div class="subhead">Page outline</div>' +
      '<ol class="pg-outline">' + c.outline.map((o) => '<li>' + esc(o) + '</li>').join('') + '</ol>' +
      '<div class="subhead">Ready intro paragraph</div>' +
      '<div class="copy-block">' + esc(c.intro) + copyBtn(c.intro, 'Copy intro') + '</div>' +
    '</div>'
  ).join('');

  const altCards = s.alternatives.map((c) =>
    '<div class="card page-card" style="margin-bottom:14px">' +
      '<h3>' + esc(c.title) + '</h3>' +
      '<div class="pg-keyword" style="margin-top:8px"><span class="chip">Target keyword: ' + esc(c.keyword) + '</span></div>' +
      '<div class="subhead" style="margin-top:14px">Meta description</div>' +
      '<div class="copy-block" style="font-size:.82rem">' + esc(c.meta) + copyBtn(c.meta, 'Copy meta') + '</div>' +
      '<div class="subhead">Section outline</div>' +
      '<ol class="pg-outline">' + c.outline.map((o) => '<li>' + esc(o) + '</li>').join('') + '</ol>' +
    '</div>'
  ).join('');

  const faqCards = s.faq.map((f) =>
    '<div class="card" style="margin-bottom:12px"><h3 style="font-size:.95rem;margin-bottom:8px">' + esc(f.q) + '</h3>' +
    '<div class="copy-block" style="font-size:.86rem">' + esc(f.a) + copyBtn(f.a, 'Copy') + '</div></div>'
  ).join('');

  root.innerHTML =
    screenHead('Feature 05', 'Bottom-funnel SEO & AI search (GEO)',
      'Pages that catch buyers comparing tools on Google - and answer snippets that ChatGPT and Gemini can quote. Bottom-funnel first: comparisons, alternatives, FAQ.') +
    noteBanner('info', 'GEO = Generative Engine Optimization. AI assistants cite pages that state prices, comparisons and clear answers in plain text.') +

    '<div class="tabs">' +
      '<button class="tab active" data-tab="comp">Comparison pages (' + s.comparisons.length + ')</button>' +
      '<button class="tab" data-tab="alt">Alternatives pages (' + s.alternatives.length + ')</button>' +
      '<button class="tab" data-tab="faq">FAQ + GEO kit</button>' +
    '</div>' +

    '<div class="tabpane active" data-pane="comp">' + compCards + '</div>' +
    '<div class="tabpane" data-pane="alt">' + altCards + '</div>' +
    '<div class="tabpane" data-pane="faq">' +
      '<div style="display:flex;justify-content:flex-end;margin-bottom:14px">' +
        '<button class="btn btn-soft btn-sm" id="copy-schema">' + icon('download', 14) + 'Copy FAQ schema (JSON-LD)</button>' +
      '</div>' + faqCards +
      '<div class="subhead">How to show up inside ChatGPT answers</div>' +
      '<div class="card">' + s.geoTips.map((t) => '<div class="cc-line"><b class="s">Tip</b><span>' + esc(t) + '</span></div>').join('') + '</div>' +
      '<div class="copy-block" id="schema-block" style="display:none"><pre style="white-space:pre-wrap;font-size:.75rem">' + esc(faqSchema) + '</pre></div>' +
    '</div>';

  bindCopy(root);

  qsa('[data-tab]', root).forEach((t) => {
    t.addEventListener('click', () => {
      qsa('[data-tab]', root).forEach((x) => x.classList.toggle('active', x === t));
      qsa('[data-pane]', root).forEach((p) => p.classList.toggle('active', p.getAttribute('data-pane') === t.getAttribute('data-tab')));
    });
  });

  qs('#copy-schema', root).addEventListener('click', () => copyText(faqSchema, 'FAQ JSON-LD schema copied'));
}

/* ============================================================
   SCREEN: Outreach (Feature 06)
   ============================================================ */
function renderOutreach(root) {
  const o = mod('outreach');

  const prospects = o.prospects.map((p) =>
    '<div class="card card-hover">' +
      '<div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start;margin-bottom:8px">' +
        '<h3 style="font-size:.98rem">' + esc(p.name) + '</h3>' +
        '<span class="badge badge-accent">' + esc(p.type) + '</span>' +
      '</div>' +
      '<div style="margin-bottom:10px"><span class="chip">' + icon('users', 12) + ' ' + esc(p.audience) + '</span></div>' +
      '<p style="font-size:.86rem;margin-bottom:10px">' + esc(p.why) + '</p>' +
      '<div class="copy-block" style="font-size:.82rem">' + esc(p.start) + copyBtn(p.start, 'Copy opener') + '</div>' +
    '</div>'
  ).join('');

  const seqBlock = (seq, iconName) => {
    const steps = seq.steps.map((st) =>
      '<div class="seq-step">' +
        '<div class="seq-meta"><span class="badge badge-blue">' + esc(st.day) + '</span>' +
        (st.subject ? '<span class="seq-subject">Subject: "' + esc(st.subject) + '"</span>' : '') + '</div>' +
        '<div class="copy-block" style="font-size:.86rem">' + esc(st.body) + copyBtn(st.body, 'Copy step') + '</div>' +
      '</div>'
    ).join('');
    return '<details class="week-block"><summary>' + icon(iconName, 15) + esc(seq.name) +
      '<span class="wk-goal">' + seq.steps.length + '-step sequence, personalized</span></summary>' +
      '<div class="week-days" style="padding:4px 18px 14px">' + steps + '</div></details>';
  };

  root.innerHTML =
    screenHead('Feature 06', 'Outreach & creator partnership engine',
      'Warm audiences you can borrow: newsletters, micro-influencers and direct prospects - with short 3-step sequences that get replies, not reports of spam.') +
    noteBanner('info', 'Rule of thumb: 3 short steps beat 1 long email. Every step gives value first - the ask comes last.') +
    '<div class="subhead">Who to contact first</div>' +
    '<div class="grid-2">' + prospects + '</div>' +
    '<div class="subhead">Your sequences</div>' +
    seqBlock(o.emailSeq, 'mail') +
    seqBlock(o.dmSeq, 'message');

  bindCopy(root);
}

/* ============================================================
   SCREEN: Marketplaces (Feature 07)
   ============================================================ */
function renderMarketplaces(root) {
  const m = mod('marketplaces');

  const cards = m.integrations.map((it) => {
    const listing = it.listing.title + '\n\n' + it.listing.short;
    return '<div class="card card-hover mkt-card">' +
      '<div class="mkt-head"><h3>' + esc(it.name) + '</h3>' +
      '<span class="badge ' + badgeFor(it.fit) + '">' + esc(it.fit) + ' fit</span></div>' +
      '<div style="margin-bottom:12px"><span class="chip">' + esc(it.category) + '</span></div>' +
      '<div class="subhead" style="margin-top:0">Store listing (ready to paste)</div>' +
      '<div class="mkt-listing"><b>' + esc(it.listing.title) + '</b><p>' + esc(it.listing.short) + '</p>' +
      copyBtn(listing, 'Copy listing') + '</div>' +
      '<div class="subhead">Setup guide</div>' +
      '<ol class="guide-list">' + it.guide.map((g) => '<li>' + esc(g) + '</li>').join('') + '</ol>' +
      '<div class="mkt-note">' + icon('zap', 12) + ' ' + esc(it.note) + '</div>' +
    '</div>';
  }).join('');

  root.innerHTML =
    screenHead('Feature 07', 'Integration & app marketplace launcher',
      'Listed inside ecosystems that already have buyers with credit cards out. Each card is a full store listing plus the setup steps to get approved.') +
    noteBanner('info', 'Marketplace traffic is pre-qualified: people browsing a store already need a tool - your job is only to look credible.') +
    '<div class="grid-2">' + cards + '</div>';

  bindCopy(root);
}

/* ============================================================
   SCREEN: Growth Loops (Feature 08)
   ============================================================ */
function renderLoops(root) {
  const g = mod('growthLoops');

  const loops = g.loops.map((l) =>
    '<div class="card card-hover loop-card">' +
      '<div class="loop-head"><h3>' + esc(l.name) + '</h3>' +
      '<div class="loop-badges"><span class="badge badge-muted">Effort: ' + esc(l.effort) + '</span>' +
      '<span class="badge ' + badgeFor(l.impact) + '">Impact: ' + esc(l.impact) + '</span></div></div>' +
      '<p>' + esc(l.how) + '</p>' +
    '</div>'
  ).join('');

  const emails = g.emails.map((e) =>
    '<details class="week-block"><summary>' + icon('mail', 15) + esc(e.day) +
    '<span class="wk-goal">' + esc(e.subject) + '</span></summary>' +
    '<div class="week-days" style="padding:16px 18px">' +
      '<div class="seq-meta" style="margin-bottom:8px"><span class="badge badge-blue">Subject</span>' +
      '<span class="seq-subject">' + esc(e.subject) + '</span></div>' +
      '<div class="copy-block" style="font-size:.86rem">' + esc(e.body) + copyBtn(e.body, 'Copy email') + '</div>' +
    '</div></details>'
  ).join('');

  root.innerHTML =
    screenHead('Feature 08', 'Viral loop & retention booster',
      'Stop the leaky bucket: in-product loops that turn users into a referral engine, plus the 3 welcome emails that keep new signups alive.') +
    noteBanner('info', 'Acquisition without retention is a leaky bucket. Ship one loop + the welcome flow before chasing more traffic.') +
    '<div class="subhead">Loops to add inside your product</div>' +
    '<div class="grid-3">' + loops + '</div>' +
    '<div class="subhead">Welcome email sequence</div>' + emails;

  bindCopy(root);
}

/* ============================================================
   SCREEN: Daily Plan (Feature 09a)
   ============================================================ */
function renderPlan(root) {
  const weeks = mod('plan');
  const tasks = state.tasks[state.ex] || {};

  const totalTasks = weeks.reduce((n, w) => n + w.days.reduce((m, d) => m + d.tasks.length, 0), 0);
  const doneTasks = Object.keys(tasks).filter((k) => tasks[k]).length;
  const daysDone = weeks.reduce((n, w) => n + w.days.filter((d) =>
    d.tasks.every((t, i) => tasks[d.d + '-' + i])).length, 0);

  const weekBlocks = weeks.map((w, wi) => {
    const days = w.days.map((d) => {
      const allDone = d.tasks.every((t, i) => tasks[d.d + '-' + i]);
      const rows = d.tasks.map((t, i) => {
        const key = d.d + '-' + i;
        return '<div class="task-row" data-taskrow="' + key + '">' +
          '<label class="check-row" style="padding:0"><input type="checkbox" data-task="' + key + '"' + (tasks[key] ? ' checked' : '') + '>' +
          '<span class="check-box">' + icon('check', 12) + '</span></label>' +
          '<span class="task-text">' + esc(t.t) + '</span>' +
          '<span class="task-tags">' +
            '<span class="badge badge-muted">' + esc(t.ch) + '</span>' +
            '<span class="chip">' + t.m + 'm</span>' +
            (t.mod ? '<button class="task-link" data-goto="' + t.mod + '">Open module &#8599;</button>' : '') +
          '</span>' +
        '</div>';
      }).join('');
      return '<div class="day-row' + (allDone ? ' complete' : '') + '" data-day="' + d.d + '">' +
        '<div class="day-label"><b>Day ' + d.d + '</b><span class="day-status">' + icon('check', 11) + ' Day complete</span></div>' +
        rows + '</div>';
    }).join('');
    const wd = w.days.filter((d) => d.tasks.every((t, i) => tasks[d.d + '-' + i])).length;
    return '<details class="week-block"' + (wi === 0 ? ' open' : '') + '><summary>' +
      'Week ' + w.week + ' <span class="wk-goal">' + esc(w.goal) + ' - ' + wd + '/' + w.days.length + ' days done</span></summary>' +
      '<div class="week-days">' + days + '</div></details>';
  }).join('');

  root.innerHTML =
    screenHead('Feature 09', '30-day daily action checklist',
      'The whole strategy broken into 2-3 small tasks per day. Small daily habits are what keep solo founders consistent until growth shows up.') +
    '<div class="plan-topbar">' +
      '<div class="progress-big"><div class="pb-label"><span>' + doneTasks + ' of ' + totalTasks + ' tasks done</span><span>' + daysDone + ' of 30 days complete</span></div>' +
      '<div class="progress-track"><i style="width:' + (totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0) + '%"></i></div></div>' +
      '<a class="btn btn-soft" href="#/scoreboard">' + icon('chart', 15) + 'Log weekly numbers</a>' +
    '</div>' +
    weekBlocks;

  qsa('[data-task]', root).forEach((cb) => {
    cb.addEventListener('change', () => {
      if (!state.tasks[state.ex]) state.tasks[state.ex] = {};
      state.tasks[state.ex][cb.getAttribute('data-task')] = cb.checked;
      saveState();
      const day = cb.closest('.day-row');
      const boxes = qsa('input[data-task]', day);
      const all = boxes.every((b) => b.checked);
      day.classList.toggle('complete', all);
      if (all && boxes.length) toast('Day complete - keep the streak going');
      renderPlan(root);
    });
  });

  qsa('[data-goto]', root).forEach((b) => {
    b.addEventListener('click', () => { location.hash = '#/' + b.getAttribute('data-goto'); });
  });
}

/* ============================================================
   SCREEN: Scoreboard (Feature 09b)
   ============================================================ */
function seedResults() {
  if (!state.results[state.ex]) {
    const mode = state.mode[state.ex] === 'b' ? 'results2' : 'results';
    state.results[state.ex] = JSON.parse(JSON.stringify(DATA[mode][state.ex]));
    saveState();
  }
}

function renderScoreboard(root) {
  seedResults();
  const rows = state.results[state.ex];

  const totals = rows.reduce((a, r) => ({
    v: a.v + r.visitors, s: a.s + r.signups, c: a.c + r.customers, h: a.h + r.hours
  }), { v: 0, s: 0, c: 0, h: 0 });
  const conv = totals.v ? (totals.s / totals.v) * 100 : 0;

  // aggregate per channel
  const byCh = {};
  rows.forEach((r) => {
    if (!byCh[r.top]) byCh[r.top] = { signups: 0, hours: 0, weeks: 0 };
    byCh[r.top].signups += r.signups;
    byCh[r.top].hours += r.hours;
    byCh[r.top].weeks += 1;
  });
  const channels = Object.keys(byCh).sort((a, b) => byCh[b].signups - byCh[a].signups);
  const best = channels[0] || 'your top channel';
  const worst = channels.length > 1
    ? channels.slice().reverse().find((c) => byCh[c].weeks >= 2 && byCh[c].signups < byCh[best].signups) || channels[channels.length - 1]
    : null;
  const mid = channels.length > 2 ? channels[1] : null;
  const bestPct = totals.s ? Math.round((byCh[best].signups / totals.s) * 100) : 0;

  const channelNames = ['Directories', 'SEO', 'Reels', 'Pinterest', 'LinkedIn', 'Email', 'Communities', 'Partnerships', 'Marketplace', 'Social', 'Product', 'Other'];

  root.innerHTML =
    screenHead('Feature 09', 'Growth tracker & AI coach',
      'Log visitors, signups and hours each week. The coach reads your numbers and tells you exactly what to do more of, keep testing, and stop.', '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-soft btn-sm" id="sb-new">' + icon('refresh', 14) + 'Run new analysis</button><button class="btn btn-ghost btn-sm" id="sb-csv">' + icon('download', 14) + 'Export CSV</button></div>') +
    noteBanner('info', 'Pre-loaded with simulated results for ' + esc((state.setup && state.setup.productName) || currentExample().productName) + '. Add your own weekly rows and the coach recalculates instantly.') +

    '<div class="kpi-grid">' +
      kpi('Total visitors', totals.v.toLocaleString(), rows.length + ' weeks logged') +
      kpi('Total signups', totals.s.toLocaleString(), totals.c + ' became customers', 'accent') +
      kpi('Conversion', conv.toFixed(1) + '%', 'signup rate, all weeks', conv >= 3 ? 'green' : '') +
      kpi('Best channel', esc(best), byCh[best].signups + ' signups in ' + byCh[best].hours + 'h') +
    '</div>' +

    '<div class="coach-box">' +
      '<div class="coach-head">' + icon('zap', 16) + 'AI coach - week ' + rows.length + ' recommendation</div>' +
      coachLine('Do more', fill(DATA.coach.doMore, { best: best, pct: bestPct, hours: byCh[best].hours }), 'cm-do') +
      coachLine('Keep testing', mid ? fill(DATA.coach.keepTesting, { mid: mid }) : 'Keep logging weekly - one more week of data and the coach can separate winners from noise.', 'cm-test') +
      coachLine('Stop or pause', worst ? fill(DATA.coach.stop, { worst: worst, weeks: byCh[worst].weeks, signups: byCh[worst].signups, best: best }) : 'Nothing to stop yet - you are still focused on few channels. Good.', 'cm-stop') +
      '<div class="coach-conv">' + (conv < 3
        ? fill(DATA.coach.convLow, { conv: conv.toFixed(1) })
        : fill(DATA.coach.convGood, { conv: conv.toFixed(1) })) + '</div>' +
    '</div>' +

    '<div class="grid-2" style="margin-bottom:20px">' +
      '<div class="chart-card"><h3>Signups per week</h3><div class="chart-sub">Are your weekly actions compounding?</div><div class="chart-wrap" id="chart-bars"></div></div>' +
      '<div class="chart-card"><h3>Visitors per week</h3><div class="chart-sub">Traffic trend across your logged weeks</div><div class="chart-wrap" id="chart-line"></div></div>' +
    '</div>' +

    '<div class="subhead">Weekly log</div>' +
    '<div class="tbl-wrap"><table class="tbl"><thead><tr>' +
      '<th>Week</th><th>Visitors</th><th>Signups</th><th>Customers</th><th>Hours</th><th>Top channel</th><th></th>' +
    '</tr></thead><tbody>' +
      rows.map((r, i) =>
        '<tr><td class="strong">' + esc(r.week) + '</td><td>' + r.visitors.toLocaleString() + '</td><td>' + r.signups +
        '</td><td>' + r.customers + '</td><td>' + r.hours + '</td><td><span class="badge badge-accent">' + esc(r.top) + '</span></td>' +
        '<td><button class="row-del" data-del="' + i + '" title="Remove row">&#10005;</button></td></tr>'
      ).join('') +
    '</tbody></table></div>' +

    '<div class="card" style="margin-top:18px"><h3 style="font-size:.95rem;margin-bottom:12px">Log this week</h3>' +
      '<div class="input-row" style="grid-template-columns:repeat(3,1fr)">' +
        '<div class="field"><label for="lg-week">Week label</label><input class="input" id="lg-week" placeholder="Week ' + (rows.length + 1) + '"></div>' +
        '<div class="field"><label for="lg-vis">Visitors</label><input class="input" id="lg-vis" type="number" min="0" placeholder="350"></div>' +
        '<div class="field"><label for="lg-sig">Signups</label><input class="input" id="lg-sig" type="number" min="0" placeholder="28"></div>' +
      '</div>' +
      '<div class="input-row" style="grid-template-columns:repeat(4,1fr)">' +
        '<div class="field"><label for="lg-cus">Customers</label><input class="input" id="lg-cus" type="number" min="0" placeholder="2"></div>' +
        '<div class="field"><label for="lg-hrs">Hours worked</label><input class="input" id="lg-hrs" type="number" min="0" placeholder="7"></div>' +
        '<div class="field"><label for="lg-top">Top channel</label><select class="select" id="lg-top">' +
          channelNames.map((c) => '<option>' + c + '</option>').join('') + '</select></div>' +
        '<div class="field" style="display:flex;align-items:flex-end"><button class="btn btn-primary btn-block" id="lg-add">' + icon('plus' in ICON_PATHS ? 'plus' : 'check', 15) + 'Add row</button></div>' +
      '</div>' +
    '</div>';

  // charts
  qs('#chart-bars', root).innerHTML = barChart(rows.map((r) => r.week.replace('Week ', 'W')), rows.map((r) => r.signups));
  qs('#chart-line', root).innerHTML = lineChart(rows.map((r) => r.week.replace('Week ', 'W')), rows.map((r) => r.visitors));

  function kpi(label, val, sub, cls) {
    return '<div class="kpi"><div class="kpi-label">' + label + '</div><div class="kpi-val ' + (cls || '') + '">' + val + '</div><div class="kpi-sub">' + sub + '</div></div>';
  }
  function coachLine(tag, text, cls) {
    return '<div class="coach-line"><b class="' + cls + '">' + tag + '</b><span>' + esc(text) + '</span></div>';
  }
  function fill(tpl, vars) {
    return String(tpl).replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? String(vars[k]) : m));
  }

  // actions
  qs('#sb-new', root).addEventListener('click', () => {
    state.mode[state.ex] = state.mode[state.ex] === 'b' ? 'a' : 'b';
    state.results[state.ex] = JSON.parse(JSON.stringify(DATA[state.mode[state.ex] === 'b' ? 'results2' : 'results'][state.ex]));
    saveState();
    renderScoreboard(root);
    toast('New scenario loaded: ' + (state.mode[state.ex] === 'b' ? 'spread too thin' : 'focused channels'));
  });

  qs('#sb-csv', root).addEventListener('click', () => {
    const head = 'week,visitors,signups,customers,hours,top_channel';
    const lines = rows.map((r) => [r.week, r.visitors, r.signups, r.customers, r.hours, r.top].join(','));
    const csv = head + '\n' + lines.join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'launchlane-results.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    toast('CSV exported');
  });

  qs('#lg-add', root).addEventListener('click', () => {
    const week = qs('#lg-week', root).value.trim() || 'Week ' + (rows.length + 1);
    const vis = parseInt(qs('#lg-vis', root).value, 10) || 0;
    const sig = parseInt(qs('#lg-sig', root).value, 10) || 0;
    const cus = parseInt(qs('#lg-cus', root).value, 10) || 0;
    const hrs = parseInt(qs('#lg-hrs', root).value, 10) || 0;
    rows.push({ week: week, visitors: vis, signups: sig, customers: cus, hours: hrs, top: qs('#lg-top', root).value });
    saveState();
    renderScoreboard(root);
    toast('Week logged - coach updated');
  });

  qsa('[data-del]', root).forEach((b) => {
    b.addEventListener('click', () => {
      rows.splice(Number(b.getAttribute('data-del')), 1);
      saveState();
      renderScoreboard(root);
    });
  });
}

/* ---------- Tiny SVG charts (no libraries - works offline) ---------- */
function barChart(labels, values) {
  if (!values.length) return '<div class="empty">No data yet</div>';
  const w = 440, h = 200, pad = 34, gap = 10;
  const max = Math.max.apply(null, values) || 1;
  const bw = (w - pad * 2 - gap * (values.length - 1)) / values.length;
  const bars = values.map((v, i) => {
    const bh = Math.max(4, (v / max) * (h - 60));
    const x = pad + i * (bw + gap);
    const y = h - 30 - bh;
    return '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh.toFixed(1) +
      '" rx="5" fill="var(--accent)" opacity="' + (0.55 + 0.45 * (v / max)).toFixed(2) + '"/>' +
      '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (y - 6).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-2)">' + v + '</text>' +
      '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (h - 12) + '" text-anchor="middle" font-size="10" fill="var(--muted)">' + esc(labels[i]) + '</text>';
  }).join('');
  return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Signups per week">' + bars + '</svg>';
}

function lineChart(labels, values) {
  if (values.length < 2) return '<div class="empty">Need 2+ weeks of data</div>';
  const w = 440, h = 200, padX = 34, padTop = 20;
  const max = Math.max.apply(null, values) || 1;
  const min = Math.min.apply(null, values);
  const span = max - min || 1;
  const pts = values.map((v, i) => {
    const x = padX + (i * (w - padX * 2)) / (values.length - 1);
    const y = padTop + (1 - (v - min) / span) * (h - 60);
    return [x, y];
  });
  const poly = pts.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
  const area = pts.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ') +
    ' ' + pts[pts.length - 1][0].toFixed(1) + ',' + (h - 30) + ' ' + pts[0][0].toFixed(1) + ',' + (h - 30);
  const dots = pts.map((p, i) =>
    '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="4" fill="var(--accent)"/>' +
    '<text x="' + p[0].toFixed(1) + '" y="' + (p[1] - 10).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-2)">' + values[i] + '</text>' +
    '<text x="' + p[0].toFixed(1) + '" y="' + (h - 12) + '" text-anchor="middle" font-size="10" fill="var(--muted)">' + esc(labels[i]) + '</text>'
  ).join('');
  return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Visitors per week">' +
    '<polygon points="' + area + '" fill="var(--accent)" opacity=".12"/>' +
    '<polyline points="' + poly + '" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/>' +
    dots + '</svg>';
}

/* ============================================================
   SCREEN: Settings
   ============================================================ */
function renderSettings(root) {
  const ex = currentExample();
  const s = state.setup;

  root.innerHTML =
    screenHead('Account', 'Settings',
      'Demo preferences. Everything is stored in your browser only - reset any time.') +
    '<div class="card" style="margin-bottom:16px">' +
      '<h3 style="margin-bottom:8px">Project</h3>' +
      (s
        ? '<p style="font-size:.88rem;margin-bottom:4px"><b>' + esc(s.productName) + '</b> - ' + esc(s.description) + '</p>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">' +
          '<span class="chip">' + esc(s.businessType) + '</span><span class="chip">' + esc(s.price) + '</span>' +
          '<span class="chip">' + s.hours + ' h/week</span><span class="chip">' + esc(s.budget) + ' budget</span></div>' +
          '<a class="btn btn-ghost btn-sm" href="#/setup">' + icon('edit', 13) + 'Edit & re-run analysis</a>'
        : '<p style="font-size:.88rem;margin-bottom:14px">No setup yet - currently showing example "' + esc(ex.productName) + '".</p>' +
          '<a class="btn btn-primary btn-sm" href="#/setup">Describe your product</a>') +
    '</div>' +

    '<div class="card" style="margin-bottom:16px">' +
      '<div class="settings-row"><div class="sr-label"><b>Theme</b><span>Applies instantly and is remembered</span></div>' +
        '<div class="seg" id="theme-seg">' +
          '<button data-set-theme="light">Light</button><button data-set-theme="dark">Dark</button>' +
        '</div></div>' +
      '<div class="settings-row"><div class="sr-label"><b>Demo data</b><span>Clears progress, tasks, logs and your setup form</span></div>' +
        '<button class="btn btn-ghost btn-sm" id="reset-demo">' + icon('refresh', 14) + 'Reset demo data</button></div>' +
      '<div class="settings-row"><div class="sr-label"><b>Data source</b><span>' + esc(DATA.demoNote) + '</span></div>' +
        '<span class="badge badge-muted">localStorage only</span></div>' +
    '</div>' +

    '<div class="upgrade-card">' +
      '<h3>' + icon('rocket', 18) + ' Upgrade to Pro - $29/mo</h3>' +
      '<p>Unlimited projects, all 9 modules, full 30-day plans, CSV exports and client-ready reports. In this demo the button does nothing - in the real product it opens checkout.</p>' +
      '<button class="btn" id="fake-upgrade">Upgrade (simulated)</button>' +
    '</div>';

  const seg = qs('#theme-seg', root);
  const cur = document.documentElement.getAttribute('data-theme');
  qsa('button', seg).forEach((b) => {
    b.classList.toggle('active', b.getAttribute('data-set-theme') === cur);
    b.addEventListener('click', () => {
      applyTheme(b.getAttribute('data-set-theme'));
      renderSettings(root);
    });
  });

  qs('#reset-demo', root).addEventListener('click', () => {
    openModal('Reset demo data?',
      '<p style="font-size:.9rem;color:var(--text-2);margin-bottom:18px">This clears your setup form, checked tasks, community statuses, checklist progress and weekly logs. The demo returns to its original state.</p>' +
      '<div style="display:flex;gap:10px;justify-content:flex-end">' +
      '<button class="btn btn-ghost" data-mclose>Cancel</button>' +
      '<button class="btn btn-primary" data-mreset>Yes, reset</button></div>');
    qs('[data-mclose]').addEventListener('click', closeModal);
    qs('[data-mreset]').addEventListener('click', () => {
      try { localStorage.removeItem(LS_STATE); } catch (e) { /* ignore */ }
      state = loadState();
      closeModal();
      location.hash = '#/setup';
      navigate();
      toast('Demo data reset');
    });
  });

  qs('#fake-upgrade', root).addEventListener('click', () => {
    toast('This is a demo - no payment, no backend, nothing to upgrade');
  });
}

/* ============================================================
   Boot
   ============================================================ */
async function loadData() {
  try {
    const res = await fetch('data.json', { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    DATA = await res.json();
  } catch (e) {
    // file:// or offline - use the inline <script> fallback
    DATA = window.LAUNCHLANE_DATA || null;
  }
}

async function boot() {
  applyTheme(storedTheme());
  renderSidebar();
  if (!byId('screen')) return;

  await loadData();

  if (!DATA) {
    byId('screen').innerHTML =
      '<div class="card fatal"><h2>Could not load demo data</h2>' +
      '<p>Both <b>data.json</b> and the inline fallback failed to load. If you moved the files, keep <b>js/data.js</b> next to <b>app.html</b>.</p>' +
      '<a class="btn btn-primary" href="index.html">Back to landing page</a></div>';
    return;
  }

  state = loadState();
  window.addEventListener('hashchange', navigate);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
  navigate();
}

boot();
