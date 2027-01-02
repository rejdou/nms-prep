// DOM helpers, safe rich-text rendering and shared components.
(function () {
  'use strict';

  var NMS = window.NMS = window.NMS || { views: {} };
  var M = window.NMSMath;

  // h('div', { class: 'x', onclick: fn }, child, 'text', [more])
  // Text children are always inserted as text nodes.
  function h(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k === 'style') el.style.cssText = v;
      else if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else if (k === 'checked' || k === 'disabled' || k === 'selected' || k === 'open' || k === 'hidden') el[k] = !!v;
      else if (k === 'value') el.value = v;
      else el.setAttribute(k, v === true ? '' : String(v));
    });
    for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  }

  function append(el, child) {
    if (child === null || child === undefined || child === false) return el;
    if (Array.isArray(child)) { child.forEach(function (c) { append(el, c); }); return el; }
    el.appendChild(child instanceof Node ? child : document.createTextNode(String(child)));
    return el;
  }

  function clear(el) { while (el.firstChild) el.removeChild(el.firstChild); return el; }

  // ---------- rich text ----------

  // Splits a string into text and math tokens.
  function tokenize(src) {
    var s = String(src);
    var out = [];
    var buf = '';
    var i = 0;
    function push(type, value) {
      if (buf) { out.push({ type: 'text', value: buf }); buf = ''; }
      out.push({ type: type, value: value });
    }
    function findClose(close, from) {
      var j = from;
      while (j < s.length) {
        if (s.substr(j, close.length) === close) return j;
        if (s[j] === '\\') j += 2; else j += 1;
      }
      return -1;
    }
    while (i < s.length) {
      var c = s[i];
      var n = s[i + 1];
      var end;
      if (c === '\\' && n === '$') { buf += '$'; i += 2; continue; }
      if (c === '\\' && (n === '(' || n === '[')) {
        var close = n === '(' ? '\\)' : '\\]';
        end = findClose(close, i + 2);
        if (end > i + 2) { push(n === '(' ? 'inline' : 'display', s.slice(i + 2, end)); i = end + 2; continue; }
      }
      if (c === '$' && n === '$') {
        end = findClose('$$', i + 2);
        if (end > i + 2) { push('display', s.slice(i + 2, end)); i = end + 2; continue; }
      }
      if (c === '$' && n && n !== ' ' && n !== '$') {
        end = findClose('$', i + 1);
        if (end > i + 1 && s[end - 1] !== ' ') { push('inline', s.slice(i + 1, end)); i = end + 1; continue; }
      }
      if (c === '\u0060') {
        end = s.indexOf('\u0060', i + 1);
        if (end > i + 1) { push('code', s.slice(i + 1, end)); i = end + 1; continue; }
      }
      buf += c;
      i += 1;
    }
    if (buf) out.push({ type: 'text', value: buf });
    return out;
  }

  // Emphasis may wrap math, so math tokens are replaced by placeholders first.
  var MARK = /\*\*([\s\S]+?)\*\*|\*([^*\s](?:[^*]*?[^*\s])?)\*|\[([^\]]+)\]\((https?:\/\/[^\s)]+|#\/[^\s)]*)\)/g;

  function inline(src, opts) {
    var frag = document.createDocumentFragment();
    var tokens = tokenize(src == null ? '' : src);
    var holders = [];
    var flat = tokens.map(function (t) {
      if (t.type === 'text') return t.value.replace(/\uE000|\uE001/g, '');
      holders.push(t);
      return '\uE000' + (holders.length - 1) + '\uE001';
    }).join('');

    function emit(parent, text) {
      text.split(/(\uE000\d+\uE001)/).forEach(function (part) {
        if (!part) return;
        var m = /^\uE000(\d+)\uE001$/.exec(part);
        if (!m) { parent.appendChild(document.createTextNode(part)); return; }
        var t = holders[Number(m[1])];
        if (t.type === 'code') parent.appendChild(h('code', null, t.value));
        else if (t.type === 'display' && !(opts && opts.inlineOnly)) parent.appendChild(M.display(t.value));
        else parent.appendChild(M.render(t.value, false));
      });
    }

    function walk(parent, text) {
      var re = new RegExp(MARK.source, 'g');
      var last = 0;
      var m;
      while ((m = re.exec(text))) {
        emit(parent, text.slice(last, m.index));
        var node;
        if (m[1] !== undefined) { node = h('strong'); walk(node, m[1]); }
        else if (m[2] !== undefined) { node = h('em'); walk(node, m[2]); }
        else {
          var ext = m[4].charAt(0) !== '#';
          node = h('a', { href: m[4], target: ext ? '_blank' : null, rel: ext ? 'noopener noreferrer' : null });
          walk(node, m[3]);
        }
        parent.appendChild(node);
        last = re.lastIndex;
      }
      emit(parent, text.slice(last));
    }
    walk(frag, flat);
    return frag;
  }

  function plain(src) {
    if (Array.isArray(src)) return src.map(blockPlain).join(' ');
    return tokenize(src == null ? '' : src).map(function (t) {
      return t.type === 'text' ? t.value.replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1') : t.value;
    }).join('');
  }

  function blockPlain(b) {
    if (typeof b === 'string') return plain(b);
    if (!b) return '';
    var parts = [];
    ['title', 'text', 'caption', 'legend', 'result', 'alt'].forEach(function (k) { if (b[k]) parts.push(plain(b[k])); });
    if (b.tex) parts.push(b.tex);
    if (b.items) b.items.forEach(function (it) { parts.push(typeof it === 'string' ? plain(it) : blockPlain(it)); });
    if (b.steps) b.steps.forEach(function (st) { parts.push(typeof st === 'string' ? plain(st) : blockPlain(st)); });
    if (b.blocks) parts.push(plain(b.blocks));
    if (b.columns) parts.push(b.columns.map(function (c) { return plain(typeof c === 'object' ? c.label : c); }).join(' '));
    if (b.rows) b.rows.forEach(function (r) { parts.push(r.map(function (c) { return plain(c); }).join(' ')); });
    if (b.code) parts.push(b.code);
    return parts.join(' ');
  }

  function paragraphs(src) {
    var frag = document.createDocumentFragment();
    String(src).split(/\n\s*\n/).forEach(function (p) {
      p = p.trim();
      if (!p) return;
      var content = inline(p);
      // A paragraph containing a display formula is split so the box is not inside <p>.
      var cur = h('p');
      Array.prototype.slice.call(content.childNodes).forEach(function (node) {
        if (node.nodeType === 1 && node.classList.contains('math-display')) {
          if (cur.textContent.trim()) frag.appendChild(cur);
          frag.appendChild(node);
          cur = h('p');
        } else cur.appendChild(node);
      });
      if (cur.textContent.trim()) frag.appendChild(cur);
    });
    return frag;
  }

  function rich(v) {
    if (v == null) return document.createDocumentFragment();
    return Array.isArray(v) ? blocks(v) : paragraphs(v);
  }

  var CALLOUT = {
    definition: { label: 'DEFINÍCIA', icon: 'ⓘ' },
    theorem: { label: 'VETA', icon: '∴' },
    formula: { label: 'VZOREC', icon: 'ƒ' },
    example: { label: 'PRÍKLAD', icon: '✎' },
    warning: { label: 'POZOR!', icon: '⚠' },
    summary: { label: 'ZHRNUTIE', icon: '✓' }
  };

  function stepBody(st) {
    if (typeof st === 'string') return paragraphs(st);
    var frag = document.createDocumentFragment();
    if (st.title) frag.appendChild(h('p', { class: 'step-title' }, h('strong', null, inline(st.title))));
    if (st.text) frag.appendChild(paragraphs(st.text));
    if (st.tex) frag.appendChild(M.display(st.tex));
    if (st.blocks) frag.appendChild(blocks(st.blocks));
    return frag;
  }

  function steps(list) {
    return h('ol', { class: 'steps' }, list.map(function (st) { return h('li', null, stepBody(st)); }));
  }

  function isNumericCell(v) {
    return typeof v === 'number' || /^[\s+\-−]?[\d\s.,]+%?$/.test(String(v).trim());
  }

  function table(b) {
    var cols = b.columns.map(function (c) { return typeof c === 'object' && c ? c : { label: c }; });
    var align = cols.map(function (c, i) {
      if (c.align) return c.align;
      var cells = b.rows.map(function (r) { return r[i]; }).filter(function (x) { return x !== '' && x != null; });
      return cells.length && cells.every(isNumericCell) ? 'right' : 'left';
    });
    var tbl = h('table', { class: 'data-table' },
      b.caption ? h('caption', null, inline(b.caption, { inlineOnly: true })) : null,
      h('thead', null, h('tr', null, cols.map(function (c, i) {
        return h('th', { scope: 'col', class: 'al-' + align[i] }, inline(c.label, { inlineOnly: true }));
      }))),
      h('tbody', null, b.rows.map(function (r) {
        return h('tr', null, r.map(function (cell, i) {
          var v = typeof cell === 'number' ? fmtNum(cell) : cell;
          return h('td', { class: 'al-' + align[i] }, inline(v, { inlineOnly: true }));
        }));
      })));
    return h('div', { class: 'table-wrap', 'data-scroll': 'Tabuľka, dá sa posúvať vodorovne' }, tbl);
  }

  function figure(b) {
    var img = h('img', { src: b.src, alt: b.alt, loading: 'lazy', width: b.width, height: b.height });
    var btn = h('button', { type: 'button', class: 'figure-open', 'aria-label': 'Zväčšiť obrázok: ' + b.alt, onclick: function () {
      var dlg = h('dialog', { class: 'dialog dialog-image', 'aria-label': b.alt },
        h('img', { src: b.src, alt: b.alt }),
        h('div', { class: 'actions end' }, h('button', { type: 'button', class: 'btn', onclick: function () { dlg.close(); } }, 'Zavrieť')));
      openDialog(dlg);
    } }, img);
    return h('figure', { class: 'figure' }, btn, b.caption ? h('figcaption', null, inline(b.caption, { inlineOnly: true })) : null);
  }

  function callout(b) {
    var meta = CALLOUT[b.variant] || CALLOUT.definition;
    var label = b.label || meta.label;
    var title = b.title || '';
    var head = h('p', { class: 'callout-label' }, h('span', { 'aria-hidden': 'true' }, meta.icon + ' '), label);
    if (title) {
      var sep = b.variant === 'example' && /^\d/.test(title) ? ' ' : ' · ';
      head.appendChild(document.createTextNode(sep));
      head.appendChild(inline(title, { inlineOnly: true }));
    }
    var body = h('div', { class: 'callout-body' },
      b.text ? paragraphs(b.text) : null,
      b.blocks ? blocks(b.blocks) : null,
      b.tex ? M.display(b.tex) : null,
      b.legend ? h('p', { class: 'legend' }, inline(b.legend, { inlineOnly: true })) : null,
      b.steps ? steps(b.steps) : null,
      b.result ? h('p', { class: 'callout-result' }, h('span', { 'aria-hidden': 'true' }, '✓ '), h('strong', null, 'Výsledok: '), inline(b.result, { inlineOnly: true })) : null);
    if (b.collapsible) {
      body = h('details', { class: 'callout-details', open: window.innerWidth >= 760 }, h('summary', null, 'Zobraziť postup'), body);
    }
    return h('aside', { class: 'callout callout-' + b.variant, 'aria-label': plain(label + (title ? ' ' + title : '')) }, head, body);
  }

  function block(b) {
    if (typeof b === 'string') return paragraphs(b);
    switch (b.type) {
      case 'heading':
        return h(b.level === 3 ? 'h3' : 'h2', { id: 's-' + b.id, 'data-heading': b.id }, inline(b.text, { inlineOnly: true }));
      case 'text': return paragraphs(b.text);
      case 'list':
        return h(b.ordered ? 'ol' : 'ul', null, b.items.map(function (it) {
          if (typeof it === 'string') return h('li', null, inline(it));
          return h('li', null, it.text ? inline(it.text) : null, it.blocks ? blocks(it.blocks) : null);
        }));
      case 'math': return M.display(b.tex, b.caption ? inline(b.caption, { inlineOnly: true }) : null);
      case 'callout': return callout(b);
      case 'table': return table(b);
      case 'figure': return figure(b);
      case 'code':
        return h('pre', { class: 'code-block', 'data-scroll': 'Kód, dá sa posúvať vodorovne' }, h('code', null, b.code));
      default: return null;
    }
  }

  function blocks(list) {
    var frag = document.createDocumentFragment();
    (list || []).forEach(function (b) { append(frag, block(b)); });
    return frag;
  }

  // ---------- formatting ----------

  function fmtNum(n) {
    if (typeof n !== 'number' || !isFinite(n)) return '';
    var s = String(Number(n.toPrecision(10)));
    return s.replace('.', ',').replace('-', '−');
  }
  function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }
  function fmtPct(v) { return v === null || v === undefined ? '—' : v + ' %'; }
  function plural(n, one, few, many) { return n === 1 ? one : (n >= 2 && n <= 4 ? few : many); }
  function fmtDate(ts) {
    return new Date(ts).toLocaleString('sk-SK', { day: 'numeric', month: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }
  function relDate(ts) {
    var d = new Date(ts); d.setHours(0, 0, 0, 0);
    var now = new Date(); now.setHours(0, 0, 0, 0);
    var days = Math.round((now - d) / 86400000);
    if (days <= 0) return 'dnes';
    if (days === 1) return 'včera';
    if (days < 7) return 'pred ' + days + ' dňami';
    return new Date(ts).toLocaleDateString('sk-SK');
  }
  function clock(ms) {
    var s = Math.max(0, Math.round(ms / 1000));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
  }
  function fold(s) { return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }

  // ---------- components ----------

  function pageHead(title, lead, eyebrow) {
    return h('div', { class: 'page-head' },
      eyebrow ? h('p', { class: 'eyebrow' }, eyebrow) : null,
      h('h1', null, title),
      lead ? h('p', { class: 'lead' }, lead) : null);
  }
  function card(cls) {
    var el = h('section', { class: 'card' + (cls ? ' ' + cls : '') });
    for (var i = 1; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  }
  function badge(text, kind) { return h('span', { class: 'badge' + (kind ? ' badge-' + kind : '') }, text); }
  function btn(label, onclick, kind, attrs) {
    return h('button', Object.assign({ type: 'button', class: 'btn' + (kind ? ' btn-' + kind : ''), onclick: onclick }, attrs || {}), label);
  }
  function link(label, href, kind, attrs) {
    return h('a', Object.assign({ href: href, class: 'btn' + (kind ? ' btn-' + kind : '') }, attrs || {}), label);
  }
  function bar(value, label) {
    var v = Math.max(0, Math.min(100, value || 0));
    return h('div', { class: 'bar-row' },
      h('div', { class: 'bar', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': v, 'aria-label': label || 'Postup' },
        h('span', { style: 'width:' + v + '%' })),
      h('span', { class: 'bar-text' }, v + ' %'));
  }
  function note(content, kind) { return h('div', { class: 'note' + (kind ? ' note-' + kind : '') }, content); }
  function empty(text, action) { return h('div', { class: 'empty' }, h('p', null, text), action || null); }

  var uid = 0;
  function nextId(p) { uid += 1; return (p || 'id') + '-' + uid; }

  // Segmented radio group. options: [[value, label], ...]
  function segmented(legend, options, value, onChange) {
    var name = nextId('seg');
    return h('fieldset', { class: 'field' },
      h('legend', null, legend),
      h('div', { class: 'segmented' }, options.map(function (o) {
        var input = h('input', { type: 'radio', name: name, value: String(o[0]), checked: String(o[0]) === String(value),
          onchange: function () { onChange(o[0]); } });
        return h('label', { class: 'seg' }, input, h('span', null, o[1]));
      })));
  }

  function radios(legend, options, value, onChange) {
    var name = nextId('rad');
    return h('fieldset', { class: 'field' }, h('legend', null, legend),
      options.map(function (o) {
        return h('label', { class: 'check' },
          h('input', { type: 'radio', name: name, value: String(o[0]), checked: String(o[0]) === String(value), onchange: function () { onChange(o[0]); } }),
          h('span', null, o[1]));
      }));
  }

  function toast(text) {
    var box = document.getElementById('toasts');
    var t = h('div', { class: 'toast' }, text);
    box.appendChild(t);
    setTimeout(function () { t.remove(); }, 4000);
  }

  function openDialog(dlg, onClose) {
    var trigger = document.activeElement;
    document.body.appendChild(dlg);
    dlg.addEventListener('close', function () {
      dlg.remove();
      if (trigger && trigger.isConnected) trigger.focus();
      if (onClose) onClose(dlg.returnValue);
    });
    dlg.showModal();
  }

  function confirmDialog(title, body, okLabel, cancelLabel, danger) {
    return new Promise(function (resolve) {
      var id = nextId('dlg');
      var dlg = h('dialog', { class: 'dialog', 'aria-labelledby': id },
        h('h2', { id: id }, title),
        typeof body === 'string' ? h('p', null, body) : body,
        h('div', { class: 'actions end' },
          btn(cancelLabel || 'Zrušiť', function () { dlg.close('no'); }, null, { autofocus: true }),
          btn(okLabel || 'Potvrdiť', function () { dlg.close('yes'); }, danger ? 'danger' : 'primary')));
      openDialog(dlg, function (v) { resolve(v === 'yes'); });
    });
  }

  // ---------- stats ----------

  function qstat(id) { return window.NMSStore.state.questions[id] || null; }

  function stats(list) {
    var seen = 0, tried = 0, right = 0, wrong = 0, lastAt = 0;
    list.forEach(function (q) {
      var s = qstat(q.id);
      if (!s || !s.seen) return;
      seen += 1;
      if (s.lastAt > lastAt) lastAt = s.lastAt;
      if (s.last === 'right') { right += 1; tried += 1; }
      else if (s.last === 'wrong') { wrong += 1; tried += 1; }
    });
    return { total: list.length, seen: seen, tried: tried, right: right, wrong: wrong, lastAt: lastAt, pct: tried ? pct(right, tried) : null };
  }

  function byKind(list, kind) { return list.filter(function (q) { return q.kind === kind; }); }

  function groups(topics) {
    var out = [];
    var order = ['numerika', 'statistika', 'bonus', null];
    order.forEach(function (p) {
      var list = topics.filter(function (t) { return t.part === p; });
      if (list.length) out.push({ part: p, label: p ? window.NMSContent.PARTS[p] : 'Ostatné', topics: list });
    });
    return out;
  }

  function topicName(t) { return t.part === 'bonus' ? t.title : t.number + ' · ' + t.title; }
  function theoryHref(t, section) { return '#/teoria/' + encodeURIComponent(t.id) + (section ? '?sekcia=' + encodeURIComponent(section) : ''); }
  function practiceHref(t) { return '#/precvicovanie?tema=' + encodeURIComponent(t.id); }
  function readBadge(t) {
    if (!t.theory.length) return badge('Pripravuje sa');
    return window.NMSStore.state.theoryRead[t.id] ? badge('Prečítané', 'ok') : badge('Neprečítané');
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function isTyping(el) {
    if (!el) return false;
    var tag = el.tagName;
    if (tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable) return true;
    return tag === 'INPUT' && ['radio', 'checkbox', 'button', 'submit'].indexOf(el.type) < 0;
  }

  NMS.ui = {
    h: h, append: append, clear: clear, tokenize: tokenize, inline: inline, plain: plain, blockPlain: blockPlain,
    paragraphs: paragraphs, rich: rich, blocks: blocks, block: block, steps: steps, stepBody: stepBody, table: table,
    fmtNum: fmtNum, pct: pct, fmtPct: fmtPct, plural: plural, fmtDate: fmtDate, relDate: relDate, clock: clock, fold: fold,
    pageHead: pageHead, card: card, badge: badge, btn: btn, link: link, bar: bar, note: note, empty: empty, nextId: nextId,
    segmented: segmented, radios: radios, toast: toast, confirm: confirmDialog, openDialog: openDialog,
    qstat: qstat, stats: stats, byKind: byKind, groups: groups, topicName: topicName, theoryHref: theoryHref,
    practiceHref: practiceHref, readBadge: readBadge, shuffle: shuffle, isTyping: isTyping
  };
})();
