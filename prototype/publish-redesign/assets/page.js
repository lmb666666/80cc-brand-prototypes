/* ============================================================
   80CC · 发布中心与二级发布页方案预览
   5 个页面 × 4 套方案 × 桌面 / 手机
   ============================================================ */
(function () {
  'use strict';

  const { SCHEMES, PAGES, render } = window.PublishPrototype;
  const params = new URLSearchParams(location.search);
  const frame = document.getElementById('pr-frame');
  const schemesEl = document.getElementById('pr-schemes');
  const pageTabsEl = document.getElementById('pr-page-tabs');
  const hintEl = document.getElementById('pr-platform-hint');
  const PLATFORM_KEY = '80cc-publish-redesign-platform';

  let schemeKey = params.get('scheme');
  if (!SCHEMES.some((scheme) => scheme.key === schemeKey)) {
    schemeKey = SCHEMES[0].key;
  }
  let pageKey = params.get('page');
  if (!PAGES.some((page) => page.key === pageKey)) {
    pageKey = 'center';
  }
  let platform = params.get('platform');
  if (platform !== 'desktop' && platform !== 'mobile') {
    try {
      platform = localStorage.getItem(PLATFORM_KEY) === 'mobile' ? 'mobile' : 'desktop';
    } catch (_) {
      platform = 'desktop';
    }
  }

  schemesEl.innerHTML = SCHEMES.map((scheme) => `
    <button type="button" class="dv-scheme-card${scheme.key === schemeKey ? ' is-active' : ''}" data-scheme="${scheme.key}" aria-pressed="${scheme.key === schemeKey}">
      <span class="dv-scheme-top"><span class="dv-scheme-code">${scheme.code}</span><span class="dv-scheme-name">${scheme.name}</span></span>
      <span class="dv-scheme-ref">${scheme.ref}</span>
      <span class="dv-scheme-desc">${scheme.desc}</span>
    </button>`).join('');

  pageTabsEl.innerHTML = PAGES.map((page) => `
    <button type="button" data-page="${page.key}" class="${page.key === pageKey ? 'is-active' : ''}" aria-pressed="${page.key === pageKey}">${page.label}</button>`).join('');

  function currentPage() {
    return PAGES.find((page) => page.key === pageKey) || PAGES[0];
  }

  function updateUrl() {
    const next = new URLSearchParams(location.search);
    next.set('scheme', schemeKey);
    next.set('page', pageKey);
    next.set('platform', platform);
    next.delete('theme');
    try {
      history.replaceState(null, '', `${location.pathname}?${next.toString()}${location.hash}`);
    } catch (_) {
      /* ignore */
    }
  }

  function renderPreview() {
    const scheme = SCHEMES.find((item) => item.key === schemeKey) || SCHEMES[0];
    const page = currentPage();
    frame.dataset.platform = platform;
    frame.innerHTML = render(scheme.key, page.key, platform);
    schemesEl.querySelectorAll('[data-scheme]').forEach((button) => {
      const active = button.dataset.scheme === scheme.key;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    pageTabsEl.querySelectorAll('[data-page]').forEach((button) => {
      const active = button.dataset.page === page.key;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    document.querySelectorAll('[data-platform-opt]').forEach((button) => {
      const active = button.dataset.platformOpt === platform;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (hintEl) {
      hintEl.textContent = `${platform === 'desktop' ? '桌面端 · 1180px 画框' : '移动端 · 390px 画框'} · ${page.name}`;
    }
    updateUrl();
  }

  schemesEl.addEventListener('click', (event) => {
    const button = event.target.closest('[data-scheme]');
    if (!button) return;
    schemeKey = button.dataset.scheme;
    renderPreview();
  });

  pageTabsEl.addEventListener('click', (event) => {
    const button = event.target.closest('[data-page]');
    if (!button) return;
    pageKey = button.dataset.page;
    renderPreview();
  });

  document.querySelectorAll('[data-platform-opt]').forEach((button) => {
    button.addEventListener('click', () => {
      platform = button.dataset.platformOpt;
      try {
        localStorage.setItem(PLATFORM_KEY, platform);
      } catch (_) {
        /* ignore */
      }
      renderPreview();
    });
  });

  renderPreview();
})();
