// Loads the course manifest and topic files from data/ and validates them.
// Works in the browser and in Node (tools/check-data.js).
(function (global) {
  'use strict';

  var PARTS = { numerika: 'Numerické metódy', statistika: 'Pravdepodobnosť a štatistika', bonus: 'Bonus' };
  var FORMATS = ['single', 'multi', 'numeric', 'steps', 'fill'];
  var KINDS = ['concept', 'calculation'];
  var BLOCKS = ['heading', 'text', 'list', 'math', 'callout', 'table', 'figure', 'code'];
  var CALLOUTS = ['definition', 'theorem', 'formula', 'example', 'warning', 'summary'];
  var ID = /^[a-z0-9][a-z0-9-]*$/;

  var course = null;
  var rawTopics = [];
  var loadErrors = [];

  function isObj(v) { return v !== null && typeof v === 'object' && !Array.isArray(v); }
  function isStr(v) { return typeof v === 'string' && v.trim() !== ''; }

  function parseNumber(value) {
    if (typeof value === 'number') return isFinite(value) ? value : NaN;
    if (typeof value !== 'string') return NaN;
    var s = value.trim().replace(/[\s\u00a0]/g, '').replace(/[\u2212\u2013]/g, '-').replace(',', '.');
    if (!/^[+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i.test(s)) return NaN;
    return Number(s);
  }

  function slug(text) {
    return String(text).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'sekcia';
  }

  function hash(value) {
    var s = JSON.stringify(value);
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(16);
  }

  function defineCourse(def) { course = def; }
  function addTopic(def) { rawTopics.push(def); }

  function topicFile(entry) {
    var name = String(entry);
    return /\.js$/.test(name) ? name : name + '.js';
  }

  function loadScript(src) {
    return new Promise(function (resolve) {
      var el = document.createElement('script');
      el.src = src;
      el.async = false;
      el.onload = function () { resolve(true); };
      el.onerror = function () { loadErrors.push(src); resolve(false); };
      document.head.appendChild(el);
    });
  }

  function load() {
    return loadScript('data/course.js').then(function (ok) {
      if (!ok || !isObj(course) || !Array.isArray(course.topics)) throw new Error('data/course.js is missing or invalid');
      return Promise.all(course.topics.map(function (t) { return loadScript('data/topics/' + topicFile(t)); }));
    }).then(function () {
      if (loadErrors.length) throw new Error('Missing topic files: ' + loadErrors.join(', '));
      return build();
    });
  }

  function build() {
    var problems = [];
    function bad(where, msg) { problems.push(where + ': ' + msg); }

    function checkBlocks(blocks, where, headings) {
      if (!Array.isArray(blocks)) { bad(where, 'expected an array of blocks'); return; }
      blocks.forEach(function (b, i) {
        var at = where + '[' + i + ']';
        if (typeof b === 'string') { blocks[i] = { type: 'text', text: b }; return; }
        if (!isObj(b) || BLOCKS.indexOf(b.type) < 0) { bad(at, 'unknown block type ' + (b && b.type)); return; }
        switch (b.type) {
          case 'heading':
            if (!isStr(b.text)) bad(at, 'heading.text missing');
            b.id = b.id || slug(b.text || '');
            if (headings) {
              if (headings.indexOf(b.id) >= 0) bad(at, 'duplicate heading id ' + b.id);
              headings.push(b.id);
            }
            break;
          case 'text':
            if (!isStr(b.text)) bad(at, 'text.text missing');
            break;
          case 'list':
            if (!Array.isArray(b.items) || !b.items.length) bad(at, 'list.items missing');
            else b.items.forEach(function (it, j) { if (isObj(it) && it.blocks) checkBlocks(it.blocks, at + '.items[' + j + '].blocks'); });
            break;
          case 'math':
            if (!isStr(b.tex)) bad(at, 'math.tex missing');
            break;
          case 'callout':
            if (CALLOUTS.indexOf(b.variant) < 0) bad(at, 'unknown callout variant ' + b.variant);
            if (b.blocks) checkBlocks(b.blocks, at + '.blocks');
            if (b.steps) checkSteps(b.steps, at + '.steps');
            if (!b.blocks && !b.tex && !b.text && !b.steps) bad(at, 'empty callout');
            break;
          case 'table':
            if (!Array.isArray(b.columns) || !b.columns.length) bad(at, 'table.columns missing');
            if (!Array.isArray(b.rows)) bad(at, 'table.rows missing');
            else b.rows.forEach(function (r, j) {
              if (!Array.isArray(r) || (b.columns && r.length !== b.columns.length)) bad(at + '.rows[' + j + ']', 'row length differs from columns');
            });
            break;
          case 'figure':
            if (!isStr(b.src) || /^(\/|[a-z]+:)/i.test(b.src)) bad(at, 'figure.src must be a relative path');
            if (!isStr(b.alt)) bad(at, 'figure.alt missing');
            break;
          case 'code':
            if (!isStr(b.code)) bad(at, 'code.code missing');
            break;
        }
      });
    }

    function checkRich(v, where) {
      if (v === undefined || v === null) return;
      if (typeof v === 'string') return;
      if (Array.isArray(v)) checkBlocks(v, where);
      else bad(where, 'expected a string or an array of blocks');
    }

    function checkSteps(steps, where) {
      if (!Array.isArray(steps)) { bad(where, 'expected an array'); return; }
      steps.forEach(function (s, i) {
        if (typeof s === 'string') return;
        if (!isObj(s)) { bad(where + '[' + i + ']', 'invalid step'); return; }
        if (s.blocks) checkBlocks(s.blocks, where + '[' + i + '].blocks');
      });
    }

    function numericFields(q, where) {
      if (q.answer === undefined || q.answer === null) return [];
      var list = Array.isArray(q.answer) ? q.answer : [{ label: q.label, answer: q.answer, tolerance: q.tolerance, unit: q.unit }];
      return list.map(function (f, i) {
        var at = where + '.answer' + (Array.isArray(q.answer) ? '[' + i + ']' : '');
        if (!isObj(f)) { bad(at, 'expected { label, answer, tolerance }'); return null; }
        var expected = parseNumber(f.answer);
        if (isNaN(expected)) { bad(at, 'answer is not a number'); return null; }
        var tol = f.tolerance !== undefined ? f.tolerance : q.tolerance;
        var type = 'absolute';
        var value = 0.0001;
        if (isObj(tol)) {
          type = tol.type === 'relative' ? 'relative' : 'absolute';
          if (tol.type !== 'relative' && tol.type !== 'absolute') bad(at, 'tolerance.type must be absolute or relative');
          value = parseNumber(tol.value);
        } else if (tol !== undefined) {
          value = parseNumber(tol);
        }
        if (isNaN(value) || value < 0) { bad(at, 'invalid tolerance'); value = 0.0001; }
        return {
          label: f.label || '', expected: expected, unit: f.unit || '',
          toleranceType: type, toleranceValue: value,
          tolerance: type === 'relative' ? Math.abs(expected) * value : value
        };
      }).filter(Boolean);
    }

    var topics = [];
    var questions = [];
    var topicIds = {};
    var questionIds = {};

    rawTopics.forEach(function (t, ti) {
      var where = 'topic ' + (t && t.id ? t.id : ti);
      if (!isObj(t) || !ID.test(t.id || '') || t.id === 'vzorce') { bad(where, 'invalid id'); return; }
      if (topicIds[t.id]) { bad(where, 'duplicate topic id'); return; }
      if (!isStr(t.title)) { bad(where, 'title missing'); return; }
      if (t.part && !PARTS[t.part]) bad(where, 'part must be numerika, statistika or bonus');
      topicIds[t.id] = true;
      var headings = [];
      var theory = Array.isArray(t.theory) ? t.theory : [];
      checkBlocks(theory, where + '.theory', headings);
      var sheet = Array.isArray(t.formulaSheet) ? t.formulaSheet : [];
      sheet.forEach(function (f, i) { if (!isObj(f) || !isStr(f.name) || !isStr(f.tex)) bad(where + '.formulaSheet[' + i + ']', 'needs name and tex'); });
      var topic = {
        id: t.id, order: typeof t.order === 'number' ? t.order : ti + 1, title: t.title,
        shortTitle: t.shortTitle || t.title, part: PARTS[t.part] ? t.part : null, source: t.source || '',
        theory: theory, formulaSheet: sheet, questions: [],
        headings: theory.filter(function (b) { return isObj(b) && b.type === 'heading'; })
      };
      (Array.isArray(t.questions) ? t.questions : []).forEach(function (q, qi) {
        var at = where + '.questions[' + qi + ']' + (q && q.id ? ' (' + q.id + ')' : '');
        var before = problems.length;
        if (!isObj(q)) { bad(at, 'invalid question'); return; }
        if (!isStr(q.id) || questionIds[q.id]) bad(at, 'missing or duplicate id');
        if (FORMATS.indexOf(q.format) < 0) bad(at, 'unknown format ' + q.format);
        if (KINDS.indexOf(q.kind) < 0) bad(at, 'kind must be concept or calculation');
        if (!q.prompt) bad(at, 'prompt missing');
        checkRich(q.prompt, at + '.prompt');
        checkRich(q.explanation, at + '.explanation');
        if (q.steps) checkSteps(q.steps, at + '.steps');
        var data = q.data ? (Array.isArray(q.data) ? q.data : [q.data]) : [];
        if (data.length) checkBlocks(data, at + '.data');
        if (q.section && headings.indexOf(q.section) < 0) bad(at, 'section ' + q.section + ' is not a heading id');
        var out = {
          id: q.id, topicId: t.id, kind: q.kind, format: q.format, prompt: q.prompt, data: data,
          explanation: q.explanation || null, steps: q.steps || [],
          points: typeof q.points === 'number' && q.points > 0 ? q.points : 1,
          source: q.source || '', section: q.section || null, hash: hash(q), fields: []
        };
        if (q.format === 'single' || q.format === 'multi') {
          if (!Array.isArray(q.options) || q.options.length < 2) bad(at, 'options needs at least 2 entries');
          else {
            out.options = q.options.map(String);
            var ans = q.format === 'single' ? [q.answer] : q.answer;
            if (!Array.isArray(ans) || !ans.length || !ans.every(function (n) { return Number.isInteger(n) && n >= 0 && n < q.options.length; })) {
              bad(at, 'answer must be a 0-based option index' + (q.format === 'multi' ? ' array' : ''));
            }
            out.correct = Array.isArray(ans) ? ans.slice().sort(function (a, b) { return a - b; }) : [];
          }
        } else if (q.format === 'numeric' || q.format === 'steps') {
          out.fields = numericFields(q, at);
          if (q.format === 'numeric' && !out.fields.length) bad(at, 'numeric answer missing');
          if (q.format === 'steps' && !out.steps.length) bad(at, 'steps missing');
        } else if (q.format === 'fill') {
          var acc = Array.isArray(q.answer) ? q.answer : [q.answer];
          if (!acc.length || !acc.every(isStr)) bad(at, 'fill answer must be a string or array of strings');
          out.accepted = acc.map(String);
          out.placeholder = q.placeholder || '';
        }
        out.inTest = q.inTest !== false && (q.format !== 'steps' || out.fields.length > 0);
        if (problems.length > before) return;
        questionIds[q.id] = true;
        topic.questions.push(out);
        questions.push(out);
      });
      topics.push(topic);
    });

    topics.sort(function (a, b) { return a.order - b.order; });
    var byTopic = {};
    var byQuestion = {};
    topics.forEach(function (t, i) { t.number = i + 1; byTopic[t.id] = t; });
    questions.forEach(function (q) { byQuestion[q.id] = q; });
    return { course: course || {}, topics: topics, questions: questions, byTopic: byTopic, byQuestion: byQuestion, problems: problems };
  }

  global.NMSContent = {
    PARTS: PARTS, FORMATS: FORMATS, defineCourse: defineCourse, addTopic: addTopic,
    load: load, build: build, parseNumber: parseNumber, slug: slug, topicFile: topicFile,
    get course() { return course; }
  };
})(typeof window !== 'undefined' ? window : globalThis);
