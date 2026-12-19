/* ============================================================
   80CC · 账号与设置方案原型 · 主题切换
   ============================================================ */
(function () {
  'use strict';

  const THEME_KEY = '80cc-settings-redesign-theme';

  function applyTheme(dark) {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
    } catch (_) {
      /* ignore */
    }
    document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
      button.innerHTML = window.SettingsPrototype
        ? window.SettingsPrototype.icon(dark ? 'sun' : 'moon')
        : '';
      button.setAttribute('aria-label', dark ? '切换到浅色' : '切换到深色');
    });
    document.dispatchEvent(new CustomEvent('80cc-settings-theme-change', { detail: { dark } }));
  }

  const forced = new URLSearchParams(location.search).get('theme');
  let saved = null;
  try {
    saved = localStorage.getItem(THEME_KEY);
  } catch (_) {
    /* ignore */
  }
  applyTheme(forced ? forced === 'dark' : saved === 'dark');

  window.SettingsTheme = { apply: applyTheme };

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-theme-toggle]');
    if (!button) return;
    applyTheme(!document.documentElement.classList.contains('dark'));
  });
})();
