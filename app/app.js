/* =========================================================
   Prototype shell: router, device switch, a11y annotation layer
   ========================================================= */
(function () {
  'use strict';

  var SCREENS = [
    { id: 'home',        label: '首頁',         glyph: '🏠', group: '導流' },
    { id: 'quiz',        label: '測驗作答',     glyph: '✏️', group: '核心' },
    { id: 'ai-explain',  label: 'AI詳解·錯題',  glyph: '🤖', group: '核心' },
    { id: 'tutor',       label: '家教媒合',     glyph: '⚡', group: '媒合' },
    { id: 'teacher',     label: '師資戰力榜',   glyph: '🏆', group: '媒合' },
    { id: 'courses',     label: '微課程商城',   glyph: '🎬', group: '電商' },
    { id: 'marketplace', label: '二手商城',     glyph: '📚', group: '電商' },
    { id: 'social',      label: '排行·對戰',    glyph: '⚔️', group: '社群' },
    { id: 'pricing',     label: '付費方案',     glyph: '💎', group: '電商' },
    { id: 'cart',        label: '購物車',       glyph: '🛒', group: '電商' }
  ];

  var DEVICES = {
    desktop: { w: 0,    label: '桌機',  glyph: '🖥' },   // 0 = fluid
    tablet:  { w: 834,  label: '平板',  glyph: '▭' },
    mobile:  { w: 390,  label: '手機',  glyph: '▯' }
  };

  var state = {
    screen: location.hash.replace('#', '') || 'home',
    device: 'desktop',
    a11y: false
  };
  if (!SCREENS.some(function (s) { return s.id === state.screen; })) state.screen = 'home';

  var frame, stage, cache = {};

  /* ---------- toolbar ---------- */
  function buildToolbar() {
    var bar = document.getElementById('toolbar');

    var nav = document.createElement('div');
    nav.className = 'tb-nav';
    SCREENS.forEach(function (s) {
      var b = document.createElement('button');
      b.className = 'tb-screen';
      b.dataset.screen = s.id;
      b.innerHTML = '<span class="g">' + s.glyph + '</span><span class="t">' + s.label + '</span>';
      b.onclick = function () { go(s.id); };
      nav.appendChild(b);
    });

    var right = document.createElement('div');
    right.className = 'tb-right';

    // device segmented control
    var dev = document.createElement('div');
    dev.className = 'seg';
    Object.keys(DEVICES).forEach(function (k) {
      var b = document.createElement('button');
      b.dataset.device = k;
      b.innerHTML = '<span class="g">' + DEVICES[k].glyph + '</span>' + DEVICES[k].label;
      b.onclick = function () { setDevice(k); };
      dev.appendChild(b);
    });

    // a11y toggle
    var a11y = document.createElement('button');
    a11y.className = 'tb-toggle';
    a11y.id = 'a11yToggle';
    a11y.innerHTML = '<span class="dot"></span>無障礙標註';
    a11y.onclick = function () { setA11y(!state.a11y); };

    right.appendChild(dev);
    right.appendChild(a11y);

    bar.appendChild(nav);
    bar.appendChild(right);
  }

  function syncToolbar() {
    document.querySelectorAll('.tb-screen').forEach(function (b) {
      b.classList.toggle('active', b.dataset.screen === state.screen);
    });
    document.querySelectorAll('.seg [data-device]').forEach(function (b) {
      b.classList.toggle('active', b.dataset.device === state.device);
    });
    var t = document.getElementById('a11yToggle');
    if (t) t.classList.toggle('on', state.a11y);
    var crumb = document.getElementById('crumb');
    var sc = SCREENS.filter(function (s) { return s.id === state.screen; })[0];
    if (crumb && sc) crumb.textContent = sc.glyph + '  ' + sc.label;
  }

  /* ---------- device ---------- */
  function setDevice(k) {
    state.device = k;
    var w = DEVICES[k].w;
    frame.classList.toggle('is-device', w > 0);
    frame.style.width = w > 0 ? w + 'px' : '100%';
    stage.classList.toggle('framed', w > 0);
    syncToolbar();
    if (state.a11y) refreshPins();
  }

  /* ---------- a11y ---------- */
  function setA11y(on) {
    state.a11y = on;
    frame.classList.toggle('a11y-active', on);
    document.body.classList.toggle('a11y-mode', on);
    var panel = document.getElementById('a11yPanel');
    panel.classList.toggle('open', on);
    syncToolbar();
    if (on) refreshPins(); else clearPins();
  }

  function clearPins() {
    frame.querySelectorAll('.a11y-pin').forEach(function (p) { p.remove(); });
  }

  function refreshPins() {
    clearPins();
    var els = Array.prototype.slice.call(frame.querySelectorAll('[data-a11y]'));
    var list = document.getElementById('a11yList');
    list.innerHTML = '';
    els.forEach(function (el, i) {
      var n = i + 1;
      var pin = document.createElement('span');
      pin.className = 'a11y-pin';
      pin.textContent = n;
      pin.title = el.getAttribute('data-a11y');
      el.appendChild(pin);

      var li = document.createElement('li');
      li.innerHTML = '<span class="ln">' + n + '</span><span>' + el.getAttribute('data-a11y') + '</span>';
      li.onmouseenter = function () { el.style.outlineColor = 'var(--brand)'; };
      li.onmouseleave = function () { el.style.outlineColor = ''; };
      list.appendChild(li);
    });
    document.getElementById('a11yCount').textContent = els.length;
    if (!els.length) list.innerHTML = '<li class="empty">本畫面尚無標註</li>';
  }

  /* ---------- router ---------- */
  function go(id) {
    state.screen = id;
    location.hash = id;
    render();
  }

  function render() {
    syncToolbar();
    var id = state.screen;
    frame.scrollTop = 0;
    if (cache[id]) { mount(cache[id]); return; }
    fetch('screens/' + id + '.html')
      .then(function (r) { return r.text(); })
      .then(function (html) { cache[id] = html; mount(html); })
      .catch(function () {
        mount('<div class="screen"><div class="pg-pad"><div class="wf-card">畫面載入失敗：' + id + '</div></div></div>');
      });
  }

  function mount(html) {
    frame.innerHTML = html;
    // wire in-screen navigation
    frame.querySelectorAll('[data-nav]').forEach(function (el) {
      el.style.cursor = 'pointer';
      el.addEventListener('click', function (e) {
        e.preventDefault();
        go(el.getAttribute('data-nav'));
      });
    });
    if (state.a11y) refreshPins();
  }

  /* ---------- boot ---------- */
  window.addEventListener('DOMContentLoaded', function () {
    frame = document.getElementById('frame');
    stage = document.getElementById('stage');
    buildToolbar();
    setDevice('desktop');
    render();
    window.addEventListener('hashchange', function () {
      var id = location.hash.replace('#', '');
      if (id && id !== state.screen) { state.screen = id; render(); }
    });
  });
})();
