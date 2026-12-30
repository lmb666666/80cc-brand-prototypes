/* ============================================================
   80CC · 足球社专属页 · 方案浏览页
   ============================================================ */
(function () {
  'use strict';

  const { SCHEMES } = window.CLUB_PROTO;
  const PAGE_FILE = 'pages/football.html';
  const NATURAL = {
    desktop: { width: 1440, height: 900 },
    mobile: { width: 390, height: 844 },
  };

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[ch]));
  }

  const params = new URLSearchParams(location.search);
  const keys = new Set(SCHEMES.map((scheme) => scheme.key));
  const defaultPlatform = !params.get('platform') && window.innerWidth < 760 ? 'mobile' : 'desktop';

  const state = {
    scheme: keys.has(params.get('scheme')) ? params.get('scheme') : 'c',
    platform: params.get('platform') === 'mobile' ? 'mobile' : params.get('platform') === 'desktop' ? 'desktop' : defaultPlatform,
    theme: params.get('theme') === 'dark' ? 'dark' : 'light',
    role: params.get('role') === 'manager' ? 'manager' : 'guest',
    fit: params.get('fit') !== '0',
  };

  const schemesEl = document.getElementById('rv-schemes');
  const gridEl = document.getElementById('scheme-grid');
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

  function currentScheme() {
    return SCHEMES.find((scheme) => scheme.key === state.scheme) || SCHEMES[0];
  }

  function pageUrl() {
    const query = new URLSearchParams();
    query.set('scheme', state.scheme);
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
    next.set('scheme', state.scheme);
    next.set('platform', state.platform);
    next.set('theme', state.theme);
    if (state.role === 'manager') next.set('role', 'manager');
    if (!state.fit) next.set('fit', '0');
    history.replaceState(null, '', `${location.pathname}?${next.toString()}`);
  }

  function renderSchemeTabs() {
    schemesEl.innerHTML = SCHEMES.map((scheme) => {
      const active = scheme.key === state.scheme;
      return (
        '<button type="button" class="rv-tab' + (active ? ' is-active' : '') + '" role="tab" aria-selected="' + active + '" data-scheme="' + scheme.key + '">' +
        scheme.code + ' · ' + esc(scheme.name) +
        '</button>'
      );
    }).join('');
  }

  function renderSchemeGrid() {
    gridEl.innerHTML = SCHEMES.map((scheme) => {
      const active = scheme.key === state.scheme;
      return (
        '<button type="button" class="scheme-card' + (active ? ' is-active' : '') + (scheme.statusKey === 'old' ? ' status-old' : '') + '" data-scheme="' + scheme.key + '" aria-pressed="' + active + '">' +
        '<span class="scheme-card__top"><span class="scheme-code">' + scheme.code + '</span><span class="scheme-card__name">' + esc(scheme.name) + '</span><span class="scheme-status is-' + scheme.statusKey + '">' + esc(scheme.status) + '</span></span>' +
        '<span class="scheme-card__ref">' + esc(scheme.ref) + '</span>' +
        '<span class="scheme-card__desc">' + esc(scheme.desc) + '</span>' +
        '<span class="scheme-card__points">' + scheme.points.map((point) => '<span>' + esc(point) + '</span>').join('') + '</span>' +
        '</button>'
      );
    }).join('');
  }

  function renderNote() {
    const scheme = currentScheme();
    noteEl.innerHTML =
      '<strong>' + scheme.code + ' · ' + esc(scheme.name) + '</strong>' +
      '<span class="rv-note__desc">' + esc(scheme.desc) + '</span>' +
      scheme.points.map((point) => '<span class="rv-note__tag">' + esc(point) + '</span>').join('');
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
    metaEl.innerHTML =
      '<strong>' + esc(currentScheme().code + ' ' + currentScheme().name) + '</strong> · ' +
      (state.platform === 'desktop' ? '桌面端' : '手机') + ` ${size.width}×${size.height}`;
    fitBtn.classList.toggle('is-active', state.fit);
    fitBtn.setAttribute('aria-pressed', String(state.fit));
    fitBtn.textContent = state.fit ? '适应窗口' : '1:1 实际大小';
  }

  function renderFrame() {
    frameEl.src = pageUrl();
    openLink.href = pageUrl();
  }

  function render() {
    renderSchemeTabs();
    renderSchemeGrid();
    syncSegmented(platformEl, 'platform', state.platform);
    syncSegmented(themeEl, 'theme', state.theme);
    syncSegmented(roleEl, 'role', state.role);
    renderNote();
    renderFrame();
    updateUrl();
    requestAnimationFrame(layoutFrame);
  }

  function handleSchemeClick(event) {
    const button = event.target.closest('[data-scheme]');
    if (!button) return;
    state.scheme = button.dataset.scheme;
    render();
  }

  schemesEl.addEventListener('click', handleSchemeClick);
  gridEl.addEventListener('click', handleSchemeClick);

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
