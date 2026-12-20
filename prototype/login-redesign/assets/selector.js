/* ============================================================
   80CC · 登录 / 注册方案选择器
   2 个槽位（桌面端 / 移动端）独立选择、实时预览并导出选型
   ============================================================ */
(function () {
  'use strict';

  const proto = window.LoginPrototype;
  const SCHEMES = proto.SCHEMES;
  const STORAGE_KEY = '80cc-login-picker-v1';

  const SLOTS = [
    { id: 'login-desktop', platform: 'desktop', platformLabel: '桌面端', prefix: 'login-desktop' },
    { id: 'login-mobile', platform: 'mobile', platformLabel: '移动端', prefix: 'login-mobile' },
  ];

  const DEFAULTS = { 'login-desktop': 'e', 'login-mobile': 'e' };

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      const next = { ...DEFAULTS };
      SLOTS.forEach((slot) => {
        const value = raw[slot.id];
        if (SCHEMES.some((scheme) => scheme.key === value)) {
          next[slot.id] = value;
        }
      });
      return next;
    } catch (_) {
      return { ...DEFAULTS };
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(selection));
    } catch (_) {
      /* ignore */
    }
  }

  function showToast(message) {
    const toast = document.getElementById('lg-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove('is-visible'), 1800);
  }

  const querySlot = new URLSearchParams(location.search).get('slot');
  let currentSlot = SLOTS.some((slot) => slot.id === querySlot) ? querySlot : SLOTS[0].id;
  const selection = load();

  const slotsEl = document.getElementById('pk-slots');
  const optionsEl = document.getElementById('pk-options');
  const slotTitleEl = document.getElementById('pk-slot-title');
  const slotSubEl = document.getElementById('pk-slot-sub');
  const platformTagEl = document.getElementById('pk-platform-tag');
  const previewLabelEl = document.getElementById('pk-preview-label');
  const frameEl = document.getElementById('pk-frame');
  const outputEl = document.getElementById('pk-output');

  function schemeByKey(key) {
    return SCHEMES.find((scheme) => scheme.key === key) || SCHEMES[0];
  }

  function renderSlots() {
    let html = '<div class="pk-slot-group">登录 / 注册页</div>';
    SLOTS.forEach((slot) => {
      const scheme = schemeByKey(selection[slot.id]);
      const active = slot.id === currentSlot;
      html += `<button type="button" class="pk-slot${active ? ' is-active' : ''}" data-slot="${slot.id}" aria-pressed="${active}">
        <span class="pk-slot-info">
          <span class="pk-slot-name">${slot.platformLabel}</span>
          <span class="pk-slot-picked">${scheme.code} · ${scheme.name}</span>
        </span>
        <span class="pk-slot-tag">${slot.platform === 'desktop' ? '桌' : '移'}</span>
      </button>`;
    });
    slotsEl.innerHTML = html;
  }

  function optionCard(scheme, current) {
    const active = scheme.key === current;
    return `<button type="button" class="pk-option${active ? ' is-active' : ''}" data-scheme="${scheme.key}" aria-pressed="${active}">
      <span class="pk-option-top">
        <span class="pk-option-code">${scheme.code}</span>
        <span class="pk-option-name">${scheme.name}</span>
        ${active ? '<span class="pk-option-picked">当前已选</span>' : ''}
      </span>
      <span class="pk-option-ref">${scheme.ref}</span>
      <span class="pk-option-desc">${scheme.desc}</span>
      <span class="pk-option-points">${scheme.points.map((point) => `<span>${point}</span>`).join('')}</span>
    </button>`;
  }

  function renderOptions(slot) {
    const current = selection[slot.id];
    slotTitleEl.textContent = `登录 / 注册页 · ${slot.platformLabel}`;
    slotSubEl.textContent = slot.platform === 'desktop'
      ? '选择桌面端使用的方案（1180px 画框预览）'
      : '选择移动端使用的方案（390px 画框预览）';
    platformTagEl.textContent = slot.platform === 'desktop' ? '桌面端 1180' : '移动端 390';
    optionsEl.innerHTML = `<div class="pk-option-group"><span>${SCHEMES.length} 套方案 · E 为 B×D×现版融合</span><em>点击选择当前槽位方案</em></div>
      ${SCHEMES.map((scheme) => optionCard(scheme, current)).join('')}`;
  }

  function renderPreview(slot) {
    const scheme = schemeByKey(selection[slot.id]);
    frameEl.dataset.platform = slot.platform;
    frameEl.innerHTML = proto.render(scheme.key, slot.platform);
    proto.bind(frameEl.querySelector('[data-login-root]'));
    previewLabelEl.textContent = `登录 / 注册页 · ${slot.platformLabel} · ${scheme.code} ${scheme.name}`;
  }

  function renderOutput() {
    const lines = ['80CC 登录 / 注册页方案选型（桌面端 / 移动端分开）'];
    const codes = [];
    SLOTS.forEach((slot) => {
      const scheme = schemeByKey(selection[slot.id]);
      lines.push(`- 登录 / 注册页 · ${slot.platformLabel}：${scheme.code} ${scheme.name}`);
      codes.push(`${slot.prefix}=${scheme.key}`);
    });
    lines.push('');
    lines.push(`选型码：${codes.join(', ')}`);
    outputEl.value = lines.join('\n');
  }

  function renderAll() {
    const slot = SLOTS.find((item) => item.id === currentSlot) || SLOTS[0];
    renderSlots();
    renderOptions(slot);
    renderPreview(slot);
    renderOutput();
    save();
    try {
      history.replaceState(null, '', `${location.pathname}?slot=${slot.id}`);
    } catch (_) {
      /* ignore */
    }
  }

  slotsEl.addEventListener('click', (event) => {
    const button = event.target.closest('[data-slot]');
    if (!button) return;
    currentSlot = button.dataset.slot;
    renderAll();
  });

  optionsEl.addEventListener('click', (event) => {
    const button = event.target.closest('[data-scheme]');
    if (!button) return;
    const slot = SLOTS.find((item) => item.id === currentSlot);
    selection[slot.id] = button.dataset.scheme;
    renderAll();
    const scheme = schemeByKey(selection[slot.id]);
    showToast(`已选择：${scheme.code} ${scheme.name}`);
  });

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const action = button.dataset.action;
    if (action === 'reset') {
      Object.assign(selection, DEFAULTS);
      renderAll();
      showToast('已重置为默认（全部 E）');
    } else if (action === 'copy') {
      const text = outputEl.value;
      const done = () => showToast('已复制方案选型');
      const fallback = () => {
        outputEl.focus();
        outputEl.select();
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
    }
  });

  renderAll();
})();
