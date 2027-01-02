// All progress lives in one versioned localStorage key.
(function () {
  'use strict';

  var KEY = 'nms-prep:v1';
  var VERSION = 1;
  var MAX_ATTEMPTS = 30;
  var listeners = [];

  function isObj(v) { return v !== null && typeof v === 'object' && !Array.isArray(v); }
  function num(v) { return typeof v === 'number' && isFinite(v) && v >= 0 ? v : 0; }

  function defaults() {
    return {
      version: VERSION,
      prefs: { theme: 'auto', mathScale: 1 },
      theoryRead: {},
      questions: {},
      attempts: [],
      activeTest: null,
      testConfig: null,
      practiceConfig: null,
      lastStudy: null
    };
  }

  function cleanItems(items) {
    return Array.isArray(items) ? items.filter(function (it) { return isObj(it) && typeof it.qid === 'string'; }) : [];
  }

  function sanitize(raw) {
    var s = defaults();
    if (!isObj(raw)) return s;
    var p = isObj(raw.prefs) ? raw.prefs : {};
    if (['auto', 'light', 'dark'].indexOf(p.theme) >= 0) s.prefs.theme = p.theme;
    if ([1, 1.15, 1.3].indexOf(p.mathScale) >= 0) s.prefs.mathScale = p.mathScale;
    if (isObj(raw.theoryRead)) Object.keys(raw.theoryRead).forEach(function (k) {
      if (raw.theoryRead[k]) s.theoryRead[k] = num(raw.theoryRead[k]) || 1;
    });
    if (isObj(raw.questions)) Object.keys(raw.questions).forEach(function (k) {
      var q = raw.questions[k];
      if (!isObj(q)) return;
      s.questions[k] = {
        seen: num(q.seen), right: num(q.right), wrong: num(q.wrong),
        last: ['right', 'wrong', 'skip'].indexOf(q.last) >= 0 ? q.last : 'skip', lastAt: num(q.lastAt)
      };
    });
    if (Array.isArray(raw.attempts)) {
      s.attempts = raw.attempts.filter(function (a) { return isObj(a) && typeof a.id === 'string' && Array.isArray(a.items); })
        .slice(0, MAX_ATTEMPTS).map(function (a) {
          return {
            id: a.id, finishedAt: num(a.finishedAt), startedAt: num(a.startedAt), durationMs: num(a.durationMs),
            config: isObj(a.config) ? a.config : {}, items: cleanItems(a.items),
            score: num(a.score), max: num(a.max), reason: a.reason === 'timeout' ? 'timeout' : 'submit'
          };
        });
    }
    var t = raw.activeTest;
    if (isObj(t) && typeof t.id === 'string') {
      var items = cleanItems(t.items);
      if (items.length) {
        s.activeTest = {
          id: t.id, startedAt: num(t.startedAt) || Date.now(),
          deadline: typeof t.deadline === 'number' && isFinite(t.deadline) ? t.deadline : null,
          config: isObj(t.config) ? t.config : {},
          current: Math.min(Math.max(0, Math.floor(num(t.current))), items.length - 1),
          warned: !!t.warned, items: items
        };
      }
    }
    if (isObj(raw.testConfig)) s.testConfig = raw.testConfig;
    if (isObj(raw.practiceConfig)) s.practiceConfig = raw.practiceConfig;
    if (isObj(raw.lastStudy) && typeof raw.lastStudy.route === 'string' && raw.lastStudy.route.indexOf('#/') === 0) {
      s.lastStudy = { route: raw.lastStudy.route, label: String(raw.lastStudy.label || ''), at: num(raw.lastStudy.at) };
    }
    return s;
  }

  var persistent = true;
  function load() {
    var text = null;
    try { text = localStorage.getItem(KEY); } catch (e) { persistent = false; }
    try { return sanitize(JSON.parse(text || 'null')); } catch (e) { return defaults(); }
  }
  var state = load();

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      persistent = true;
    } catch (e) {
      persistent = false;
    }
    listeners.forEach(function (fn) { fn('save'); });
    return persistent;
  }

  window.addEventListener('storage', function (event) {
    if (event.key === KEY || event.key === null) {
      var previous = state;
      state = load();
      listeners.forEach(function (fn) { fn('external', previous); });
    }
  });

  window.NMSStore = {
    KEY: KEY,
    MAX_ATTEMPTS: MAX_ATTEMPTS,
    get state() { return state; },
    get persistent() { return persistent; },
    save: save,
    update: function (fn) { fn(state); return save(); },
    onChange: function (fn) { listeners.push(fn); },
    record: function (qid, result) {
      var q = state.questions[qid] || { seen: 0, right: 0, wrong: 0, last: 'skip', lastAt: 0 };
      q.seen += 1;
      if (result === 'right') { q.right += 1; q.last = 'right'; }
      else if (result === 'wrong') { q.wrong += 1; q.last = 'wrong'; }
      q.lastAt = Date.now();
      state.questions[qid] = q;
      save();
    },
    study: function (route, label) {
      state.lastStudy = { route: route, label: label, at: Date.now() };
      save();
    },
    reset: function () {
      var prefs = state.prefs;
      state = defaults();
      state.prefs = prefs;
      save();
    },
    exportJson: function () {
      return JSON.stringify(Object.assign({ app: 'nms-prep', exportedAt: new Date().toISOString() }, state), null, 2);
    },
    parseImport: function (text) {
      var parsed;
      try { parsed = JSON.parse(text); } catch (e) { throw new Error('Súbor nie je platný JSON.'); }
      if (!isObj(parsed) || parsed.app !== 'nms-prep') throw new Error('Súbor nie je export z aplikácie NMS príprava.');
      if (parsed.version !== VERSION) throw new Error('Export je z inej verzie aplikácie.');
      return sanitize(parsed);
    },
    applyImport: function (next) { state = next; save(); }
  };
})();
