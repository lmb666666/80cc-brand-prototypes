/* ============================================================
   80CC · 发布中心与二级发布页视觉方案原型
   4 套方案：纸页手帐 / 侧栏工作台 / 分步向导 / 便签面板
   页面：发布中心 + 发帖 / 出售求购 / 失物招领 / 申请评分对象
   ============================================================ */
(function () {
  'use strict';

  const IMG = '../home-redesign/assets/img/';

  const SAMPLE = {
    post: {
      title: '图书馆四楼靠窗位置实测：插座、安静程度和最佳时段',
      content: '这几天在四楼靠窗那排自习，顺手记录了一下实际情况，给期末周要占座的同学参考。\n\n靠窗一排几乎每个座位下面都有插座，下午两点前基本都有空位；三点以后阳光会晒进来，怕晒可以选中间那排。四楼整体比三楼安静，走动的人少，适合背书和写题。',
      images: ['library.svg', 'books.svg', 'notes.svg'],
    },
    product: {
      type: '出售',
      title: '九成新台灯，三档调光',
      description: '宿舍搬空低价出，暖光和白光两档切换，可送到东区楼下。',
      price: '35',
      negotiable: true,
      contact: '微信：linzhixia_80',
      images: ['lamp.svg', 'books.svg'],
    },
    lost: {
      type: '招领',
      itemName: '黑色雨伞',
      time: '2026-12-19 09:30',
      location: '图书馆二楼自习区',
      description: '折叠伞，伞柄有一点磨损，落在靠窗第三排桌上。',
      handling: '送交指定地点',
      storage: '图书馆一楼服务台',
      contact: '微信：linzhixia_80',
      images: ['umbrella.svg'],
    },
    rating: {
      category: '食堂餐饮',
      name: '一食堂麻辣香锅',
      description: '现炒自选，辣度可以调整。',
      reason: '很多同学在帖子里提到，想看看大家的整体评价。',
    },
  };

  const META = {
    center: { title: '发布中心', desc: '选择要发布的内容。' },
    post: {
      tab: '发帖',
      title: '发布帖子',
      desc: '填写标题和正文，可附图片或视频。',
      icon: 'pen-line',
      tone: 'brand',
      submit: '发布',
      checks: ['标题已填写', '正文已填写'],
      tip: '请勿在正文和图片中填写手机号、宿舍号等隐私信息',
    },
    product: {
      tab: '出售/求购',
      title: '发布商品',
      desc: '填写商品信息、价格和联系方式。',
      icon: 'package',
      tone: 'highlight',
      submit: '发布',
      checks: ['标题已填写', '描述已填写', '联系方式已填写', '至少一张图片'],
      tip: '建议当面交易，验货后再付款',
    },
    lost: {
      tab: '失物招领',
      title: '发布寻物或招领',
      desc: '填写物品、时间、地点；招领需选处置方式。',
      icon: 'map-pin',
      tone: 'info',
      submit: '发布',
      checks: ['物品名称已填写', '地点已填写', '已选择处置方式'],
      tip: '证件类物品建议送交指定地点',
    },
    rating: {
      tab: '申请评分对象',
      title: '申请评分对象',
      desc: '填写名称、分类和申请理由，提交后等待审核。',
      icon: 'trophy',
      tone: 'warn',
      submit: '提交申请',
      checks: ['名称已填写', '申请理由已填写'],
      tip: '',
    },
  };

  const OPTIONS = [
    { page: 'post', label: '发帖', desc: META.post.desc, icon: 'pen-line', tone: 'brand' },
    { page: 'product', label: '出售/求购', desc: META.product.desc, icon: 'package', tone: 'highlight' },
    { page: 'lost', label: '失物招领', desc: META.lost.desc, icon: 'map-pin', tone: 'info' },
    { page: 'rating', label: '申请评分对象', desc: META.rating.desc, icon: 'trophy', tone: 'warn' },
  ];

  const PAGES = [
    { key: 'center', label: '发布中心', name: '发布中心' },
    { key: 'post', label: '发帖', name: '发帖' },
    { key: 'product', label: '出售/求购', name: '出售/求购' },
    { key: 'lost', label: '失物招领', name: '失物招领' },
    { key: 'rating', label: '评分对象', name: '申请评分对象' },
  ];

  const SCHEMES = [
    {
      key: 'publish-a',
      code: 'A',
      name: '纸页手帐',
      ref: 'Notion / 小红书',
      desc: '发布中心是 2×2 纸卡；编辑器用一张纸页式表单 + 右侧发布检查，写作感强、信息干净。',
    },
    {
      key: 'publish-b',
      code: 'B',
      name: '侧栏工作台',
      ref: 'Linear / Vercel',
      desc: '发布中心左侧说明、右侧类型清单；编辑器把检查与提示收进左侧工作台，右侧分区卡片编辑。',
    },
    {
      key: 'publish-c',
      code: 'C',
      name: '分步向导',
      ref: 'Stripe / Apple',
      desc: '发布中心用浅色路径卡；编辑器拆成 3 步，逐步填写并在最后确认摘要。',
    },
    {
      key: 'publish-d',
      code: 'D',
      name: '便签面板',
      ref: '酷安 / 闲鱼',
      desc: '发布中心四列便签入口；编辑器顶部汇总检查，双列面板紧凑排布字段。',
    },
  ];

  const ICONS = {
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'arrow-right': '<path d="M5 12h14M13 6l6 6-6 6"/>',
    'pen-line': '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    package: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
    'map-pin': '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    trophy: '<path d="M8 4h8v4a4 4 0 0 1-8 0Z"/><path d="M8 5H4v2a4 4 0 0 0 4 4M16 5h4v2a4 4 0 0 1-4 4"/><path d="M12 12v5M8 21h8M9 18h6"/>',
    'image-plus': '<path d="M16 5h6M19 2v6"/><path d="M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/><circle cx="9" cy="9" r="2"/>',
    film: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18M3 7.5h4M3 12h18M3 16.5h4M17 3v18M17 7.5h4M17 16.5h4"/>',
    'message-circle': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    tag: '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42Z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',
    'shield-check': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z"/><path d="m9 12 2 2 4-4"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    plus: '<path d="M5 12h14M12 5v14"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
  };

  function icon(name, cls) {
    return `<svg class="pr-ico ${cls || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  }

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[ch]));
  }

  function textLen(value) {
    return [...String(value || '')].length;
  }

  function excerpt(value, max = 44) {
    const chars = [...String(value || '').replace(/\s+/g, ' ').trim()];
    if (chars.length <= max) return chars.join('');
    return `${chars.slice(0, max).join('')}…`;
  }

  /* ============================================================
     表单基础件
     ============================================================ */

  function inputField({
    label,
    value = '',
    placeholder = '',
    max = 0,
    optional = false,
    hint = '',
    cls = '',
    hideLabel = false,
  }) {
    const showTop = !hideLabel || max > 0;
    const top = showTop
      ? `<div class="pr-field-top">
          <span class="pr-field-label${hideLabel ? ' pr-sr' : ''}">${esc(label)}${optional ? ' <span class="pr-optional">选填</span>' : ''}</span>
          ${max ? `<span class="pr-count">${textLen(value)}/${max}</span>` : ''}
        </div>`
      : '';
    return `<div class="pr-field ${cls}">
      ${top}
      <input class="pr-input" type="text" value="${esc(value)}" placeholder="${esc(placeholder)}" aria-label="${esc(label)}">
      ${hint ? `<p class="pr-hint">${esc(hint)}</p>` : ''}
    </div>`;
  }

  function textareaField({
    label,
    value = '',
    placeholder = '',
    max = 0,
    rows = 5,
    optional = false,
    hint = '',
    cls = '',
    hideLabel = false,
  }) {
    const showTop = !hideLabel || max > 0;
    const top = showTop
      ? `<div class="pr-field-top">
          <span class="pr-field-label${hideLabel ? ' pr-sr' : ''}">${esc(label)}${optional ? ' <span class="pr-optional">选填</span>' : ''}</span>
          ${max ? `<span class="pr-count">${textLen(value)}/${max}</span>` : ''}
        </div>`
      : '';
    return `<div class="pr-field ${cls}">
      ${top}
      <textarea class="pr-textarea" rows="${rows}" placeholder="${esc(placeholder)}" aria-label="${esc(label)}">${esc(value)}</textarea>
      ${hint ? `<p class="pr-hint">${esc(hint)}</p>` : ''}
    </div>`;
  }

  function segControl(options, active, ariaLabel) {
    return `<div class="pr-seg" role="group" aria-label="${esc(ariaLabel)}">${options.map((label) => `<button type="button" class="pr-seg-btn${label === active ? ' is-active' : ''}" data-action="pick-option" aria-pressed="${label === active}">${esc(label)}</button>`).join('')}</div>`;
  }

  function segField(label, options, active, ariaLabel) {
    return `<div class="pr-field">
      <div class="pr-field-top"><span class="pr-field-label">${esc(label)}</span></div>
      ${segControl(options, active, ariaLabel)}
    </div>`;
  }

  function mediaModeBar() {
    return `<div class="pr-media-bar">
      <div class="pr-seg" role="group" aria-label="媒体类型">
        <button type="button" class="pr-seg-btn is-active" data-action="media-mode" data-media="images" aria-pressed="true">${icon('image-plus')}图片</button>
        <button type="button" class="pr-seg-btn" data-action="media-mode" data-media="video" aria-pressed="false">${icon('film')}视频</button>
      </div>
    </div>`;
  }

  function mediaGrid(images, max = 9) {
    const thumbs = images.map((file, index) => `<div class="pr-thumb">
      <img src="${IMG}${file}" alt="示例图片 ${index + 1}">
      <button type="button" class="pr-thumb-x" data-action="toast" data-toast="移除图片（原型演示）" aria-label="移除图片 ${index + 1}">${icon('x')}</button>
    </div>`).join('');
    const add = images.length < max
      ? `<button type="button" class="pr-media-add" data-action="toast" data-toast="选择图片（原型演示）">
          ${icon('image-plus')}<span>添加图片</span><span class="pr-media-count">${images.length}/${max}</span>
        </button>`
      : '';
    return `<div class="pr-media-block">
      <div class="pr-media-grid${images.length % 3 === 0 ? ' is-row-full' : ''}">${thumbs}${add}</div>
      <p class="pr-hint">支持 JPG、PNG、WebP，单张不超过 5MB；最多 ${max} 张</p>
    </div>`;
  }

  function secHead(iconName, title, metaText) {
    return `<div class="pr-sec-head">
      <span class="pr-sec-ico">${icon(iconName)}</span>
      <h2>${esc(title)}</h2>
      ${metaText ? `<span class="pr-sec-meta">${esc(metaText)}</span>` : ''}
    </div>`;
  }

  function checklist(items) {
    return `<ul class="pr-checklist">${items.map((label) => `<li class="is-done"><span class="pr-check-dot">${icon('check')}</span><span>${esc(label)}</span></li>`).join('')}</ul>`;
  }

  function lostWarning() {
    return `<div class="pr-callout-warning">${icon('info')}<p>请勿在描述中填写完整证件号、学号或银行卡号；联系方式请填写在下方「联系方式」一栏。</p></div>`;
  }

  function infoNote(text) {
    return `<div class="pr-callout-info">${icon('info')}<span>${esc(text)}</span></div>`;
  }

  function tipInline(text) {
    return `<div class="pr-tip-inline">${icon('info')}<span>${esc(text)}</span></div>`;
  }

  function summaryRows(rows) {
    return `<dl class="pr-summary">${rows.map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>`;
  }

  /* ============================================================
     各类型字段片段（字段与样例数据在各方案间保持一致）
     ============================================================ */

  function postContentFields() {
    return `${inputField({
      label: '标题',
      value: SAMPLE.post.title,
      max: 100,
      placeholder: '例如：图书馆周末开放时间调整',
      cls: 'pr-field-title',
    })}${textareaField({
      label: '正文',
      value: SAMPLE.post.content,
      max: 2000,
      rows: 7,
      placeholder: '最多 2000 字',
      cls: 'pr-field-prose',
    })}`;
  }

  function postMediaFields() {
    return `<div class="pr-media-area">
      ${mediaModeBar()}
      <div class="pr-media-pane is-active" data-media-pane="images">${mediaGrid(SAMPLE.post.images, 9)}</div>
      <div class="pr-media-pane" data-media-pane="video">
        <button type="button" class="pr-video-empty" data-action="toast" data-toast="选择视频（原型演示）">
          ${icon('film')}
          <strong>选择视频</strong>
          <span>MP4 格式，时长不超过 15 秒、大小不超过 50MB；封面自动生成</span>
        </button>
      </div>
    </div>`;
  }

  function productBasicFields() {
    return `${segField('交易类型', ['出售', '求购'], SAMPLE.product.type, '交易类型')}${inputField({
      label: '标题',
      value: SAMPLE.product.title,
      max: 60,
      placeholder: '物品名称，例如：自行车',
      cls: 'pr-field-title',
    })}${textareaField({
      label: '描述',
      value: SAMPLE.product.description,
      max: 1000,
      rows: 5,
      placeholder: '规格、使用情况、配件等',
      cls: 'pr-field-prose',
    })}`;
  }

  function productPriceFields({ hideLabel = true } = {}) {
    return `<div class="pr-field">
      ${hideLabel ? '' : '<div class="pr-field-top"><span class="pr-field-label">价格</span></div>'}
      <div class="pr-price-wrap">
        <input class="pr-input" type="text" value="${esc(SAMPLE.product.price)}" placeholder="0.00" aria-label="价格">
        <span class="pr-price-unit">元</span>
      </div>
      <label class="pr-checkbox"><input type="checkbox" ${SAMPLE.product.negotiable ? 'checked' : ''}><span>价格可议</span></label>
    </div>`;
  }

  function productMediaFields() {
    return mediaGrid(SAMPLE.product.images, 9);
  }

  function productContactFields({ hideLabel = true } = {}) {
    return inputField({
      label: '联系方式',
      value: SAMPLE.product.contact,
      placeholder: '微信号、手机号或 QQ',
      hint: '登录用户可在详情页直接查看',
      hideLabel,
    });
  }

  function lostBasicFields() {
    return `${segField('信息类型', ['寻物', '招领'], SAMPLE.lost.type, '信息类型')}${inputField({
      label: '物品名称',
      value: SAMPLE.lost.itemName,
      max: 60,
      placeholder: '例如：黑色雨伞',
      cls: 'pr-field-title',
    })}<div class="pr-field-row">
      ${inputField({ label: '时间', value: SAMPLE.lost.time, placeholder: '选择时间' })}
      ${inputField({ label: '地点', value: SAMPLE.lost.location, placeholder: '例如：图书馆二楼' })}
    </div>${textareaField({
      label: '描述',
      value: SAMPLE.lost.description,
      max: 1000,
      rows: 4,
      optional: true,
      placeholder: '外观特征、丢失或拾到经过等',
      cls: 'pr-field-prose',
    })}`;
  }

  function lostHandlingFields({ hideLabel = true } = {}) {
    const options = ['原地不动', '送交指定地点', '带走保管'];
    const choices = options.map((label) => `<button type="button" class="pr-choice${label === SAMPLE.lost.handling ? ' is-active' : ''}" data-action="pick-option" aria-pressed="${label === SAMPLE.lost.handling}">${esc(label)}</button>`).join('');
    return `<div class="pr-field">
      ${hideLabel ? '' : '<div class="pr-field-top"><span class="pr-field-label">处置方式</span></div>'}
      <div class="pr-choice-grid" role="group" aria-label="处置方式">${choices}</div>
    </div>${inputField({
      label: '存放地点',
      value: SAMPLE.lost.storage,
      placeholder: '例如：宿管值班室',
      hint: '物品将存放在哪里',
    })}`;
  }

  function lostMediaFields() {
    return mediaGrid(SAMPLE.lost.images, 9);
  }

  function lostContactFields({ hideLabel = true } = {}) {
    return inputField({
      label: '联系方式',
      value: SAMPLE.lost.contact,
      placeholder: '微信号、手机号或 QQ',
      hint: '选择“带走保管”时必填',
      hideLabel,
    });
  }

  function ratingObjectFields() {
    const categories = ['食堂餐饮', '课程教学', '校园设施', '校园事件', '人物（外号）', '其他'];
    const chips = categories.map((label) => `<button type="button" class="pr-chip${label === SAMPLE.rating.category ? ' is-active' : ''}" data-action="pick-option" aria-pressed="${label === SAMPLE.rating.category}">${esc(label)}</button>`).join('');
    return `<div class="pr-field">
      <div class="pr-field-top"><span class="pr-field-label">分类</span></div>
      <div class="pr-chips" role="group" aria-label="评分分类">${chips}</div>
    </div>${inputField({
      label: '名称',
      value: SAMPLE.rating.name,
      max: 40,
      placeholder: '例如：一食堂麻辣香锅',
      cls: 'pr-field-title',
    })}${textareaField({
      label: '简介',
      value: SAMPLE.rating.description,
      max: 200,
      rows: 3,
      optional: true,
      placeholder: '一句话介绍这个对象',
      cls: 'pr-field-prose',
    })}`;
  }

  function ratingReasonFields({ hideLabel = true } = {}) {
    return textareaField({
      label: '申请理由',
      value: SAMPLE.rating.reason,
      max: 300,
      rows: 5,
      placeholder: '写清申请加入评分榜的原因',
      cls: 'pr-field-prose',
      hideLabel,
    });
  }

  function summaryFor(page) {
    if (page === 'post') {
      return [
        ['标题', SAMPLE.post.title],
        ['正文', excerpt(SAMPLE.post.content, 46)],
        ['媒体', `${SAMPLE.post.images.length} 张图片`],
      ];
    }
    if (page === 'product') {
      return [
        ['交易类型', SAMPLE.product.type],
        ['标题', SAMPLE.product.title],
        ['描述', excerpt(SAMPLE.product.description, 44)],
        ['价格', `¥${SAMPLE.product.price}${SAMPLE.product.negotiable ? ' · 可议' : ''}`],
        ['图片', `${SAMPLE.product.images.length} 张图片`],
      ];
    }
    if (page === 'lost') {
      return [
        ['信息类型', SAMPLE.lost.type],
        ['物品名称', SAMPLE.lost.itemName],
        ['时间', SAMPLE.lost.time],
        ['地点', SAMPLE.lost.location],
        ['处置方式', `${SAMPLE.lost.handling} · ${SAMPLE.lost.storage}`],
      ];
    }
    return [
      ['分类', SAMPLE.rating.category],
      ['名称', SAMPLE.rating.name],
      ['简介', SAMPLE.rating.description],
      ['申请理由', excerpt(SAMPLE.rating.reason, 42)],
    ];
  }

  /* ============================================================
     公共页头 / 操作 / 底栏
     ============================================================ */

  function backButton() {
    return `<button type="button" class="pr-back" data-action="toast" data-toast="返回发布中心（原型演示）">${icon('chevron-left')}<span>返回发布中心</span></button>`;
  }

  function editorHeader(meta) {
    return `<header class="pr-ed-head">
      <div class="pr-ed-title-row">
        <h1>${esc(meta.title)}</h1>
        <span class="pr-badge-audit">提交后审核</span>
      </div>
      <p>${esc(meta.desc)}</p>
    </header>`;
  }

  function cancelBtn() {
    return `<button type="button" class="pr-btn is-outline" data-action="toast" data-toast="返回发布中心（原型演示）">取消</button>`;
  }

  function submitBtn(label) {
    return `<button type="button" class="pr-btn is-brand" data-action="toast" data-toast="已提交审核（原型演示）">${esc(label)}</button>`;
  }

  function mobileBar(meta) {
    return `<div class="pr-bottom-bar pr-mobile-only">
      <button type="button" class="pr-btn is-outline" data-action="toast" data-toast="返回发布中心（原型演示）">取消</button>
      <button type="button" class="pr-btn is-brand" data-action="toast" data-toast="已提交审核（原型演示）">${esc(meta.submit)}</button>
    </div>`;
  }

  function pageWrap(scheme, platform, html) {
    return `<div class="pr-page pr-${scheme} is-${platform}">${html}</div>`;
  }

  /* ============================================================
     A · 纸页手帐
     ============================================================ */

  function renderCenterA(platform) {
    const cards = OPTIONS.map((option) => `<button type="button" class="pr-a-card" data-action="toast" data-toast="进入${esc(option.label)}（原型演示）">
      <span class="pr-a-icon pr-tone-${option.tone}">${icon(option.icon)}</span>
      <h2>${esc(option.label)}</h2>
      <p>${esc(option.desc)}</p>
      <span class="pr-a-card-foot">开始${icon('arrow-right')}</span>
    </button>`).join('');
    return pageWrap('a', platform, `<div class="pr-a-wrap">
      <header class="pr-a-header">
        <div>
          <h1>发布中心</h1>
          <p>选择要发布的内容。</p>
        </div>
        <span class="pr-a-note">${icon('info')}发布后进入审核，通过后展示。</span>
      </header>
      <div class="pr-a-grid">${cards}</div>
    </div>`);
  }

  function aSection(title, iconName, metaText, body) {
    return `<section class="pr-a-section">
      ${secHead(iconName, title, metaText)}
      <div class="pr-sec-body">${body}</div>
    </section>`;
  }

  function renderEditorA(page, platform) {
    const meta = META[page];
    const bodies = {
      post:
        aSection('内容', 'pen-line', '', `<div class="pr-fields">${postContentFields()}</div>`) +
        aSection('图片或视频', 'image-plus', '可选', `<div class="pr-fields">${postMediaFields()}</div>`),
      product:
        aSection('基本信息', 'package', '', `<div class="pr-fields">${productBasicFields()}</div>`) +
        aSection('价格', 'tag', '留空表示面议', `<div class="pr-fields">${productPriceFields()}</div>`) +
        aSection('图片', 'image-plus', '必填', `<div class="pr-fields">${productMediaFields()}</div>`) +
        aSection('联系方式', 'message-circle', '必填', `<div class="pr-fields">${productContactFields()}</div>`),
      lost:
        aSection('失物 / 招领信息', 'map-pin', '', `<div class="pr-fields">${lostBasicFields()}</div>`) +
        aSection('处置方式', 'shield-check', '', `<div class="pr-fields">${lostHandlingFields()}</div>`) +
        aSection('图片', 'image-plus', '可选', `<div class="pr-fields">${lostMediaFields()}</div>`) +
        aSection('联系方式', 'message-circle', '选填', `<div class="pr-fields">${lostContactFields()}</div>`),
      rating:
        aSection('对象信息', 'trophy', '', `<div class="pr-fields">${ratingObjectFields()}</div>`) +
        aSection('申请理由', 'pen-line', '必填', `<div class="pr-fields">${ratingReasonFields()}</div>`),
    };
    const warning = page === 'lost' ? `<div class="pr-a-warning">${lostWarning()}</div>` : '';
    const aside = `<aside class="pr-a-aside pr-desktop-only">
      <div class="pr-a-side-card">
        <div class="pr-check-head">
          <h2>${icon('check')}发布检查</h2>
          <span>${meta.checks.length}/${meta.checks.length}</span>
        </div>
        ${checklist(meta.checks)}
        ${meta.tip ? `<div class="pr-side-divider"></div><div class="pr-tip-block"><h3>${icon('info')}发布提示</h3><p>${esc(meta.tip)}</p></div>` : ''}
      </div>
    </aside>`;
    return pageWrap('a', platform, `<div class="pr-a-ed-wrap">
      ${backButton()}
      ${editorHeader(meta)}
      ${platform === 'mobile' && meta.tip ? tipInline(meta.tip) : ''}
      <div class="pr-a-editor-grid">
        <form class="pr-a-sheet" @submit.prevent>
          ${bodies[page]}
          ${warning}
          <div class="pr-a-actions pr-desktop-only">${cancelBtn()}${submitBtn(meta.submit)}</div>
        </form>
        ${aside}
      </div>
      ${mobileBar(meta)}
    </div>`);
  }

  /* ============================================================
     B · 侧栏工作台
     ============================================================ */

  function renderCenterB(platform) {
    const options = OPTIONS.map((option) => `<button type="button" class="pr-b-option" data-action="toast" data-toast="进入${esc(option.label)}（原型演示）">
      <span class="pr-b-option-ico pr-tone-${option.tone}">${icon(option.icon)}</span>
      <span class="pr-b-option-text">
        <strong>${esc(option.label)}</strong>
        <span>${esc(option.desc)}</span>
      </span>
      <span class="pr-b-option-arrow">${icon('arrow-right')}</span>
    </button>`).join('');
    return pageWrap('b', platform, `<div class="pr-b-wrap">
      <div class="pr-b-home">
        <aside class="pr-b-intro">
          <h1>发布中心</h1>
          <p>选择要发布的内容。</p>
          <div class="pr-b-note">${icon('info')}<span>发布后进入审核，通过后展示。</span></div>
        </aside>
        <div class="pr-b-options">${options}</div>
      </div>
    </div>`);
  }

  function bSection(title, iconName, metaText, body) {
    return `<section class="pr-b-section">
      ${secHead(iconName, title, metaText)}
      <div class="pr-sec-body">${body}</div>
    </section>`;
  }

  function renderEditorB(page, platform) {
    const meta = META[page];
    const total = meta.checks.length;
    const bodies = {
      post:
        bSection('内容', 'pen-line', '', `<div class="pr-fields">${postContentFields()}</div>`) +
        bSection('图片或视频', 'image-plus', '可选', `<div class="pr-fields">${postMediaFields()}</div>`),
      product:
        bSection('基本信息', 'package', '', `<div class="pr-fields">${productBasicFields()}</div>`) +
        bSection('价格', 'tag', '留空表示面议', `<div class="pr-fields">${productPriceFields()}</div>`) +
        bSection('图片', 'image-plus', '必填', `<div class="pr-fields">${productMediaFields()}</div>`) +
        bSection('联系方式', 'message-circle', '必填', `<div class="pr-fields">${productContactFields()}</div>`),
      lost:
        bSection('失物 / 招领信息', 'map-pin', '', `<div class="pr-fields">${lostBasicFields()}</div>`) +
        bSection('处置方式', 'shield-check', '', `<div class="pr-fields">${lostHandlingFields()}</div>`) +
        bSection('图片', 'image-plus', '可选', `<div class="pr-fields">${lostMediaFields()}</div>`) +
        bSection('联系方式', 'message-circle', '选填', `<div class="pr-fields">${lostContactFields()}</div>`),
      rating:
        bSection('对象信息', 'trophy', '', `<div class="pr-fields">${ratingObjectFields()}</div>`) +
        bSection('申请理由', 'pen-line', '必填', `<div class="pr-fields">${ratingReasonFields()}</div>`),
    };
    const warning = page === 'lost' ? lostWarning() : '';
    const side = `<aside class="pr-b-side pr-desktop-only">
      <section class="pr-b-side-card">
        <div class="pr-check-head">
          <h2>${icon('check')}发布检查</h2>
          <span>${total}/${total}</span>
        </div>
        <div class="pr-b-progress"><span style="width:100%"></span></div>
        ${checklist(meta.checks)}
      </section>
      ${meta.tip ? `<section class="pr-b-side-card"><div class="pr-tip-block"><h3>${icon('info')}发布提示</h3><p>${esc(meta.tip)}</p></div></section>` : ''}
    </aside>`;
    const mobileSummary = `<div class="pr-b-mobile-summary pr-mobile-only">
      <div class="pr-b-ms-head">
        <span class="pr-b-ms-title">${icon('check')}发布检查</span>
        <span class="pr-b-ms-count">${total}/${total}</span>
      </div>
      <div class="pr-b-progress"><span style="width:100%"></span></div>
      ${meta.tip ? `<p class="pr-b-ms-tip">${icon('info')}<span>${esc(meta.tip)}</span></p>` : ''}
    </div>`;
    const header = `<header class="pr-ed-head pr-b-ed-head">
      <div class="pr-b-head-main">
        <span class="pr-b-type-ico pr-tone-${meta.tone}">${icon(meta.icon)}</span>
        <div class="pr-b-head-text">
          <div class="pr-ed-title-row">
            <h1>${esc(meta.title)}</h1>
            <span class="pr-badge-audit">提交后审核</span>
          </div>
          <p>${esc(meta.desc)}</p>
        </div>
      </div>
    </header>`;
    return pageWrap('b', platform, `<div class="pr-b-ed-wrap">
      ${backButton()}
      ${header}
      <div class="pr-b-ed-grid">
        ${side}
        <div class="pr-b-main-col">
          ${mobileSummary}
          <form class="pr-b-form" @submit.prevent>
            ${bodies[page]}
            ${warning}
            <div class="pr-b-form-actions pr-desktop-only">${cancelBtn()}${submitBtn(meta.submit)}</div>
          </form>
        </div>
      </div>
      ${mobileBar(meta)}
    </div>`);
  }

  /* ============================================================
     C · 分步向导
     ============================================================ */

  function renderCenterC(platform) {
    const cards = OPTIONS.map((option, index) => `<button type="button" class="pr-c-home-card pr-tone-bg-${option.tone}" data-action="toast" data-toast="进入${esc(option.label)}（原型演示）">
      <span class="pr-c-num">${String(index + 1).padStart(2, '0')}</span>
      <span class="pr-c-home-icon pr-tone-${option.tone}">${icon(option.icon)}</span>
      <h2>${esc(option.label)}</h2>
      <p>${esc(option.desc)}</p>
      <span class="pr-c-home-go">开始${icon('arrow-right')}</span>
    </button>`).join('');
    return pageWrap('c', platform, `<div class="pr-c-home">
      <header class="pr-c-home-head">
        <h1>发布中心</h1>
        <p>选择要发布的内容。</p>
      </header>
      <div class="pr-c-home-grid">${cards}</div>
      <p class="pr-c-home-note">${icon('info')}发布后进入审核，通过后展示。</p>
    </div>`);
  }

  function wizardSteps(page) {
    if (page === 'post') {
      return [
        {
          label: '内容',
          title: '内容',
          body: `<div class="pr-fields">${postContentFields()}</div>`,
        },
        {
          label: '媒体',
          title: '图片或视频',
          body: `<div class="pr-fields">${postMediaFields()}</div>`,
        },
        {
          label: '确认',
          title: '确认发布',
          body: `<div class="pr-fields">${summaryRows(summaryFor('post'))}${infoNote('提交后进入审核，通过后展示。')}${tipInline(META.post.tip)}</div>`,
        },
      ];
    }
    if (page === 'product') {
      return [
        {
          label: '基本信息',
          title: '基本信息',
          body: `<div class="pr-fields">${productBasicFields()}</div>`,
        },
        {
          label: '价格与图片',
          title: '价格与图片',
          body: `<div class="pr-fields">${productPriceFields({ hideLabel: false })}${productMediaFields()}</div>`,
        },
        {
          label: '确认',
          title: '联系方式与确认',
          body: `<div class="pr-fields">${productContactFields({ hideLabel: false })}${summaryRows(summaryFor('product'))}${infoNote('提交后进入审核，通过后展示。')}${tipInline(META.product.tip)}</div>`,
        },
      ];
    }
    if (page === 'lost') {
      return [
        {
          label: '基本信息',
          title: '失物 / 招领信息',
          body: `<div class="pr-fields">${lostBasicFields()}</div>`,
        },
        {
          label: '处置与图片',
          title: '处置方式与图片',
          body: `<div class="pr-fields">${lostHandlingFields({ hideLabel: false })}${lostMediaFields()}</div>`,
        },
        {
          label: '确认',
          title: '联系方式与确认',
          body: `<div class="pr-fields">${lostContactFields({ hideLabel: false })}${lostWarning()}${summaryRows(summaryFor('lost'))}${infoNote('提交后进入审核，通过后展示。')}${tipInline(META.lost.tip)}</div>`,
        },
      ];
    }
    return [
      {
        label: '对象信息',
        title: '对象信息',
        body: `<div class="pr-fields">${ratingObjectFields()}</div>`,
      },
      {
        label: '申请理由',
        title: '申请理由',
        body: `<div class="pr-fields">${ratingReasonFields()}</div>`,
      },
      {
        label: '确认',
        title: '确认提交',
        body: `<div class="pr-fields">${summaryRows(summaryFor('rating'))}${infoNote('提交后进入审核，通过后展示。')}</div>`,
      },
    ];
  }

  function renderEditorC(page, platform) {
    const meta = META[page];
    const steps = wizardSteps(page);
    const stepper = `<div class="pr-c-stepper" role="group" aria-label="发布步骤">
      ${steps.map((step, index) => `<button type="button" class="pr-c-step${index === 0 ? ' is-active' : ''}" data-action="wizard-step" data-wizard-step="${index + 1}" aria-current="${index === 0 ? 'step' : 'false'}">
        <span class="pr-c-step-num">${index + 1}</span>
        <span class="pr-c-step-label">${esc(step.label)}</span>
      </button>`).join('')}
    </div>`;
    const panels = steps.map((step, index) => {
      const num = index + 1;
      let actions;
      if (num === 1) {
        actions = `${cancelBtn()}<button type="button" class="pr-btn is-brand" data-action="wizard-next" data-next="2">下一步${icon('arrow-right')}</button>`;
      } else if (num < steps.length) {
        actions = `<button type="button" class="pr-btn is-outline" data-action="wizard-prev" data-prev="${num - 1}">上一步</button><button type="button" class="pr-btn is-brand" data-action="wizard-next" data-next="${num + 1}">下一步${icon('arrow-right')}</button>`;
      } else {
        actions = `<button type="button" class="pr-btn is-outline" data-action="wizard-prev" data-prev="${num - 1}">上一步</button>${submitBtn(meta.submit)}`;
      }
      return `<section class="pr-c-step-panel${num === 1 ? ' is-active' : ''}" data-step-panel="${num}">
        <div class="pr-c-card">
          <div class="pr-c-step-head">
            <span class="pr-c-step-kicker">第 ${num} 步 / 共 ${steps.length} 步</span>
            <h2>${esc(step.title)}</h2>
          </div>
          ${step.body}
        </div>
        <div class="pr-c-step-actions">${actions}</div>
      </section>`;
    }).join('');
    return pageWrap('c', platform, `<div class="pr-c-ed-wrap">
      ${backButton()}
      ${editorHeader(meta)}
      ${stepper}
      ${panels}
    </div>`);
  }

  /* ============================================================
     D · 便签面板
     ============================================================ */

  function renderCenterD(platform) {
    const cards = OPTIONS.map((option) => `<button type="button" class="pr-d-center-card pr-accent-${option.tone}" data-action="toast" data-toast="进入${esc(option.label)}（原型演示）">
      <span class="pr-d-card-icon pr-tone-${option.tone}">${icon(option.icon)}</span>
      <h2>${esc(option.label)}</h2>
      <p>${esc(option.desc)}</p>
      <span class="pr-d-card-foot">开始${icon('arrow-right')}</span>
    </button>`).join('');
    return pageWrap('d', platform, `<div class="pr-d-wrap">
      <header class="pr-d-head">
        <div>
          <h1>发布中心</h1>
          <p>选择要发布的内容。</p>
        </div>
        <span class="pr-d-tip">${icon('info')}发布后进入审核，通过后展示。</span>
      </header>
      <div class="pr-d-center-grid">${cards}</div>
    </div>`);
  }

  function dPanel(title, iconName, metaText, body, cls = '') {
    return `<section class="pr-d-panel ${cls}">
      ${secHead(iconName, title, metaText)}
      <div class="pr-sec-body">${body}</div>
    </section>`;
  }

  function renderEditorD(page, platform) {
    const meta = META[page];
    const total = meta.checks.length;
    const panels = {
      post:
        dPanel('内容', 'pen-line', '', `<div class="pr-fields">${postContentFields()}</div>`, 'is-wide') +
        dPanel('图片或视频', 'image-plus', '可选', `<div class="pr-fields">${postMediaFields()}</div>`, 'is-wide'),
      product:
        dPanel('基本信息', 'package', '', `<div class="pr-fields">${productBasicFields()}</div>`, 'is-wide') +
        dPanel('图片', 'image-plus', '必填', `<div class="pr-fields">${productMediaFields()}</div>`, 'is-wide') +
        dPanel('价格', 'tag', '留空表示面议', `<div class="pr-fields">${productPriceFields()}</div>`) +
        dPanel('联系方式', 'message-circle', '必填', `<div class="pr-fields">${productContactFields()}</div>`),
      lost:
        dPanel('失物 / 招领信息', 'map-pin', '', `<div class="pr-fields">${lostBasicFields()}</div>`, 'is-wide') +
        dPanel('处置方式', 'shield-check', '', `<div class="pr-fields">${lostHandlingFields()}</div>`, 'is-wide') +
        dPanel('图片', 'image-plus', '可选', `<div class="pr-fields">${lostMediaFields()}</div>`) +
        dPanel('联系方式', 'message-circle', '选填', `<div class="pr-fields">${lostContactFields()}</div>`),
      rating:
        dPanel('对象信息', 'trophy', '', `<div class="pr-fields">${ratingObjectFields()}</div>`) +
        dPanel('申请理由', 'pen-line', '必填', `<div class="pr-fields">${ratingReasonFields()}</div>`),
    };
    const warning = page === 'lost' ? `<div class="pr-d-wide">${lostWarning()}</div>` : '';
    const header = `<header class="pr-ed-head pr-d-ed-head">
      <div class="pr-ed-title-row">
        <span class="pr-d-type-ico pr-tone-${meta.tone}">${icon(meta.icon)}</span>
        <h1>${esc(meta.title)}</h1>
        <span class="pr-badge-audit">提交后审核</span>
      </div>
      <p>${esc(meta.desc)}</p>
    </header>`;
    const checkbar = `<div class="pr-d-checkbar" aria-label="发布检查">
      <span class="pr-d-check-label">${icon('check')}发布检查 <b>${total}/${total}</b></span>
      ${meta.checks.map((label) => `<span class="pr-d-check-chip">${icon('check')}${esc(label)}</span>`).join('')}
    </div>`;
    const footer = `<div class="pr-d-footer pr-desktop-only">
      ${meta.tip ? `<p class="pr-d-footer-tip">${icon('info')}<span>${esc(meta.tip)}</span></p>` : '<span></span>'}
      <div class="pr-d-actions">${cancelBtn()}${submitBtn(meta.submit)}</div>
    </div>`;
    return pageWrap('d', platform, `<div class="pr-d-ed-wrap">
      ${backButton()}
      ${header}
      ${checkbar}
      <form class="pr-d-grid" @submit.prevent>
        ${panels[page]}
        ${warning}
      </form>
      ${platform === 'mobile' && meta.tip ? tipInline(meta.tip) : ''}
      ${footer}
      ${mobileBar(meta)}
    </div>`);
  }

  /* ============================================================
     渲染入口与交互
     ============================================================ */

  function render(schemeKey, pageKey, platform) {
    const scheme = SCHEMES.find((item) => item.key === schemeKey) || SCHEMES[0];
    const page = META[pageKey] ? pageKey : 'center';
    const p = platform === 'mobile' ? 'mobile' : 'desktop';
    if (page === 'center') {
      if (scheme.key === 'publish-a') return renderCenterA(p);
      if (scheme.key === 'publish-b') return renderCenterB(p);
      if (scheme.key === 'publish-c') return renderCenterC(p);
      return renderCenterD(p);
    }
    if (scheme.key === 'publish-a') return renderEditorA(page, p);
    if (scheme.key === 'publish-b') return renderEditorB(page, p);
    if (scheme.key === 'publish-c') return renderEditorC(page, p);
    return renderEditorD(page, p);
  }

  function showToast(message) {
    let toast = document.querySelector('.dv-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'dv-toast';
      toast.setAttribute('role', 'status');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-show');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove('is-show'), 2200);
  }

  function setWizardStep(pageEl, step) {
    pageEl.querySelectorAll('[data-step-panel]').forEach((panel) => {
      panel.classList.toggle('is-active', Number(panel.dataset.stepPanel) === step);
    });
    pageEl.querySelectorAll('[data-wizard-step]').forEach((button) => {
      const n = Number(button.dataset.wizardStep);
      button.classList.toggle('is-active', n === step);
      button.classList.toggle('is-done', n < step);
      if (n === step) {
        button.setAttribute('aria-current', 'step');
      } else {
        button.removeAttribute('aria-current');
      }
    });
  }

  document.addEventListener('click', (event) => {
    const target = event.target.closest('[data-action]');
    if (!target) return;
    const action = target.dataset.action;

    if (action === 'toast') {
      showToast(target.dataset.toast || '原型演示');
      return;
    }

    if (action === 'media-mode') {
      const area = target.closest('.pr-media-area');
      if (!area) return;
      const media = target.dataset.media;
      area.querySelectorAll('[data-action="media-mode"]').forEach((button) => {
        const active = button === target;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      area.querySelectorAll('[data-media-pane]').forEach((pane) => {
        pane.classList.toggle('is-active', pane.dataset.mediaPane === media);
      });
      return;
    }

    if (action === 'pick-option') {
      const group = target.closest('.pr-seg, .pr-chips, .pr-choice-grid');
      if (!group) return;
      group.querySelectorAll('button').forEach((button) => {
        const active = button === target;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      return;
    }

    if (action === 'wizard-step' || action === 'wizard-next' || action === 'wizard-prev') {
      const pageEl = target.closest('.pr-page');
      if (!pageEl) return;
      let step;
      if (action === 'wizard-step') {
        step = Number(target.dataset.wizardStep);
      } else if (action === 'wizard-next') {
        step = Number(target.dataset.next);
      } else {
        step = Number(target.dataset.prev);
      }
      if (Number.isFinite(step) && step > 0) {
        setWizardStep(pageEl, step);
      }
    }
  });

  window.PublishPrototype = { SCHEMES, PAGES, META, render, icon, showToast };
})();
