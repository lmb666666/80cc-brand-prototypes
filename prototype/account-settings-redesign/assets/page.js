/* ============================================================
   80CC · 账号与设置方案预览页
   4 套方案切换 / 桌面-手机切换 / 查询参数同步
   ============================================================ */
(function () {
  'use strict';

  const schemes = window.SettingsPrototype.SCHEMES;
  const params = new URLSearchParams(location.search);
  const frame = document.getElementById('st-frame');
  const schemesEl = document.getElementById('st-schemes');
  const hintEl = document.getElementById('st-platform-hint');
  const PLATFORM_KEY = '80cc-settings-redesign-platform';

  let schemeKey = params.get('scheme');
  if (!schemes.some((scheme) => scheme.key === schemeKey)) {
    schemeKey = schemes[0].key;
  }
  let platform = params.get('platform');
  if (platform !== 'desktop' && platform !== 'mobile') {
    try {
      platform = localStorage.getItem(PLATFORM_KEY) === 'mobile' ? 'mobile' : 'desktop';
    } catch (_) {
      platform = 'desktop';
    }
  }

  schemesEl.innerHTML = schemes.map((scheme) => `
    <button type="button" class="dv-scheme-card${scheme.key === schemeKey ? ' is-active' : ''}" data-scheme="${scheme.key}" aria-pressed="${scheme.key === schemeKey}">
      <span class="dv-scheme-top"><span class="dv-scheme-code">${scheme.code}</span><span class="dv-scheme-name">${scheme.name}</span></span>
      <span class="dv-scheme-ref">${scheme.ref}</span>
      <span class="dv-scheme-desc">${scheme.desc}</span>
    </button>`).join('');

  function updateUrl() {
    const next = new URLSearchParams(location.search);
    next.set('scheme', schemeKey);
    next.set('platform', platform);
    next.delete('theme');
    try {
      history.replaceState(null, '', `${location.pathname}?${next.toString()}${location.hash}`);
    } catch (_) {
      /* ignore */
    }
  }

  function render() {
    const scheme = schemes.find((item) => item.key === schemeKey) || schemes[0];
    frame.dataset.platform = platform;
    frame.innerHTML = window.SettingsPrototype.render(scheme.key, platform);
    schemesEl.querySelectorAll('[data-scheme]').forEach((button) => {
      const active = button.dataset.scheme === scheme.key;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    document.querySelectorAll('[data-platform-opt]').forEach((button) => {
      const active = button.dataset.platformOpt === platform;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (hintEl) {
      hintEl.textContent = platform === 'desktop' ? '桌面端 · 1180px 画框' : '移动端 · 390px 画框';
    }
    updateUrl();
  }

  schemesEl.addEventListener('click', (event) => {
    const button = event.target.closest('[data-scheme]');
    if (!button) return;
    schemeKey = button.dataset.scheme;
    render();
  });

  document.querySelectorAll('[data-platform-opt]').forEach((button) => {
    button.addEventListener('click', () => {
      platform = button.dataset.platformOpt;
      try {
        localStorage.setItem(PLATFORM_KEY, platform);
      } catch (_) {
        /* ignore */
      }
      render();
    });
  });

  render();
})();
