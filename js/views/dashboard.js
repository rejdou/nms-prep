(function () {
  'use strict';
  var NMS = window.NMS, ui = NMS.ui, h = ui.h;

  function attemptTopics(a) {
    var ids = (a.config && a.config.topics) || [];
    var all = NMS.data.topics.filter(function (t) { return t.part !== 'bonus'; });
    if (!ids.length || ids.length >= all.length) return 'Celý semester';
    var names = ids.map(function (id) { var t = NMS.data.byTopic[id]; return t ? t.shortTitle : null; }).filter(Boolean);
    return names.length > 2 ? names.slice(0, 2).join(', ') + ' +' + (names.length - 2) : names.join(', ');
  }
  NMS.attemptTopics = attemptTopics;

  function weakQuestions() {
    return NMS.data.questions.filter(function (q) { var s = ui.qstat(q.id); return s && s.last === 'wrong'; })
      .sort(function (a, b) { return ui.qstat(b.id).wrong - ui.qstat(a.id).wrong; });
  }
  NMS.weakQuestions = weakQuestions;

  NMS.views.dashboard = function (main) {
    var data = NMS.data, st = window.NMSStore.state;
    main.appendChild(ui.pageHead('Prehľad prípravy', null, (data.course.title || 'Numerická matematika a štatistika').toUpperCase()));

    var cont;
    if (st.activeTest) {
      cont = ui.card('', h('p', { class: 'eyebrow' }, 'ROZPRACOVANÝ TEST'), h('p', null, 'Dokonči rozbehnutý test.'),
        ui.link('Pokračovať v teste', '#/test/riesenie', 'primary'));
    } else if (st.lastStudy) {
      cont = ui.card('', h('p', { class: 'eyebrow' }, 'POKRAČOVAŤ V UČENÍ'), h('p', null, st.lastStudy.label),
        ui.link('Pokračovať →', st.lastStudy.route, 'primary'));
    } else {
      var first = data.topics[0];
      cont = ui.card('', h('p', { class: 'eyebrow' }, 'ZAČNI S TEÓRIOU'), h('p', null, first ? ui.topicName(first) : 'Obsah sa pripravuje.'),
        first ? ui.link('Otvoriť prvú tému →', ui.theoryHref(first), 'primary') : null);
    }
    main.appendChild(h('div', { class: 'grid-2' }, cont,
      ui.card('', h('p', { class: 'eyebrow' }, 'TEST NANEČISTO'), h('p', null, 'Vyskúšaj si test z vybraných tém.'), ui.link('Spustiť test', '#/test'))));

    var withTheory = data.topics.filter(function (t) { return t.theory.length && t.part !== 'bonus'; });
    var read = withTheory.filter(function (t) { return st.theoryRead[t.id]; }).length;
    var concept = ui.stats(ui.byKind(data.questions, 'concept'));
    var calc = ui.stats(ui.byKind(data.questions, 'calculation'));
    var last = st.attempts[0];
    function tile(label, value, href) {
      return h('a', { class: 'card tile', href: href }, h('span', { class: 'eyebrow' }, label), h('span', { class: 'tile-value' }, value));
    }
    main.appendChild(h('div', { class: 'tiles' },
      tile('TEÓRIA', read + ' / ' + withTheory.length, '#/teoria'),
      tile('OTÁZKY', ui.fmtPct(concept.pct), '#/precvicovanie?druh=concept'),
      tile('VÝPOČTY', ui.fmtPct(calc.pct), '#/precvicovanie?druh=calculation'),
      tile('TESTY', last ? ui.fmtPct(ui.pct(last.score, last.max)) : '—', '#/test')));

    var overview = ui.card('overview', h('h2', null, 'Prehľad tém'));
    ui.groups(data.topics).forEach(function (g) {
      overview.appendChild(h('h3', { class: 'group-title' }, g.label));
      overview.appendChild(h('table', { class: 'responsive-table' },
        h('thead', null, h('tr', null, ['Téma', 'Teória', 'Otázky', 'Výpočty', 'Videné úlohy', 'Akcie'].map(function (c) { return h('th', { scope: 'col' }, c); }))),
        h('tbody', null, g.topics.map(function (t) {
          var all = ui.stats(t.questions);
          var c = ui.stats(ui.byKind(t.questions, 'concept'));
          var k = ui.stats(ui.byKind(t.questions, 'calculation'));
          return h('tr', null,
            h('th', { scope: 'row', class: 'cell-title' }, ui.topicName(t)),
            h('td', { 'data-label': 'Teória' }, ui.readBadge(t)),
            h('td', { 'data-label': 'Otázky', class: 'num' }, c.total ? ui.fmtPct(c.pct) : (t.part === 'bonus' ? '—' : ui.badge('Pripravuje sa'))),
            h('td', { 'data-label': 'Výpočty', class: 'num' }, k.total ? ui.fmtPct(k.pct) : (t.part === 'bonus' ? '—' : ui.badge('Pripravuje sa'))),
            h('td', { 'data-label': 'Videné úlohy' }, all.total ? ui.bar(ui.pct(all.seen, all.total), 'Videné úlohy: ' + t.shortTitle) : '—'),
            h('td', { class: 'cell-actions' },
              t.theory.length ? ui.link('Otvoriť tému', ui.theoryHref(t), 'ghost', { 'aria-label': 'Otvoriť tému ' + t.title }) : null,
              t.questions.length ? ui.link('Precvičiť', ui.practiceHref(t), 'ghost', { 'aria-label': 'Precvičiť ' + t.title }) : null));
        }))));
    });
    main.appendChild(overview);

    var tests = ui.card('', h('h2', null, 'Posledné testy'));
    if (!st.attempts.length) tests.appendChild(ui.empty('Po prvom teste tu nájdeš výsledok a históriu pokusov.'));
    else {
      tests.appendChild(h('ul', { class: 'plain-list' }, st.attempts.slice(0, 5).map(function (a) {
        return h('li', null, h('a', { href: '#/test/vysledok/' + encodeURIComponent(a.id), class: 'list-link' },
          h('span', null, ui.fmtDate(a.finishedAt), h('span', { class: 'muted small block' }, attemptTopics(a))),
          h('strong', { class: 'num' }, ui.pct(a.score, a.max) + ' %')));
      })));
      tests.appendChild(h('a', { href: '#/test' }, 'Všetky pokusy'));
    }

    var weak = ui.card('', h('h2', null, 'Kde strácaš body'));
    var wq = weakQuestions();
    var wt = data.topics.map(function (t) { return { t: t, s: ui.stats(t.questions) }; })
      .filter(function (x) { return x.s.wrong > 0; }).sort(function (a, b) { return a.s.pct - b.s.pct; }).slice(0, 3);
    if (!wq.length) {
      var any = ui.stats(data.questions).tried > 0;
      weak.appendChild(ui.empty(any ? 'Momentálne nemáš žiadne chybné úlohy.' : 'Po niekoľkých odpovediach tu uvidíš, čo si zopakovať.',
        h('a', { href: '#/precvicovanie' }, 'Precvičiť otázky →')));
    } else {
      weak.appendChild(h('ul', { class: 'plain-list' }, wt.map(function (x) {
        return h('li', { class: 'list-row' }, h('span', null, x.t.shortTitle), ui.badge(x.s.pct + ' %', x.s.pct < 50 ? 'bad' : 'warn'));
      })));
      weak.appendChild(h('ul', { class: 'plain-list' }, wq.slice(0, 3).map(function (q) {
        var s = ui.qstat(q.id);
        return h('li', { class: 'list-row' }, h('span', { class: 'clamp' }, typeof q.prompt === 'string' ? ui.inline(q.prompt, { inlineOnly: true }) : ui.plain(q.prompt)),
          ui.badge(s.wrong + '× chyba', 'bad'));
      })));
      weak.appendChild(ui.btn('Precvičiť slabé miesta', function () { NMS.startRound(wq.map(function (q) { return q.id; })); }, 'primary'));
    }
    main.appendChild(h('div', { class: 'grid-2' }, tests, weak));
    return { title: 'Prehľad' };
  };
})();
