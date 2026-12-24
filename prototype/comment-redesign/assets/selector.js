/* ============================================================
   80CC · 评论区方案选择器（第二轮）
   2 个槽位（桌面端 / 移动端）独立选择、实时预览并导出选型
   收录第二轮 E–H 与初版 A–D，共 8 套
   ============================================================ */
(function () {
  'use strict';

  const { SCHEMES, render, showToast } = window.CommentPrototype;
  const STORAGE_KEY = '80cc-comment-picker-v2';
  const NEW_SCHEMES = SCHEMES.filter((scheme) => !scheme.old);
  const OLD_SCHEMES = SCHEMES.filter((scheme) => scheme.old);
  const DEFAULT_KEY = (NEW_SCHEMES[0] || SCHEMES[0]).key;
  const SLOTS = [
    { id: 'comment-desktop', platform: 'desktop', platformLabel: '桌面端', prefix: 'comment-desktop' },
    { id: 'comment-mobile', platform: 'mobile', platformLabel: '移动端', prefix: 'comment-mobile' },
  ];
  const DEFAULTS = Object.fromEntries(SLOTS.map((slot) => [slot.id, DEFAULT_KEY]));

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
    return SCHEMES.find((scheme) => scheme.key === key) || NEW_SCHEMES[0] || SCHEMES[0];
  }

  function renderSlots() {
    slotsEl.innerHTML = `<div class="pk-slot-group">评论区</div>` + SLOTS.map((slot) => {
      const scheme = schemeByKey(selection[slot.id]);
      const active = slot.id === currentSlot;
      return `<button type="button" class="pk-slot${active ? ' is-active' : ''}" data-slot="${slot.id}" aria-pressed="${active}">
        <span class="pk-slot-info">
          <span class="pk-slot-name">${slot.platformLabel}</span>
          <span class="pk-slot-picked">${scheme.code} · ${scheme.name}</span>
        </span>
        <span class="pk-slot-tag">${slot.platform === 'desktop' ? '桌' : '移'}</span>
      </button>`;
    }).join('');
  }

  function optionCard(scheme, current) {
    const active = scheme.key === current;
    const points = (scheme.points || [])
      .map((point) => `<span>${point}</span>`)
      .join('');
    return `<button type="button" class="pk-option${active ? ' is-active' : ''}${scheme.old ? ' is-old' : ''}" data-scheme="${scheme.key}" aria-pressed="${active}">
      <span class="pk-option-top">
        <span class="pk-option-code">${scheme.code}</span>
        <span class="pk-option-name">${scheme.name}</span>
        ${scheme.old ? '<span class="pk-option-old">初版</span>' : ''}
        ${active ? '<span class="pk-option-picked">当前已选</span>' : ''}
      </span>
      <span class="pk-option-ref">${scheme.ref}</span>
      <span class="pk-option-desc">${scheme.desc}</span>
      ${points ? `<span class="pk-option-points">${points}</span>` : ''}
    </button>`;
  }

  function renderOptions(slot) {
    const current = selection[slot.id];
    slotTitleEl.textContent = `评论区 · ${slot.platformLabel}`;
    slotSubEl.textContent = slot.platform === 'desktop'
      ? '选择帖子详情在桌面端使用的评论区方案（1180px 画框预览）'
      : '选择帖子详情在移动端使用的评论区方案（390px 画框预览）';
    platformTagEl.textContent = slot.platform === 'desktop' ? '桌面端 1180' : '移动端 390';
    optionsEl.innerHTML = `
      <div class="pk-option-group"><span>第二轮 · 新方案</span><em>参考成熟产品重新设计</em></div>
      ${NEW_SCHEMES.map((scheme) => optionCard(scheme, current)).join('')}
      <div class="pk-option-group is-old"><span>第一轮 · 初版参考</span><em>已落地后仍反馈不好看，保留对照</em></div>
      ${OLD_SCHEMES.map((scheme) => optionCard(scheme, current)).join('')}`;
  }

  function renderPreview(slot) {
    const scheme = schemeByKey(selection[slot.id]);
    frameEl.dataset.platform = slot.platform;
    frameEl.innerHTML = render(scheme.key);
    previewLabelEl.textContent = `评论区 · ${slot.platformLabel} · ${scheme.code} ${scheme.name}`;
  }

  function renderOutput() {
    const lines = ['80CC 帖子详情评论区方案选型（第二轮，桌面端 / 移动端分开）'];
    const codes = [];
    SLOTS.forEach((slot) => {
      const scheme = schemeByKey(selection[slot.id]);
      lines.push(`- 评论区 · ${slot.platformLabel}：${scheme.code} ${scheme.name}`);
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
