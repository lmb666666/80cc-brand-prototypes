(function () {
  'use strict';

  const PAGES = [
    {
      key: 'login',
      label: '前台登录',
      file: 'pages/login.html',
      note: '前台登录：统一分段式登录方式、44px 输入框、胶囊主按钮；保留左侧便签拼贴与双栏布局。',
      tags: ['分段 Tabs', '登录表单', '主 CTA 胶囊'],
    },
    {
      key: 'admin-login',
      label: '管理登录',
      file: 'pages/admin-login.html',
      note: '管理后台登录：与前台完全相同的分段 Tab、输入框、按钮规范；保留分栏品牌区与水印。',
      tags: ['管理登录', '同组件复用', '移动端单列'],
    },
    {
      key: 'wall',
      label: '发帖墙',
      file: 'pages/wall.html',
      note: '发帖墙：页面顶部排序从独立胶囊改为连续分段条；页面头部刷新按钮改为 11px 圆角控件，卡片与侧栏保持不变。',
      tags: ['页面分类 Tabs', '11px 圆角按钮', '卡片布局不变'],
    },
    {
      key: 'publish',
      label: '发布商品',
      file: 'pages/publish.html',
      note: '发布商品：纸页与双栏结构不变；表单统一 11px 边框输入/文本域/选择器，交易类型改用分段 Tab，图片删除与辅助按钮统一圆角。',
      tags: ['统一表单', '分段 Tabs', '开关/图片网格'],
    },
    {
      key: 'me',
      label: '我的',
      file: 'pages/me.html',
      note: '我的：内容标签使用下划线 Tabs，指示条精确等于文字宽度；资料卡、快捷服务、内容列表沿用现有排版。',
      tags: ['下划线 Tabs', '我的页', '移动/桌面双布局'],
    },
    {
      key: 'admin-queue',
      label: '审核队列',
      file: 'pages/admin-queue.html',
      note: '管理后台审核队列：筛选条、搜索框、下拉、状态徽标与操作按钮统一；队列两栏布局与信息密度保持原样。',
      tags: ['后台筛选', 'Select/Checkbox', '状态徽标'],
    },
    {
      key: 'components',
      label: '组件规范',
      file: 'pages/components.html',
      note: '组件规范总览：集中核对分段/下划线 Tabs、按钮、输入框、选择器、开关、徽标、弹层与圆角 token。',
      tags: ['组件矩阵', '状态核对', '深浅色一并看'],
    },
  ];

  const NATURAL = {
    desktop: { width: 1440, height: 900 },
    mobile: { width: 390, height: 844 },
  };

  const params = new URLSearchParams(location.search);
  const pageKeys = PAGES.map((item) => item.key);
  let state = {
    page: pageKeys.includes(params.get('page')) ? params.get('page') : 'wall',
    platform: params.get('platform') === 'mobile' ? 'mobile' : 'desktop',
    theme: params.get('theme') === 'dark' ? 'dark' : 'light',
    fit: params.get('fit') !== '0',
  };

  const pagesEl = document.getElementById('rv-pages');
  const platformEl = document.getElementById('rv-platform');
  const themeEl = document.getElementById('rv-theme');
  const fitBtn = document.getElementById('rv-fit');
  const openLink = document.getElementById('rv-open');
  const noteEl = document.getElementById('rv-note');
  const metaEl = document.getElementById('rv-meta');
  const hintEl = document.getElementById('rv-hint');
  const wrapEl = document.getElementById('rv-wrap');
  const viewportEl = document.getElementById('rv-viewport');
  const canvasEl = document.getElementById('rv-canvas');
  const frameEl = document.getElementById('rv-frame');

  function currentPage() {
    return PAGES.find((item) => item.key === state.page) || PAGES[0];
  }

  function pageUrl(withTheme = true) {
    const page = currentPage();
    return withTheme ? `${page.file}?theme=${state.theme}` : page.file;
  }

  function renderPageTabs() {
    pagesEl.innerHTML = PAGES.map((item) => `
      <button type="button" class="rv-tab${item.key === state.page ? ' is-active' : ''}" role="tab" aria-selected="${item.key === state.page}" data-page="${item.key}">${item.label}</button>
    `).join('');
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
    next.set('page', state.page);
    next.set('platform', state.platform);
    next.set('theme', state.theme);
    if (!state.fit) next.set('fit', '0');
    history.replaceState(null, '', `${location.pathname}?${next.toString()}`);
  }

  function renderNote() {
    const page = currentPage();
    noteEl.innerHTML = `<strong>${page.label}</strong><span>${page.note}</span>${page.tags.map((tag) => `<span class="rv-note__tag">${tag}</span>`).join('')}`;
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
    hintEl.textContent = scale < 1
      ? `页内可滚动 · 当前等比缩放 ${scale.toFixed(2)}×（新窗口可看 1:1 实际像素）`
      : '页内可滚动 · 按真实视口像素 1:1 渲染';
    metaEl.innerHTML = `<strong>${currentPage().label}</strong> · ${state.platform === 'desktop' ? '桌面端' : '手机'} ${size.width}×${size.height}`;
    fitBtn.classList.toggle('is-active', state.fit);
    fitBtn.setAttribute('aria-pressed', String(state.fit));
    fitBtn.textContent = state.fit ? '适应窗口' : '1:1 实际大小';
  }

  function renderFrame() {
    frameEl.src = pageUrl();
    openLink.href = pageUrl();
  }

  function render() {
    renderPageTabs();
    syncSegmented(platformEl, 'platform', state.platform);
    syncSegmented(themeEl, 'theme', state.theme);
    renderNote();
    renderFrame();
    updateUrl();
    requestAnimationFrame(layoutFrame);
  }

  pagesEl.addEventListener('click', (event) => {
    const button = event.target.closest('[data-page]');
    if (!button) return;
    state.page = button.dataset.page;
    render();
  });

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

  fitBtn.addEventListener('click', () => {
    state.fit = !state.fit;
    layoutFrame();
    updateUrl();
  });

  window.addEventListener('resize', layoutFrame);

  render();
})();
