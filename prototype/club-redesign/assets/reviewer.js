/* ============================================================
   80CC · 足球社原型评审页控制
   ============================================================ */
(function () {
  'use strict';

  const PAGE_FILE = 'pages/football.html';

  const NATURAL = {
    desktop: { width: 1440, height: 900 },
    mobile: { width: 390, height: 844 },
  };

  const params = new URLSearchParams(location.search);
  const defaultPlatform = !params.get('platform') && window.innerWidth < 760 ? 'mobile' : 'desktop';
  const state = {
    platform: params.get('platform') === 'mobile' ? 'mobile' : params.get('platform') === 'desktop' ? 'desktop' : defaultPlatform,
    theme: params.get('theme') === 'dark' ? 'dark' : 'light',
    role: params.get('role') === 'manager' ? 'manager' : 'guest',
    fit: params.get('fit') !== '0',
  };

  const platformEl = document.getElementById('rv-platform');
  const themeEl = document.getElementById('rv-theme');
  const roleEl = document.getElementById('rv-role');
  const fitBtn = document.getElementById('rv-fit');
  const openLink = document.getElementById('rv-open');
  const noteEl = document.getElementById('rv-note');
  const metaEl = document.getElementById('rv-meta');
  const hintEl = document.getElementById('rv-hint');
  const wrapEl = document.getElementById('rv-wrap');
  const viewportEl = document.getElementById('rv-viewport');
  const canvasEl = document.getElementById('rv-canvas');
  const frameEl = document.getElementById('rv-frame');

  function pageUrl() {
    const query = new URLSearchParams();
    query.set('theme', state.theme);
    if (state.role === 'manager') query.set('role', 'manager');
    return `${PAGE_FILE}?${query.toString()}`;
  }

  function syncSegmented(el, attr, current) {
    el.querySelectorAll(`[data-${attr}]`).forEach((button) => {
      const active = button.dataset[attr] === current;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  function updateUrl() {
    const next = new URLSearchParams();
    next.set('platform', state.platform);
    next.set('theme', state.theme);
    if (state.role === 'manager') next.set('role', 'manager');
    if (!state.fit) next.set('fit', '0');
    history.replaceState(null, '', `${location.pathname}?${next.toString()}`);
  }

  function renderNote() {
    const roleText =
      state.role === 'manager'
        ? '当前是负责人视角：Hero 显示了「管理」入口；普通访客看不到。'
        : '当前是访客视角：显示「我要加入」「联系社团」；切到「负责人」会多出「管理」入口。';
    noteEl.innerHTML =
      '<strong>足球社主页</strong>' +
      `<span>${roleText} 页签、报名弹窗、联系社团、相册灯箱与留言都可操作。</span>` +
      '<span class="rv-note__tag">青苔 MOSS</span>' +
      '<span class="rv-note__tag">单色球场线稿</span>' +
      '<span class="rv-note__tag">票根式赛程</span>' +
      '<span class="rv-note__tag">下划线 Tabs</span>' +
      '<span class="rv-note__tag">待审留言</span>';
  }

  function layoutFrame() {
    const size = NATURAL[state.platform];
    const bezel = state.platform === 'mobile' ? 10 : 0;
    const naturalWidth = size.width + bezel * 2;
    const naturalHeight = size.height + bezel * 2;
    const available = Math.max(260, wrapEl.clientWidth - 4);
    const scale = state.fit ? Math.min(1, available / naturalWidth) : 1;

    canvasEl.dataset.platform = state.platform;
    canvasEl.style.width = `${naturalWidth}px`;
    canvasEl.style.height = `${naturalHeight}px`;
    canvasEl.style.transform = `scale(${scale})`;
    frameEl.style.width = `${size.width}px`;
    frameEl.style.height = `${size.height}px`;

    viewportEl.style.width = `${naturalWidth * scale}px`;
    viewportEl.style.height = `${naturalHeight * scale}px`;
    wrapEl.classList.toggle('rv-mobile-wrap', state.platform === 'mobile');
    hintEl.textContent =
      scale < 1
        ? `页内可滚动 · 当前等比缩放 ${scale.toFixed(2)}×（新窗口可看 1:1 实际像素）`
        : '页内可滚动 · 按真实视口像素 1:1 渲染';
    metaEl.innerHTML = `<strong>足球社主页</strong> · ${
      state.platform === 'desktop' ? '桌面端' : '手机'
    } ${size.width}×${size.height}`;
    fitBtn.classList.toggle('is-active', state.fit);
    fitBtn.setAttribute('aria-pressed', String(state.fit));
    fitBtn.textContent = state.fit ? '适应窗口' : '1:1 实际大小';
  }

  function renderFrame() {
    frameEl.src = pageUrl();
    openLink.href = pageUrl();
  }

  function render() {
    syncSegmented(platformEl, 'platform', state.platform);
    syncSegmented(themeEl, 'theme', state.theme);
    syncSegmented(roleEl, 'role', state.role);
    renderNote();
    renderFrame();
    updateUrl();
    requestAnimationFrame(layoutFrame);
  }

  platformEl.addEventListener('click', (event) => {
    const button = event.target.closest('[data-platform]');
    if (!button) return;
    state.platform = button.dataset.platform;
    render();
  });

  themeEl.addEventListener('click', (event) => {
    const button = event.target.closest('[data-theme]');
    if (!button) return;
    state.theme = button.dataset.theme;
    render();
  });

  roleEl.addEventListener('click', (event) => {
    const button = event.target.closest('[data-role]');
    if (!button) return;
    state.role = button.dataset.role;
    render();
  });

  fitBtn.addEventListener('click', () => {
    state.fit = !state.fit;
    layoutFrame();
    updateUrl();
  });

  window.addEventListener('resize', layoutFrame);
  render();
})();
