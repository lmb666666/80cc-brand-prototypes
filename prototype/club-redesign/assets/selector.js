/* ============================================================
   80CC · 足球社专属页 · 方案选择器
   桌面端 / 移动端分别选择、实时预览、导出选型文本
   ============================================================ */
(function () {
  'use strict';

  const { SCHEMES } = window.CLUB_PROTO;
  const STORAGE_KEY = '80cc-club-scheme-picker-v1';
  const DEFAULTS = { desktop: 'c', mobile: 'c' };
  const PAGE_FILE = 'pages/football.html';

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[ch]));
  }

  function schemeByKey(key) {
    return SCHEMES.find((scheme) => scheme.key === key) || SCHEMES[0];
  }

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        desktop: SCHEMES.some((scheme) => scheme.key === raw.desktop) ? raw.desktop : DEFAULTS.desktop,
        mobile: SCHEMES.some((scheme) => scheme.key === raw.mobile) ? raw.mobile : DEFAULTS.mobile,
      };
    } catch (_) {
      return { ...DEFAULTS };
    }
  }

  const selection = load();

  const els = {
    desktopOptions: document.getElementById('sel-desktop-options'),
    mobileOptions: document.getElementById('sel-mobile-options'),
    desktopSummary: document.getElementById('sel-desktop-summary'),
    mobileSummary: document.getElementById('sel-mobile-summary'),
    desktopFrame: document.getElementById('sel-desktop-frame'),
    mobileFrame: document.getElementById('sel-mobile-frame'),
    desktopOpen: document.getElementById('sel-desktop-open'),
    mobileOpen: document.getElementById('sel-mobile-open'),
    desktopLabel: document.getElementById('sel-desktop-preview-label'),
    mobileLabel: document.getElementById('sel-mobile-preview-label'),
    desktopStage: document.getElementById('sel-desktop-stage'),
    mobileStage: document.getElementById('sel-mobile-stage'),
    desktopCanvas: document.getElementById('sel-desktop-canvas'),
    mobileCanvas: document.getElementById('sel-mobile-canvas'),
    output: document.getElementById('sel-output'),
    toast: document.getElementById('sel-toast'),
  };

  let toastTimer = null;

  function toast(message) {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove('is-visible'), 1800);
  }

  function pageUrl(platform) {
    const query = new URLSearchParams();
    query.set('scheme', selection[platform]);
    return `${PAGE_FILE}?${query.toString()}`;
  }

  function optionMarkup(platform, scheme) {
    const active = selection[platform] === scheme.key;
    return (
      '<button type="button" class="sel-option' + (active ? ' is-active' : '') + (scheme.statusKey === 'old' ? ' is-old' : '') + '" role="radio" aria-checked="' + active + '" data-platform="' + platform + '" data-scheme="' + scheme.key + '">' +
      '<span class="sel-option__code">' + scheme.code + '</span>' +
      '<span class="sel-option__body"><span class="sel-option__title">' + esc(scheme.name) + '<span class="sel-option__status">' + esc(scheme.status) + '</span></span>' +
      '<span class="sel-option__desc">' + esc(scheme.ref) + ' · ' + esc(scheme.desc) + '</span></span>' +
      '<span class="sel-option__check" aria-hidden="true"></span>' +
      '</button>'
    );
  }

  function renderOptions() {
    els.desktopOptions.innerHTML = SCHEMES.map((scheme) => optionMarkup('desktop', scheme)).join('');
    els.mobileOptions.innerHTML = SCHEMES.map((scheme) => optionMarkup('mobile', scheme)).join('');
    const desktop = schemeByKey(selection.desktop);
    const mobile = schemeByKey(selection.mobile);
    els.desktopSummary.textContent = `当前：${desktop.code} · ${desktop.name}`;
    els.mobileSummary.textContent = `当前：${mobile.code} · ${mobile.name}`;
  }

  function updatePreviews() {
    const desktop = schemeByKey(selection.desktop);
    const mobile = schemeByKey(selection.mobile);
    const desktopUrl = pageUrl('desktop');
    const mobileUrl = pageUrl('mobile');
    if (els.desktopFrame.getAttribute('src') !== desktopUrl) els.desktopFrame.src = desktopUrl;
    if (els.mobileFrame.getAttribute('src') !== mobileUrl) els.mobileFrame.src = mobileUrl;
    els.desktopOpen.href = desktopUrl;
    els.mobileOpen.href = mobileUrl;
    els.desktopLabel.textContent = `${desktop.code} ${desktop.name}`;
    els.mobileLabel.textContent = `${mobile.code} ${mobile.name}`;
  }

  function renderOutput() {
    const desktop = schemeByKey(selection.desktop);
    const mobile = schemeByKey(selection.mobile);
    els.output.value = [
      '80CC 足球社社团页方案选型（桌面端 / 移动端分开）',
      `- 桌面端：${desktop.code} ${desktop.name}`,
      `- 移动端：${mobile.code} ${mobile.name}`,
      '',
      `选型码：club-desktop=${desktop.key}, club-mobile=${mobile.key}`,
    ].join('\n');
  }

  function layoutPreviews() {
    const desktopWidth = Math.max(260, els.desktopStage.clientWidth - 2);
    const desktopScale = Math.min(1, desktopWidth / 1440);
    els.desktopCanvas.style.transform = `scale(${desktopScale})`;
    els.desktopCanvas.style.width = '1440px';
    els.desktopCanvas.style.height = '900px';
    els.desktopStage.style.height = `${Math.ceil(900 * desktopScale)}px`;

    const mobileWidth = Math.max(220, els.mobileStage.clientWidth - 28);
    const mobileHeightLimit = 700;
    const mobileScale = Math.min(1, mobileWidth / 410, mobileHeightLimit / 864);
    els.mobileCanvas.style.transform = `scale(${mobileScale})`;
    els.mobileCanvas.style.width = '410px';
    els.mobileCanvas.style.height = '864px';
    els.mobileCanvas.style.marginBottom = `${Math.round(864 * (mobileScale - 1))}px`;
    els.mobileCanvas.style.marginRight = `${Math.round(410 * (mobileScale - 1))}px`;
  }

  function render() {
    renderOptions();
    updatePreviews();
    renderOutput();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(selection));
    } catch (_) {
      /* ignore */
    }
    requestAnimationFrame(layoutPreviews);
  }

  function handleOptionClick(event) {
    const button = event.target.closest('[data-platform][data-scheme]');
    if (!button) return;
    const platform = button.dataset.platform;
    const scheme = button.dataset.scheme;
    if (!platform || !scheme) return;
    selection[platform] = scheme;
    render();
    const picked = schemeByKey(scheme);
    toast(`已选择${platform === 'desktop' ? '桌面端' : '移动端'}：${picked.code} ${picked.name}`);
  }

  els.desktopOptions.addEventListener('click', handleOptionClick);
  els.mobileOptions.addEventListener('click', handleOptionClick);

  document.getElementById('sel-reset').addEventListener('click', () => {
    selection.desktop = DEFAULTS.desktop;
    selection.mobile = DEFAULTS.mobile;
    render();
    toast('已重置为默认方案');
  });

  document.getElementById('sel-copy').addEventListener('click', () => {
    const text = els.output.value;
    const done = () => toast('已复制方案选型');
    const fallback = () => {
      els.output.focus();
      els.output.select();
      try {
        document.execCommand('copy');
      } catch (_) {
        /* ignore */
      }
      done();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else {
      fallback();
    }
  });

  window.addEventListener('resize', layoutPreviews);
  render();
})();
