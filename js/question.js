// Answer widgets and grading shared by practice and test.
(function () {
  'use strict';

  var NMS = window.NMS;
  var ui = NMS.ui;
  var h = ui.h;
  var parseNumber = window.NMSContent.parseNumber;

  var KIND = { concept: 'Pojmová', calculation: 'Výpočtová' };
  var FORMAT = { single: 'Výberová', multi: 'Viaceré správne', numeric: 'Číselná odpoveď', steps: 'Postup krok za krokom', fill: 'Doplňovacia' };

  function normFill(s) {
    return ui.fold(s).replace(/\s+/g, ' ').trim().replace(/[.,;:!?]+$/, '').trim();
  }

  function isChoice(q) { return q.format === 'single' || q.format === 'multi'; }
  function isNumeric(q) { return q.format === 'numeric' || (q.format === 'steps' && q.fields.length > 0); }

  function answered(q, a) {
    if (a === null || a === undefined) return false;
    if (isChoice(q)) return Array.isArray(a) && a.length > 0;
    if (isNumeric(q)) return Array.isArray(a) && a.some(function (v) { return String(v || '').trim() !== ''; });
    if (q.format === 'fill') return typeof a === 'string' && a.trim() !== '';
    return false;
  }

  function fieldOk(f, v) {
    var n = parseNumber(v);
    if (isNaN(n)) return false;
    var eps = 1e-9 * Math.max(1, Math.abs(f.expected));
    return Math.abs(n - f.expected) <= f.tolerance + eps;
  }

  function grade(q, a) {
    if (!answered(q, a)) return false;
    if (isChoice(q)) {
      var mine = a.slice().sort(function (x, y) { return x - y; });
      return mine.length === q.correct.length && mine.every(function (v, i) { return v === q.correct[i]; });
    }
    if (isNumeric(q)) return q.fields.every(function (f, i) { return fieldOk(f, a[i]); });
    if (q.format === 'fill') {
      var n = normFill(a);
      return q.accepted.some(function (x) { return normFill(x) === n; });
    }
    return false;
  }

  function partial(q, a) {
    if (q.format !== 'multi' || !answered(q, a) || grade(q, a)) return false;
    return a.some(function (i) { return q.correct.indexOf(i) >= 0; });
  }

  function fieldValue(f, v) { return v + (f.unit ? ' ' + f.unit : ''); }

  function fieldLabel(f) { return f.label ? window.NMSMath.render(f.label, false) : null; }

  function toleranceText(f) {
    if (!f.tolerance) return 'presná hodnota';
    return 'tolerancia ±' + ui.fmtNum(f.tolerance) + (f.toleranceType === 'relative' ? ' (' + ui.fmtNum(f.toleranceValue * 100) + ' %)' : '');
  }

  function correctNode(q) {
    if (isChoice(q)) return h('span', null, q.correct.map(function (i, k) {
      return [k ? '; ' : '', ui.inline(q.options[i], { inlineOnly: true })];
    }));
    if (isNumeric(q)) return h('span', null, q.fields.map(function (f, k) {
      return [k ? '; ' : '', q.fields.length > 1 && f.label ? [fieldLabel(f), ' = '] : '', fieldValue(f, ui.fmtNum(f.expected))];
    }));
    if (q.format === 'fill') return h('span', null, q.accepted[0]);
    return h('span', null, '—');
  }

  function answerNode(q, a) {
    if (!answered(q, a)) return h('span', null, '—');
    if (isChoice(q)) return h('span', null, a.filter(function (i) { return q.options[i] !== undefined; }).map(function (i, k) {
      return [k ? '; ' : '', ui.inline(q.options[i], { inlineOnly: true })];
    }));
    if (isNumeric(q)) return h('span', null, q.fields.map(function (f, k) {
      var v = String(a[k] || '').trim() || '—';
      return [k ? '; ' : '', q.fields.length > 1 && f.label ? [fieldLabel(f), ' = '] : '', fieldValue(f, v)];
    }));
    return h('span', null, String(a));
  }

  function badges(q) {
    var t = NMS.data.byTopic[q.topicId];
    return h('div', { class: 'q-badges' }, ui.badge(KIND[q.kind], q.kind === 'calculation' ? 'accent' : 'info'), ui.badge(t.shortTitle), ui.badge(FORMAT[q.format]));
  }

  // Builds prompt + answer area.
  // opts: { value, onChange(value), locked: bool (show grading), onEnter() }
  function widget(q, opts) {
    var root = h('div', { class: 'question' });
    var value = opts.value;
    var api = { el: root, get value() { return value; } };
    function change(v) { value = v; if (opts.onChange) opts.onChange(v); }

    var promptEl = h('div', { class: 'q-prompt' }, ui.rich(q.prompt), q.data.length ? ui.blocks(q.data) : null);

    if (isChoice(q)) {
      var multi = q.format === 'multi';
      var name = ui.nextId('opt');
      var selected = Array.isArray(value) ? value.slice() : [];
      var inputs = [];
      var rows = q.options.map(function (opt, i) {
        var input = h('input', { type: multi ? 'checkbox' : 'radio', name: name, value: String(i), checked: selected.indexOf(i) >= 0, disabled: !!opts.locked,
          onchange: function () {
            selected = inputs.map(function (x, k) { return x.checked ? k : -1; }).filter(function (k) { return k >= 0; });
            change(selected);
          } });
        inputs.push(input);
        var cls = 'option';
        var mark = null;
        if (opts.locked) {
          var isC = q.correct.indexOf(i) >= 0;
          var mine = selected.indexOf(i) >= 0;
          if (isC && mine) { cls += ' is-correct'; mark = h('span', { class: 'opt-mark' }, h('span', { 'aria-hidden': 'true' }, '✓'), h('span', { class: 'sr-only' }, 'správna odpoveď')); }
          else if (isC) { cls += ' is-missed'; mark = h('span', { class: 'opt-mark' }, h('span', { 'aria-hidden': 'true' }, '✓'), h('span', { class: 'sr-only' }, 'správna odpoveď')); }
          else if (mine) { cls += ' is-wrong'; mark = h('span', { class: 'opt-mark' }, h('span', { 'aria-hidden': 'true' }, '✗'), h('span', { class: 'sr-only' }, 'tvoja nesprávna voľba')); }
        }
        return h('label', { class: cls }, input,
          i < 8 ? h('kbd', { class: 'opt-key', 'aria-hidden': 'true' }, String(i + 1)) : null,
          h('span', { class: 'opt-text' }, ui.inline(opt, { inlineOnly: true })), mark);
      });
      root.appendChild(h('fieldset', { class: 'options' },
        h('legend', { class: 'sr-only' }, ui.plain(q.prompt)),
        promptEl,
        multi ? h('p', { class: 'hint' }, 'Označ všetky správne možnosti (jedna alebo viac).') : null,
        rows));
      api.toggle = function (i) {
        var inp = inputs[i];
        if (!inp || inp.disabled) return;
        inp.checked = multi ? !inp.checked : true;
        inp.dispatchEvent(new Event('change'));
        inp.focus();
      };
      api.validate = function () {
        if (answered(q, value)) return true;
        ui.toast('Najprv označ odpoveď.');
        return false;
      };
      return api;
    }

    root.appendChild(promptEl);

    if (isNumeric(q)) {
      var vals = q.fields.map(function (f, i) { return Array.isArray(value) && value[i] != null ? String(value[i]) : ''; });
      var fields = [];
      var box = h('div', { class: 'num-fields' });
      q.fields.forEach(function (f, i) {
        var id = ui.nextId('num');
        var err = h('p', { class: 'field-error', id: id + '-err', hidden: true }, 'Zadaj číslo, napr. 1,3242.');
        var input = h('input', { id: id, type: 'text', inputmode: 'decimal', autocomplete: 'off', class: 'input num-input', value: vals[i], disabled: !!opts.locked,
          'aria-describedby': id + '-err',
          oninput: function () {
            vals[i] = input.value;
            input.removeAttribute('aria-invalid');
            err.hidden = true;
            change(vals.slice());
          },
          onkeydown: function (e) {
            if (e.key === 'Enter' && opts.onEnter) { e.preventDefault(); e.stopPropagation(); opts.onEnter(); }
          } });
        var lab = h('label', { for: id, class: 'num-label' },
          q.fields.length > 1 && f.label ? fieldLabel(f) : ['Tvoja odpoveď', f.label ? [' (', fieldLabel(f), ')'] : null]);
        var mark = null;
        if (opts.locked) {
          var ok = fieldOk(f, vals[i]);
          input.classList.add(ok ? 'is-correct' : 'is-wrong');
          if (q.fields.length > 1) mark = h('span', { class: ok ? 'txt-ok' : 'txt-bad' }, ok ? '✓ Správne' : '✗ Nesprávne');
        }
        fields.push({ input: input, err: err });
        box.appendChild(h('div', { class: 'num-field' }, lab,
          h('div', { class: 'num-row' }, input, f.unit ? h('span', { class: 'unit' }, f.unit) : null, mark), err));
      });
      root.appendChild(box);
      api.validate = function () {
        var first = null;
        fields.forEach(function (f) {
          var bad = isNaN(parseNumber(f.input.value));
          f.err.hidden = !bad;
          if (bad) { f.input.setAttribute('aria-invalid', 'true'); if (!first) first = f.input; }
          else f.input.removeAttribute('aria-invalid');
        });
        if (first) { first.focus(); return false; }
        return true;
      };
      api.focus = function () { if (fields[0]) fields[0].input.focus(); };
      return api;
    }

    if (q.format === 'fill') {
      var fid = ui.nextId('fill');
      var ferr = h('p', { class: 'field-error', id: fid + '-err', hidden: true }, 'Napíš odpoveď.');
      var fin = h('input', { id: fid, type: 'text', autocomplete: 'off', class: 'input fill-input', value: typeof value === 'string' ? value : '',
        placeholder: q.placeholder || null, disabled: !!opts.locked, 'aria-describedby': fid + '-err',
        oninput: function () { fin.removeAttribute('aria-invalid'); ferr.hidden = true; change(fin.value); },
        onkeydown: function (e) { if (e.key === 'Enter' && opts.onEnter) { e.preventDefault(); e.stopPropagation(); opts.onEnter(); } } });
      if (opts.locked) fin.classList.add(grade(q, value) ? 'is-correct' : 'is-wrong');
      root.appendChild(h('div', { class: 'num-field' }, h('label', { for: fid, class: 'num-label' }, 'Tvoja odpoveď'), fin, ferr));
      api.validate = function () {
        if (answered(q, value)) return true;
        fin.setAttribute('aria-invalid', 'true');
        ferr.hidden = false;
        fin.focus();
        return false;
      };
      api.focus = function () { fin.focus(); };
      return api;
    }

    api.validate = function () { return true; };
    return api;
  }

  function verdict(q, ok, a) {
    var body = [];
    if (ok) body.push(h('strong', null, '✓ Správne.'));
    else if (isNumeric(q)) {
      body.push(h('strong', null, '✗ Nesprávne – správny výsledok: ', correctNode(q)));
      body.push(h('span', { class: 'muted small' }, ' (' + q.fields.map(toleranceText).join('; ') + ')'));
    } else if (q.format === 'fill') body.push(h('strong', null, '✗ Nesprávne – správna odpoveď: ', correctNode(q)));
    else if (q.format === 'steps') body.push(h('strong', null, '✗ Nesprávne – zaznamenané ako chyba.'));
    else {
      body.push(h('strong', null, '✗ Nesprávne.'));
      if (partial(q, a)) body.push(h('span', { class: 'muted' }, ' Čiastočne správne, ale bod sa počíta len za úplne správny výber.'));
    }
    return h('div', { class: 'verdict ' + (ok ? 'verdict-ok' : 'verdict-bad') }, body);
  }

  function solution(q, showSteps) {
    var t = NMS.data.byTopic[q.topicId];
    return h('div', { class: 'solution' },
      showSteps && q.steps.length ? [h('h3', null, 'Postup riešenia'), ui.steps(q.steps)] : null,
      q.explanation ? [h('h3', null, 'Vysvetlenie'), ui.rich(q.explanation)] : null,
      q.source ? h('p', { class: 'muted small' }, 'Zdroj: ' + q.source) : null,
      t && t.theory.length ? h('p', null, h('a', { href: ui.theoryHref(t, q.section) }, 'Pozrieť teóriu k téme →')) : null);
  }

  NMS.q = {
    KIND: KIND, FORMAT: FORMAT, isChoice: isChoice, isNumeric: isNumeric, answered: answered, grade: grade,
    partial: partial, widget: widget, verdict: verdict, solution: solution, badges: badges,
    correctNode: correctNode, answerNode: answerNode, toleranceText: toleranceText
  };
})();
