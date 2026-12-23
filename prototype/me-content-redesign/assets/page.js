/* ============================================================
   80CC · 我的内容卡片方案浏览页
   4 套方案切换 / 桌面-手机画框 / 空状态 / 查询参数同步
   ============================================================ */
(function () {
  'use strict';

  const { SCHEMES, render, bind } = window.MeContentPrototype;
  const params = new URLSearchParams(location.search);
  const frame = document.getElementById('mc-frame');
  const schemesEl = document.getElementById('mc-schemes');
  const pointsEl = document.getElementById('mc-points');
  const hintEl = document.getElementById('mc-platform-hint');
  const PLATFORM_KEY = '80cc-me-content-redesign-platform';
  const TAB_KEYS = ['posts', 'products', 'lost-found', 'ratings', 'likes'];

  let schemeKey = params.get('scheme');
  if (!SCHEMES.some((scheme) => scheme.key === schemeKey)) {
    schemeKey = SCHEMES[0].key;
  }

  let platform = params.get('platform');
  if (platform !== 'desktop' && platform !== 'mobile') {
    try {
      platform = localStorage.getItem(PLATFORM_KEY) === 'mobile' ? 'mobile' : 'desktop';
    } catch (_) {
      platform = 'desktop';
    }
  }

  const state = {
    tab: TAB_KEYS.includes(params.get('tab')) ? params.get('tab') : 'posts',
    ratingView: 'ratings',
    empty: params.get('empty') === '1',
  };

  schemesEl.innerHTML = SCHEMES.map(
    (scheme) => `
      <button type="button" class="dv-scheme-card${scheme.key === schemeKey ? ' is-active' : ''}" data-scheme="${scheme.key}" aria-pressed="${scheme.key === schemeKey}">
        <span class="dv-scheme-top"><span class="dv-scheme-code">${scheme.code}</span><span class="dv-scheme-name">${scheme.name}</span></span>
        <span class="dv-scheme-ref">${scheme.ref}</span>
        <span class="dv-scheme-desc">${scheme.desc}</span>
      </button>`,
  ).join('');

  function updateUrl() {
    const next = new URLSearchParams();
    next.set('scheme', schemeKey);
    next.set('platform', platform);
    if (state.tab !== 'posts') {
      next.set('tab', state.tab);
    }
    if (state.empty) {
      next.set('empty', '1');
    }
    next.delete('theme');
    try {
      history.replaceState(null, '', `${location.pathname}?${next.toString()}${location.hash}`);
    } catch (_) {
      /* ignore */
    }
  }

  function renderStage() {
    const scheme = SCHEMES.find((item) => item.key === schemeKey) || SCHEMES[0];
    frame.dataset.platform = platform;
    frame.innerHTML = render(scheme.key, platform, state);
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
    document.querySelectorAll('[data-empty-opt]').forEach((button) => {
      const active = (button.dataset.emptyOpt === '1') === state.empty;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (hintEl) {
      hintEl.textContent =
        platform === 'desktop' ? '桌面端 · 1180px 画框' : '移动端 · 390px 画框';
    }
    if (pointsEl) {
      pointsEl.innerHTML = `<span class="dv-points-label">${scheme.code} · ${scheme.name}</span>${scheme.points
        .map((point) => `<span>${point}</span>`)
        .join('')}`;
    }
    updateUrl();
  }

  bind(
    frame,
    () => state,
    (next) => {
      Object.assign(state, next);
      renderStage();
    },
  );

  schemesEl.addEventListener('click', (event) => {
    const button = event.target.closest('[data-scheme]');
    if (!button) return;
    schemeKey = button.dataset.scheme;
    renderStage();
  });

  document.querySelectorAll('[data-platform-opt]').forEach((button) => {
    button.addEventListener('click', () => {
      platform = button.dataset.platformOpt;
      try {
        localStorage.setItem(PLATFORM_KEY, platform);
      } catch (_) {
        /* ignore */
      }
      renderStage();
    });
  });

  document.querySelectorAll('[data-empty-opt]').forEach((button) => {
    button.addEventListener('click', () => {
      state.empty = button.dataset.emptyOpt === '1';
      renderStage();
    });
  });

  renderStage();
})();
