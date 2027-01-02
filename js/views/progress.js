(function () {
  'use strict';
  var NMS = window.NMS, ui = NMS.ui, h = ui.h;
  var weakest = false;

  NMS.views.progress = function (main) {
    var data = NMS.data, st = window.NMSStore.state;
    main.appendChild(ui.pageHead('Postup'));
    var all = ui.stats(data.questions);
    var readTimes = Object.keys(st.theoryRead).map(function (k) { return st.theoryRead[k]; });
    if (!all.seen && !readTimes.length && !st.attempts.length) {
      main.appendChild(ui.card('', ui.empty('Zatiaľ tu nie je žiadny postup. Začni teóriou alebo precvičovaním.',
        h('div', { class: 'actions' }, ui.link('Teória', '#/teoria', 'primary'), ui.link('Precvičovanie', '#/precvicovanie')))));
      return { title: 'Postup' };
    }
    var lastAt = Math.max(all.lastAt, st.lastStudy ? st.lastStudy.at : 0, st.attempts[0] ? st.attempts[0].finishedAt : 0, Math.max.apply(null, readTimes.concat([0])));
    main.appendChild(h('p', { class: 'muted' }, 'Naposledy si sa učil: ' + ui.relDate(lastAt)));

    var withTheory = data.topics.filter(function (t) { return t.theory.length && t.part !== 'bonus'; });
    var read = withTheory.filter(function (t) { return st.theoryRead[t.id]; }).length;
    var c = ui.stats(ui.byKind(data.questions, 'concept'));
    var k = ui.stats(ui.byKind(data.questions, 'calculation'));
    function overall(label, v, detail) {
      return h('div', { class: 'overall' }, h('div', { class: 'list-row' }, h('strong', null, label), h('span', { class: 'muted small' }, detail)), ui.bar(v, label));
    }
    main.appendChild(ui.card('', h('h2', null, 'Celkovo'),
      overall('Prečítaná teória', ui.pct(read, withTheory.length), read + ' / ' + withTheory.length),
      overall('Pojmové otázky', c.pct || 0, c.right + ' správne z ' + c.tried + ' zodpovedaných (' + c.total + ' spolu)'),
      overall('Výpočtové úlohy', k.pct || 0, k.right + ' správne z ' + k.tried + ' zodpovedaných (' + k.total + ' spolu)')));

    var rows = data.topics.map(function (t) {
      return { t: t, all: ui.stats(t.questions), c: ui.stats(ui.byKind(t.questions, 'concept')), k: ui.stats(ui.byKind(t.questions, 'calculation')) };
    });
    if (weakest) rows.sort(function (a, b) {
      var x = a.all.pct === null ? 101 : a.all.pct, y = b.all.pct === null ? 101 : b.all.pct;
      return x - y || a.t.order - b.t.order;
    });
    function frac(s) { return s.total ? s.seen + ' / ' + s.right + ' (z ' + s.total + ')' : '—'; }
    main.appendChild(ui.card('', h('h2', null, 'Podľa tém'),
      ui.segmented('Zoradiť', [['order', 'podľa poradia'], ['weak', 'od najslabších']], weakest ? 'weak' : 'order', function (v) { weakest = v === 'weak'; NMS.rerender(); }),
      h('table', { class: 'responsive-table' },
        h('thead', null, h('tr', null, ['Téma', 'Teória', 'Pojmové: videné / správne', 'Výpočty: skúšané / správne', 'Naposledy'].map(function (x) { return h('th', { scope: 'col' }, x); }))),
        h('tbody', null, rows.map(function (r) {
          return h('tr', null,
            h('th', { scope: 'row', class: 'cell-title' }, h('a', { href: ui.theoryHref(r.t) }, ui.topicName(r.t))),
            h('td', { 'data-label': 'Teória' }, ui.readBadge(r.t)),
            h('td', { 'data-label': 'Pojmové (videné / správne)', class: 'num' }, frac(r.c)),
            h('td', { 'data-label': 'Výpočty (skúšané / správne)', class: 'num' }, frac(r.k)),
            h('td', { 'data-label': 'Naposledy' }, r.all.lastAt ? ui.relDate(r.all.lastAt) : '—'));
        })))));

    var hist = ui.card('', h('h2', null, 'História testov'));
    if (!st.attempts.length) hist.appendChild(ui.empty('Zatiaľ žiadne pokusy.'));
    else {
      hist.appendChild(h('div', { class: 'trend' }, st.attempts.slice(0, 12).reverse().map(function (a) {
        var p = ui.pct(a.score, a.max);
        return h('a', { class: 'trend-col', href: '#/test/vysledok/' + encodeURIComponent(a.id), 'aria-label': 'Test ' + ui.fmtDate(a.finishedAt) + ': ' + p + ' %' },
          h('span', { class: 'trend-val' }, p + ' %'), h('span', { class: 'trend-bar', style: 'height:' + Math.max(2, p) + '%' }));
      })));
      hist.appendChild(h('ul', { class: 'plain-list' }, st.attempts.map(function (a) {
        return h('li', null, h('a', { class: 'list-link', href: '#/test/vysledok/' + encodeURIComponent(a.id) },
          h('span', null, ui.fmtDate(a.finishedAt), h('span', { class: 'muted small block' }, NMS.attemptTopics(a))),
          h('strong', { class: 'num' }, ui.pct(a.score, a.max) + ' %')));
      })));
    }
    main.appendChild(hist);
    return { title: 'Postup' };
  };
})();
