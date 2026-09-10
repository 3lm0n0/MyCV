/* Shared language navigation for every public page, independent of its host path. */
document.addEventListener('DOMContentLoaded', function () {
  var selector = document.getElementById('language-selector');

  if (!selector) return;

  selector.addEventListener('change', function () {
    var path = window.location.pathname.replace(/\/+$/, '');
    var isSpanishTheme = /\/theme-1\/es\/index\.html$/.test(path);
    var isEnglishTheme = /\/theme-1\/index\.html$/.test(path);

    if (selector.value === 'ES' && !isSpanishTheme) {
      window.location.href = isEnglishTheme ? './es/index.html' : './theme-1/es/index.html';
      return;
    }

    if (selector.value === 'EN' && isSpanishTheme) {
      window.location.href = './../index.html';
    }
  });
});
