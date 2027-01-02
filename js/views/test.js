(function () {
  'use strict';
  var NMS = window.NMS, ui = NMS.ui, h = ui.h, Q = NMS.q;
  var store = window.NMSStore;

  function pool(cfg) {
    return NMS.data.questions.filter(function (q) {
      return q.inTest && cfg.topics.indexOf(q.topicId) >= 0 && (cfg.kind === 'all' || q.kind === cfg.kind);
    });
  }

  function qOf(item) { return NMS.data.byQuestion[item.qid]; }
  function countAnswered(t) { return t.items.filter(function (it) { var q = qOf(it); return q && Q.answered(q, it.answer); }).length; }
  NMS.testAnswered = countAnswered;

  function submit(reason) {
    var t = store.state.activeTest;
    if (!t) return null;
    var now = Date.now();
    var end = t.deadline ? Math.min(now, t.deadline) : now;
    var score = 0, max = 0;
    var items = t.items.map(function (it) {
      var q = qOf(it);
      if (!q) return null;
      var status = !Q.answered(q, it.answer) ? 'empty' : Q.grade(q, it.answer) ? 'right' : 'wrong';
      var pts = status === 'right' ? q.points : 0;
      score += pts; max += q.points;
      if (status !== 'empty') {
        var s = store.state.questions[q.id] || { seen: 0, right: 0, wrong: 0, last: 'skip', lastAt: 0 };
        s.seen += 1; s[status] += 1; s.last = status; s.lastAt = now;
        store.state.questions[q.id] = s;
      }
      return { qid: q.id, topicId: q.topicId, answer: it.answer == null ? null : it.answer, flagged: !!it.flagged, status: status, points: pts, max: q.points, hash: it.hash || q.hash };
    }).filter(Boolean);
    var attempt = { id: t.id, startedAt: t.startedAt, finishedAt: end, durationMs: Math.max(0, end - t.startedAt), config: t.config, items: items, score: score, max: max, reason: reason };
    store.update(function (s) {
      s.activeTest = null;
      s.attempts.unshift(attempt);
      s.attempts = s.attempts.slice(0, store.MAX_ATTEMPTS);
    });
    return attempt;
  }
  NMS.submitTest = submit;

  function cancelTest() {
    return ui.confirm('Zrušiť test?', 'Rozpracovaný test sa zahodí a nevyhodnotí sa.', 'Zrušiť test', 'Ponechať', true).then(function (ok) {
      if (ok) { store.update(function (s) { s.activeTest = null; }); NMS.rerender(); }
    });
  }

  function setup(main) {
    var data = NMS.data;
    main.appendChild(ui.pageHead('Test', 'Vyskúšaj si test nanečisto z vybraných tém.'));
    var active = store.state.activeTest;
    if (active) {
      main.appendChild(ui.note([h('p', null, 'Máš rozpracovaný test (úloha ' + (active.current + 1) + ' / ' + active.items.length + ').'),
        h('div', { class: 'actions' }, ui.link('Pokračovať v teste', '#/test/riesenie', 'primary'), ui.btn('Zrušiť test', cancelTest, 'danger'))], 'warn'));
    }
    var topics = data.topics.filter(function (t) { return t.questions.some(function (q) { return q.inTest; }); });
    if (!topics.length) {
      main.appendChild(ui.card('', ui.empty('Obsah zatiaľ neobsahuje žiadne úlohy.')));
      return { title: 'Test' };
    }
    var all = topics.map(function (t) { return t.id; });
    var saved = store.state.testConfig || {};
    var cfg = {
      topics: Array.isArray(saved.topics) && saved.topics.some(function (id) { return all.indexOf(id) >= 0; }) ? saved.topics.filter(function (id) { return all.indexOf(id) >= 0; }) : all.slice(),
      count: [10, 15, 20, 30].indexOf(saved.count) >= 0 ? saved.count : 15,
      kind: ['all', 'concept', 'calculation'].indexOf(saved.kind) >= 0 ? saved.kind : 'all',
      limit: [0, 15, 30, 45, 'custom'].indexOf(saved.limit) >= 0 ? saved.limit : 0,
      custom: saved.custom > 0 ? saved.custom : 60,
      order: saved.order === 'fixed' ? 'fixed' : 'random'
    };
    var boxes = topics.map(function (t) {
      var inp = h('input', { type: 'checkbox', checked: cfg.topics.indexOf(t.id) >= 0, onchange: function () {
        cfg.topics = boxes.filter(function (b) { return b.inp.checked; }).map(function (b) { return b.id; });
        refresh();
      } });
      return { id: t.id, inp: inp, el: h('label', { class: 'check' }, inp, h('span', null, ui.topicName(t))) };
    });
    function pick(part) {
      boxes.forEach(function (b) { b.inp.checked = !part || data.byTopic[b.id].part === part; });
      cfg.topics = boxes.filter(function (b) { return b.inp.checked; }).map(function (b) { return b.id; });
      refresh();
    }
    var cap = h('p', { class: 'hint', 'aria-live': 'polite' });
    var customIn = h('input', { type: 'number', id: 'custom-limit', class: 'input num-input', min: 1, max: 300, value: String(cfg.custom),
      oninput: function () { cfg.custom = Math.max(1, Math.min(300, Math.floor(Number(customIn.value) || 1))); } });
    var customRow = h('div', { class: 'num-row' }, h('label', { for: 'custom-limit' }, 'Minúty'), customIn);
    var rules = h('p', { class: 'muted' });
    var start = ui.btn('Spustiť test', function () {
      var list = pool(cfg);
      if (cfg.order === 'random') list = ui.shuffle(list);
      list = list.slice(0, cfg.count);
      if (!list.length) return;
      var minutes = cfg.limit === 'custom' ? cfg.custom : cfg.limit;
      var go = function () {
        var now = Date.now();
        var conf = Object.assign({}, cfg, { topics: cfg.topics.slice(), minutes: minutes });
        store.update(function (s) {
          s.testConfig = Object.assign({}, cfg, { topics: cfg.topics.slice() });
          s.activeTest = {
            id: now.toString(36) + Math.random().toString(36).slice(2, 6), startedAt: now,
            deadline: minutes ? now + minutes * 60000 : null, config: conf, current: 0, warned: false,
            items: list.map(function (q) { return { qid: q.id, answer: null, flagged: false, hash: q.hash }; })
          };
        });
        NMS.navigate('/test/riesenie');
      };
      if (store.state.activeTest) ui.confirm('Začať nový test?', 'Rozpracovaný test sa zahodí.', 'Začať nový', 'Späť', true).then(function (ok) { if (ok) go(); });
      else go();
    }, 'primary');
    function set(k) { return function (v) { cfg[k] = v; refresh(); }; }
    function refresh() {
      var n = pool(cfg).length;
      cap.textContent = n === 0 ? 'Tomuto výberu nevyhovuje žiadna úloha.' : n < cfg.count ? 'K dispozícii je len ' + n + ' ' + ui.plural(n, 'úloha', 'úlohy', 'úloh') + '.' : 'K dispozícii: ' + n + ' ' + ui.plural(n, 'úloha', 'úlohy', 'úloh') + '.';
      start.disabled = !n;
      customRow.hidden = cfg.limit !== 'custom';
      rules.textContent = 'Počas testu sa môžeš medzi úlohami voľne pohybovať a označovať si ich. Vyhodnotenie uvidíš až po odovzdaní.' + (cfg.limit ? ' Čas beží aj keď stránku zatvoríš.' : '');
    }
    main.appendChild(ui.card('setup',
      h('fieldset', { class: 'field' }, h('legend', null, 'Témy'),
        h('div', { class: 'chips' },
          ui.btn('Celý semester', function () { pick(null); }, null, { class: 'chip' }),
          ui.btn('Numerické metódy', function () { pick('numerika'); }, null, { class: 'chip' }),
          ui.btn('Štatistika', function () { pick('statistika'); }, null, { class: 'chip' })),
        h('div', { class: 'check-grid' }, boxes.map(function (b) { return b.el; }))),
      ui.segmented('Počet úloh', [[10, '10'], [15, '15'], [20, '20'], [30, '30']], cfg.count, set('count')),
      ui.segmented('Druh úloh', [['all', 'Pojmové aj výpočtové'], ['concept', 'Len pojmové'], ['calculation', 'Len výpočtové']], cfg.kind, set('kind')),
      ui.segmented('Časový limit', [[0, 'Bez limitu'], [15, '15 min'], [30, '30 min'], [45, '45 min'], ['custom', 'Vlastný']], cfg.limit, set('limit')),
      customRow,
      ui.segmented('Poradie', [['random', 'Náhodné'], ['fixed', 'Podľa tém']], cfg.order, set('order')),
      cap, rules, h('div', { class: 'actions' }, start)));
    refresh();

    var hist = ui.card('', h('h2', null, 'Predchádzajúce pokusy'));
    var att = store.state.attempts;
    if (!att.length) hist.appendChild(ui.empty('Zatiaľ žiadne pokusy.'));
    else hist.appendChild(h('table', { class: 'responsive-table' },
      h('thead', null, h('tr', null, ['Dátum', 'Témy', 'Skóre', 'Čas'].map(function (c) { return h('th', { scope: 'col' }, c); }))),
      h('tbody', null, att.map(function (a) {
        return h('tr', null,
          h('th', { scope: 'row', class: 'cell-title' }, h('a', { href: '#/test/vysledok/' + encodeURIComponent(a.id) }, ui.fmtDate(a.finishedAt))),
          h('td', { 'data-label': 'Témy' }, NMS.attemptTopics(a)),
          h('td', { 'data-label': 'Skóre', class: 'num' }, ui.fmtNum(a.score) + ' / ' + ui.fmtNum(a.max) + ' (' + ui.pct(a.score, a.max) + ' %)'),
          h('td', { 'data-label': 'Čas', class: 'num' }, ui.clock(a.durationMs)));
      }))));
    main.appendChild(hist);
    return { title: 'Test' };
  }

  function active(main) {
    var t = store.state.activeTest;
    if (!t) {
      main.appendChild(ui.pageHead('Test'));
      main.appendChild(ui.card('', ui.empty('Žiadny test práve nebeží.', ui.link('Nastaviť test', '#/test', 'primary'))));
      return { title: 'Test' };
    }
    var box = h('div', { class: 'test-view' });
    main.appendChild(box);
    var w = null;
    var testId = t.id;
    var displayed = t.current;

    // Storage events replace the whole state; always write into the live test.
    function sync() {
      var live = store.state.activeTest;
      if (live && live.id === testId) { t = live; return true; }
      NMS.rerender();
      return false;
    }
    var wide = window.matchMedia('(min-width: 1100px)');
    var gridOpen = wide.matches;
    function onWide() { gridOpen = wide.matches; var s = box.querySelector('.test-side'); if (s) s.open = gridOpen; }
    wide.addEventListener('change', onWide);

    function go(i) {
      if (!sync()) return;
      if (i < 0 || i >= t.items.length) return;
      t.current = i; store.save(); draw(true);
    }
    function flag() {
      if (!sync()) return;
      if (t.current !== displayed || !t.items[displayed]) { draw(false); return; }
      var it = t.items[displayed];
      it.flagged = !it.flagged; store.save(); draw(false);
      var f = box.querySelector('.flag-btn'); if (f) f.focus();
    }
    function askSubmit() {
      var un = t.items.length - countAnswered(t);
      var fl = t.items.filter(function (it) { return it.flagged; }).length;
      ui.confirm('Odovzdať test?', h('div', null, h('p', null, 'Nezodpovedané úlohy: ' + un), h('p', null, 'Označené na kontrolu: ' + fl)), 'Odovzdať', 'Späť na test')
        .then(function (ok) {
          if (!ok || !store.state.activeTest || store.state.activeTest.id !== testId) return;
          var a = submit('submit');
          NMS.navigate('/test/vysledok/' + a.id);
        });
    }
    function enterNext() {
      if (!sync()) return;
      for (var k = 1; k < t.items.length; k++) {
        var i = (t.current + k) % t.items.length;
        var q = qOf(t.items[i]);
        if (q && !Q.answered(q, t.items[i].answer)) { go(i); return; }
      }
      if (t.current < t.items.length - 1) go(t.current + 1);
      else askSubmit();
    }

    function draw(focus) {
      var live = store.state.activeTest;
      if (live && live.id === testId) t = live;
      displayed = t.current;
      var index = displayed;
      ui.clear(box);
      var n = t.items.length;
      var it = t.items[t.current];
      var q = qOf(it);
      var head = h('h1', { class: 'q-count', tabindex: '-1' }, 'Úloha ' + (t.current + 1) + ' / ' + n);
      var timer = t.deadline ? h('p', { class: 'timer', id: 'test-timer', 'aria-live': 'off' }) : null;
      var progress = h('div', { class: 'test-progress' });
      var grid = h('div', { class: 'q-grid' });
      var summaryEl = h('summary');
      var counter = h('p', { class: 'muted small' });
      function paintGrid() {
        var done = countAnswered(t);
        ui.clear(progress).appendChild(ui.bar(ui.pct(done, n), 'Zodpovedané úlohy'));
        summaryEl.textContent = 'Prehľad úloh (' + done + '/' + n + ')';
        counter.textContent = 'Zodpovedané ' + done + '/' + n;
        ui.clear(grid);
        t.items.forEach(function (x, i) {
          var xq = qOf(x);
          var ans = xq && Q.answered(xq, x.answer);
          var cur = i === t.current;
          var label = 'Úloha ' + (i + 1) + ', ' + (ans ? 'zodpovedaná' : 'nezodpovedaná') + (x.flagged ? ', označená' : '');
          grid.appendChild(h('button', { type: 'button', class: 'cell' + (ans ? ' is-answered' : '') + (x.flagged ? ' is-flagged' : '') + (cur ? ' is-current' : ''),
            'aria-label': label, 'aria-current': cur ? 'step' : null, onclick: function () { go(i); } },
            String(i + 1), x.flagged ? h('span', { class: 'cell-flag', 'aria-hidden': 'true' }, '⚑') : null));
        });
      }
      paintGrid();
      var side = h('details', { class: 'test-side', open: gridOpen, ontoggle: function () { gridOpen = side.open; } }, summaryEl, grid,
        h('ul', { class: 'legend-list' }, h('li', null, '▪ zodpovedaná'), h('li', null, '⚑ označená'), h('li', null, '▣ aktuálna')), counter);
      var card = h('section', { class: 'card question-card' });
      if (q) {
        w = Q.widget(q, { value: it.answer, onChange: function (v) {
          if (!sync()) return;
          var item = t.items[index];
          if (!item || item.qid !== it.qid) { NMS.rerender(); return; }
          item.answer = v; store.save(); paintGrid();
        }, onEnter: enterNext });
        ui.append(card, [Q.badges(q), q.format === 'steps' ? h('p', { class: 'hint' }, 'Vypočítaj na papieri a zadaj výsledok.') : null, w.el]);
      } else { w = null; card.appendChild(h('p', null, 'Úloha už nie je v obsahu.')); }
      card.appendChild(h('div', { class: 'actions' }, ui.btn(it.flagged ? '⚑ Označená na kontrolu' : '⚑ Označiť na kontrolu', flag, null,
        { class: 'btn flag-btn', 'aria-pressed': it.flagged ? 'true' : 'false' })));
      var nav = h('div', { class: 'test-nav' },
        ui.btn('← Predchádzajúca', function () { go(t.current - 1); }, null, { disabled: t.current === 0 }),
        t.current < n - 1 ? ui.btn('Ďalšia →', function () { go(t.current + 1); }, 'primary') : null,
        ui.btn('Odovzdať test', askSubmit, t.current === n - 1 ? 'primary' : null, { class: 'btn submit-btn' + (t.current === n - 1 ? ' btn-primary' : '') }));
      box.appendChild(h('div', { class: 'test-layout' },
        h('div', { class: 'test-main' }, h('div', { class: 'test-top' }, head, timer), progress, card, nav,
          h('p', { class: 'hint desktop-only' }, 'Klávesy: 1–8 označia možnosť, Enter potvrdí, ← → prechod, F označenie.')),
        side));
      NMS.tick();
      window.NMSMath.schedule();
      if (focus) head.focus({ preventScroll: true });
    }

    function onKey(e) {
      var live = store.state.activeTest;
      if (live && live.id === testId) t = live;
      if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
      var el = e.target;
      if (ui.isTyping(el)) return;
      var onControl = el && (el.tagName === 'BUTTON' || el.tagName === 'A' || el.tagName === 'SUMMARY');
      if (/^[1-8]$/.test(e.key) && w && w.toggle) { e.preventDefault(); w.toggle(Number(e.key) - 1); }
      else if (e.key === 'Enter' && !onControl) { e.preventDefault(); enterNext(); }
      else if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !(el && el.hasAttribute && el.hasAttribute('data-scroll'))) {
        e.preventDefault(); go(t.current + (e.key === 'ArrowRight' ? 1 : -1));
      } else if (e.key === 'f' || e.key === 'F') { e.preventDefault(); flag(); }
    }
    document.addEventListener('keydown', onKey);
    draw(false);
    return { title: 'Test · riešenie', cleanup: function () { document.removeEventListener('keydown', onKey); wide.removeEventListener('change', onWide); } };
  }

  function result(main, id) {
    var a = store.state.attempts.filter(function (x) { return x.id === id; })[0];
    if (!a) {
      main.appendChild(ui.card('', h('h1', null, 'Tento výsledok už nie je uložený.'), ui.link('Späť na testy', '#/test')));
      return { title: 'Test · výsledok' };
    }
    var pc = ui.pct(a.score, a.max);
    var wrong = a.items.filter(function (it) { return it.status !== 'right' && qOf(it); }).map(function (it) { return it.qid; });
    var per = {};
    a.items.forEach(function (it) {
      var k = it.topicId;
      per[k] = per[k] || { s: 0, m: 0 };
      per[k].s += it.points || 0; per[k].m += it.max || 0;
    });
    var pass = NMS.data.course.passMark;
    main.appendChild(ui.card('result-head',
      h('h1', null, 'Výsledok testu'),
      h('p', { class: 'muted' }, ui.fmtDate(a.finishedAt) + (a.reason === 'timeout' ? ' · odovzdaný po vypršaní času' : '')),
      h('div', { class: 'score-row' },
        h('span', { class: 'big-score' }, ui.fmtNum(a.score) + ' / ' + ui.fmtNum(a.max) + ' bodov'),
        h('span', { class: 'big-score' }, pc + ' %'),
        h('span', { class: 'num' }, 'čas ' + ui.clock(a.durationMs))),
      typeof pass === 'number' ? ui.badge(pc >= pass ? 'Nad hranicou zápočtu' : 'Pod hranicou zápočtu', pc >= pass ? 'ok' : 'bad') : null,
      ui.bar(pc, 'Výsledok testu'),
      h('h2', null, 'Podľa tém'),
      h('ul', { class: 'plain-list breakdown' }, Object.keys(per).sort(function (x, y) { var a1 = NMS.data.byTopic[x], b1 = NMS.data.byTopic[y]; return (a1 ? a1.number : 999) - (b1 ? b1.number : 999); }).map(function (k) {
        var t = NMS.data.byTopic[k];
        return h('li', null, h('span', null, (t ? t.shortTitle : k) + ' '), h('strong', { class: 'num' }, ui.fmtNum(per[k].s) + '/' + ui.fmtNum(per[k].m)));
      })),
      h('div', { class: 'actions' },
        wrong.length ? ui.btn('Precvičiť chybné (' + wrong.length + ')', function () { NMS.startRound(wrong); }, 'primary') : null,
        ui.link('Nový test', '#/test'), ui.link('Na prehľad', '#/', 'ghost'))));

    var list = h('div', { class: 'stack' });
    function show(f) {
      ui.clear(list);
      var any = false;
      a.items.forEach(function (it, i) {
        if (f === 'wrong' && it.status !== 'wrong') return;
        if (f === 'empty' && it.status !== 'empty') return;
        if (f === 'flag' && !it.flagged) return;
        any = true;
        var q = qOf(it);
        var st = it.status === 'right' ? ui.badge('✓ Správne', 'ok') : it.status === 'wrong' ? ui.badge('✗ Nesprávne', 'bad') : ui.badge('– Nezodpovedaná');
        var c = h('section', { class: 'card review' }, h('div', { class: 'q-head' }, h('h3', null, 'Úloha ' + (i + 1)), st, it.flagged ? ui.badge('⚑ Označená', 'warn') : null));
        if (!q) { c.appendChild(ui.note('Úloha bola od tohto pokusu upravená – zobrazené vyhodnotenie nemusí sedieť.', 'warn')); list.appendChild(c); return; }
        if (it.hash && it.hash !== q.hash) c.appendChild(ui.note('Úloha bola od tohto pokusu upravená – zobrazené vyhodnotenie nemusí sedieť.', 'warn'));
        c.appendChild(Q.widget(q, { value: it.answer, locked: true }).el);
        c.appendChild(h('p', { class: 'review-answers' }, 'Tvoja: ', Q.answerNode(q, it.answer), ' · správne: ', Q.correctNode(q),
          Q.isNumeric(q) ? h('span', { class: 'muted small' }, ' (' + q.fields.map(Q.toleranceText).join('; ') + ')') : null));
        c.appendChild(Q.solution(q, true));
        list.appendChild(c);
      });
      if (!any) list.appendChild(ui.empty('V tomto výbere nie sú žiadne úlohy.'));
      window.NMSMath.schedule();
    }
    main.appendChild(h('h2', null, 'Prehľad odpovedí'));
    main.appendChild(ui.segmented('Zobraziť', [['all', 'Všetky'], ['wrong', 'Chybné'], ['empty', 'Nezodpovedané'], ['flag', 'Označené']], 'all', show));
    main.appendChild(list);
    show('all');
    return { title: 'Test · výsledok' };
  }

  NMS.views.test = function (main, parts) {
    if (parts[1] === 'riesenie') return active(main);
    if (parts[1] === 'vysledok') return result(main, parts[2]);
    return setup(main);
  };
})();
