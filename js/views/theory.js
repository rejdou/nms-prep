(function () {
  'use strict';
  var NMS = window.NMS, ui = NMS.ui, h = ui.h;

  var lastQuery = '';

  function index() {
    if (NMS._searchIndex) return NMS._searchIndex;
    var out = [];
    NMS.data.topics.forEach(function (t) {
      var cur = { topic: t, heading: null, parts: [t.title] };
      out.push(cur);
      t.theory.forEach(function (b) {
        if (b.type === 'heading') {
          if (!cur.heading) { cur.heading = b; cur.parts.push(ui.plain(b.text)); return; }
          cur = { topic: t, heading: b, parts: [ui.plain(b.text)] }; out.push(cur);
        }
        else cur.parts.push(ui.blockPlain(b));
      });
    });
    out.forEach(function (e) { e.text = e.parts.join(' ').replace(/\s+/g, ' '); e.folded = ui.fold(e.text); });
    NMS._searchIndex = out;
    return out;
  }

  function snippet(e, q) {
    var at = e.folded.indexOf(q);
    var start = Math.max(0, at - 60);
    var end = Math.min(e.text.length, at + q.length + 80);
    // NFD folding keeps length for precomposed Slovak letters.
    var src = e.text.normalize('NFC');
    return h('p', { class: 'snippet' }, start > 0 ? '…' : '', src.slice(start, at), h('mark', null, src.slice(at, at + q.length)),
      src.slice(at + q.length, end), end < src.length ? '…' : '');
  }

  function list(main) {
    var data = NMS.data;
    main.appendChild(ui.pageHead('Teória', 'Teória ku každej téme s definíciami, vzorcami a riešenými príkladmi.'));
    var results = h('div', { class: 'search-results', 'aria-live': 'polite' });
    var input = h('input', { type: 'search', id: 'theory-search', class: 'input', placeholder: 'Hľadať v celej teórii', value: lastQuery, autocomplete: 'off' });
    var cards = h('div', { class: 'stack' });
    function search() {
      lastQuery = input.value;
      ui.clear(results);
      var q = ui.fold(input.value.trim());
      cards.hidden = q.length >= 2;
      if (q.length < 2) return;
      var hits = index().filter(function (e) { return e.folded.indexOf(q) >= 0; }).slice(0, 30);
      if (!hits.length) { results.appendChild(ui.empty('Nič sa nenašlo. Hľadá sa bez ohľadu na diakritiku.')); return; }
      results.appendChild(h('ul', { class: 'plain-list' }, hits.map(function (e) {
        return h('li', { class: 'card search-hit' },
          h('a', { href: ui.theoryHref(e.topic, e.heading && e.heading.id) },
            h('span', { class: 'muted small block' }, ui.topicName(e.topic)),
            h('strong', null, e.heading ? ui.inline(e.heading.text, { inlineOnly: true }) : e.topic.title)),
          snippet(e, q));
      })));
    }
    input.addEventListener('input', search);
    main.appendChild(h('div', { class: 'search' }, h('label', { for: 'theory-search', class: 'sr-only' }, 'Hľadať v celej teórii'), input));
    main.appendChild(results);
    if (data.topics.some(function (t) { return t.formulaSheet.length; })) {
      cards.appendChild(h('a', { class: 'card link-card', href: '#/teoria/vzorce' }, h('strong', null, 'Ťahák – vzorce všetkých tém'), h('span', { 'aria-hidden': 'true' }, '→')));
    }
    ui.groups(data.topics).forEach(function (g) {
      cards.appendChild(h('section', null, h('h2', null, g.label), h('div', { class: 'topic-grid' }, g.topics.map(function (t) {
        var subs = t.headings.filter(function (x) { return x.level !== 3; }).slice(0, 5);
        return h('article', { class: 'card topic-card' },
          h('div', { class: 'topic-card-head' }, h('h3', null, ui.topicName(t)), ui.readBadge(t)),
          subs.length ? h('ul', { class: 'sub-list' }, subs.map(function (s) { return h('li', null, ui.inline(s.text, { inlineOnly: true })); })) : null,
          h('div', { class: 'actions' },
            t.theory.length ? ui.link('Teória', ui.theoryHref(t), 'primary', { 'aria-label': 'Teória: ' + t.title }) : null,
            t.questions.length ? ui.link('Precvičiť', ui.practiceHref(t), null, { 'aria-label': 'Precvičiť: ' + t.title }) : null));
      }))));
    });
    main.appendChild(cards);
    search();
    return { title: 'Teória' };
  }

  function formulaList(t) {
    return h('div', { class: 'formula-list' }, t.formulaSheet.map(function (f) {
      return h('div', { class: 'formula-row' },
        h('div', { class: 'formula-name' }, ui.inline(f.name, { inlineOnly: true })),
        h('div', { class: 'formula-body' }, window.NMSMath.display(f.tex), f.legend ? h('p', { class: 'legend' }, ui.inline(f.legend, { inlineOnly: true })) : null));
    }));
  }

  function sheet(main) {
    main.appendChild(h('nav', { class: 'breadcrumb', 'aria-label': 'Navigačná cesta' }, h('a', { href: '#/teoria' }, 'Teória'), ' / Ťahák'));
    main.appendChild(ui.pageHead('Ťahák – vzorce všetkých tém'));
    main.appendChild(h('div', { class: 'actions no-print' }, ui.btn('Vytlačiť', function () { window.print(); })));
    var any = false;
    NMS.data.topics.forEach(function (t) {
      if (!t.formulaSheet.length) return;
      any = true;
      main.appendChild(ui.card('sheet-section', h('h2', null, h('a', { href: ui.theoryHref(t) }, ui.topicName(t))), formulaList(t)));
    });
    if (!any) main.appendChild(ui.empty('Vzorce sa ešte pripravujú.'));
    return { title: 'Teória · Ťahák' };
  }

  function jump(id, focus) {
    var el = document.getElementById('s-' + id);
    if (!el) return;
    el.scrollIntoView({ block: 'start' });
    if (focus) { el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); }
  }

  function topic(main, id, query, navigation) {
    var data = NMS.data, store = window.NMSStore;
    var t = data.byTopic[id];
    if (!t) {
      main.appendChild(ui.card('', h('h1', null, 'Téma sa nenašla.'), ui.link('Späť na teóriu', '#/teoria')));
      return { title: 'Téma sa nenašla' };
    }
    main.appendChild(h('nav', { class: 'breadcrumb', 'aria-label': 'Navigačná cesta' }, h('a', { href: '#/teoria' }, 'Teória'), ' / ' + (t.part === 'bonus' ? t.shortTitle : t.number + ' ' + t.shortTitle)));
    if (!t.theory.length) {
      main.appendChild(ui.card('', h('h1', null, ui.topicName(t)), h('p', null, 'Teória k tejto téme sa ešte pripravuje.'),
        t.questions.length ? ui.link('Precvičiť túto tému', ui.practiceHref(t), 'primary') : null));
      return { title: 'Teória · ' + t.shortTitle };
    }
    if (navigation) store.study(ui.theoryHref(t), 'Teória · ' + t.shortTitle);

    var tocItems = t.headings.map(function (x) { return { id: x.id, text: x.text, level: x.level }; });
    if (t.formulaSheet.length) tocItems.push({ id: '_vzorce', text: 'Vzorce', level: 2 });
    var wide = window.matchMedia('(min-width: 1100px)');
    var desktop = wide.matches;
    var tocLinks = {};
    var toc = h('details', { class: 'toc', open: desktop },
      h('summary', null, 'Obsah témy'),
      h('nav', { 'aria-label': 'Obsah témy' }, h('ul', null, tocItems.map(function (x) {
        var a = h('a', { href: ui.theoryHref(t, x.id), class: x.level === 3 ? 'toc-sub' : null, onclick: function (e) {
          e.preventDefault();
          history.replaceState(null, '', ui.theoryHref(t, x.id));
          if (!window.matchMedia('(min-width: 1100px)').matches) toc.open = false;
          jump(x.id, true);
        } }, ui.inline(x.text, { inlineOnly: true }));
        tocLinks[x.id] = a;
        return h('li', null, a);
      }))));

    var readBtn = ui.btn('', function () {
      store.update(function (s) { if (s.theoryRead[t.id]) delete s.theoryRead[t.id]; else s.theoryRead[t.id] = Date.now(); });
      paintRead();
    }, 'primary');
    function paintRead() {
      var on = !!store.state.theoryRead[t.id];
      readBtn.textContent = on ? 'Prečítané ✓' : 'Označiť ako prečítané';
      readBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    paintRead();

    var i = data.topics.indexOf(t);
    var prev = data.topics[i - 1], next = data.topics[i + 1];
    var article = h('article', { class: 'card theory' },
      h('h1', null, ui.topicName(t)),
      t.source ? h('p', { class: 'muted small' }, t.source) : null,
      h('div', { class: 'prose' }, ui.blocks(t.theory),
        t.formulaSheet.length ? [h('h2', { id: 's-_vzorce', 'data-heading': '_vzorce' }, 'Vzorce témy'), formulaList(t)] : null),
      h('div', { class: 'actions theory-actions no-print' }, readBtn,
        t.questions.length ? ui.link('Precvičiť túto tému', ui.practiceHref(t)) : null,
        t.formulaSheet.length ? ui.btn('Vzorce témy', function () { jump('_vzorce', true); }) : null,
        ui.btn('Vytlačiť', function () { window.print(); }, 'ghost')),
      h('div', { class: 'pager no-print' },
        prev ? ui.link('← Predchádzajúca téma', ui.theoryHref(prev)) : h('span'),
        next ? ui.link('Ďalšia téma →', ui.theoryHref(next)) : null));
    main.appendChild(h('div', { class: 'theory-layout' }, tocItems.length ? toc : null, article));

    var heads = Array.prototype.slice.call(article.querySelectorAll('[data-heading]'));
    function spy() {
      var cur = heads[0];
      heads.forEach(function (x) { if (x.getBoundingClientRect().top < 140) cur = x; });
      Object.keys(tocLinks).forEach(function (k) {
        if (cur && cur.getAttribute('data-heading') === k) tocLinks[k].setAttribute('aria-current', 'location');
        else tocLinks[k].removeAttribute('aria-current');
      });
    }
    window.addEventListener('scroll', spy, { passive: true });
    function onWide() { toc.open = wide.matches; }
    wide.addEventListener('change', onWide);
    spy();
    var sec = query.get('sekcia');
    return {
      title: 'Teória · ' + t.shortTitle,
      after: sec ? function () { jump(sec, false); spy(); } : null,
      sync: paintRead,
      cleanup: function () { window.removeEventListener('scroll', spy); wide.removeEventListener('change', onWide); }
    };
  }

  NMS.views.theory = function (main, parts, query, navigation) {
    if (!parts[1]) return list(main);
    if (parts[1] === 'vzorce') return sheet(main);
    return topic(main, parts[1], query, navigation);
  };
})();
