/* ============================================================
   80CC · 发布中心与二级发布页方案选择器
   5 个页面 × 2 个平台 = 10 个槽位独立选择、实时预览并导出选型
   ============================================================ */
(function () {
  'use strict';

  const { SCHEMES, render, showToast } = window.PublishPrototype;
  const STORAGE_KEY = '80cc-publish-picker-v1';

  const GROUPS = [
    { label: '发布中心', page: 'center', pageLabel: '发布中心', prefix: 'publish-center' },
    { label: '发布帖子', page: 'post', pageLabel: '发帖', prefix: 'publish-post' },
    { label: '出售 / 求购', page: 'product', pageLabel: '出售/求购', prefix: 'publish-product' },
    { label: '失物招领', page: 'lost', pageLabel: '失物招领', prefix: 'publish-lost' },
    { label: '申请评分对象', page: 'rating', pageLabel: '申请评分对象', prefix: 'publish-rating' },
  ];
  const PLATFORMS = [
    { platform: 'desktop', platformLabel: '桌面端', short: '桌' },
    { platform: 'mobile', platformLabel: '移动端', short: '移' },
  ];
  const SLOTS = [];
  GROUPS.forEach((group) => {
    PLATFORMS.forEach((item) => {
      SLOTS.push({
        id: `${group.page}-${item.platform}`,
        platform: item.platform,
        platformLabel: item.platformLabel,
        short: item.short,
        page: group.page,
        pageLabel: group.pageLabel,
        groupLabel: group.label,
        prefix: `${group.prefix}-${item.platform}`,
      });
    });
  });
  const DEFAULTS = Object.fromEntries(SLOTS.map((slot) => [slot.id, SCHEMES[0].key]));

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      const next = { ...DEFAULTS };
      SLOTS.forEach((slot) => {
        if (SCHEMES.some((scheme) => scheme.key === raw[slot.id])) {
          next[slot.id] = raw[slot.id];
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

  function schemeByKey(key) {
    return SCHEMES.find((scheme) => scheme.key === key) || SCHEMES[0];
  }

  function renderSlots() {
    slotsEl.innerHTML = GROUPS.map((group) => {
      const slots = SLOTS.filter((slot) => slot.page === group.page).map((slot) => {
        const scheme = schemeByKey(selection[slot.id]);
        const active = slot.id === currentSlot;
        return `<button type="button" class="pk-slot${active ? ' is-active' : ''}" data-slot="${slot.id}" aria-pressed="${active}">
          <span class="pk-slot-info">
            <span class="pk-slot-name">${slot.platformLabel}</span>
            <span class="pk-slot-picked">${scheme.code} · ${scheme.name}</span>
          </span>
          <span class="pk-slot-tag">${slot.short}</span>
        </button>`;
      }).join('');
      return `<div class="pk-slot-group">${group.label}</div>${slots}`;
    }).join('');
  }

  function renderOptions(slot) {
    const current = selection[slot.id];
    slotTitleEl.textContent = `${slot.pageLabel} · ${slot.platformLabel}`;
    slotSubEl.textContent = `选择「${slot.pageLabel}」在${slot.platformLabel}使用的方案（${slot.platform === 'desktop' ? '1180px' : '390px'} 画框预览）`;
    platformTagEl.textContent = slot.platform === 'desktop' ? '桌面端 1180' : '移动端 390';
    optionsEl.innerHTML = SCHEMES.map((scheme) => {
      const active = scheme.key === current;
      return `<button type="button" class="pk-option${active ? ' is-active' : ''}" data-scheme="${scheme.key}" aria-pressed="${active}">
        <span class="pk-option-top">
          <span class="pk-option-code">${scheme.code}</span>
          <span class="pk-option-name">${scheme.name}</span>
          ${active ? '<span class="pk-option-picked">当前已选</span>' : ''}
        </span>
        <span class="pk-option-ref">${scheme.ref}</span>
        <span class="pk-option-desc">${scheme.desc}</span>
      </button>`;
    }).join('');
  }

  function renderPreview(slot) {
    const scheme = schemeByKey(selection[slot.id]);
    frameEl.dataset.platform = slot.platform;
    frameEl.innerHTML = render(scheme.key, slot.page, slot.platform);
    previewLabelEl.textContent = `${slot.pageLabel} · ${slot.platformLabel} · ${scheme.code} ${scheme.name}`;
  }

  function renderOutput() {
    const lines = ['80CC 发布中心与二级发布页方案选型（桌面端 / 移动端分开）'];
    const codes = [];
    SLOTS.forEach((slot) => {
      const scheme = schemeByKey(selection[slot.id]);
      lines.push(`- ${slot.pageLabel} · ${slot.platformLabel}：${scheme.code} ${scheme.name}`);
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
    selection[currentSlot] = button.dataset.scheme;
    renderAll();
    const scheme = schemeByKey(selection[currentSlot]);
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
