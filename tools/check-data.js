#!/usr/bin/env node
// Validates data/course.js and every listed topic file, including KaTeX syntax.
// Usage: node tools/check-data.js
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const katex = require(path.join(root, 'vendor/katex/katex.min.js'));
const ctx = { console };
ctx.globalThis = ctx;
vm.createContext(ctx);
function run(rel) {
  const file = path.join(root, rel);
  if (!fs.existsSync(file)) { console.error('Missing file: ' + rel); process.exit(1); }
  vm.runInContext(fs.readFileSync(file, 'utf8'), ctx, { filename: rel });
}
run('js/content.js');
const C = ctx.NMSContent;
run('data/course.js');
if (!C.course || !Array.isArray(C.course.topics)) { console.error('data/course.js must call NMSContent.defineCourse({ topics: [...] })'); process.exit(1); }

const problems = [];
const raw = [];
const add = C.addTopic;
C.addTopic = function (t) { raw.push(JSON.parse(JSON.stringify(t))); add(t); };
C.course.topics.forEach(function (entry) {
  const before = raw.length;
  run('data/topics/' + C.topicFile(entry));
  if (raw.length !== before + 1) problems.push(entry + ': file must call NMSContent.addTopic once');
});
const data = C.build();
problems.push.apply(problems, data.problems);

function tex(src, display, where) {
  try { katex.renderToString(src, { displayMode: display, throwOnError: true, strict: 'ignore' }); }
  catch (e) { problems.push(where + ': KaTeX: ' + e.message); }
}
function scan(s, where) {
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(s)) problems.push(where + ': control character (unescaped backslash like "\\frac"?)');
  const re = /\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)|(^|[^\\$])\$([^$\s](?:\\.|[^$\\])*?)\$/g;
  let m;
  while ((m = re.exec(s))) {
    if (m[1] || m[2]) tex(m[1] || m[2], true, where);
    else tex(m[3] || m[5], false, where);
  }
}
function walk(v, where, key) {
  if (typeof v === 'string') {
    if (key === 'code' || key === 'src' || key === 'id') return;
    if (key === 'tex') tex(v, true, where);
    else if (key === 'label' && where.indexOf('.questions') >= 0) tex(v, false, where);
    else scan(v, where);
  } else if (Array.isArray(v)) v.forEach(function (x, i) { walk(x, where + '[' + i + ']', key); });
  else if (v && typeof v === 'object') {
    if (v.type === 'figure' && v.src && !fs.existsSync(path.join(root, v.src))) problems.push(where + ': missing image ' + v.src);
    Object.keys(v).forEach(function (k) { walk(v[k], where + '.' + k, k); });
  }
}
raw.forEach(function (t) { walk(t, t.id); });

if (problems.length) {
  problems.forEach(function (p) { console.error('✗ ' + p); });
  console.error(problems.length + ' problem(s)');
  process.exit(1);
}
const counts = {};
data.questions.forEach(function (q) { counts[q.format] = (counts[q.format] || 0) + 1; });
console.log('OK: ' + data.topics.length + ' topics, ' + data.questions.length + ' questions ' + JSON.stringify(counts));
