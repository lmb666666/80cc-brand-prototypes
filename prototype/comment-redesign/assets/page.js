/* ============================================================
   80CC · 评论区方案预览页（第二轮）
   新方案 E–H + 初版 A–D 对照 / 桌面-手机切换 / 查询参数同步
   ============================================================ */
(function () {
  'use strict';

  const schemes = window.CommentPrototype.SCHEMES;
  const newSchemes = schemes.filter((scheme) => !scheme.old);
  const oldSchemes = schemes.filter((scheme) => scheme.old);
  const params = new URLSearchParams(location.search);
  const frame = document.getElementById('cm-frame');
  const schemesEl = document.getElementById('cm-schemes');
  const pointsEl = document.getElementById('cm-points');
  const hintEl = document.getElementById('cm-platform-hint');
  const PLATFORM_KEY = '80cc-comment-redesign-platform';

  let schemeKey = params.get('scheme');
  if (!schemes.some((scheme) => scheme.key === schemeKey)) {
    schemeKey = (newSchemes[0] || schemes[0]).key;
  }
  let platform = params.get('platform');
  if (platform !== 'desktop' && platform !== 'mobile') {
    try {
      platform = localStorage.getItem(PLATFORM_KEY) === 'mobile' ? 'mobile' : 'desktop';
    } catch (_) {
      platform = 'desktop';
    }
  }

  function schemeCard(scheme) {
    return `<button type="button" class="dv-scheme-card${scheme.key === schemeKey ? ' is-active' : ''}${scheme.old ? ' is-old' : ''}" data-scheme="${scheme.key}" aria-pressed="${scheme.key === schemeKey}">
      <span class="dv-scheme-top"><span class="dv-scheme-code">${scheme.code}</span><span class="dv-scheme-name">${scheme.name}</span>${scheme.old ? '<span class="dv-scheme-old">初版</span>' : ''}</span>
      <span class="dv-scheme-ref">${scheme.ref}</span>
      <span class="dv-scheme-desc">${scheme.desc}</span>
    </button>`;
  }

  schemesEl.innerHTML = `
    <div class="dv-scheme-group"><span>第二轮 · 新方案</span><em>参考成熟产品重新设计 · 默认展示</em></div>
    ${newSchemes.map(schemeCard).join('')}
    <div class="dv-scheme-group is-old"><span>第一轮 · 初版参考</span><em>已落地后仍反馈不好看，保留对照</em></div>
    ${oldSchemes.map(schemeCard).join('')}`;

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
    const scheme = schemes.find((item) => item.key === schemeKey) || newSchemes[0] || schemes[0];
    frame.dataset.platform = platform;
    frame.innerHTML = window.CommentPrototype.render(scheme.key);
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
    if (pointsEl) {
      const points = scheme.points || [];
      pointsEl.innerHTML = `<span class="dv-points-label">${scheme.code} · ${scheme.name}</span>${points.map((point) => `<span>${point}</span>`).join('')}`;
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
