(function () {
  'use strict';
  var NMS = window.NMS, ui = NMS.ui, h = ui.h, Q = NMS.q;

  var round = null;

  var FORMATS = { all: null, choice: ['single', 'multi'], numeric: ['numeric'], steps: ['steps'], fill: ['fill'] };

  function stateOf(q) {
    var s = ui.qstat(q.id);
    if (!s || !s.seen) return 'new';
    return s.last === 'wrong' ? 'wrong' : s.last === 'right' ? 'right' : 'seen';
  }

  function filter(cfg) {
    return NMS.data.questions.filter(function (q) {
      if (cfg.topics.length && cfg.topics.indexOf(q.topicId) < 0) return false;
      if (cfg.kind !== 'all' && q.kind !== cfg.kind) return false;
      if (FORMATS[cfg.format] && FORMATS[cfg.format].indexOf(q.format) < 0) return false;
      if (cfg.state !== 'all' && stateOf(q) !== cfg.state) return false;
      return true;
    });
  }

  function prioritize(list) {
    var rank = { wrong: 0, new: 1, seen: 1, right: 2 };
    return ui.shuffle(list).sort(function (a, b) { return rank[stateOf(a)] - rank[stateOf(b)]; });
  }

  function startRound(ids) {
    ids = ids.filter(function (id) { return NMS.data.byQuestion[id]; });
    if (!ids.length) { ui.toast('Nie sú k dispozícii žiadne úlohy.'); return; }
    round = { ids: ids, index: 0, results: [], cur: null, done: false };
    window.NMSStore.study('#/precvicovanie', 'Precvičovanie');
    NMS.navigate('/precvicovanie/kolo');
  }
  NMS.startRound = startRound;

  function setup(main, query) {
    var data = NMS.data, store = window.NMSStore;
    main.appendChild(ui.pageHead('Precvičovanie', 'Odpovedaj a hneď zisti prečo. Nevidené a chybné úlohy majú prednosť.'));
    if (!data.questions.length) { main.appendChild(ui.card('', ui.empty('Obsah zatiaľ neobsahuje žiadne úlohy.'))); return { title: 'Precvičovanie' }; }
    var saved = store.state.practiceConfig || {};
    var cfg = {
      topics: Array.isArray(saved.topics) ? saved.topics.filter(function (id) { return data.byTopic[id]; }) : [],
      kind: ['all', 'concept', 'calculation'].indexOf(saved.kind) >= 0 ? saved.kind : 'all',
      format: saved.format in FORMATS ? saved.format : 'all',
      state: ['all', 'new', 'wrong', 'right'].indexOf(saved.state) >= 0 ? saved.state : 'all',
      length: [10, 20, 0].indexOf(saved.length) >= 0 ? saved.length : 10
    };
    var tema = query.get('tema'), druh = query.get('druh');
    if (tema && data.byTopic[tema]) { cfg.topics = [tema]; cfg.kind = 'all'; cfg.format = 'all'; cfg.state = 'all'; }
    if (druh === 'concept' || druh === 'calculation') { cfg.topics = []; cfg.kind = druh; cfg.format = 'all'; cfg.state = 'all'; }

    var count = h('p', { class: 'count', 'aria-live': 'polite' });
    var start = ui.btn('Začať precvičovanie', function () {
      store.update(function (s) { s.practiceConfig = Object.assign({}, cfg, { topics: cfg.topics.slice() }); });
      var list = prioritize(filter(cfg));
      if (cfg.length) list = list.slice(0, cfg.length);
      startRound(list.map(function (q) { return q.id; }));
    }, 'primary');
    function refresh() {
      var n = filter(cfg).length;
      count.textContent = n ? 'Vo výbere: ' + n + ' ' + ui.plural(n, 'úloha', 'úlohy', 'úloh') : 'Tomuto filtru nevyhovuje žiadna úloha. Skús iný stav, tému alebo druh.';
      start.disabled = !n;
    }
    function set(key) { return function (v) { cfg[key] = v; refresh(); }; }

    var allChip = h('button', { type: 'button', class: 'chip', onclick: function () { cfg.topics = []; paintChips(); refresh(); } }, 'Všetky');
    var chips = data.topics.filter(function (t) { return t.questions.length; }).map(function (t) {
      var b = h('button', { type: 'button', class: 'chip', onclick: function () {
        var i = cfg.topics.indexOf(t.id);
        if (i >= 0) cfg.topics.splice(i, 1); else cfg.topics.push(t.id);
        paintChips(); refresh();
      } }, t.number + ' · ' + t.shortTitle);
      return { id: t.id, el: b };
    });
    function paintChips() {
      allChip.setAttribute('aria-pressed', cfg.topics.length ? 'false' : 'true');
      chips.forEach(function (c) { c.el.setAttribute('aria-pressed', cfg.topics.indexOf(c.id) >= 0 ? 'true' : 'false'); });
    }
    paintChips();

    main.appendChild(ui.card('setup',
      h('fieldset', { class: 'field' }, h('legend', null, 'Téma'), h('div', { class: 'chips' }, allChip, chips.map(function (c) { return c.el; }))),
      ui.segmented('Druh úlohy', [['all', 'Všetky'], ['concept', 'Pojmové'], ['calculation', 'Výpočtové']], cfg.kind, set('kind')),
      ui.segmented('Forma', [['all', 'Všetky'], ['choice', 'Výberové'], ['numeric', 'Číselná odpoveď'], ['steps', 'Postup krok za krokom'], ['fill', 'Doplňovacie']], cfg.format, set('format')),
      ui.segmented('Stav', [['all', 'Všetky'], ['new', 'Nevidené'], ['wrong', 'Chybné'], ['right', 'Zvládnuté']], cfg.state, set('state')),
      ui.segmented('Dĺžka kola', [[10, '10'], [20, '20'], [0, 'Všetky']], cfg.length, set('length')),
      count, h('div', { class: 'actions' }, start)));
    refresh();
    return { title: 'Precvičovanie' };
  }

  function summary(box) {
    var right = round.results.filter(function (r) { return r === 'right'; }).length;
    var wrongIds = round.ids.filter(function (id, i) { return round.results[i] === 'wrong'; });
    ui.clear(box);
    var card = ui.card('summary',
      h('h1', { tabindex: '-1' }, 'Kolo dokončené'),
      h('p', { class: 'big-score', 'aria-live': 'polite' }, 'Správne ' + right + ' z ' + round.ids.length),
      ui.bar(ui.pct(right, round.ids.length), 'Úspešnosť kola'),
      wrongIds.length ? [h('h2', null, 'Chybné úlohy'), h('ul', { class: 'plain-list' }, wrongIds.map(function (id) {
        var q = NMS.data.byQuestion[id];
        return h('li', { class: 'list-row' }, h('span', null, typeof q.prompt === 'string' ? ui.inline(q.prompt, { inlineOnly: true }) : ui.plain(q.prompt)),
          ui.badge(NMS.data.byTopic[q.topicId].shortTitle));
      }))] : null,
      h('div', { class: 'actions' },
        wrongIds.length ? ui.btn('Zopakovať chybné z tohto kola (' + wrongIds.length + ')', function () { startRound(wrongIds); }, 'primary') : null,
        ui.link('Nové kolo', '#/precvicovanie', wrongIds.length ? null : 'primary'),
        ui.link('Na prehľad', '#/', 'ghost')));
    box.appendChild(card);
    card.querySelector('h1').focus();
  }

  function roundView(main) {
    if (!round) {
      main.appendChild(ui.pageHead('Precvičovanie'));
      main.appendChild(ui.card('', ui.empty('Žiadne kolo práve nebeží.', ui.link('Nastaviť precvičovanie', '#/precvicovanie', 'primary'))));
      return { title: 'Precvičovanie' };
    }
    var box = h('div', { class: 'round' });
    main.appendChild(box);
    var keys = null;
    var announcer = h('div', { class: 'sr-only', 'aria-live': 'polite' });
    main.appendChild(announcer);
    function say(text) { announcer.textContent = ''; setTimeout(function () { announcer.textContent = text; }, 50); }

    function finish(result) {
      var q = NMS.data.byQuestion[round.ids[round.index]];
      round.results[round.index] = result;
      round.cur.result = result;
      window.NMSStore.record(q.id, result);
      if (result !== 'skip') say(result === 'right' ? 'Správne.' : 'Nesprávne.');
    }
    function next() {
      round.index += 1;
      round.cur = null;
      if (round.index >= round.ids.length) round.done = true;
      draw(true);
      window.scrollTo(0, 0);
    }

    function draw(focus) {
      if (round.done) { keys = null; summary(box); return; }
      var q = NMS.data.byQuestion[round.ids[round.index]];
      if (!q) { ui.toast('Úloha už nie je v obsahu – pokračuj ďalej.'); round.results[round.index] = 'skip'; next(); return; }
      var c = round.cur || (round.cur = { value: null, result: null, shown: 0, checked: false });
      ui.clear(box);
      var total = round.ids.length;
      var dots = h('div', { class: 'dots', 'aria-hidden': 'true' }, round.ids.map(function (_, i) {
        var r = round.results[i];
        return h('span', { class: 'dot' + (r ? ' dot-' + r : '') + (i === round.index ? ' dot-current' : '') });
      }));
      var head = h('h1', { class: 'q-count', tabindex: '-1' }, 'Úloha ' + (round.index + 1) + ' / ' + total);
      var card = h('section', { class: 'card question-card' }, h('div', { class: 'q-head' }, head, Q.badges(q), dots));
      var live = h('div', { class: 'feedback' });
      var actions = h('div', { class: 'actions q-actions' });
      var last = round.index === total - 1;
      var nextBtn = ui.btn(last ? 'Dokončiť kolo' : 'Ďalšia úloha →', next, 'primary');
      var skipBtn = ui.btn('Preskočiť', function () { finish('skip'); next(); }, 'ghost');
      var w;

      if (q.format === 'steps') {
        var hasNum = q.fields.length > 0;
        var numPhase = hasNum && !c.checked && !c.result;
        w = Q.widget(q, { value: c.value, locked: hasNum && !numPhase, onChange: function (v) { c.value = v; }, onEnter: checkNum });
        card.appendChild(h('p', { class: 'hint' }, 'Vypočítaj na papieri. Potom si skontroluj postup.'));
        if (hasNum && !numPhase && !Q.answered(q, c.value)) { var nf = w.el.querySelector('.num-fields'); if (nf) nf.remove(); }
        card.appendChild(w.el);
        function checkNum() {
          if (!w.validate()) return;
          c.value = w.value; c.checked = true; c.shown = Math.max(c.shown, 1);
          draw(false);
          focusSel('.step-next') || focusSel('.assess .btn');
        }
        if (numPhase) {
          ui.append(actions, [ui.btn('Skontrolovať', checkNum, 'primary'),
            ui.btn('Bez odpovede k postupu', function () { c.value = null; c.checked = true; draw(false); focusSel('.step-next'); }), skipBtn]);
          keys = { enter: checkNum };
        } else {
          if (hasNum && Q.answered(q, c.value)) {
            var okNum = Q.grade(q, c.value);
            card.appendChild(h('div', { class: 'verdict ' + (okNum ? 'verdict-ok' : 'verdict-bad') },
              okNum ? h('strong', null, '✓ Výsledok sedí.') : h('strong', null, '✗ Nesprávne – správny výsledok: ', Q.correctNode(q)),
              okNum ? null : h('span', { class: 'muted small' }, ' (' + q.fields.map(Q.toleranceText).join('; ') + ')')));
          }
          var n = q.steps.length;
          var shown = c.result ? n : c.shown;
          var ol = h('ol', { class: 'steps' }, q.steps.slice(0, shown).map(function (s) { return h('li', null, ui.stepBody(s)); }));
          card.appendChild(ol);
          if (!c.result && shown < n) {
            var reveal = function (all) {
              c.shown = all ? n : c.shown + 1;
              var st = q.steps[c.shown - 1];
              say(all ? 'Zobrazený celý postup.' : 'Krok ' + c.shown + ': ' + ui.blockPlain(st));
              draw(false);
              focusSel('.step-next') || focusSel('.assess .btn');
            };
            card.appendChild(h('div', { class: 'actions' },
              ui.btn('Zobraziť ďalší krok (' + (shown + 1) + '/' + n + ')', function () { reveal(false); }, 'primary', { class: 'btn btn-primary step-next' }),
              ui.btn('Zobraziť celý postup', function () { reveal(true); })));
            ui.append(actions, skipBtn);
            keys = { space: function () { reveal(false); } };
          } else if (!c.result) {
            card.appendChild(h('div', { class: 'assess' }, h('p', null, h('strong', null, 'Ako ti to išlo?')),
              h('div', { class: 'actions' },
                ui.btn('✓ Mal som správne', function () { finish('right'); draw(false); focusSel('.q-actions .btn-primary'); }, 'ok'),
                ui.btn('✗ Urobil som chybu', function () { finish('wrong'); draw(false); focusSel('.q-actions .btn-primary'); }, 'danger'))));
            ui.append(actions, skipBtn);
            keys = {};
          }
        }
      } else {
        var check = function () {
          if (c.result) { next(); return; }
          if (!w.validate()) return;
          c.value = w.value;
          finish(Q.grade(q, c.value) ? 'right' : 'wrong');
          draw(false);
          focusSel('.q-actions .btn-primary');
        };
        w = Q.widget(q, { value: c.value, locked: !!c.result, onChange: function (v) { c.value = v; }, onEnter: check });
        card.appendChild(w.el);
        if (!c.result) ui.append(actions, [ui.btn('Skontrolovať', check, 'primary'), skipBtn]);
        keys = { enter: check, toggle: w.toggle };
      }

      card.appendChild(live);
      if (c.result && c.result !== 'skip') {
        var ok = c.result === 'right';
        live.appendChild(Q.verdict(q, ok, c.value));
        card.appendChild(Q.solution(q, q.format !== 'steps'));
        ui.append(actions, nextBtn);
        keys = { enter: next };
      }
      card.appendChild(actions);
      box.appendChild(card);
      if (Q.isChoice(q)) box.appendChild(h('p', { class: 'hint desktop-only' }, 'Klávesy: 1–8 označia možnosť, Enter potvrdí.'));
      window.NMSMath.schedule();
      if (focus) head.focus({ preventScroll: true });
    }
    function focusSel(sel) { var el = box.querySelector(sel); if (el) { el.focus(); return true; } return false; }

    function onKey(e) {
      if (!keys || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
      var t = e.target;
      if (ui.isTyping(t)) return;
      var onControl = t && (t.tagName === 'BUTTON' || t.tagName === 'A' || t.tagName === 'SUMMARY');
      if (/^[1-8]$/.test(e.key) && keys.toggle) { e.preventDefault(); keys.toggle(Number(e.key) - 1); return; }
      if (e.key === 'Enter' && keys.enter && !onControl) { e.preventDefault(); keys.enter(); return; }
      if (e.key === ' ' && keys.space && !onControl && t.tagName !== 'INPUT') { e.preventDefault(); keys.space(); }
    }
    document.addEventListener('keydown', onKey);
    draw(false);
    return { title: 'Precvičovanie · kolo', cleanup: function () { document.removeEventListener('keydown', onKey); } };
  }

  NMS.views.practice = function (main, parts, query) {
    if (parts[1] === 'kolo') return roundView(main);
    return setup(main, query);
  };
})();
