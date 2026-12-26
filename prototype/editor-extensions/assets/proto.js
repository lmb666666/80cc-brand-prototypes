/* ============================================================
   80CC · 发帖编辑器扩展原型（投票 / 音乐 / 视频链接 / 引用）
   仅评审用：模拟数据与交互，不接后端
   ============================================================ */
(function () {
  'use strict';

  const IMG = '../home-redesign/assets/img/';
  const THEME_KEY = '80cc-editor-ext-theme';

  const ICONS = {
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    'arrow-up-right': '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    minus: '<path d="M5 12h14"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    'bar-chart': '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    quote: '<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    'pen-line': '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    'image-plus': '<path d="M16 5h6"/><path d="M19 2v6"/><path d="M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/><circle cx="9" cy="9" r="2"/>',
    film: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/>',
    video: '<path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    pause: '<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',
    'external-link': '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    'message-circle': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    package: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9Z"/><path d="m4 7.5 8 4.5 8-4.5"/><path d="M12 12v9"/>',
    'map-pin': '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    trophy: '<path d="M8 4h8v4a4 4 0 0 1-8 0Z"/><path d="M8 5H4v2a4 4 0 0 0 4 4"/><path d="M16 5h4v2a4 4 0 0 1-4 4"/><path d="M12 12v5"/><path d="M8 21h8"/><path d="M9 18h6"/>',
    'layout-grid': '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    'rotate-ccw': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
  };

  function icon(name, cls) {
    return `<svg class="ee-ico${cls ? ` ${cls}` : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  }

  function wcIcon(name) {
    return `<svg class="wc-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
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

  function len(value) {
    return [...String(value || '')].length;
  }

  function domainOf(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, '');
    } catch (_) {
      return '';
    }
  }

  function formatTime(seconds) {
    const value = Math.max(0, Math.round(seconds));
    return `${Math.floor(value / 60)}:${String(value % 60).padStart(2, '0')}`;
  }

  function clampPercent(value) {
    return Math.max(0, Math.min(100, Math.round(value)));
  }

  /* ---------- 数据 ---------- */

  const QUOTE_TYPES = {
    post: { label: '帖子', icon: 'pen-line', cls: 'is-post' },
    product: { label: '商品', icon: 'package', cls: 'is-product' },
    lost: { label: '失物', icon: 'map-pin', cls: 'is-lost' },
    rating: { label: '评分对象', icon: 'trophy', cls: 'is-rating' },
  };

  const QUOTE_ITEMS = [
    {
      id: 'post-1042',
      type: 'post',
      title: '图书馆四楼靠窗位置实测：插座、安静程度和最佳时段',
      meta: '发帖墙 · 林知夏',
      cover: IMG + 'library.svg',
    },
    {
      id: 'post-1038',
      type: 'post',
      title: '期末周食堂几点人最少？',
      meta: '发帖墙 · 陈屿',
      cover: IMG + 'noodles.svg',
    },
    {
      id: 'prod-88',
      type: 'product',
      title: '九成新台灯，三档调光',
      meta: '交易市场 · 陈屿 · ¥35（可议）',
      cover: IMG + 'lamp.svg',
    },
    {
      id: 'prod-91',
      type: 'product',
      title: '闲置自行车，带车锁',
      meta: '交易市场 · 周予 · ¥120',
      cover: IMG + 'bicycle.svg',
    },
    {
      id: 'lost-32',
      type: 'lost',
      title: '黑色长柄雨伞',
      meta: '失物招领 · 招领 · 图书馆二楼',
      cover: IMG + 'umbrella.svg',
    },
    {
      id: 'rating-12',
      type: 'rating',
      title: '一食堂麻辣香锅',
      meta: '评分榜 · 食堂餐饮 · 8.6 分（32 人）',
      cover: '',
    },
  ];

  function getQuote(id) {
    return QUOTE_ITEMS.find((item) => item.id === id) || null;
  }

  const POLL_DURATIONS = [
    { value: '1d', label: '1 天后截止' },
    { value: '3d', label: '3 天后截止' },
    { value: '7d', label: '7 天后截止' },
    { value: '30d', label: '30 天后截止' },
    { value: 'none', label: '不设截止' },
  ];

  function durationLabel(value) {
    return (POLL_DURATIONS.find((item) => item.value === value) || POLL_DURATIONS[2]).label;
  }

  const DETAIL_PRESETS = [
    { key: 'images', label: '图文 + 全部扩展' },
    { key: 'bilibili', label: 'B 站视频' },
    { key: 'douyin', label: '抖音视频' },
    { key: 'music-link', label: '音乐降级外链' },
    { key: 'multi', label: '多选投票' },
    { key: 'closed', label: '投票已截止' },
    { key: 'quote-missing', label: '引用已删除' },
  ];

  const BASE_POLLS = {
    single: {
      question: '期末周你更愿意在哪自习？',
      multi: false,
      closes: '7 天后截止',
      closed: false,
      total: 12,
      options: [
        { label: '图书馆四楼靠窗', count: 6 },
        { label: '二教空教室', count: 3 },
        { label: '宿舍书桌', count: 2 },
        { label: '东区咖啡角', count: 1 },
      ],
    },
    multi: {
      question: '周末想一起做点什么？',
      multi: true,
      closes: '3 天后截止',
      closed: false,
      total: 9,
      options: [
        { label: '去图书馆自习', count: 5 },
        { label: '操场跑步', count: 4 },
        { label: '看电影', count: 3 },
        { label: '拼单喝奶茶', count: 2 },
      ],
    },
    closed: {
      question: '期末周你更愿意在哪自习？',
      multi: false,
      closes: '已截止',
      closed: true,
      total: 23,
      options: [
        { label: '图书馆四楼靠窗', count: 11 },
        { label: '二教空教室', count: 7 },
        { label: '宿舍书桌', count: 4 },
        { label: '东区咖啡角', count: 1 },
      ],
    },
  };

  const HOT_POSTS = [
    { title: '图书馆四楼靠窗位置实测：插座、安静程度和最佳时段' },
    { title: '期末周食堂几点人最少？' },
    { title: '二食堂新窗口试吃，顺便剪了一小段' },
  ];

  const DEFAULT_EDITOR_TITLE = '图书馆四楼靠窗位置实测：插座、安静程度和最佳时段';
  const DEFAULT_EDITOR_CONTENT = '这几天在四楼靠窗那排自习，顺手记录了一下实际情况，给期末周要占座的同学参考。\n\n靠窗一排几乎每个座位下面都有插座，下午两点前基本都有空位；三点以后阳光会晒进来，怕晒可以选中间那排。';
  const DETAIL_TITLE = '图书馆四楼靠窗位置实测：插座、安静程度和最佳时段';
  const DETAIL_CONTENT = '这几天在四楼靠窗那排自习，顺手记录了一下实际情况，给期末周要占座的同学参考。\n\n靠窗一排几乎每个座位下面都有插座，下午两点前基本都有空位；三点以后阳光会晒进来，怕晒可以选中间那排。四楼整体比三楼安静，走动的人少，适合背书和写题。\n\n期末周大家都去哪复习？';

  const state = {
    view: 'editor',
    platform: 'desktop',
    editor: {
      title: DEFAULT_EDITOR_TITLE,
      content: DEFAULT_EDITOR_CONTENT,
      mediaMode: 'images',
      images: [
        { src: IMG + 'library.svg', alt: '图书馆四楼' },
        { src: IMG + 'notes.svg', alt: '自习笔记' },
      ],
      videoLink: {
        url: 'https://www.bilibili.com/video/BV1xx411c7mD',
        loading: false,
        result: null,
        error: '',
      },
      extensions: {
        poll: {
          question: '期末周你更愿意在哪自习？',
          multi: false,
          duration: '7d',
          options: ['图书馆四楼靠窗', '二教空教室', '宿舍书桌', '东区咖啡角'],
        },
        music: {
          kind: 'player',
          provider: '网易云音乐',
          title: '晴天',
          artist: '周杰伦',
          url: 'https://music.163.com/#/song?id=186016',
        },
        quote: getQuote('prod-88'),
      },
      dialog: null,
      drafts: {},
    },
    detail: {
      preset: 'images',
      liked: false,
      voted: null,
      multiSelected: [],
      multiCommitted: null,
      commentText: '',
    },
    feed: { sort: 'latest' },
    musicUi: { playing: false, progress: 27 },
  };

  let videoToken = 0;

  /* ---------- 图标 / 小组件 ---------- */

  function renderQuoteIcon(quote, extraClass) {
    const meta = QUOTE_TYPES[quote.type] || QUOTE_TYPES.post;
    const cls = `ee-quote-ico ${meta.cls}${extraClass ? ` ${extraClass}` : ''}`;
    if (quote.cover) {
      return `<span class="${cls}"><img src="${esc(quote.cover)}" alt=""></span>`;
    }
    return `<span class="${cls}">${icon(meta.icon)}</span>`;
  }

  function renderLinkCard(link, options) {
    const opts = options || {};
    const domain = link.domain || domainOf(link.url) || link.url || '链接';
    const tag = opts.tag === false ? '' : '';
    const right = opts.removable
      ? `<button type="button" class="ee-iconbtn is-danger" data-action="remove-music" aria-label="移除外链卡片">${icon('x')}</button>`
      : opts.external
        ? icon('external-link')
        : '';
    if (opts.link) {
      return `<button type="button" class="ee-link-card" data-action="toast" data-toast="打开外链（原型演示）">
        <span class="ee-music-art is-link">${icon('link')}</span>
        <span class="ee-link-card-main">
          <span class="ee-link-card-title">${esc(domain)}</span>
          <span class="ee-link-card-url">${esc(link.url)}</span>
        </span>
        ${right}
      </button>`;
    }
    return `<div class="ee-link-card">
      <span class="ee-music-art is-link">${icon('link')}</span>
      <span class="ee-link-card-main">
        <span class="ee-link-card-title">${esc(domain)}</span>
        <span class="ee-link-card-url">${esc(link.url)}</span>
      </span>
      ${tag}${right}
    </div>`;
  }

  function musicDurationLabel() {
    return '4:29';
  }

  function currentMusicTime(progress) {
    return formatTime((progress / 100) * 269);
  }

  /* ---------- 编辑器渲染 ---------- */

  function renderEditorMedia() {
    const e = state.editor;
    if (e.mediaMode === 'images') {
      return `<div class="ee-thumbs">
        ${e.images.map((image, index) => `<div class="ee-thumb">
          <img src="${esc(image.src)}" alt="${esc(image.alt || '')}">
          <button type="button" class="ee-thumb-x" data-action="toast" data-toast="移除图片（原型演示）" aria-label="移除图片 ${index + 1}">${icon('x')}</button>
        </div>`).join('')}
        <button type="button" class="ee-thumb-add" data-action="toast" data-toast="选择图片（原型演示）">
          ${icon('image-plus')}
          添加图片
        </button>
      </div>
      <p class="ee-media-note">最多 9 张，上传前会自动压缩。</p>`;
    }
    if (e.mediaMode === 'video-upload') {
      return `<div class="ee-upload-preview">
          <div class="ee-upload-cover">
            <img src="${IMG}library.svg" alt="">
            <span class="ee-play-circle">${icon('play', 'is-play')}</span>
            <button type="button" class="ee-thumb-x" data-action="toast" data-toast="移除视频（原型演示）" aria-label="移除新视频">${icon('x')}</button>
          </div>
        </div>
        <div class="ee-upload-actions">
          <button type="button" class="ee-btn ee-btn-outline ee-btn-sm" data-action="toast" data-toast="更换视频（原型演示）">${icon('upload')} 更换视频</button>
          <span class="ee-upload-meta">MP4 · 00:12 · 封面已生成</span>
        </div>
        <p class="ee-media-note">MP4 格式，时长不超过 15 秒、大小不超过 50MB。</p>`;
    }
    const v = e.videoLink;
    const result = v.result;
    const preview = result
      ? `<div class="ee-video-preview">
          <div class="ee-video-preview-thumb${result.portrait ? ' is-portrait' : ''}">
            <img src="${esc(result.cover)}" alt="">
            <span class="ee-play-circle">${icon('play', 'is-play')}</span>
          </div>
          <div class="ee-video-preview-main">
            <div class="ee-video-preview-kicker">${icon('film')} 视频链接 · ${esc(result.provider)}</div>
            <span class="ee-video-preview-title">${esc(result.title)}</span>
            <div class="ee-video-preview-meta">${result.portrait ? '竖屏 9:16' : '横屏 16:9'} · 外链视频</div>
          </div>
          <button type="button" class="ee-iconbtn is-danger" data-action="video-clear" aria-label="移除视频链接">${icon('x')}</button>
        </div>`
      : '';
    return `<div class="ee-link-row">
        <input class="ee-input" data-bind="video-url" type="url" value="${esc(v.url)}" placeholder="粘贴 B 站、抖音等视频链接" aria-label="视频链接" ${v.loading ? 'disabled' : ''}>
        <button type="button" class="ee-btn ee-btn-outline" data-action="video-parse" ${v.loading ? 'disabled' : ''}>
          ${v.loading ? '<span class="ee-spinner"></span> 解析中' : '解析链接'}
        </button>
      </div>
      ${v.error ? `<div class="ee-video-error">${icon('info')}<span>${esc(v.error)}</span></div>` : ''}
      ${preview}
      <p class="ee-media-note">支持 B 站、抖音、YouTube 等视频链接，自动解析标题与封面。</p>`;
  }

  function renderExtTool(key, label, iconName) {
    const active = Boolean(state.editor.extensions[key]);
    return `<button type="button" class="ee-ext-tool${active ? ' is-active' : ''}" data-action="open-${key}" aria-label="${label}">
      <span class="ee-ext-tool-ico">${icon(iconName)}</span>
      <span class="ee-ext-tool-label">${label}</span>
      <span class="ee-ext-tool-state">${icon(active ? 'check' : 'plus')}</span>
    </button>`;
  }

  function renderPollPreview(poll) {
    return `<div class="ee-prev ee-prev-poll">
      <div class="ee-prev-main">
        <div class="ee-prev-kicker">
          ${icon('bar-chart')}
          <strong>投票</strong>
          <span class="ee-badge">${poll.multi ? '多选' : '单选'}</span>
          <span class="ee-badge">${esc(durationLabel(poll.duration))}</span>
        </div>
        <p class="ee-prev-poll-q">${esc(poll.question)}</p>
        <div class="ee-prev-poll-opts">
          ${poll.options.map((option, index) => `<span class="ee-prev-poll-opt">${String.fromCharCode(65 + index)}. ${esc(option)}</span>`).join('')}
        </div>
      </div>
      <button type="button" class="ee-iconbtn ee-prev-remove is-danger" data-action="remove-poll" aria-label="移除投票">${icon('x')}</button>
    </div>`;
  }

  function renderMusicPreview(music) {
    if (music.kind === 'link') {
      return `<div class="ee-prev ee-prev-music">
        <span class="ee-music-art is-link">${icon('link')}</span>
        <div class="ee-prev-music-main">
          <span class="ee-prev-title">${esc(music.domain || domainOf(music.url) || music.url)}</span>
          <div class="ee-prev-meta">外链卡片 · ${esc(music.url)}</div>
        </div>
        <button type="button" class="ee-iconbtn ee-prev-remove is-danger" data-action="remove-music" aria-label="移除音乐">${icon('x')}</button>
      </div>`;
    }
    return `<div class="ee-prev ee-prev-music">
      <span class="ee-music-art">${icon('music')}</span>
      <div class="ee-prev-music-main">
        <span class="ee-prev-title">${esc(music.title)}</span>
        <div class="ee-prev-meta">${esc(music.artist || '')}${music.artist ? ' · ' : ''}${esc(music.provider || '音乐')}</div>
      </div>
      <button type="button" class="ee-iconbtn ee-prev-remove is-danger" data-action="remove-music" aria-label="移除音乐">${icon('x')}</button>
    </div>`;
  }

  function renderQuotePreview(quote) {
    const meta = QUOTE_TYPES[quote.type] || QUOTE_TYPES.post;
    return `<div class="ee-prev ee-prev-quote">
      ${renderQuoteIcon(quote)}
      <div class="ee-prev-quote-main">
        <div class="ee-prev-quote-kicker">${icon('quote')} 引用 · ${meta.label}</div>
        <span class="ee-prev-quote-title">${esc(quote.title)}</span>
        <div class="ee-prev-quote-meta">${esc(quote.meta)}</div>
      </div>
      <button type="button" class="ee-iconbtn ee-prev-remove is-danger" data-action="remove-quote" aria-label="移除引用">${icon('x')}</button>
    </div>`;
  }

  function renderEditorExtensions() {
    const ext = state.editor.extensions;
    const previews = [];
    if (ext.poll) previews.push(renderPollPreview(ext.poll));
    if (ext.music) previews.push(renderMusicPreview(ext.music));
    if (ext.quote) previews.push(renderQuotePreview(ext.quote));
    return `<div class="ee-ext-tools">
        ${renderExtTool('poll', '投票', 'bar-chart')}
        ${renderExtTool('music', '音乐', 'music')}
        ${renderExtTool('quote', '引用', 'quote')}
      </div>
      ${previews.length
        ? `<div class="ee-ext-list">${previews.join('')}</div>`
        : `<p class="ee-ext-empty" style="margin-top:10px">可添加投票、音乐或引用，显示在正文下方。</p>`}`;
  }

  function renderEditor() {
    const e = state.editor;
    const mediaTabs = [
      { value: 'images', label: '图片', icon: 'image-plus' },
      { value: 'video-upload', label: '上传视频', icon: 'film' },
      { value: 'video-link', label: '视频链接', icon: 'link' },
    ];
    return `<div class="ee-editor">
      <button type="button" class="ee-back" data-action="toast" data-toast="返回发布中心（原型演示）">${icon('chevron-left')} 返回发布中心</button>
      <header class="ee-head">
        <div class="ee-head-row">
          <h1>发布帖子</h1>
          <span class="ee-head-badge">提交后审核</span>
        </div>
        <p>填写标题和正文，可附图片或视频。</p>
      </header>
      <div class="ee-tip-inline">${icon('info')}<span>请勿在正文和图片中填写手机号、宿舍号等隐私信息</span></div>

      <div class="ee-layout">
        <form class="ee-sheet" novalidate>
          <section class="ee-section">
            <div class="ee-sec-head">
              <span class="ee-sec-ico">${icon('pen-line')}</span>
              <h2 class="ee-sec-title">内容</h2>
            </div>
            <div class="ee-field">
              <div class="ee-field-top">
                <label class="ee-label" for="ee-title">标题</label>
                <span class="ee-count" data-count="title">${len(e.title)}/100</span>
              </div>
              <input id="ee-title" class="ee-input ee-title-input" data-bind="editor-title" maxlength="100" value="${esc(e.title)}" placeholder="例如：图书馆周末开放时间调整">
            </div>
            <div class="ee-field">
              <div class="ee-field-top">
                <label class="ee-label" for="ee-content">正文</label>
                <span class="ee-count" data-count="content">${len(e.content)}/2000</span>
              </div>
              <textarea id="ee-content" class="ee-textarea" data-bind="editor-content" maxlength="2000" rows="5" placeholder="最多 2000 字">${esc(e.content)}</textarea>
            </div>
          </section>

          <section class="ee-section">
            <div class="ee-sec-head">
              <span class="ee-sec-ico">${icon('image-plus')}</span>
              <h2 class="ee-sec-title">图片或视频</h2>
              <span class="ee-sec-meta">可选</span>
            </div>
            <div class="ee-seg ee-mtabs" role="radiogroup" aria-label="媒体类型">
              ${mediaTabs.map((tab) => `<button type="button" role="radio" aria-checked="${e.mediaMode === tab.value}" class="${e.mediaMode === tab.value ? 'is-active' : ''}" data-action="media-mode" data-mode="${tab.value}">${icon(tab.icon)} ${tab.label}</button>`).join('')}
            </div>
            <div class="ee-media-body">${renderEditorMedia()}</div>
          </section>

          <section class="ee-section">
            <div class="ee-sec-head">
              <span class="ee-sec-ico">${icon('layout-grid')}</span>
              <h2 class="ee-sec-title">扩展</h2>
              <span class="ee-sec-meta">可选</span>
            </div>
            ${renderEditorExtensions()}
          </section>

          <div class="ee-actions-desktop">
            <button type="button" class="ee-btn ee-btn-outline ee-btn-lg" data-action="toast" data-toast="已取消（原型演示）">取消</button>
            <button type="button" class="ee-btn ee-btn-brand ee-btn-lg" data-action="toast" data-toast="已提交审核（原型演示）">发布</button>
          </div>
        </form>

        <aside class="ee-aside">
          <div class="ee-side-card">
            <div class="ee-side-head">
              <h2 class="ee-side-title">${icon('check')} 发布检查</h2>
              <span class="ee-side-count">2/2</span>
            </div>
            <ul class="ee-checks">
              <li class="is-done"><span class="ee-check-dot">${icon('check')}</span><span>标题已填写</span></li>
              <li class="is-done"><span class="ee-check-dot">${icon('check')}</span><span>正文已填写</span></li>
            </ul>
            <div class="ee-side-divider"></div>
            <h3 class="ee-side-title" style="font-size:12.5px">${icon('info')} 发布提示</h3>
            <p class="ee-side-tip" style="margin-top:6px">请勿在正文和图片中填写手机号、宿舍号等隐私信息。</p>
          </div>
        </aside>
      </div>

      <div class="ee-actions-mobile">
        <button type="button" class="ee-btn ee-btn-outline" data-action="toast" data-toast="已取消（原型演示）">取消</button>
        <button type="button" class="ee-btn ee-btn-brand" data-action="toast" data-toast="已提交审核（原型演示）">发布</button>
      </div>

      ${renderDialog()}
    </div>`;
  }

  /* ---------- 弹层 ---------- */

  function renderDialog() {
    if (state.editor.dialog === 'poll') return renderPollDialog();
    if (state.editor.dialog === 'music') return renderMusicDialog();
    if (state.editor.dialog === 'quote') return renderQuoteDialog();
    return '';
  }

  function isPollDraftValid(draft) {
    return draft.question.trim().length > 0
      && draft.options.map((item) => item.trim()).filter(Boolean).length >= 2;
  }

  function renderPollDialog() {
    const d = state.editor.drafts.poll;
    const disabled = !isPollDraftValid(d);
    return `<div class="ee-backdrop" data-backdrop>
      <div class="ee-modal" role="dialog" aria-modal="true" aria-labelledby="ee-poll-dialog-title">
        <div class="ee-modal-head">
          <h2 id="ee-poll-dialog-title">${state.editor.extensions.poll ? '修改投票' : '添加投票'}</h2>
          <button type="button" class="ee-iconbtn" data-action="close-dialog" aria-label="关闭">${icon('x')}</button>
        </div>
        <div class="ee-modal-body">
          <div>
            <div class="ee-dialog-label">
              <label for="ee-poll-question">投票问题</label>
              <span class="ee-count" data-count="poll-question">${len(d.question)}/60</span>
            </div>
            <input id="ee-poll-question" class="ee-input" data-bind="poll-question" maxlength="60" value="${esc(d.question)}" placeholder="例如：期末周你更愿意在哪自习？">
          </div>
          <div class="ee-dialog-row">
            <div>
              <div class="ee-dialog-label"><span>选择方式</span></div>
              <div class="ee-seg ee-seg-block" role="radiogroup" aria-label="选择方式">
                <button type="button" role="radio" aria-checked="${!d.multi}" class="${!d.multi ? 'is-active' : ''}" data-action="poll-multi" data-multi="0">单选</button>
                <button type="button" role="radio" aria-checked="${d.multi}" class="${d.multi ? 'is-active' : ''}" data-action="poll-multi" data-multi="1">多选</button>
              </div>
            </div>
            <div>
              <div class="ee-dialog-label"><label for="ee-poll-duration">截止时间</label></div>
              <select id="ee-poll-duration" class="ee-select" data-bind="poll-duration">
                ${POLL_DURATIONS.map((item) => `<option value="${item.value}" ${d.duration === item.value ? 'selected' : ''}>${item.label}</option>`).join('')}
              </select>
            </div>
          </div>
          <div style="margin-top:14px">
            <div class="ee-dialog-label">
              <span>选项</span>
              <span class="ee-count">2–8 项，每项 30 字内</span>
            </div>
            <div class="ee-poll-opts-edit">
              ${d.options.map((option, index) => `<div class="ee-opt-edit-row">
                <span class="ee-opt-letter">${String.fromCharCode(65 + index)}</span>
                <input class="ee-input" data-bind="poll-option" data-index="${index}" maxlength="30" value="${esc(option)}" placeholder="选项 ${String.fromCharCode(65 + index)}" aria-label="选项 ${String.fromCharCode(65 + index)}">
                <button type="button" class="ee-iconbtn is-danger" data-action="poll-remove-option" data-index="${index}" aria-label="移除选项 ${String.fromCharCode(65 + index)}" ${d.options.length <= 2 ? 'disabled' : ''}>${icon('x')}</button>
              </div>`).join('')}
            </div>
            <div class="ee-poll-edit-foot">
              <button type="button" class="ee-text-btn" data-action="poll-add-option" ${d.options.length >= 8 ? 'disabled' : ''}>${icon('plus')} 添加选项</button>
              <span class="ee-poll-edit-count">${d.options.length}/8</span>
            </div>
          </div>
          ${d.error ? `<div class="ee-error-box">${esc(d.error)}</div>` : ''}
        </div>
        <div class="ee-modal-foot">
          <button type="button" class="ee-btn ee-btn-outline" data-action="close-dialog">取消</button>
          <button type="button" class="ee-btn ee-btn-brand" data-action="poll-save" id="ee-poll-save" ${disabled ? 'disabled' : ''}>保存</button>
        </div>
      </div>
    </div>`;
  }

  function renderMusicDialogResult(d) {
    if (d.status === 'loading') {
      return `<div class="ee-parse-result"><div class="ee-parse-state"><span class="ee-spinner"></span> 正在解析链接…</div></div>`;
    }
    if (d.status === 'success' && d.result) {
      return `<div class="ee-parse-result">
        <div class="ee-parse-preview">
          <div class="ee-prev ee-prev-music" style="border:0;background:transparent;padding:0">
            <span class="ee-music-art">${icon('music')}</span>
            <div class="ee-prev-music-main">
              <span class="ee-prev-title">${esc(d.result.title)}</span>
              <div class="ee-prev-meta">${esc(d.result.artist || '')}${d.result.artist ? ' · ' : ''}${esc(d.result.provider)}</div>
            </div>
            <span class="ee-badge ee-badge-brand">${esc(d.result.provider)}</span>
          </div>
        </div>
      </div>`;
    }
    if (d.status === 'fallback' && d.result) {
      return `<div class="ee-parse-result">
        <div class="ee-parse-preview">
          <div class="ee-link-card" style="margin-top:0">
            <span class="ee-music-art is-link">${icon('link')}</span>
            <span class="ee-link-card-main">
              <span class="ee-link-card-title">${esc(d.result.domain || domainOf(d.result.url) || d.result.url)}</span>
              <span class="ee-link-card-url">${esc(d.result.url)}</span>
            </span>
            <span class="ee-badge">外链卡片</span>
          </div>
        </div>
        <div class="ee-parse-state is-warn">${icon('info')}<span>未能解析音乐信息，将作为外链卡片显示</span></div>
      </div>`;
    }
    return '';
  }

  function renderMusicDialog() {
    const d = state.editor.drafts.music;
    const loading = d.status === 'loading';
    const ready = d.status === 'success' || d.status === 'fallback';
    const editing = Boolean(state.editor.extensions.music);
    const confirmLabel = editing
      ? '保存'
      : d.status === 'success'
        ? '添加音乐'
        : d.status === 'fallback'
          ? '添加外链卡片'
          : '添加';
    return `<div class="ee-backdrop" data-backdrop>
      <div class="ee-modal" role="dialog" aria-modal="true" aria-labelledby="ee-music-dialog-title">
        <div class="ee-modal-head">
          <h2 id="ee-music-dialog-title">${state.editor.extensions.music ? '修改音乐' : '添加音乐'}</h2>
          <button type="button" class="ee-iconbtn" data-action="close-dialog" aria-label="关闭">${icon('x')}</button>
        </div>
        <div class="ee-modal-body">
          <div class="ee-dialog-label"><label for="ee-music-url">音乐链接</label></div>
          <div class="ee-music-url-row">
            <input id="ee-music-url" class="ee-input" data-bind="music-url" type="url" value="${esc(d.url)}" placeholder="粘贴音乐平台分享链接" ${loading ? 'disabled' : ''}>
            <button type="button" class="ee-btn ee-btn-outline" data-action="music-parse" ${loading ? 'disabled' : ''}>
              ${loading ? '<span class="ee-spinner"></span> 解析中' : '解析'}
            </button>
          </div>
          <p class="ee-dialog-hint">支持 Meting 解析的平台链接；解析失败会自动转为外链卡片。</p>
          ${d.error ? `<div class="ee-error-box">${esc(d.error)}</div>` : ''}
          <div id="ee-music-result">${renderMusicDialogResult(d)}</div>
        </div>
        <div class="ee-modal-foot">
          <button type="button" class="ee-btn ee-btn-outline" data-action="close-dialog">取消</button>
          <button type="button" class="ee-btn ee-btn-brand" data-action="music-confirm" id="ee-music-confirm" ${ready ? '' : 'disabled'}>${confirmLabel}</button>
        </div>
      </div>
    </div>`;
  }

  function filteredQuoteItems(d) {
    const q = d.query.trim().toLowerCase();
    return QUOTE_ITEMS.filter((item) => {
      if (d.type !== 'all' && item.type !== d.type) return false;
      if (!q) return true;
      return `${item.title} ${item.meta}`.toLowerCase().includes(q);
    });
  }

  function renderQuoteRows(d) {
    const items = filteredQuoteItems(d);
    if (!items.length) {
      return `<div class="ee-qempty">没有找到相关内容</div>`;
    }
    return items.map((item) => {
      const selected = d.selectedId === item.id;
      return `<button type="button" class="ee-qrow${selected ? ' is-selected' : ''}" data-action="quote-select" data-id="${esc(item.id)}">
        ${renderQuoteIcon(item, 'ee-qrow-ico')}
        <span class="ee-qrow-main">
          <span class="ee-qrow-title">${esc(item.title)}</span>
          <span class="ee-qrow-meta">${esc(item.meta)}</span>
        </span>
        <span class="ee-qradio">${selected ? icon('check') : ''}</span>
      </button>`;
    }).join('');
  }

  function renderQuoteDialog() {
    const d = state.editor.drafts.quote;
    const tabs = [
      { value: 'all', label: '全部' },
      { value: 'post', label: '帖子' },
      { value: 'product', label: '商品' },
      { value: 'lost', label: '失物' },
      { value: 'rating', label: '评分' },
    ];
    return `<div class="ee-backdrop" data-backdrop>
      <div class="ee-modal" role="dialog" aria-modal="true" aria-labelledby="ee-quote-dialog-title">
        <div class="ee-modal-head">
          <h2 id="ee-quote-dialog-title">引用内容</h2>
          <button type="button" class="ee-iconbtn" data-action="close-dialog" aria-label="关闭">${icon('x')}</button>
        </div>
        <div class="ee-modal-body">
          <div class="ee-search-wrap">
            ${icon('search')}
            <input class="ee-input" data-bind="quote-query" value="${esc(d.query)}" placeholder="搜索帖子、商品、失物、评分对象" aria-label="搜索可引用内容">
          </div>
          <div class="ee-seg ee-seg-sm ee-quote-tabs" role="tablist" aria-label="引用类型">
            ${tabs.map((tab) => `<button type="button" role="tab" aria-selected="${d.type === tab.value}" class="${d.type === tab.value ? 'is-active' : ''}" data-action="quote-type" data-type="${tab.value}">${tab.label}</button>`).join('')}
          </div>
          <div class="ee-qlist" id="ee-quote-list">${renderQuoteRows(d)}</div>
        </div>
        <div class="ee-modal-foot">
          <button type="button" class="ee-btn ee-btn-outline" data-action="close-dialog">取消</button>
          <button type="button" class="ee-btn ee-btn-brand" data-action="quote-confirm" id="ee-quote-confirm" ${d.selectedId ? '' : 'disabled'}>引用</button>
        </div>
      </div>
    </div>`;
  }

  /* ---------- 详情页渲染 ---------- */

  function detailPollBase() {
    if (state.detail.preset === 'multi') return BASE_POLLS.multi;
    if (state.detail.preset === 'closed') return BASE_POLLS.closed;
    return BASE_POLLS.single;
  }

  function detailPollView() {
    const base = detailPollBase();
    const counts = base.options.map((option) => option.count);
    let total = base.total;
    let myVotes = [];
    if (base.multi) {
      if (Array.isArray(state.detail.multiCommitted)) {
        myVotes = state.detail.multiCommitted;
        for (const index of myVotes) {
          if (counts[index] !== undefined) counts[index] += 1;
        }
        total += 1;
      }
    } else if (state.detail.voted !== null && base.options[state.detail.voted]) {
      myVotes = [state.detail.voted];
      counts[state.detail.voted] += 1;
      total += 1;
    }
    const showResults = base.closed || myVotes.length > 0;
    return {
      ...base,
      counts,
      total,
      myVotes,
      showResults,
    };
  }

  function renderDetailPoll() {
    const poll = detailPollView();
    const editable = !poll.closed;
    const multiDraft = poll.multi && editable && !poll.showResults;
    const head = `<div class="ee-poll-head">
      <span class="ee-poll-ico">${icon('bar-chart')}</span>
      <span class="ee-poll-label">投票</span>
      <span class="ee-badge">${poll.multi ? '多选' : '单选'}</span>
      <span class="ee-badge">${esc(poll.closes)}</span>
      ${poll.showResults ? `<span class="ee-poll-count">${poll.total} 人参与</span>` : ''}
    </div>`;
    let optionsHtml = '';
    if (!poll.showResults) {
      optionsHtml = `<div class="ee-poll-opts">
        ${poll.options.map((option, index) => {
          if (multiDraft) {
            const checked = state.detail.multiSelected.includes(index);
            return `<button type="button" class="ee-poll-opt" role="checkbox" aria-checked="${checked}" data-action="poll-toggle-multi" data-index="${index}">
              <span class="ee-poll-opt-main">
                <span class="ee-poll-mark is-box">${checked ? icon('check') : ''}</span>
                <span class="ee-poll-opt-label">${esc(option.label)}</span>
              </span>
            </button>`;
          }
          return `<button type="button" class="ee-poll-opt" data-action="poll-vote" data-index="${index}">
            <span class="ee-poll-opt-main">
              <span class="ee-poll-mark">${''}</span>
              <span class="ee-poll-opt-label">${esc(option.label)}</span>
            </span>
          </button>`;
        }).join('')}
      </div>`;
    } else {
      optionsHtml = `<div class="ee-poll-opts">
        ${poll.options.map((option, index) => {
          const pct = poll.total > 0 ? clampPercent((poll.counts[index] / poll.total) * 100) : 0;
          const mine = poll.myVotes.includes(index);
          const canChange = editable && !poll.multi;
          const attrs = canChange
            ? ` data-action="poll-vote" data-index="${index}"`
            : '';
          return `<button type="button" class="ee-poll-opt is-result${canChange ? ' is-changeable' : ''}${mine ? ' is-mine' : ''}"${attrs} ${canChange ? '' : 'disabled'}>
            <span class="ee-poll-bar" style="width:${pct}%"></span>
            <span class="ee-poll-opt-main">
              ${mine ? `<span class="ee-poll-mark${poll.multi ? ' is-box' : ''}">${icon('check')}</span>` : ''}
              <span class="ee-poll-opt-label">${esc(option.label)}</span>
            </span>
            <span class="ee-poll-pct">${pct}%</span>
          </button>`;
        }).join('')}
      </div>`;
    }
    let extra = '';
    if (multiDraft) {
      extra = `<div class="ee-poll-submit">
        <button type="button" class="ee-btn ee-btn-brand" data-action="poll-submit-multi" ${state.detail.multiSelected.length ? '' : 'disabled'}>提交投票</button>
      </div>`;
    }
    let foot = '';
    if (multiDraft) {
      foot = `<div class="ee-poll-foot"><span>可多选 · 提交后显示结果</span></div>`;
    } else if (poll.closed) {
      foot = `<div class="ee-poll-foot"><span>投票已截止</span></div>`;
    } else if (poll.multi) {
      foot = `<div class="ee-poll-foot"><span>已提交 · 结果公开</span><button type="button" class="ee-text-btn" data-action="poll-change-multi">修改选择</button></div>`;
    } else if (poll.showResults) {
      foot = `<div class="ee-poll-foot"><span>点击其他选项可改票</span></div>`;
    } else {
      foot = `<div class="ee-poll-foot"><span>投票后可见结果 · 可改票</span></div>`;
    }
    return `<div class="ee-poll">
      ${head}
      <h3 class="ee-poll-q">${esc(poll.question)}</h3>
      ${optionsHtml}
      ${extra}
      ${foot}
    </div>`;
  }

  function renderDetailMusic() {
    if (state.detail.preset === 'music-link') {
      return renderLinkCard(
        { url: 'https://music.163.com/song?id=186016', domain: 'music.163.com' },
        { link: true },
      );
    }
    const ui = state.musicUi;
    return `<div class="ee-music-card">
      <span class="ee-music-art">${icon('music')}</span>
      <div class="ee-music-main">
        <div class="ee-music-title-row">
          <span class="ee-music-title">晴天</span>
          <span class="ee-music-by">周杰伦 · 网易云音乐</span>
        </div>
        <div class="ee-music-progress">
          <input class="ee-music-range" type="range" min="0" max="100" value="${ui.progress}" style="--p:${ui.progress}%" data-bind="music-range" aria-label="播放进度">
          <span class="ee-music-time" data-music-time>${currentMusicTime(ui.progress)} / ${musicDurationLabel()}</span>
        </div>
      </div>
      <button type="button" class="ee-music-play${ui.playing ? ' is-playing' : ''}" data-action="music-toggle" aria-label="${ui.playing ? '暂停' : '播放 晴天'}">
        ${ui.playing ? icon('pause') : icon('play', 'is-play')}
      </button>
    </div>`;
  }

  function renderDetailQuote() {
    if (state.detail.preset === 'quote-missing') {
      return `<div class="ee-quote-card is-missing">
        <span class="ee-quote-ico">${icon('quote')}</span>
        <span class="ee-quote-card-main">
          <span class="ee-quote-card-kicker">${icon('quote')} 引用</span>
          <span class="ee-quote-card-title">引用的内容已删除</span>
          <span class="ee-quote-card-meta">原内容不可见</span>
        </span>
      </div>`;
    }
    const idByPreset = {
      images: 'prod-88',
      bilibili: 'post-1042',
      douyin: 'lost-32',
      'music-link': 'rating-12',
      multi: 'prod-88',
      closed: 'prod-88',
    };
    const quote = getQuote(idByPreset[state.detail.preset] || 'prod-88') || QUOTE_ITEMS[2];
    const meta = QUOTE_TYPES[quote.type] || QUOTE_TYPES.post;
    return `<button type="button" class="ee-quote-card" data-action="toast" data-toast="打开引用内容（原型演示）">
      ${renderQuoteIcon(quote)}
      <span class="ee-quote-card-main">
        <span class="ee-quote-card-kicker">${icon('quote')} 引用 · ${meta.label}</span>
        <span class="ee-quote-card-title">${esc(quote.title)}</span>
        <span class="ee-quote-card-meta">${esc(quote.meta)}</span>
      </span>
      ${icon('arrow-up-right')}
    </button>`;
  }

  function renderDetailVideo() {
    const isDouyin = state.detail.preset === 'douyin';
    const video = isDouyin
      ? {
          provider: '抖音',
          title: '二食堂新窗口试吃',
          cover: IMG + 'noodles.svg',
          portrait: true,
        }
      : {
          provider: '哔哩哔哩',
          title: '期末周图书馆四楼实拍：插座和空位情况',
          cover: IMG + 'library.svg',
          portrait: false,
        };
    return `<div class="ee-video-embed${video.portrait ? ' is-portrait' : ''}">
      <button type="button" class="ee-embed-stage ${video.portrait ? 'is-portrait' : 'is-landscape'}" data-action="toast" data-toast="在真实页面中嵌入 ${video.provider} 官方播放器（原型演示）">
        <img src="${esc(video.cover)}" alt="">
        <span class="ee-embed-provider">${icon('video')} ${esc(video.provider)}</span>
        <span class="ee-play-circle">${icon('play', 'is-play')}</span>
      </button>
      <div class="ee-embed-foot">
        <span class="ee-embed-foot-provider">${esc(video.provider)}</span>
        <span class="ee-embed-foot-title">${esc(video.title)}</span>
        <button type="button" class="ee-iconbtn" data-action="toast" data-toast="在原平台打开（原型演示）" aria-label="在原平台打开">${icon('external-link')}</button>
      </div>
    </div>`;
  }

  function renderDetailMedia() {
    if (state.detail.preset === 'bilibili' || state.detail.preset === 'douyin') {
      return renderDetailVideo();
    }
    return `<div class="ee-post-images is-two">
      ${[
        { src: IMG + 'library.svg', alt: '图书馆四楼靠窗' },
        { src: IMG + 'notes.svg', alt: '自习笔记' },
      ].map((image, index) => `<button type="button" data-action="toast" data-toast="放大查看图片（原型演示）" aria-label="放大查看图片 ${index + 1}">
        <img src="${esc(image.src)}" alt="${esc(image.alt)}">
      </button>`).join('')}
    </div>`;
  }

  function renderHotSidebar() {
    return `<aside class="ee-detail-aside">
      <div class="ee-side-card">
        <div class="ee-side-head">
          <h2 class="ee-side-title">${icon('bar-chart')} 热门帖子</h2>
        </div>
        <ol class="ee-side-list">
          ${HOT_POSTS.map((item, index) => `<li>
            <button type="button" class="ee-side-post" data-action="toast" data-toast="打开热门帖子（原型演示）">
              <span class="ee-side-post-index">${String(index + 1).padStart(2, '0')}</span>
              <span class="ee-side-post-title">${esc(item.title)}</span>
            </button>
          </li>`).join('')}
        </ol>
      </div>
    </aside>`;
  }

  function renderDetail() {
    const liked = state.detail.liked;
    return `<div class="ee-detail">
      <div class="ee-detail-grid">
        <div class="ee-detail-main">
          <button type="button" class="ee-back" data-action="toast" data-toast="返回上一页（原型演示）">${icon('chevron-left')} 返回</button>
          <article class="ee-article">
            <header class="ee-article-head">
              <span class="ee-avatar">${icon('user')}</span>
              <div class="ee-article-author">
                <div class="ee-article-author-main">
                  <span class="ee-article-name">林知夏</span>
                  <span class="ee-article-time">12-26 09:12</span>
                </div>
              </div>
              <button type="button" class="ee-iconbtn" data-action="toast" data-toast="更多操作（原型演示）" aria-label="帖子更多操作">${icon('more')}</button>
            </header>
            <h1 class="ee-article-title">${DETAIL_TITLE}</h1>
            <p class="ee-article-body">${esc(DETAIL_CONTENT)}</p>
            ${renderDetailMedia()}
            ${renderDetailPoll()}
            ${renderDetailMusic()}
            ${renderDetailQuote()}
            <footer class="ee-article-foot">
              <button type="button" class="ee-like-btn${liked ? ' is-liked' : ''}" data-action="like-toggle" aria-pressed="${liked}">
                ${icon('heart', liked ? 'is-fill' : '')}
                <span>${liked ? 9 : 8}</span>
              </button>
              <button type="button" class="ee-foot-ghost" data-action="toast" data-toast="链接已复制（原型演示）">${icon('message-circle')} 分享</button>
              <span class="ee-foot-ghost" style="pointer-events:none">${icon('message-circle')} 3</span>
            </footer>
          </article>

          <section class="ee-comments">
            <div class="ee-comments-head">
              <h2>评论</h2>
              <span>3</span>
            </div>
            <div class="ee-comment">
              <span class="ee-avatar">${icon('user')}</span>
              <div class="ee-comment-main">
                <div class="ee-comment-meta"><span class="ee-comment-name">陈屿</span><span class="ee-comment-time">12-26 09:20</span></div>
                <p class="ee-comment-text">我也常去四楼，靠窗那排下午确实晒，三点以后会换到中间。</p>
              </div>
            </div>
            <div class="ee-comment">
              <span class="ee-avatar">${icon('user')}</span>
              <div class="ee-comment-main">
                <div class="ee-comment-meta"><span class="ee-comment-name">周予</span><span class="ee-comment-time">12-26 09:24</span></div>
                <p class="ee-comment-text">二教空教室最近人少，插座也够用，推荐。</p>
              </div>
            </div>
            <div class="ee-comment is-reply">
              <span class="ee-avatar">${icon('user')}</span>
              <div class="ee-comment-main">
                <div class="ee-comment-meta"><span class="ee-comment-name">林知夏</span><span class="ee-comment-time">12-26 09:28</span></div>
                <p class="ee-comment-text">收到，下午去看看。</p>
              </div>
            </div>
            <div class="ee-comment-composer">
              <textarea class="ee-textarea" data-bind="comment-input" rows="1" placeholder="说点什么…">${esc(state.detail.commentText)}</textarea>
              <button type="button" class="ee-btn ee-btn-brand" data-action="toast" data-toast="评论已提交（原型演示）">发布</button>
            </div>
          </section>
        </div>
        ${renderHotSidebar()}
      </div>
    </div>`;
  }

  /* ---------- 信息流卡片 ---------- */

  function renderFeedChips(chips) {
    if (!chips || !chips.length) return '';
    return `<div class="ee-extchips">
      ${chips.map((chip) => `<span class="ee-extchip${chip.tone === 'poll' ? ' is-poll' : ''}">${icon(chip.icon)}<span>${esc(chip.label)}</span></span>`).join('')}
    </div>`;
  }

  function renderFeedCard(card) {
    const media = card.images
      ? `<div class="ee-pc-media"><div class="ee-pc-media-grid${card.images.length === 2 ? ' is-two' : ''}">
          ${card.images.map((image) => `<div class="ee-pc-media-cell${card.images.length === 2 ? ' is-two' : ''}"><img src="${esc(image)}" alt=""></div>`).join('')}
        </div></div>`
      : card.video
        ? `<div class="ee-pc-media"><div class="ee-pc-video">
            <img src="${esc(card.video.cover)}" alt="">
            <span class="ee-pc-video-tag">${esc(card.video.provider)}</span>
            <span class="ee-play-circle">${icon('play', 'is-play')}</span>
          </div></div>`
        : '';
    return `<article class="ee-post-card" data-action="open-detail" data-preset="${card.preset}" tabindex="0">
      <header class="ee-pc-head">
        <span class="ee-avatar">${icon('user')}</span>
        <div class="ee-pc-author">
          <span class="ee-pc-name">${esc(card.author)}</span>
          <span class="ee-pc-time">${esc(card.time)}</span>
        </div>
      </header>
      <h2 class="ee-pc-title">${esc(card.title)}</h2>
      <p class="ee-pc-excerpt">${esc(card.excerpt)}</p>
      ${renderFeedChips(card.chips)}
      ${media}
      <footer class="ee-pc-foot">
        <span class="ee-pc-stat">${icon('heart')} ${card.likes}</span>
        <span class="ee-pc-stat">${icon('message-circle')} ${card.comments}</span>
      </footer>
    </article>`;
  }

  function renderFeed() {
    const cards = [
      {
        author: '林知夏',
        time: '12-26 09:12',
        title: '图书馆四楼靠窗位置实测：插座、安静程度和最佳时段',
        excerpt: '这几天在四楼靠窗那排自习，顺手记录了一下实际情况，给期末周要占座的同学参考。',
        chips: [
          { icon: 'bar-chart', label: '投票 · 12 人参与', tone: 'poll' },
          { icon: 'music', label: '音乐 · 晴天' },
          { icon: 'quote', label: '引用 · 商品' },
        ],
        images: [IMG + 'library.svg', IMG + 'notes.svg', IMG + 'books.svg'],
        likes: 8,
        comments: 3,
        preset: 'images',
      },
      {
        author: '周予',
        time: '12-26 08:40',
        title: '二食堂新窗口试吃，顺便剪了一小段',
        excerpt: '新开的窗口人不算多，中午排了五分钟。味道还可以，就是有点咸。',
        chips: [
          { icon: 'video', label: '外链视频 · 哔哩哔哩' },
          { icon: 'bar-chart', label: '投票 · 8 人参与', tone: 'poll' },
        ],
        video: { cover: IMG + 'noodles.svg', provider: '哔哩哔哩' },
        likes: 12,
        comments: 5,
        preset: 'bilibili',
      },
      {
        author: '陈屿',
        time: '12-25 22:18',
        title: '求一本《数据结构》教材，旧一点也没关系',
        excerpt: '下周开课要用，有闲置的同学可以带价来。',
        chips: [{ icon: 'quote', label: '引用 · 评分对象' }],
        likes: 5,
        comments: 1,
        preset: 'images',
      },
    ];
    return `<div class="ee-feed">
      <div class="ee-feed-head">
        <div>
          <h1>发帖墙</h1>
          <p>校内最新帖子</p>
        </div>
      </div>
      <div class="ee-seg ee-seg-sm ee-feed-tabs" role="tablist" aria-label="排序方式">
        <button type="button" role="tab" aria-selected="${state.feed.sort === 'latest'}" class="${state.feed.sort === 'latest' ? 'is-active' : ''}" data-action="feed-sort" data-sort="latest">最新</button>
        <button type="button" role="tab" aria-selected="${state.feed.sort === 'hot'}" class="${state.feed.sort === 'hot' ? 'is-active' : ''}" data-action="feed-sort" data-sort="hot">热门</button>
      </div>
      <div class="ee-feed-layout">
        <div class="ee-feed-list">
          ${cards.map(renderFeedCard).join('')}
        </div>
        ${renderHotSidebar().replace('ee-detail-aside', 'ee-detail-aside ee-feed-aside')}
      </div>
    </div>`;
  }

  /* ---------- 微信 Bot 卡片 ---------- */

  function renderWechatComments() {
    return `<section class="wc-comments">
      <div class="wc-comments-head">
        <span class="wc-comments-title">评论</span>
        <span class="wc-comments-count">2</span>
      </div>
      <div class="wc-comment-list">
        <div class="wc-comment">
          <span class="wc-avatar wc-avatar--sm" aria-hidden="true">${wcIcon('user')}</span>
          <div class="wc-comment-main">
            <div class="wc-comment-meta"><span class="wc-comment-author">陈屿</span></div>
            <p class="wc-comment-text">我也常去四楼，靠窗那排下午确实晒，三点以后会换到中间。</p>
          </div>
        </div>
        <div class="wc-comment">
          <span class="wc-avatar wc-avatar--sm" aria-hidden="true">${wcIcon('user')}</span>
          <div class="wc-comment-main">
            <div class="wc-comment-meta"><span class="wc-comment-author">周予</span></div>
            <p class="wc-comment-text">二教空教室最近人少，插座也够用，推荐。</p>
          </div>
        </div>
      </div>
    </section>`;
  }

  function renderWechatPoll() {
    const options = [
      { label: '图书馆四楼靠窗', pct: 50 },
      { label: '二教空教室', pct: 25 },
      { label: '宿舍书桌', pct: 17 },
      { label: '东区咖啡角', pct: 8 },
    ];
    return `<section class="wc-ext-block">
      <div class="wc-ext-kicker">
        ${wcIcon('bar-chart')}<strong>投票</strong> · 单选
        <span class="wc-ext-kicker-right">12 人参与</span>
      </div>
      <h3 class="wc-ext-poll-q">期末周你更愿意在哪自习？</h3>
      <div class="wc-ext-poll-opts">
        ${options.map((option) => `<div class="wc-ext-poll-opt">
          <div class="wc-ext-poll-row">
            <span class="wc-ext-poll-label">${esc(option.label)}</span>
            <span class="wc-ext-poll-pct">${option.pct}%</span>
          </div>
          <div class="wc-ext-poll-track"><div class="wc-ext-poll-fill" style="width:${option.pct}%"></div></div>
        </div>`).join('')}
      </div>
      <div class="wc-ext-poll-foot">在网页参与投票 · 7 天后截止</div>
    </section>`;
  }

  function renderWechatMusic() {
    return `<section class="wc-ext-block">
      <div class="wc-ext-music">
        <span class="wc-ext-art">${wcIcon('music')}</span>
        <div class="wc-ext-music-main">
          <strong class="wc-ext-music-title">晴天</strong>
          <div class="wc-ext-music-meta">周杰伦 · 网易云音乐</div>
        </div>
        <span class="wc-ext-music-tag">${wcIcon('music')} 音乐</span>
      </div>
    </section>`;
  }

  function renderWechatQuote() {
    return `<section class="wc-ext-block">
      <div class="wc-ext-quote">
        <span class="wc-ext-quote-thumb"><img src="${IMG}lamp.svg" alt=""></span>
        <div class="wc-ext-quote-main">
          <div class="wc-ext-quote-kicker">${wcIcon('quote')} 引用 · 商品</div>
          <strong class="wc-ext-quote-title">九成新台灯，三档调光</strong>
          <div class="wc-ext-quote-meta">陈屿 · ¥35（可议）</div>
        </div>
      </div>
    </section>`;
  }

  function renderWechatCard() {
    return `<div class="wc-card wc-s-a ee-wc-card">
      <div class="wc-sheet">
        <header class="wc-head">
          <div class="wc-author">
            <span class="wc-avatar" aria-hidden="true">${wcIcon('user')}</span>
            <div class="wc-author-text">
              <span class="wc-name">林知夏</span>
              <span class="wc-time">12-26 09:12</span>
            </div>
          </div>
          <div class="wc-head-right">
            <span class="wc-stat">8 赞 · 2 评论</span>
            <span class="wc-badge wc-badge--id">帖子 #1042</span>
          </div>
        </header>
        <div class="wc-title-zone">
          <h2 class="wc-title">图书馆四楼靠窗位置实测：插座、安静程度和最佳时段</h2>
          <p class="wc-body">这几天在四楼靠窗那排自习，顺手记录了一下实际情况，给期末周要占座的同学参考。靠窗一排几乎每个座位下面都有插座，下午两点前基本都有空位；三点以后阳光会晒进来。</p>
        </div>
        <div class="wc-ext-media">
          <div class="wc-media wc-media--1 is-video">
            <figure class="wc-media-item">
              <img src="${IMG}library.svg" alt="">
              <span class="wc-video-pill">${wcIcon('play')}01:42</span>
            </figure>
          </div>
          <span class="wc-ext-media-tag">${wcIcon('video')} 外链视频 · 哔哩哔哩</span>
        </div>
        ${renderWechatPoll()}
        ${renderWechatMusic()}
        ${renderWechatQuote()}
        ${renderWechatComments()}
      </div>
    </div>`;
  }

  function renderWechat() {
    return `<div class="ee-wechat">
      <p class="ee-wc-note">微信 Bot 图片卡片 · 1440px 原图等比缩放（固定浅色，手机与桌面共用）</p>
      <div class="ee-wc-stage">
        <div class="ee-wc-mount" id="ee-wc-mount">
          <div class="ee-wc-inner" id="ee-wc-inner">${renderWechatCard()}</div>
        </div>
      </div>
    </div>`;
  }

  /* ---------- 渲染入口 / 壳 ---------- */

  const VIEW_TABS = [
    { key: 'editor', label: '发帖编辑器' },
    { key: 'detail', label: '帖子详情' },
    { key: 'feed', label: '信息流卡片' },
    { key: 'wechat', label: '微信 Bot 卡片' },
  ];

  function renderTabs() {
    const tabsEl = document.getElementById('ee-view-tabs');
    if (!tabsEl) return;
    tabsEl.innerHTML = VIEW_TABS.map((tab) => `<button type="button" role="tab" aria-selected="${state.view === tab.key}" class="${state.view === tab.key ? 'is-active' : ''}" data-view-opt="${tab.key}">${tab.label}</button>`).join('');
    const hintEl = document.getElementById('ee-view-hint');
    if (hintEl) {
      const view = VIEW_TABS.find((tab) => tab.key === state.view) || VIEW_TABS[0];
      hintEl.textContent = `${state.platform === 'desktop' ? '桌面端 · 1180px 画框' : '手机端 · 390px 画框'} · ${view.label}`;
    }
    document.querySelectorAll('[data-platform-opt]').forEach((button) => {
      const active = button.dataset.platformOpt === state.platform;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function renderSubcontrols() {
    const el = document.getElementById('ee-subcontrols');
    if (!el) return;
    if (state.view === 'detail') {
      el.innerHTML = `<div class="ee-sub-group">
        <span class="ee-sub-label">详情示例</span>
        ${DETAIL_PRESETS.map((preset) => `<button type="button" class="ee-sub-pill${state.detail.preset === preset.key ? ' is-active' : ''}" data-action="detail-preset" data-preset="${preset.key}">${preset.label}</button>`).join('')}
      </div>
      <p class="ee-sub-hint">投票可直接点击；切换示例查看外链视频、音乐降级、多选与引用形态</p>`;
      return;
    }
    if (state.view === 'editor') {
      el.innerHTML = `<p class="ee-sub-hint">扩展按钮打开图形化编辑；图片 / 上传视频 / 视频链接三选一；音乐解析失败自动降级为外链卡片</p>`;
      return;
    }
    if (state.view === 'feed') {
      el.innerHTML = `<p class="ee-sub-hint">信息流卡片只展示扩展摘要；点击卡片进入详情示例</p>`;
      return;
    }
    el.innerHTML = `<p class="ee-sub-hint">1440px 固定浅色图稿；含外链视频、投票、音乐与引用</p>`;
  }

  function mountWechat() {
    const mount = document.getElementById('ee-wc-mount');
    const inner = document.getElementById('ee-wc-inner');
    if (!mount || !inner) return;
    const stage = mount.closest('.ee-wc-stage');
    if (!stage) return;
    const available = Math.max(220, stage.clientWidth - 36);
    const width = state.platform === 'mobile' ? available : Math.min(available, 1040);
    const scale = width / 1440;
    mount.style.width = `${width}px`;
    inner.style.width = '1440px';
    inner.style.transform = `scale(${scale})`;
    const resize = () => {
      mount.style.height = `${Math.ceil(inner.scrollHeight * scale)}px`;
    };
    requestAnimationFrame(resize);
    window.setTimeout(resize, 120);
    window.setTimeout(resize, 360);
  }

  function render() {
    document.documentElement.dataset.eePlatform = state.platform;
    const frame = document.getElementById('ee-frame');
    if (!frame) return;
    frame.dataset.platform = state.platform;
    renderTabs();
    renderSubcontrols();
    let html = '';
    if (state.view === 'editor') html = renderEditor();
    else if (state.view === 'detail') html = renderDetail();
    else if (state.view === 'feed') html = renderFeed();
    else html = renderWechat();
    frame.innerHTML = html;
    if (state.view === 'wechat') {
      requestAnimationFrame(mountWechat);
    }
  }

  /* ---------- 弹层与业务交互 ---------- */

  function openPollDialog() {
    const current = state.editor.extensions.poll;
    state.editor.drafts.poll = current
      ? { question: current.question, multi: current.multi, duration: current.duration, options: [...current.options], error: '' }
      : { question: '', multi: false, duration: '7d', options: ['', ''], error: '' };
    state.editor.dialog = 'poll';
    render();
    window.setTimeout(() => document.getElementById('ee-poll-question')?.focus(), 20);
  }

  function collectPollDraft() {
    const d = state.editor.drafts.poll;
    if (!d) return;
    const question = document.getElementById('ee-poll-question');
    if (question) d.question = question.value;
    document.querySelectorAll('[data-bind="poll-option"]').forEach((input) => {
      const index = Number(input.dataset.index);
      if (index >= 0 && index < d.options.length) d.options[index] = input.value;
    });
  }

  function updatePollSaveState() {
    const d = state.editor.drafts.poll;
    if (!d) return;
    const questionCount = document.querySelector('[data-count="poll-question"]');
    if (questionCount) questionCount.textContent = `${len(d.question)}/60`;
    const save = document.getElementById('ee-poll-save');
    if (save) save.disabled = !isPollDraftValid(d);
  }

  function openMusicDialog() {
    const current = state.editor.extensions.music;
    let draft;
    if (current) {
      if (current.kind === 'link') {
        draft = { url: current.url || '', status: 'fallback', result: { ...current }, error: '', token: 0 };
      } else {
        draft = { url: current.url || '', status: 'success', result: { ...current }, error: '', token: 0 };
      }
    } else {
      draft = { url: '', status: 'idle', result: null, error: '', token: 0 };
    }
    state.editor.drafts.music = draft;
    state.editor.dialog = 'music';
    render();
    window.setTimeout(() => document.getElementById('ee-music-url')?.focus(), 20);
  }

  function openQuoteDialog() {
    const current = state.editor.extensions.quote;
    state.editor.drafts.quote = {
      query: '',
      type: 'all',
      selectedId: current ? current.id : null,
    };
    state.editor.dialog = 'quote';
    render();
    window.setTimeout(() => {
      const input = document.querySelector('[data-bind="quote-query"]');
      if (input) input.focus();
    }, 20);
  }

  function parseMusicUrl(rawUrl) {
    const raw = String(rawUrl || '').trim();
    if (!raw) return { error: '请粘贴音乐链接' };
    let url;
    try {
      url = new URL(raw);
    } catch (_) {
      return { error: '请输入完整的链接地址' };
    }
    if (url.protocol !== 'https:' && url.protocol !== 'http:') {
      return { error: '请输入以 https:// 开头的链接' };
    }
    const host = url.hostname.replace(/^www\./, '').toLowerCase();
    if (raw.includes('fail') || /(^|\.)example\.com$/.test(host)) {
      return { kind: 'link', url: raw, domain: host || raw };
    }
    const providers = [
      { test: /(^|\.)music\.163\.com$|(^|\.)163\.com$/, name: '网易云音乐', title: '晴天', artist: '周杰伦' },
      { test: /(^|\.)y\.qq\.com$|(^|\.)qq\.com$/, name: 'QQ 音乐', title: '晴天', artist: '周杰伦' },
      { test: /(^|\.)kugou\.com$/, name: '酷狗音乐', title: '晴天', artist: '周杰伦' },
      { test: /(^|\.)kuwo\.cn$/, name: '酷我音乐', title: '晴天', artist: '周杰伦' },
      { test: /(^|\.)migu\.cn$/, name: '咪咕音乐', title: '晴天', artist: '周杰伦' },
      { test: /(^|\.)xiami\.com$/, name: '虾米音乐', title: '晴天', artist: '周杰伦' },
      { test: /(^|\.)spotify\.com$/, name: 'Spotify', title: '晴天', artist: '周杰伦' },
      { test: /(^|\.)music\.apple\.com$/, name: 'Apple Music', title: '晴天', artist: '周杰伦' },
      { test: /(^|\.)soundcloud\.com$/, name: 'SoundCloud', title: '晴天', artist: '周杰伦' },
    ];
    const provider = providers.find((item) => item.test.test(host));
    if (provider) {
      return { kind: 'player', provider: provider.name, title: provider.title, artist: provider.artist, url: raw };
    }
    return { kind: 'link', url: raw, domain: host || raw };
  }

  function parseVideoUrl(rawUrl) {
    const raw = String(rawUrl || '').trim();
    if (!raw) return { error: '请粘贴视频链接' };
    let url;
    try {
      url = new URL(raw);
    } catch (_) {
      return { error: '请输入完整的视频链接' };
    }
    if (url.protocol !== 'https:' && url.protocol !== 'http:') {
      return { error: '请输入视频页面链接' };
    }
    const host = url.hostname.replace(/^www\./, '').toLowerCase();
    if (host === 'bilibili.com' || host.endsWith('.bilibili.com') || host === 'b23.tv') {
      return {
        provider: '哔哩哔哩',
        title: '期末周图书馆四楼实拍：插座和空位情况',
        cover: IMG + 'library.svg',
        portrait: false,
        source: raw,
      };
    }
    if (host === 'douyin.com' || host.endsWith('.douyin.com') || host === 'iesdouyin.com') {
      return {
        provider: '抖音',
        title: '二食堂新窗口试吃',
        cover: IMG + 'noodles.svg',
        portrait: true,
        source: raw,
      };
    }
    if (host === 'youtube.com' || host.endsWith('.youtube.com') || host === 'youtu.be') {
      return {
        provider: 'YouTube',
        title: 'Campus Tour · 图书馆四楼',
        cover: IMG + 'library.svg',
        portrait: false,
        source: raw,
      };
    }
    return { error: '暂不支持该视频链接，请换 B 站或抖音链接' };
  }

  function closeDialog() {
    state.editor.dialog = null;
    render();
  }

  function setDetailPreset(preset) {
    state.detail.preset = preset;
    state.detail.voted = null;
    state.detail.multiSelected = [];
    state.detail.multiCommitted = null;
    render();
  }

  function showToast(message) {
    document.querySelectorAll('.ee-toast').forEach((node) => node.remove());
    const toast = document.createElement('div');
    toast.className = 'ee-toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    window.setTimeout(() => toast.remove(), 2000);
  }

  /* ---------- 事件 ---------- */

  function handleFrameAction(action, el) {
    switch (action) {
      case 'toast':
        showToast(el.dataset.toast || '原型演示');
        break;
      case 'media-mode':
        state.editor.mediaMode = el.dataset.mode;
        render();
        break;
      case 'video-parse': {
        const link = state.editor.videoLink;
        if (link.loading) return;
        const input = document.querySelector('[data-bind="video-url"]');
        if (input) link.url = input.value;
        const url = link.url;
        link.loading = true;
        link.error = '';
        link.result = null;
        render();
        const token = ++videoToken;
        window.setTimeout(() => {
          if (token !== videoToken) return;
          const result = parseVideoUrl(url);
          state.editor.videoLink.loading = false;
          if (result.error) {
            state.editor.videoLink.error = result.error;
            state.editor.videoLink.result = null;
          } else {
            state.editor.videoLink.result = result;
            state.editor.videoLink.error = '';
          }
          render();
        }, 260);
        break;
      }
      case 'video-clear':
        state.editor.videoLink.result = null;
        state.editor.videoLink.error = '';
        render();
        break;
      case 'open-poll':
        openPollDialog();
        break;
      case 'open-music':
        openMusicDialog();
        break;
      case 'open-quote':
        openQuoteDialog();
        break;
      case 'remove-poll':
        state.editor.extensions.poll = null;
        render();
        break;
      case 'remove-music':
        state.editor.extensions.music = null;
        render();
        break;
      case 'remove-quote':
        state.editor.extensions.quote = null;
        render();
        break;
      case 'close-dialog':
        closeDialog();
        break;
      case 'poll-multi':
        collectPollDraft();
        state.editor.drafts.poll.multi = el.dataset.multi === '1';
        render();
        break;
      case 'poll-add-option': {
        collectPollDraft();
        const d = state.editor.drafts.poll;
        if (d.options.length < 8) d.options.push('');
        render();
        window.setTimeout(() => {
          const inputs = document.querySelectorAll('[data-bind="poll-option"]');
          inputs[inputs.length - 1]?.focus();
        }, 20);
        break;
      }
      case 'poll-remove-option': {
        collectPollDraft();
        const d = state.editor.drafts.poll;
        if (d.options.length > 2) d.options.splice(Number(el.dataset.index), 1);
        render();
        break;
      }
      case 'poll-save': {
        collectPollDraft();
        const d = state.editor.drafts.poll;
        const options = d.options.map((item) => item.trim()).filter(Boolean);
        if (!d.question.trim()) {
          d.error = '请填写投票问题';
          render();
          return;
        }
        if (options.length < 2) {
          d.error = '至少填写 2 个选项';
          render();
          return;
        }
        state.editor.extensions.poll = {
          question: d.question.trim(),
          multi: d.multi,
          duration: d.duration,
          options,
        };
        closeDialog();
        break;
      }
      case 'music-parse': {
        const d = state.editor.drafts.music;
        if (!d || d.status === 'loading') return;
        const input = document.getElementById('ee-music-url');
        if (input) d.url = input.value;
        d.error = '';
        if (!d.url.trim()) {
          d.status = 'idle';
          d.result = null;
          d.error = '请粘贴音乐链接';
          render();
          return;
        }
        d.status = 'loading';
        d.result = null;
        d.token = (d.token || 0) + 1;
        const token = d.token;
        render();
        window.setTimeout(() => {
          if (state.editor.dialog !== 'music' || state.editor.drafts.music !== d || d.token !== token) return;
          const result = parseMusicUrl(d.url);
          if (result.error) {
            d.status = 'idle';
            d.result = null;
            d.error = result.error;
          } else if (result.kind === 'player') {
            d.status = 'success';
            d.result = result;
            d.error = '';
          } else {
            d.status = 'fallback';
            d.result = result;
            d.error = '';
          }
          render();
        }, 320);
        break;
      }
      case 'music-confirm': {
        const d = state.editor.drafts.music;
        if (!d || (d.status !== 'success' && d.status !== 'fallback') || !d.result) return;
        state.editor.extensions.music = { ...d.result };
        closeDialog();
        break;
      }
      case 'quote-type': {
        const d = state.editor.drafts.quote;
        d.type = el.dataset.type;
        render();
        break;
      }
      case 'quote-select': {
        const d = state.editor.drafts.quote;
        d.selectedId = el.dataset.id;
        render();
        break;
      }
      case 'quote-confirm': {
        const d = state.editor.drafts.quote;
        const item = d.selectedId ? getQuote(d.selectedId) : null;
        if (!item) return;
        state.editor.extensions.quote = item;
        closeDialog();
        break;
      }
      case 'detail-preset':
        setDetailPreset(el.dataset.preset);
        break;
      case 'poll-vote': {
        if (state.detail.preset === 'closed' || state.detail.preset === 'multi') return;
        state.detail.voted = Number(el.dataset.index);
        render();
        break;
      }
      case 'poll-toggle-multi': {
        const index = Number(el.dataset.index);
        const selected = state.detail.multiSelected;
        if (selected.includes(index)) {
          state.detail.multiSelected = selected.filter((item) => item !== index);
        } else {
          state.detail.multiSelected = [...selected, index];
        }
        render();
        break;
      }
      case 'poll-submit-multi':
        if (!state.detail.multiSelected.length) return;
        state.detail.multiCommitted = [...state.detail.multiSelected];
        state.detail.multiSelected = [];
        render();
        break;
      case 'poll-change-multi':
        if (!Array.isArray(state.detail.multiCommitted)) return;
        state.detail.multiSelected = [...state.detail.multiCommitted];
        state.detail.multiCommitted = null;
        render();
        break;
      case 'music-toggle':
        state.musicUi.playing = !state.musicUi.playing;
        render();
        break;
      case 'like-toggle':
        state.detail.liked = !state.detail.liked;
        render();
        break;
      case 'feed-sort':
        state.feed.sort = el.dataset.sort;
        render();
        break;
      case 'open-detail':
        state.detail.preset = el.dataset.preset || 'images';
        state.detail.voted = null;
        state.detail.multiSelected = [];
        state.detail.multiCommitted = null;
        state.view = 'detail';
        render();
        break;
      default:
        break;
    }
  }

  function handleInput(target) {
    const bind = target.dataset.bind;
    if (!bind) return;
    if (bind === 'editor-title') {
      state.editor.title = target.value;
      const count = document.querySelector('[data-count="title"]');
      if (count) count.textContent = `${len(state.editor.title)}/100`;
      return;
    }
    if (bind === 'editor-content') {
      state.editor.content = target.value;
      const count = document.querySelector('[data-count="content"]');
      if (count) count.textContent = `${len(state.editor.content)}/2000`;
      return;
    }
    if (bind === 'video-url') {
      state.editor.videoLink.url = target.value;
      return;
    }
    if (bind === 'poll-question') {
      const d = state.editor.drafts.poll;
      if (d) {
        d.question = target.value;
        updatePollSaveState();
      }
      return;
    }
    if (bind === 'poll-option') {
      const d = state.editor.drafts.poll;
      const index = Number(target.dataset.index);
      if (d && index >= 0 && index < d.options.length) {
        d.options[index] = target.value;
        updatePollSaveState();
      }
      return;
    }
    if (bind === 'poll-duration') {
      const d = state.editor.drafts.poll;
      if (d) d.duration = target.value;
      return;
    }
    if (bind === 'music-url') {
      const d = state.editor.drafts.music;
      if (!d) return;
      d.url = target.value;
      if (d.status !== 'idle' || d.error) {
        d.status = 'idle';
        d.result = null;
        d.error = '';
        d.token = (d.token || 0) + 1;
        const resultEl = document.getElementById('ee-music-result');
        if (resultEl) resultEl.innerHTML = renderMusicDialogResult(d);
        const confirm = document.getElementById('ee-music-confirm');
        if (confirm) {
          confirm.disabled = true;
          confirm.textContent = state.editor.extensions.music ? '保存' : '添加';
        }
      }
      return;
    }
    if (bind === 'quote-query') {
      const d = state.editor.drafts.quote;
      if (!d) return;
      d.query = target.value;
      const list = document.getElementById('ee-quote-list');
      if (list) list.innerHTML = renderQuoteRows(d);
      return;
    }
    if (bind === 'music-range') {
      state.musicUi.progress = Number(target.value) || 0;
      target.style.setProperty('--p', `${state.musicUi.progress}%`);
      const time = target.closest('.ee-music-progress')?.querySelector('[data-music-time]');
      if (time) time.textContent = `${currentMusicTime(state.musicUi.progress)} / ${musicDurationLabel()}`;
      return;
    }
    if (bind === 'comment-input') {
      state.detail.commentText = target.value;
    }
  }

  function bindEvents() {
    // 弹层 / 画框内交互
    const frame = document.getElementById('ee-frame');
    if (!frame) return;
    frame.addEventListener('click', (event) => {
      if (event.target.matches?.('[data-backdrop]')) {
        closeDialog();
        return;
      }
      const actionEl = event.target.closest('[data-action]');
      if (actionEl && frame.contains(actionEl)) {
        // 点击引用内容 / 外链等卡片不应触发整卡跳转（feed）
        handleFrameAction(actionEl.dataset.action, actionEl);
      }
    });
    frame.addEventListener('input', (event) => {
      if (event.target instanceof HTMLElement) handleInput(event.target);
    });
    frame.addEventListener('change', (event) => {
      if (event.target instanceof HTMLElement && event.target.dataset.bind === 'poll-duration') {
        handleInput(event.target);
      }
    });
    frame.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && state.editor.dialog) {
        closeDialog();
      }
      if (event.key === 'Enter' || event.key === ' ') {
        const card = event.target instanceof HTMLElement ? event.target.closest('.ee-post-card[data-action="open-detail"]') : null;
        if (card && event.target === card) {
          event.preventDefault();
          handleFrameAction('open-detail', card);
        }
      }
    });
  }

  function bindShell() {
    document.addEventListener('click', (event) => {
      const viewBtn = event.target.closest?.('[data-view-opt]');
      if (viewBtn) {
        state.view = viewBtn.dataset.viewOpt;
        render();
        return;
      }
      const platformBtn = event.target.closest?.('[data-platform-opt]');
      if (platformBtn) {
        state.platform = platformBtn.dataset.platformOpt === 'mobile' ? 'mobile' : 'desktop';
        render();
        return;
      }
      const presetBtn = event.target.closest?.('[data-action="detail-preset"]');
      if (presetBtn) {
        setDetailPreset(presetBtn.dataset.preset);
        return;
      }
      const themeBtn = event.target.closest?.('[data-theme-toggle]');
      if (themeBtn) {
        const dark = !document.documentElement.classList.contains('dark');
        applyTheme(dark);
        return;
      }
      // 引用搜索框输入在弹层里，由 frame input 处理；这里不拦截
    });
    window.addEventListener('resize', () => {
      if (state.view === 'wechat') mountWechat();
    });
  }

  function applyTheme(dark) {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
    } catch (_) {
      /* ignore */
    }
    document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
      button.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[dark ? 'sun' : 'moon']}</svg>`;
      button.setAttribute('aria-label', dark ? '切换到浅色' : '切换到深色');
    });
  }

  function init() {
    const params = new URLSearchParams(location.search);
    const view = params.get('view');
    if (VIEW_TABS.some((tab) => tab.key === view)) state.view = view;
    const platform = params.get('platform');
    if (platform === 'mobile' || platform === 'desktop') state.platform = platform;
    const preset = params.get('preset');
    if (DETAIL_PRESETS.some((item) => item.key === preset)) state.detail.preset = preset;
    const theme = params.get('theme');
    let savedTheme = null;
    try {
      savedTheme = localStorage.getItem(THEME_KEY);
    } catch (_) {
      /* ignore */
    }
    applyTheme(theme ? theme === 'dark' : savedTheme === 'dark');
    renderTabs();
    renderSubcontrols();
    bindEvents();
    bindShell();
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
