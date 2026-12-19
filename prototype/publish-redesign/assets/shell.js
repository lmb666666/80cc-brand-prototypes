/* ============================================================
   80CC · 发布页方案原型 · 主题切换
   ============================================================ */
(function () {
  'use strict';

  const THEME_KEY = '80cc-publish-redesign-theme';

  function applyTheme(dark) {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
    } catch (_) {
      /* ignore */
    }
    document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
      button.innerHTML = window.PublishPrototype
        ? window.PublishPrototype.icon(dark ? 'sun' : 'moon')
        : '';
      button.setAttribute('aria-label', dark ? '切换到浅色' : '切换到深色');
    });
  }

  const forced = new URLSearchParams(location.search).get('theme');
  let saved = null;
  try {
    saved = localStorage.getItem(THEME_KEY);
  } catch (_) {
    /* ignore */
  }
  applyTheme(forced ? forced === 'dark' : saved === 'dark');

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-theme-toggle]');
    if (!button) return;
    applyTheme(!document.documentElement.classList.contains('dark'));
  });
})();
