/* ============================================================
   80CC · 我的页方案选择器
   资料区 / 内容区 × 桌面端 / 移动端 四个槽位独立选择、实时预览并导出选型
   ============================================================ */
(function () {
  'use strict';

  const { SCHEMES, render, bind, showToast } = window.MeContentPrototype;
  const PROFILE_SCHEMES = window.MeProfilePrototype.SCHEMES;
  const STORAGE_KEY = '80cc-me-content-picker-v1';
  const SLOTS = [
    { id: 'me-profile-desktop', kind: 'profile', platform: 'desktop', platformLabel: '桌面端', groupLabel: '资料区', prefix: 'me-profile-desktop', options: PROFILE_SCHEMES },
    { id: 'me-profile-mobile', kind: 'profile', platform: 'mobile', platformLabel: '移动端', groupLabel: '资料区', prefix: 'me-profile-mobile', options: PROFILE_SCHEMES },
    { id: 'me-content-desktop', kind: 'content', platform: 'desktop', platformLabel: '桌面端', groupLabel: '内容区', prefix: 'me-content-desktop', options: SCHEMES },
    { id: 'me-content-mobile', kind: 'content', platform: 'mobile', platformLabel: '移动端', groupLabel: '内容区', prefix: 'me-content-mobile', options: SCHEMES },
  ];
  const DEFAULTS = Object.fromEntries(SLOTS.map((slot) => [slot.id, slot.options[0].key]));

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      const next = { ...DEFAULTS };
      SLOTS.forEach((slot) => {
        if (slot.options.some((scheme) => scheme.key === raw[slot.id])) {
          next[slot.id] = raw[slot.id];
        }
      });
      return next;
    } catch (_) {
      return { ...DEFAULTS };
    }
  }

  const selection = load();
  let previewState = { tab: 'posts', ratingView: 'ratings', empty: false };

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(selection));
    } catch (_) {
      /* ignore */
    }
  }

  const querySlot = new URLSearchParams(location.search).get('slot');
  let currentSlot = SLOTS.some((slot) => slot.id === querySlot) ? querySlot : SLOTS[0].id;
  const slotsEl = document.getElementById('pk-slots');
  const optionsEl = document.getElementById('pk-options');
  const slotTitleEl = document.getElementById('pk-slot-title');
  const slotSubEl = document.getElementById('pk-slot-sub');
  const platformTagEl = document.getElementById('pk-platform-tag');
  const previewLabelEl = document.getElementById('pk-preview-label');
  const frameEl = document.getElementById('pk-frame');
  const outputEl = document.getElementById('pk-output');

  function schemeByKey(slot, key) {
    return slot.options.find((scheme) => scheme.key === key) || slot.options[0];
  }

  function slotFor(kind, platform) {
    return SLOTS.find((slot) => slot.kind === kind && slot.platform === platform) || SLOTS[0];
  }

  function renderSlots() {
    let html = '';
    let group = '';
    SLOTS.forEach((slot) => {
      if (slot.groupLabel !== group) {
        group = slot.groupLabel;
        html += `<div class="pk-slot-group">${slot.groupLabel}</div>`;
      }
      const scheme = schemeByKey(slot, selection[slot.id]);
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

  function renderOptions(slot) {
    const current = selection[slot.id];
    const isProfile = slot.kind === 'profile';
    slotTitleEl.textContent = `${slot.groupLabel} · ${slot.platformLabel}`;
    slotSubEl.textContent = isProfile
      ? slot.platform === 'desktop'
        ? '选择桌面端左侧资料卡方案（1180px 画框）'
        : '选择移动端顶部资料区域方案（390px 画框）'
      : slot.platform === 'desktop'
        ? '选择桌面端「我的内容」卡片方案（1180px 画框）'
        : '选择移动端「我的内容」卡片方案（390px 画框）';
    platformTagEl.textContent = slot.platform === 'desktop' ? '桌面端 1180' : '移动端 390';
    optionsEl.innerHTML = slot.options
      .map((scheme) => {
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
      })
      .join('');
  }

  function renderPreview(slot) {
    const profileSlot = slotFor('profile', slot.platform);
    const contentSlot = slotFor('content', slot.platform);
    const profileScheme = schemeByKey(profileSlot, selection[profileSlot.id]);
    const contentScheme = schemeByKey(contentSlot, selection[contentSlot.id]);
    frameEl.dataset.platform = slot.platform;
    frameEl.innerHTML = render(profileScheme.key, contentScheme.key, slot.platform, previewState);
    previewLabelEl.textContent = `我的页 · ${slot.platformLabel} · ${profileScheme.code} ${profileScheme.name} × ${contentScheme.code} ${contentScheme.name}`;
  }

  function renderOutput() {
    const platforms = [
      { platform: 'desktop', label: '桌面端' },
      { platform: 'mobile', label: '移动端' },
    ];
    const groups = [
      { kind: 'profile', label: '资料区' },
      { kind: 'content', label: '内容区' },
    ];
    const lines = ['80CC 我的页方案选型（桌面端 / 移动端分开）'];
    const codes = [];
    groups.forEach((group) => {
      lines.push(group.label);
      platforms.forEach((item) => {
        const slot = slotFor(group.kind, item.platform);
        const scheme = schemeByKey(slot, selection[slot.id]);
        lines.push(`- ${group.label} · ${item.label}：${scheme.code} ${scheme.name}`);
        codes.push(`${slot.prefix}=${scheme.key}`);
      });
    });
    lines.push('');
    lines.push(`选型码：${codes.join(', ')}`);
    outputEl.value = lines.join('\n');
  }

  function currentSlotObject() {
    return SLOTS.find((item) => item.id === currentSlot) || SLOTS[0];
  }

  function renderAll() {
    const slot = currentSlotObject();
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

  bind(
    frameEl,
    () => previewState,
    (next) => {
      previewState = next;
      renderPreview(currentSlotObject());
    },
  );

  slotsEl.addEventListener('click', (event) => {
    const button = event.target.closest('[data-slot]');
    if (!button) return;
    currentSlot = button.dataset.slot;
    renderAll();
  });

  optionsEl.addEventListener('click', (event) => {
    const button = event.target.closest('[data-scheme]');
    if (!button) return;
    const slot = currentSlotObject();
    selection[slot.id] = button.dataset.scheme;
    renderAll();
    const scheme = schemeByKey(slot, selection[slot.id]);
    showToast(`已选择：${scheme.code} ${scheme.name}`);
  });

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const action = button.dataset.action;
    if (action === 'reset') {
      Object.assign(selection, DEFAULTS);
      renderAll();
      showToast('已重置为默认方案');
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
