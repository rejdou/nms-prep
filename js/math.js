// KaTeX helpers and overflow detection for formula boxes and tables.
(function () {
  'use strict';

  var failed = false;
  var pending = [];

  function ready() { return !!(window.katex && window.katex.render); }

  function paint(el) {
    var tex = el.getAttribute('data-tex');
    var display = el.getAttribute('data-display') === '1';
    el.textContent = '';
    el.classList.remove('math-source', 'math-error');
    try {
      window.katex.render(tex, el, { displayMode: display, throwOnError: true, strict: 'ignore', output: 'htmlAndMathml', trust: false });
    } catch (error) {
      el.textContent = tex;
      el.classList.add('math-error');
      el.title = String(error && error.message || error);
    }
  }

  function render(tex, display) {
    var el = document.createElement(display ? 'div' : 'span');
    el.className = display ? 'math-tex' : 'math-inline';
    el.setAttribute('data-tex', String(tex));
    el.setAttribute('data-display', display ? '1' : '0');
    if (ready()) paint(el);
    else {
      el.textContent = String(tex);
      el.classList.add('math-source');
      pending.push(el);
    }
    return el;
  }

  function display(tex, caption) {
    var box = document.createElement('div');
    box.className = 'math-display';
    box.setAttribute('data-scroll', 'Vzorec, dá sa posúvať vodorovne');
    box.appendChild(render(tex, true));
    if (!caption) return box;
    var fig = document.createElement('figure');
    fig.className = 'math-figure';
    fig.appendChild(box);
    var cap = document.createElement('figcaption');
    cap.appendChild(caption);
    fig.appendChild(cap);
    return fig;
  }

  function flush() {
    if (!ready()) return;
    pending.forEach(function (el) { if (el.isConnected) paint(el); });
    pending = [];
    checkOverflow(document);
  }

  function markFailed() {
    failed = true;
    document.documentElement.classList.add('math-failed');
  }

  function updateOne(el) {
    var over = el.scrollWidth > el.clientWidth + 1;
    if (over) {
      el.setAttribute('tabindex', '0');
      el.setAttribute('role', 'region');
      el.setAttribute('aria-label', el.getAttribute('data-scroll'));
      el.classList.add('is-overflowing');
      if (!el._scrollBound) {
        el._scrollBound = true;
        el.addEventListener('scroll', function () { fade(el); }, { passive: true });
      }
      fade(el);
    } else {
      el.removeAttribute('tabindex');
      el.removeAttribute('role');
      el.removeAttribute('aria-label');
      el.classList.remove('is-overflowing', 'at-end');
    }
  }

  function fade(el) {
    el.classList.toggle('at-end', el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
  }

  function checkOverflow(root) {
    var list = (root || document).querySelectorAll('[data-scroll]');
    for (var i = 0; i < list.length; i++) updateOne(list[i]);
  }

  var timer = 0;
  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(function () { checkOverflow(document); }, 60);
  }
  window.addEventListener('resize', schedule);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
  document.addEventListener('toggle', schedule, true);

  // KaTeX renders every formula twice (hidden MathML for screen readers plus the
  // visible HTML), so a plain copy would contain each number twice. Drop the
  // hidden MathML copy from what goes to the clipboard.
  document.addEventListener('copy', function (event) {
    var active = document.activeElement;
    if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable)) return;
    var sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount || !event.clipboardData) return;

    var holder = document.createElement('div');
    for (var i = 0; i < sel.rangeCount; i++) holder.appendChild(sel.getRangeAt(i).cloneContents());

    var hidden = holder.querySelectorAll('.katex-mathml');
    var removed = false;
    for (var j = 0; j < hidden.length; j++) {
      var parent = hidden[j].parentNode;
      if (parent && parent.querySelector('.katex-html')) {
        parent.removeChild(hidden[j]);
        removed = true;
      }
    }
    if (!removed) return;

    holder.setAttribute('aria-hidden', 'true');
    holder.style.cssText = 'position:fixed;left:-100000px;top:0;';
    document.body.appendChild(holder);
    var text = holder.innerText.replace(/\u200b/g, '');
    var html = holder.innerHTML;
    document.body.removeChild(holder);

    event.clipboardData.setData('text/plain', text);
    event.clipboardData.setData('text/html', html);
    event.preventDefault();
  });

  window.NMSMath = {
    render: render, display: display, flush: flush, markFailed: markFailed,
    checkOverflow: checkOverflow, schedule: schedule,
    get failed() { return failed; }, ready: ready
  };
})();
