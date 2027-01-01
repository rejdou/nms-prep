// Applies the stored theme and formula size before the first paint (loaded in <head>).
(function () {
  var theme = 'auto';
  var scale = 1;
  try {
    var saved = JSON.parse(localStorage.getItem('nms-prep:v1') || 'null');
    var prefs = saved && saved.prefs;
    if (prefs && (prefs.theme === 'light' || prefs.theme === 'dark')) theme = prefs.theme;
    if (prefs && (prefs.mathScale === 1.15 || prefs.mathScale === 1.3)) scale = prefs.mathScale;
  } catch (error) {
    // Storage unavailable: use the system theme.
  }
  if (theme === 'auto') {
    theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  var root = document.documentElement;
  root.setAttribute('data-theme', theme);
  root.style.setProperty('--math-scale', String(scale));
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#0f131a' : '#2f4fb3');
})();
