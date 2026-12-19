/* ============================================================
   80CC · 内容打开页方案选择器
   8 个槽位（4 类 × 2 平台）独立选择、实时预览并导出选型
   ============================================================ */
(function () {
  'use strict';

  const { SCHEMES, render, showToast } = window.DetailPrototype;
  const STORAGE_KEY = '80cc-detail-picker-v1';

  const TYPE_LIST = [
    { key: 'post', label: '帖子详情', prefix: 'post-detail' },
    { key: 'product', label: '商品详情', prefix: 'product-detail' },
    { key: 'lost', label: '失物招领详情', prefix: 'lost-detail' },
    { key: 'rating', label: '评分对象详情', prefix: 'rating-detail' },
  ];

  const SLOTS = [];
  TYPE_LIST.forEach((type) => {
    ['desktop', 'mobile'].forEach((platform) => {
      SLOTS.push({
        id: `${type.key}-${platform}`,
        type: type.key,
        typeLabel: type.label,
        prefix: type.prefix,
        platform,
        platformLabel: platform === 'desktop' ? '桌面端' : '移动端',
      });
    });
  });

  const DEFAULTS = {};
  SLOTS.forEach((slot) => {
    const preferred = SCHEMES[slot.type].find((scheme) => !scheme.old) || SCHEMES[slot.type][0];
    DEFAULTS[slot.id] = preferred.key;
  });

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      const next = { ...DEFAULTS };
      SLOTS.forEach((slot) => {
        const value = raw[slot.id];
        if (SCHEMES[slot.type].some((scheme) => scheme.key === value)) {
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

  function schemeByKey(type, key) {
    return SCHEMES[type].find((scheme) => scheme.key === key)
      || SCHEMES[type].find((scheme) => !scheme.old)
      || SCHEMES[type][0];
  }

  function renderSlots() {
    let html = '';
    TYPE_LIST.forEach((type) => {
      html += `<div class="pk-slot-group">${type.label}</div>`;
      SLOTS.filter((slot) => slot.type === type.key).forEach((slot) => {
        const scheme = schemeByKey(slot.type, selection[slot.id]);
        const active = slot.id === currentSlot;
        html += `<button type="button" class="pk-slot${active ? ' is-active' : ''}" data-slot="${slot.id}" aria-pressed="${active}">
          <span class="pk-slot-info">
            <span class="pk-slot-name">${slot.platformLabel}</span>
            <span class="pk-slot-picked">${scheme.code} · ${scheme.name}</span>
          </span>
          <span class="pk-slot-tag">${slot.platform === 'desktop' ? '桌' : '移'}</span>
        </button>`;
      });
    });
    slotsEl.innerHTML = html;
  }

  function optionCard(scheme, current) {
    const active = scheme.key === current;
    return `<button type="button" class="pk-option${active ? ' is-active' : ''}${scheme.old ? ' is-old' : ''}" data-scheme="${scheme.key}" aria-pressed="${active}">
      <span class="pk-option-top">
        <span class="pk-option-code">${scheme.code}</span>
        <span class="pk-option-name">${scheme.name}</span>
        ${scheme.old ? '<span class="pk-option-old">初版</span>' : ''}
        ${active ? '<span class="pk-option-picked">当前已选</span>' : ''}
      </span>
      <span class="pk-option-ref">${scheme.ref}</span>
      <span class="pk-option-desc">${scheme.desc}</span>
      <span class="pk-option-points">${scheme.points.map((point) => `<span>${point}</span>`).join('')}</span>
    </button>`;
  }

  function renderOptions(slot) {
    const schemes = SCHEMES[slot.type];
    const current = selection[slot.id];
    const newSchemes = schemes.filter((scheme) => !scheme.old);
    const oldSchemes = schemes.filter((scheme) => scheme.old);
    slotTitleEl.textContent = `${slot.typeLabel} · ${slot.platformLabel}`;
    slotSubEl.textContent = slot.platform === 'desktop'
      ? '选择该类型在桌面端打开时使用的方案（1180px 画框预览）'
      : '选择该类型在移动端打开时使用的方案（390px 画框预览）';
    platformTagEl.textContent = slot.platform === 'desktop' ? '桌面端 1180' : '移动端 390';
    optionsEl.innerHTML = `
      <div class="pk-option-group"><span>第二轮 · 新方案</span><em>参考成熟产品重新设计</em></div>
      ${newSchemes.map((scheme) => optionCard(scheme, current)).join('')}
      <div class="pk-option-group is-old"><span>第一轮 · 初版参考</span><em>已反馈不好看，保留对照</em></div>
      ${oldSchemes.map((scheme) => optionCard(scheme, current)).join('')}`;
  }

  function renderPreview(slot) {
    const scheme = schemeByKey(slot.type, selection[slot.id]);
    frameEl.dataset.platform = slot.platform;
    frameEl.innerHTML = render(slot.type, scheme.key);
    previewLabelEl.textContent = `${slot.typeLabel} · ${slot.platformLabel} · ${scheme.code} ${scheme.name}`;
  }

  function renderOutput() {
    const lines = ['80CC 内容打开页方案选型（桌面端 / 移动端分开）'];
    const codes = [];
    TYPE_LIST.forEach((type) => {
      ['desktop', 'mobile'].forEach((platform) => {
        const slot = SLOTS.find((item) => item.id === `${type.key}-${platform}`);
        const scheme = schemeByKey(type.key, selection[slot.id]);
        lines.push(`- ${type.label} · ${platform === 'desktop' ? '桌面端' : '移动端'}：${scheme.code} ${scheme.name}`);
        codes.push(`${slot.prefix}-${platform}=${scheme.key}`);
      });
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
    showToast(`已选择：${schemeByKey(slot.type, selection[slot.id]).code} ${schemeByKey(slot.type, selection[slot.id]).name}`);
  });

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const action = button.dataset.action;
    if (action === 'reset') {
      Object.assign(selection, DEFAULTS);
      renderAll();
      showToast('已重置为全部 A 方案');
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
