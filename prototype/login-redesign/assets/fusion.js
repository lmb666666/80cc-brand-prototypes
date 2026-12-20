/* ============================================================
   80CC · 登录 / 注册融合方案 E 预览
   桌面 / 手机切换与交互绑定
   ============================================================ */
(function () {
  'use strict';

  const proto = window.LoginPrototype;
  const params = new URLSearchParams(location.search);
  const frame = document.getElementById('lg-frame');
  const hintEl = document.getElementById('lg-platform-hint');
  const PLATFORM_KEY = '80cc-login-fusion-platform';

  let platform = params.get('platform');
  if (platform !== 'desktop' && platform !== 'mobile') {
    try {
      platform = localStorage.getItem(PLATFORM_KEY) === 'mobile' ? 'mobile' : 'desktop';
    } catch (_) {
      platform = 'desktop';
    }
  }

  function render() {
    frame.dataset.platform = platform;
    frame.innerHTML = proto.render('e', platform);
    proto.bind(frame.querySelector('[data-login-root]'));
    document.querySelectorAll('[data-platform-opt]').forEach((button) => {
      const active = button.dataset.platformOpt === platform;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (hintEl) {
      hintEl.textContent = platform === 'desktop' ? '桌面端 · 1180px 画框' : '移动端 · 390px 画框';
    }
    const next = new URLSearchParams(location.search);
    next.set('platform', platform);
    next.delete('theme');
    try {
      history.replaceState(null, '', `${location.pathname}?${next.toString()}`);
    } catch (_) {
      /* ignore */
    }
  }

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
