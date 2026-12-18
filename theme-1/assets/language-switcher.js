/* Shared language navigation for every public page, independent of its host path.
   Targets are resolved from this script's own location (theme-1/assets/), so they work
   from theme-1/, theme-1/es/ and classic/ alike. */
var LANGUAGE_SWITCHER_SRC = document.currentScript ? document.currentScript.src : '';
var ENGLISH_PORTFOLIO_URL = new URL('../index.html', LANGUAGE_SWITCHER_SRC).href;
var SPANISH_PORTFOLIO_URL = new URL('../es/index.html', LANGUAGE_SWITCHER_SRC).href;

document.addEventListener('DOMContentLoaded', function () {
  var selector = document.getElementById('language-selector');

  if (!selector) return;

  selector.addEventListener('change', function () {
    var path = window.location.pathname;
    var isSpanishPage = /\/theme-1\/es\/index\.html$/.test(path);

    if (selector.value === 'ES' && !isSpanishPage) {
      window.location.href = SPANISH_PORTFOLIO_URL;
      return;
    }

    if (selector.value === 'EN' && isSpanishPage) {
      window.location.href = ENGLISH_PORTFOLIO_URL;
    }
  });
});
