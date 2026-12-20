/* 方案选择器：切换方案 / 卡片类型 / 聊天场景，实时缩放预览并生成可复制记录。 */
(function () {
  'use strict';

  const STORAGE_KEY = '80cc-wechat-card-selection-v1';
  const SCHEMES = window.WCCards.SCHEMES;
  const TYPES = window.WCCards.TYPES;
  const MODES = [
    { key: 'phone', label: '手机聊天' },
    { key: 'desktop', label: '桌面聊天' },
    { key: 'original', label: '1440 原图' },
  ];
  const schemeByKey = Object.fromEntries(SCHEMES.map((item) => [item.key, item]));
  const typeByKey = Object.fromEntries(TYPES.map((item) => [item.key, item]));

  const els = {
    schemeOptions: document.getElementById('scheme-options'),
    typeOptions: document.getElementById('type-options'),
    contextOptions: document.getElementById('context-options'),
    selectedTitle: document.getElementById('selected-title'),
    selectedDesc: document.getElementById('selected-desc'),
    stage: document.getElementById('stage'),
    standalone: document.getElementById('open-standalone'),
    summary: document.getElementById('summary-output'),
    copyButton: document.getElementById('copy-button'),
    toast: document.getElementById('toast'),
  };

  const params = new URLSearchParams(window.location.search);
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {};
  } catch {
    saved = {};
  }

  const state = {
    scheme: schemeByKey[params.get('scheme')] ? params.get('scheme') : schemeByKey[saved.scheme] ? saved.scheme : 'a',
    type: typeByKey[params.get('type')] ? params.get('type') : typeByKey[saved.type] ? saved.type : 'post',
    mode: MODES.some((item) => item.key === params.get('mode'))
      ? params.get('mode')
      : MODES.some((item) => item.key === saved.mode)
        ? saved.mode
        : 'phone',
  };

  let toastTimer = 0;
  function showToast(message) {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove('is-visible'), 1600);
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* 忽略隐私模式下的存储失败 */
    }
    const next = new URLSearchParams();
    next.set('scheme', state.scheme);
    next.set('type', state.type);
    if (state.mode !== 'phone') next.set('mode', state.mode);
    window.history.replaceState(null, '', `${window.location.pathname}?${next.toString()}`);
  }

  function renderSchemeOptions() {
    els.schemeOptions.innerHTML = SCHEMES.map((scheme) => `<button type="button" class="pk-option${scheme.key === state.scheme ? ' is-active' : ''}" data-scheme="${scheme.key}" aria-pressed="${scheme.key === state.scheme}">
      <span class="pk-option-code">${scheme.code}</span>
      <span class="pk-option-body">
        <span class="pk-option-name">${scheme.name}</span>
        <span class="pk-option-tag">${scheme.tag}</span>
        <span class="pk-option-desc">${scheme.desc}</span>
      </span>
    </button>`).join('');
    els.schemeOptions.querySelectorAll('.pk-option').forEach((button) => {
      button.addEventListener('click', () => {
        state.scheme = button.dataset.scheme;
        update();
      });
    });
  }

  function renderTypeOptions() {
    els.typeOptions.innerHTML = TYPES.map((type) => `<button type="button" class="pk-type${type.key === state.type ? ' is-active' : ''}" data-type="${type.key}" aria-pressed="${type.key === state.type}">${type.label}</button>`).join('');
    els.typeOptions.querySelectorAll('.pk-type').forEach((button) => {
      button.addEventListener('click', () => {
        state.type = button.dataset.type;
        update();
      });
    });
  }

  function renderContextOptions() {
    els.contextOptions.innerHTML = MODES.map((mode) => `<button type="button" class="${mode.key === state.mode ? 'is-active' : ''}" data-mode="${mode.key}" aria-pressed="${mode.key === state.mode}">${mode.label}</button>`).join('');
    els.contextOptions.querySelectorAll('button').forEach((button) => {
      button.addEventListener('click', () => {
        state.mode = button.dataset.mode;
        update();
      });
    });
  }

  function renderToolbar() {
    const scheme = schemeByKey[state.scheme];
    const type = typeByKey[state.type];
    els.selectedTitle.textContent = `${scheme.code} · ${scheme.name}`;
    els.selectedDesc.textContent = `${scheme.desc} 当前类型：${type.label}。`;
    els.standalone.href = `card.html?scheme=${state.scheme}&type=${state.type}`;
    els.standalone.textContent = `打开 1440 原图 ↗`;
  }

  function renderSummary() {
    const scheme = schemeByKey[state.scheme];
    const type = typeByKey[state.type];
    const mode = MODES.find((item) => item.key === state.mode);
    const lines = [
      '80CC 微信 Bot 图片卡片 · 选型记录',
      `方案：${scheme.code} · ${scheme.name}（${scheme.tag}）`,
      `特征：${scheme.traits.join(' / ')}`,
      `当前预览：${type.label} · ${mode.label}`,
      '边界：输出为固定 1440px 浅色 JPEG，手机与桌面共用同一方案；帖子 / 商品 / 失物不显示品牌标识，评分榜 / 评分动态 / 菜单保留 80CC 品牌。',
    ];
    els.summary.value = lines.join('\n');
    els.summary.style.height = 'auto';
    els.summary.style.height = `${els.summary.scrollHeight + 2}px`;
  }

  function chatMarkup(mode) {
    return `<div class="chat-topbar">
      <span class="chat-back" aria-hidden="true">‹</span>
      <span class="chat-title">80CC 校园圈</span>
      <span class="chat-more" aria-hidden="true">···</span>
    </div>
    <div class="chat-body">
      <div class="chat-time">今天 10:24</div>
      <div class="chat-row is-me"><div class="chat-bubble-text">今天</div></div>
      <div class="chat-row is-bot">
        <div class="chat-avatar">${window.WCCards.brandMark()}</div>
        <div class="chat-bubble-image"><div class="chat-image-mount"></div></div>
      </div>
    </div>`;
  }

  function renderPreview() {
    const stage = els.stage;
    if (!stage) return;
    stage.className = 'pk-stage';
    stage.innerHTML = '';

    if (state.mode === 'original') {
      stage.classList.add('is-original');
      const note = document.createElement('p');
      note.className = 'pk-stage-note';
      note.textContent = '1440px 原图 · 可左右滚动查看完整细节';
      const mount = document.createElement('div');
      mount.className = 'pk-original-mount';
      stage.append(note, mount);
      window.WCCardView.mount(mount, state.scheme, state.type, 1440);
      return;
    }

    const style = getComputedStyle(stage);
    const innerWidth = Math.max(
      240,
      stage.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight),
    );
    const frameWidth =
      state.mode === 'phone' ? Math.min(390, innerWidth) : Math.min(820, innerWidth);
    const imageWidth =
      state.mode === 'phone'
        ? Math.max(170, frameWidth - 68)
        : Math.max(220, Math.min(600, frameWidth - 100));

    const frame = document.createElement('div');
    frame.className = `chat-frame ${state.mode}`;
    frame.style.width = `${frameWidth}px`;
    frame.innerHTML = chatMarkup(state.mode);
    stage.appendChild(frame);
    const imageMount = frame.querySelector('.chat-image-mount');
    window.WCCardView.mount(imageMount, state.scheme, state.type, imageWidth);
  }

  function update() {
    persist();
    renderSchemeOptions();
    renderTypeOptions();
    renderContextOptions();
    renderToolbar();
    renderSummary();
    renderPreview();
  }

  els.copyButton.addEventListener('click', async () => {
    const text = els.summary.value;
    try {
      await navigator.clipboard.writeText(text);
      showToast('已复制选型记录');
    } catch {
      els.summary.focus();
      els.summary.select();
      const ok = document.execCommand && document.execCommand('copy');
      showToast(ok ? '已复制选型记录' : '请手动复制文本框内容');
    }
  });

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    if (state.mode === 'original') return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(renderPreview, 140);
  });

  update();
})();
