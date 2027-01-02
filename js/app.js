// Shell: content loading, hash routing, navigation, theme and the test clock.
(function () {
  'use strict';
  var NMS = window.NMS, ui = NMS.ui, h = ui.h, store = window.NMSStore;

  var SECTIONS = [
    { id: '', label: 'Prehľad', view: 'dashboard', depth: 1 },
    { id: 'teoria', label: 'Teória', view: 'theory', depth: 2 },
    { id: 'precvicovanie', label: 'Precvičovanie', view: 'practice', depth: 2, sub: ['kolo'] },
    { id: 'test', label: 'Test', view: 'test', depth: 3, sub: ['riesenie', 'vysledok'] },
    { id: 'postup', label: 'Postup', view: 'progress', depth: 1 },
    { id: 'nastavenia', label: 'Nastavenia', view: 'settings', depth: 1 }
  ];
  var THEMES = { auto: 'automatická', light: 'svetlá', dark: 'tmavá' };
  var main = document.getElementById('app');
  var nav = document.getElementById('nav');
  var chip = document.getElementById('test-chip');
  var themeBtn = document.getElementById('theme-toggle');
  var settingsLink = document.getElementById('settings-link');
  var cleanup = null;
  var syncView = null;
  var readOnlyRender = false;
  var storageNoteHidden = false;
  var dark = window.matchMedia('(prefers-color-scheme: dark)');

  document.querySelector('.skip-link').addEventListener('click', function (e) { e.preventDefault(); main.focus(); });

  function applyPrefs() {
    var p = store.state.prefs;
    var resolved = p.theme === 'auto' ? (dark.matches ? 'dark' : 'light') : p.theme;
    var root = document.documentElement;
    root.setAttribute('data-theme', resolved);
    root.style.setProperty('--math-scale', String(p.mathScale));
    document.querySelector('meta[name="theme-color"]').setAttribute('content', resolved === 'dark' ? '#0f131a' : '#2f4fb3');
    themeBtn.setAttribute('aria-label', 'Téma: ' + THEMES[p.theme] + ' – zmeniť');
    themeBtn.title = 'Téma: ' + THEMES[p.theme];
    themeBtn.textContent = p.theme === 'auto' ? '◐' : p.theme === 'light' ? '☀' : '☾';
    window.NMSMath.schedule();
  }
  NMS.applyPrefs = applyPrefs;
  themeBtn.addEventListener('click', function () {
    var order = ['auto', 'light', 'dark'];
    store.update(function (s) { s.prefs.theme = order[(order.indexOf(s.prefs.theme) + 1) % 3]; });
    applyPrefs();
    if (NMS.data && parse().parts[0] === 'nastavenia') render(true);
  });
  dark.addEventListener('change', applyPrefs);
  applyPrefs();

  function parse() {
    var hash = location.hash.replace(/^#\/?/, '');
    var qi = hash.indexOf('?');
    var path = qi >= 0 ? hash.slice(0, qi) : hash;
    var parts = path.split('/').filter(Boolean).map(function (x) { try { return decodeURIComponent(x); } catch (e) { return x; } });
    return { parts: parts, query: new URLSearchParams(qi >= 0 ? hash.slice(qi + 1) : '') };
  }

  NMS.navigate = function (path) {
    var target = '#' + path;
    if (location.hash === target) render(false); else location.hash = target;
  };
  NMS.rerender = function () { render(true); };

  SECTIONS.forEach(function (s) {
    nav.appendChild(h('a', { href: '#/' + s.id, 'data-section': s.id, class: s.id === 'nastavenia' ? 'nav-settings' : null }, s.label));
  });

  function render(keep, readOnly) {
    if (!NMS.data) return;
    var previous = readOnlyRender;
    readOnlyRender = !!readOnly;
    try { draw(keep); }
    finally { readOnlyRender = previous; }
  }

  function draw(keep) {
    var y = window.scrollY;
    if (cleanup) { cleanup(); cleanup = null; }
    syncView = null;
    var r = parse();
    var id = r.parts[0] || '';
    var sec = SECTIONS.filter(function (s) { return s.id === id; })[0];
    var valid = sec && r.parts.length <= sec.depth && (!sec.sub || !r.parts[1] || sec.sub.indexOf(r.parts[1]) >= 0);
    Array.prototype.forEach.call(nav.children, function (a) {
      if (valid && a.getAttribute('data-section') === id) {
        a.setAttribute('aria-current', 'page');
        if (nav.scrollWidth > nav.clientWidth) nav.scrollLeft = Math.max(0, a.offsetLeft - 16);
      } else a.removeAttribute('aria-current');
    });
    if (valid && id === 'nastavenia') settingsLink.setAttribute('aria-current', 'page'); else settingsLink.removeAttribute('aria-current');
    ui.clear(main);
    if (!store.persistent && !storageNoteHidden) {
      var n = ui.note([h('span', null, 'Postup sa v tomto prehliadači neukladá.'), ui.btn('Zavrieť', function () { storageNoteHidden = true; n.remove(); }, 'ghost')], 'warn');
      main.appendChild(n);
    }
    if (window.NMSMath.failed) main.appendChild(ui.note('Vzorce sa zobrazujú ako zápis, vykreslenie sa nenačítalo.', 'warn'));
    var view = h('div', { class: 'view' });
    main.appendChild(view);
    var res;
    if (valid) res = NMS.views[sec.view](view, r.parts, r.query, !keep) || {};
    else {
      view.appendChild(ui.card('', h('h1', null, 'Stránka sa nenašla.'), ui.link('Na prehľad', '#/', 'primary')));
      res = { title: 'Stránka sa nenašla' };
    }
    cleanup = res.cleanup || null;
    syncView = res.sync || null;
    document.title = (res.title || 'NMS príprava') + ' – NMS príprava';
    if (keep) window.scrollTo(0, y);
    else {
      window.scrollTo(0, 0);
      main.focus({ preventScroll: true });
    }
    if (res.after && !keep) res.after();
    window.NMSMath.checkOverflow(main);
    window.NMSMath.schedule();
    tick();
  }

  function setChip(v) {
    if (chip._v === v) return;
    chip._v = v;
    ui.clear(chip);
    ui.append(chip, [h('span', { class: 'chip-label' }, 'Test beží · '), h('span', { class: 'chip-icon', 'aria-hidden': 'true' }, '⏱ '), v]);
    chip.setAttribute('aria-label', 'Test beží · ' + v);
  }

  function tick() {
    var t = store.state.activeTest;
    if (!t || !NMS.data) { chip.hidden = true; return; }
    chip.hidden = false;
    if (!t.deadline) { setChip(NMS.testAnswered(t) + '/' + t.items.length); return; }
    var left = t.deadline - Date.now();
    if (left <= 0) {
      // The interval timer handles timeout submissions; syncing another tab must not write.
      if (readOnlyRender) return;
      var dlg = document.querySelector('dialog[open]');
      if (dlg) dlg.close();
      var a = NMS.submitTest('timeout');
      ui.toast('Čas vypršal – test bol odovzdaný.');
      chip.hidden = true;
      if (parse().parts[0] === 'test' && parse().parts[1] === 'riesenie') NMS.navigate('/test/vysledok/' + a.id);
      else render(true);
      return;
    }
    setChip(ui.clock(left));
    if (left <= 300000 && !t.warned && !readOnlyRender) {
      t.warned = true;
      store.save();
      ui.toast('Zostáva posledných 5 minút.');
    }
    var el = document.getElementById('test-timer');
    if (el) {
      el.textContent = '⏱ Zostávajúci čas ' + ui.clock(left);
      el.classList.toggle('is-warn', left <= 300000 && left > 60000);
      el.classList.toggle('is-bad', left <= 60000);
    }
  }
  NMS.tick = tick;

  function needsRender(prev, s) {
    function changed() {
      return Array.prototype.some.call(arguments, function (k) { return JSON.stringify(prev[k]) !== JSON.stringify(s[k]); });
    }
    function testContent(t) {
      if (!t) return null;
      return JSON.stringify([t.id, t.deadline, t.current, t.items]);
    }
    var a = prev.activeTest, b = s.activeTest;
    var testChanged = (a ? a.id : null) !== (b ? b.id : null);
    var p = parse().parts, id = p[0] || '';
    if (id === '') {
      function resume(st) {
        if (st.activeTest) return 'test';
        return st.lastStudy ? JSON.stringify([st.lastStudy.route, st.lastStudy.label]) : '';
      }
      return changed('theoryRead', 'questions', 'attempts') || resume(prev) !== resume(s);
    }
    if (id === 'postup') return changed('theoryRead', 'questions', 'attempts');
    if (id === 'teoria') return !p[1] && changed('theoryRead');
    if (id === 'precvicovanie') {
      if (p[1] === 'kolo') return false;
      return changed('practiceConfig', 'questions');
    }
    if (id === 'test') {
      if (p[1] === 'riesenie') return testChanged || testContent(a) !== testContent(b);
      if (p[1] === 'vysledok') {
        function attempt(st) { return JSON.stringify(st.attempts.filter(function (x) { return x.id === p[2]; })); }
        return attempt(prev) !== attempt(s);
      }
      if (testChanged) return true;
      return changed('attempts', 'testConfig') || (a && b && (a.current !== b.current || a.items.length !== b.items.length));
    }
    if (id === 'nastavenia') return changed('prefs');
    return false;
  }

  function readOnlyTick() {
    var previous = readOnlyRender;
    readOnlyRender = true;
    try { tick(); }
    finally { readOnlyRender = previous; }
  }

  store.onChange(function (kind, previous) {
    if (!NMS.data) return;
    if (kind === 'external') {
      applyPrefs();
      if (needsRender(previous, store.state)) render(true, true);
      else {
        if (syncView) syncView();
        readOnlyTick();
      }
    }
    else if (store.state.activeTest && !store.state.activeTest.deadline) tick();
    else if (!store.state.activeTest) chip.hidden = true;
  });

  ui.clear(main).appendChild(h('div', { class: 'view' }, h('p', { class: 'sr-only', role: 'status' }, 'Načítavam obsah…'),
    h('div', { class: 'card skeleton', 'aria-hidden': 'true' }, h('span'), h('span'), h('span'))));

  if (!window.NMSMath.ready()) window.NMSMath.markFailed();

  window.NMSContent.load().then(function (data) {
    NMS.data = data;
    window.NMS_DATA = data;
    if (data.problems.length) console.warn('NMS content problems:\n' + data.problems.join('\n'));
    window.addEventListener('hashchange', function () { render(false); });
    render(false);
    setInterval(tick, 1000);
  }).catch(function (err) {
    console.error(err);
    ui.clear(main).appendChild(h('div', { class: 'view' }, ui.note([h('p', null, 'Obsah sa nepodarilo načítať. Skús stránku obnoviť.'),
      ui.btn('Obnoviť', function () { location.reload(); }, 'primary')], 'bad')));
  });
})();
