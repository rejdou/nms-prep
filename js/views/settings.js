(function () {
  'use strict';
  var NMS = window.NMS, ui = NMS.ui, h = ui.h;

  NMS.views.settings = function (main) {
    var store = window.NMSStore, prefs = store.state.prefs, course = NMS.data.course;
    main.appendChild(ui.pageHead('Nastavenia'));
    main.appendChild(ui.card('', h('h2', null, 'Vzhľad'),
      ui.radios('Téma', [['auto', 'Automaticky podľa systému'], ['light', 'Svetlá'], ['dark', 'Tmavá']], prefs.theme, function (v) {
        store.update(function (s) { s.prefs.theme = v; }); NMS.applyPrefs();
      }),
      ui.radios('Veľkosť vzorcov', [[1, 'Normálna'], [1.15, 'Väčšia'], [1.3, 'Najväčšia']], prefs.mathScale, function (v) {
        store.update(function (s) { s.prefs.mathScale = v; }); NMS.applyPrefs();
      }),
      window.NMSMath.display('x_{n+1} = x_n - \\frac{f(x_n)}{f\'(x_n)}')));

    var file = h('input', { type: 'file', accept: 'application/json,.json', hidden: true, id: 'import-file', onchange: function () {
      var f = file.files[0];
      file.value = '';
      if (!f) return;
      f.text().then(function (text) {
        var next;
        try { next = store.parseImport(text); } catch (e) { ui.toast(e.message); return; }
        ui.confirm('Importovať postup?', 'Import prepíše všetok postup uložený v tomto prehliadači.', 'Importovať').then(function (ok) {
          if (!ok) return;
          store.applyImport(next); NMS.applyPrefs(); NMS.rerender(); ui.toast('Postup bol importovaný.');
        });
      });
    } });
    main.appendChild(ui.card('', h('h2', null, 'Záloha postupu'),
      h('div', { class: 'actions' },
        ui.btn('Exportovať do súboru', function () {
          var url = URL.createObjectURL(new Blob([store.exportJson()], { type: 'application/json' }));
          var a = h('a', { href: url, download: 'nms-priprava-postup.json' });
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        }),
        ui.btn('Importovať zo súboru', function () { file.click(); }), file),
      h('div', { class: 'actions' }, ui.btn('Vymazať všetok postup', function () {
        ui.confirm('Vymazať postup?', 'Naozaj vymazať všetok postup? Túto akciu nie je možné vrátiť.', 'Vymazať', 'Zrušiť', true).then(function (ok) {
          if (!ok) return;
          store.reset(); NMS.rerender(); ui.toast('Postup bol vymazaný.');
        });
      }, 'danger'))));

    main.appendChild(ui.card('', h('h2', null, 'Obsah'),
      h('p', null, [course.title, course.school, course.semester].filter(Boolean).join(' · ')),
      h('p', { class: 'muted' }, 'Verzia obsahu: ' + (course.contentVersion || '—') + (course.updatedAt ? ' · aktualizované ' + course.updatedAt : '')),
      h('p', { class: 'muted' }, NMS.data.topics.length + ' ' + ui.plural(NMS.data.topics.length, 'téma', 'témy', 'tém') + ', ' + NMS.data.questions.length + ' ' + ui.plural(NMS.data.questions.length, 'úloha', 'úlohy', 'úloh')),
      NMS.data.problems.length ? ui.note('Niektoré časti obsahu majú chyby (' + NMS.data.problems.length + '). Podrobnosti ukáže tools/check-data.js.', 'warn') : null));
    return { title: 'Nastavenia' };
  };
})();
