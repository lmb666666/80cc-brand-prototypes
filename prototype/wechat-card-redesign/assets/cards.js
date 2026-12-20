/* 80CC 微信 Bot 图片卡片原型 · 样例数据与渲染
   卡片为固定 1440px 宽 HTML 复刻，用于评审视觉；不接后端。 */
(function () {
  'use strict';

  const IMG = 'assets/images/';

  const ICONS = {
    user: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    heart:
      '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
    message: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    mapPin:
      '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    inbox:
      '<path d="M4 4h16v16H4z" opacity="0"/><path d="M4 13h4l2 3h4l2-3h4"/><path d="M5 5h14l1 8v6H4v-6Z"/>',
    play: '<path d="m8 5 11 7-11 7Z" fill="currentColor" stroke="none"/>',
    star:
      '<path d="m12 2 3.1 6.3L22 9.3l-5 4.9 1.2 6.8L12 17.8 5.8 21 7 14.2 2 9.3l6.9-1L12 2Z"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  };

  const SCHEMES = [
    {
      key: 'a',
      code: 'A',
      name: '青苔卡片',
      tag: '与站内卡片同款',
      ref: '对齐站内 P1 / M4 / L2 / R4',
      desc: '暖纸底 + 奶白圆角卡片 + 1px 边框；统一作者行、类型徽标和 10 格变色评分条，和网站卡片最接近。',
      traits: ['暖纸 + 奶白卡', '站内徽标 / 分段条', '分区完整'],
    },
    {
      key: 'b',
      code: 'B',
      name: '档案清单',
      tag: '标签值表格',
      ref: '报纸档案 / 豆瓣条目',
      desc: '不套整张卡片外壳，标签在左、内容在右的档案式表格；商品与失物的价格、地点、联系方式一眼扫清。',
      traits: ['无外壳', '标签值表格', '信息最直白'],
    },
    {
      key: 'c',
      code: 'C',
      name: '校园刊物',
      tag: '居中刊物排版',
      ref: '校园副刊 / 杂志内页',
      desc: '居中作者行与刊头式大标题，关键信息压成横向数据带，评论做成引文式短评；阅读节奏更从容。',
      traits: ['居中标题', '横向数据带', '引文式评论'],
    },
    {
      key: 'd',
      code: 'D',
      name: '便签气泡',
      tag: '聊天气泡 + 信息卡',
      ref: '对齐站内评论 C 对话气泡',
      desc: '暖纸底直接排版，关键信息拆成浅色便签卡，评论用站内同款对话气泡；轻松但不凌乱。',
      traits: ['便签信息卡', '对话气泡', '更像朋友消息'],
    },
  ];

  const TYPES = [
    { key: 'post', label: '帖子 · 三图' },
    { key: 'post-video', label: '帖子 · 视频' },
    { key: 'post-text', label: '帖子 · 纯文字' },
    { key: 'product', label: '商品' },
    { key: 'lost', label: '失物' },
    { key: 'board', label: '评分榜' },
    { key: 'digest', label: '评分动态' },
    { key: 'menu', label: '菜单' },
  ];

  const DATA = {
    post: {
      id: 28,
      author: '阿青',
      time: '12-12 10:24',
      likes: 12,
      comments: 4,
      title: '图书馆四楼今天很空',
      body: '四楼靠窗的位置今天几乎没人，插座也都有电。带了电脑来写作业，顺手拍了几张。下午两点后自习的人会多一些，想安静可以早点来。',
      images: [IMG + 'library.jpg', IMG + 'a1.jpg', IMG + 'a3.jpg'],
      commentList: [
        { author: '小林', text: '真的吗？我下午去的时候人很多 😭' },
        { author: '阿青', replyTo: '小林', text: '可能我去的比较早，十点前几乎没人。' },
        { author: '路过的同学', replyTo: '小林', text: '靠窗下午会晒，记得带伞 🌂' },
        { author: '社团负责人', text: '图书馆四楼本周六上午闭馆检修，别白跑。' },
      ],
    },
    postVideo: {
      id: 31,
      author: '北北',
      time: '12-12 18:05',
      likes: 18,
      comments: 3,
      title: '傍晚操场的晚霞',
      body: '今天傍晚操场边的晚霞特别好看，随手录了一小段，风有点大但很舒服。',
      images: [IMG + 'a3.jpg'],
      video: '00:15',
      commentList: [
        { author: '陈屿', text: '今天确实好看，操场上全是拍照的。' },
        { author: '北北', replyTo: '陈屿', text: '对，六点那会儿最红。' },
        { author: '小鱼', text: '下次带上我！' },
      ],
    },
    postText: {
      id: 33,
      author: '阿禾',
      time: '昨天 18:40',
      likes: 6,
      comments: 3,
      title: '求推荐靠谱的自行车维修点',
      body: '后刹车有点松，最好在学校附近，周末想骑去江边。有经验的同学麻烦推荐一下，谢谢！',
      images: [],
      commentList: [
        { author: '周周', text: '东门出去右转那家老店可以，师傅很实在。' },
        { author: '阿禾', replyTo: '周周', text: '记下了，周末去看看。' },
        { author: '北北', text: '顺便问下换链条大概多少钱？' },
      ],
    },
    product: {
      id: 5,
      type: 'sell',
      typeLabel: '出售',
      seller: '阿青',
      time: '12-12 17:06',
      title: '台灯，暖光可调',
      price: 30,
      negotiable: true,
      description: '宿舍搬走，九成新。三档暖光，送一个备用灯泡。',
      contact: '微信联系：demo-light',
      image: IMG + 'lamp.jpg',
    },
    lost: {
      id: 5,
      type: 'lost',
      typeLabel: '寻物',
      author: '阿青',
      time: '今天 14:10',
      title: '米白色水杯',
      description: '杯身有白色贴纸，放在四楼靠窗第二排，看到麻烦联系，谢谢！',
      facts: [
        { label: '地点', value: '图书馆四楼靠窗第二排', icon: 'mapPin' },
        { label: '时间', value: '今天 14:10', icon: 'clock' },
        { label: '处置', value: '送交指定地点', icon: 'inbox' },
        { label: '存放', value: '图书馆四楼服务台', icon: 'inbox' },
        { label: '联系方式', value: '微信联系：demo-cup', icon: 'message' },
      ],
      image: IMG + 'cup.jpg',
    },
    board: {
      title: '评分榜 · 总榜',
      subtitle: '满 5 人评分后入榜 · 12-12 更新',
      rows: [
        { rank: 1, name: '一食堂麻辣香锅', category: '食堂餐饮', score: 8.6, count: 32 },
        { rank: 2, name: '图书馆四楼自习区', category: '校园设施', score: 8.3, count: 46 },
        { rank: 3, name: '晚霞', category: '校园事件', score: 8.1, count: 18 },
        { rank: 4, name: '二教 201', category: '课程教学', score: 7.6, count: 24 },
        { rank: 5, name: '东区咖啡角', category: '食堂餐饮', score: 5.8, count: 12 },
      ],
    },
    digest: {
      newObjects: [
        { name: '三食堂', category: '食堂餐饮' },
        { name: '晚霞', category: '校园事件' },
      ],
      changes: [
        {
          name: '一食堂麻辣香锅',
          score: 8.6,
          yesterday: 8.3,
          count: 32,
          counts: { created: 1, updated: 2, cancelled: 0 },
        },
        {
          name: '图书馆四楼自习区',
          score: 8.3,
          yesterday: 8.4,
          count: 46,
          counts: { created: 2, updated: 1, cancelled: 1 },
        },
        {
          name: '二教 201',
          score: 7.6,
          yesterday: 7.6,
          count: 24,
          counts: { created: 0, updated: 1, cancelled: 0 },
        },
      ],
    },
    menu: [
      { key: '今天', desc: '新帖 · 商品 · 失物' },
      { key: '市场', desc: '出售 · 求购' },
      { key: '评分榜', desc: '食堂 · 课程 · 设施' },
      { key: '失物', desc: '寻物 · 招领' },
      { key: '发帖', desc: '标题 · 正文 · 发布' },
      { key: '发布失物', desc: '寻物 · 招领' },
      { key: '申请评分对象', desc: '提交审核' },
      { key: '消息', desc: '通知 · 审核结果' },
    ],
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

  function icon(name, cls) {
    return `<svg class="wc-icon${cls ? ` ${cls}` : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  }

  function brandMark() {
    return `<svg class="wc-mark" viewBox="0 0 48 48" aria-hidden="true">
      <path d="M14.4 0H33.6A14.4 14.4 0 0 1 48 14.4V44.16A3.84 3.84 0 0 1 44.16 48H14.4A14.4 14.4 0 0 1 0 33.6V14.4A14.4 14.4 0 0 1 14.4 0Z" fill="#1f5a45"/>
      <path d="M35.52 48L48 35.52V48Z" fill="#c96b3b"/>
      <text x="24" y="31" text-anchor="middle" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', Arial, sans-serif" font-size="22.1" font-weight="900" letter-spacing="-1.4" fill="#fffcf5">80</text>
    </svg>`;
  }

  function avatar() {
    return `<span class="wc-avatar" aria-hidden="true">${icon('user')}</span>`;
  }

  function badge(label, tone, iconName) {
    return `<span class="wc-badge${tone ? ` wc-badge--${tone}` : ''}">${iconName ? icon(iconName) : ''}${esc(label)}</span>`;
  }

  function renderHead({ author, time, meta, badges }) {
    return `<header class="wc-head">
      <div class="wc-author">
        ${avatar()}
        <div class="wc-author-text">
          <span class="wc-name">${esc(author)}</span>
          <span class="wc-time">${esc(time)}</span>
        </div>
      </div>
      <div class="wc-head-right">
        ${meta ? `<span class="wc-stat">${esc(meta)}</span>` : ''}
        ${(badges || []).map((item) => badge(item.label, item.tone, item.icon)).join('')}
      </div>
    </header>`;
  }

  function renderMedia(images, options) {
    if (!images || !images.length) return '';
    const count = images.length;
    const cls = count >= 3 ? 'wc-media--3' : count === 2 ? 'wc-media--2' : 'wc-media--1';
    return `<div class="wc-media ${cls}${options && options.video ? ' is-video' : ''}">
      ${images.map((src, index) => `<figure class="wc-media-item">
        <img src="${src}" alt="">
        ${index === 0 && count > 1 ? `<span class="wc-media-count">1 / ${count}</span>` : ''}
        ${index === 0 && options && options.video ? `<span class="wc-video-pill">${icon('play')}${esc(options.video)}</span>` : ''}
      </figure>`).join('')}
    </div>`;
  }

  function renderFacts(rows) {
    const single = rows.length === 1 ? ' is-single' : '';
    return `<dl class="wc-facts${single}">
      ${rows.map((row) => `<div class="wc-fact">
        <dt>${row.icon ? `<span class="wc-fact-icon">${icon(row.icon)}</span>` : ''}<span>${esc(row.label)}</span></dt>
        <dd>${esc(row.value)}</dd>
      </div>`).join('')}
    </dl>`;
  }

  function renderComments(comments) {
    return `<section class="wc-comments">
      <div class="wc-comments-head">
        <span class="wc-comments-title">评论</span>
        <span class="wc-comments-count">${comments.length}</span>
      </div>
      <div class="wc-comment-list">
        ${comments.map((comment) => `<div class="wc-comment${comment.replyTo ? ' is-reply' : ''}">
          <span class="wc-avatar wc-avatar--sm" aria-hidden="true">${icon('user')}</span>
          <div class="wc-comment-main">
            <div class="wc-comment-meta">
              <span class="wc-comment-author">${esc(comment.author)}</span>
              ${comment.replyTo ? `<span class="wc-reply-to">${icon('arrowRight')} 回复 ${esc(comment.replyTo)}</span>` : ''}
            </div>
            <p class="wc-comment-text">${esc(comment.text)}</p>
          </div>
        </div>`).join('')}
      </div>
    </section>`;
  }

  function renderPost(data, options) {
    return `${renderHead({
      author: data.author,
      time: data.time,
      meta: `${data.likes} 赞 · ${data.comments} 评论`,
      badges: [{ label: `帖子 #${data.id}`, tone: 'id' }],
    })}
    <div class="wc-title-zone">
      <h2 class="wc-title">${esc(data.title)}</h2>
      <p class="wc-body">${esc(data.body)}</p>
    </div>
    ${renderMedia(data.images, options)}
    ${renderComments(data.commentList)}`;
  }

  function renderProduct(data) {
    return `${renderHead({
      author: data.seller,
      time: data.time,
      badges: [
        { label: data.typeLabel, tone: 'brand' },
        { label: `商品 #${data.id}`, tone: 'id' },
      ],
    })}
    <div class="wc-title-zone">
      <div class="wc-product-top">
        <h2 class="wc-title">${esc(data.title)}</h2>
        <div class="wc-price"><span class="wc-price-currency">¥</span>${data.price}${data.negotiable ? '<em>可议</em>' : ''}</div>
      </div>
      <p class="wc-body">${esc(data.description)}</p>
    </div>
    ${renderMedia([data.image])}
    ${renderFacts([{ label: '联系方式', value: data.contact, icon: 'message' }])}`;
  }

  function renderLost(data) {
    return `${renderHead({
      author: data.author,
      time: data.time,
      badges: [
        { label: data.typeLabel, tone: 'orange' },
        { label: `失物 #${data.id}`, tone: 'id' },
      ],
    })}
    <div class="wc-title-zone">
      <h2 class="wc-title">${esc(data.title)}</h2>
      <p class="wc-body">${esc(data.description)}</p>
    </div>
    ${renderFacts(data.facts)}
    ${renderMedia([data.image])}`;
  }

  function scoreBand(score) {
    if (score < 6) return 'low';
    if (score < 8) return 'mid';
    return 'high';
  }

  function renderBars(score) {
    const filled = Math.min(10, Math.max(1, Math.round(score)));
    return `<div class="wc-bars" aria-hidden="true">${Array.from({ length: 10 }, (_, index) => `<span class="wc-bar${index < filled ? ' is-on' : ''}"></span>`).join('')}</div>`;
  }

  function renderBrandHead(rightBadge) {
    return `<div class="wc-brand-head">
      <span class="wc-brand">${brandMark()}<span class="wc-brand-name">80CC</span></span>
      ${rightBadge || ''}
    </div>`;
  }

  function renderBoard(data) {
    return `${renderBrandHead(`<span class="wc-brand-tag">${icon('star')}评分榜</span>`)}
    <h2 class="wc-rating-title">${esc(data.title)}</h2>
    <p class="wc-rating-sub">${esc(data.subtitle)}</p>
    <div class="wc-rating-list">
      ${data.rows.map((row) => `<div class="wc-rating-row" data-band="${scoreBand(row.score)}">
        <span class="wc-rank">${String(row.rank).padStart(2, '0')}</span>
        <div class="wc-rating-main">
          <div class="wc-rating-name">${esc(row.name)}</div>
          <div class="wc-rating-category">${esc(row.category)} · ${row.count} 人</div>
        </div>
        <div class="wc-rating-score">${row.score.toFixed(1)}</div>
        ${renderBars(row.score)}
      </div>`).join('')}
    </div>`;
  }

  function renderDigest(data) {
    const totalChanges = data.changes.length;
    return `${renderBrandHead('<span class="wc-brand-note">评分动态</span>')}
    <h2 class="wc-rating-title">今日评分动态</h2>
    <p class="wc-rating-sub">新对象 ${data.newObjects.length} · 评分变化 ${totalChanges}</p>
    <div class="wc-digest-section">
      <h3>新对象</h3>
      ${data.newObjects.map((item) => `<div class="wc-digest-row">
        <div class="wc-digest-main">
          <span class="wc-digest-name">${esc(item.name)}</span>
          <span class="wc-digest-meta">${esc(item.category)}</span>
        </div>
        <span class="wc-new-pill">NEW</span>
      </div>`).join('')}
    </div>
    <div class="wc-digest-section">
      <h3>评分变化</h3>
      ${data.changes.map((item) => {
        const delta = Number((item.score - item.yesterday).toFixed(1));
        const deltaLabel = delta === 0 ? '较昨日持平' : `较昨日 ${delta > 0 ? '+' : ''}${delta.toFixed(1)}`;
        return `<div class="wc-digest-row is-change" data-band="${scoreBand(item.score)}">
          <div class="wc-digest-main">
            <span class="wc-digest-name">${esc(item.name)}</span>
            <span class="wc-digest-meta">新增 ${item.counts.created} · 修改 ${item.counts.updated} · 取消 ${item.counts.cancelled}</span>
          </div>
          <div class="wc-digest-right">
            <span class="wc-digest-score">${item.score.toFixed(1)}</span>
            <span class="wc-digest-count">${item.count} 人 · ${deltaLabel}</span>
          </div>
        </div>`;
      }).join('')}
    </div>`;
  }

  function renderMenu(items) {
    return `${renderBrandHead('<span class="wc-brand-note">菜单</span>')}
    <h2 class="wc-menu-title">今天想做什么？</h2>
    <p class="wc-menu-sub">直接回复下面的栏目名即可。</p>
    <div class="wc-menu-grid">
      ${items.map((item, index) => `<div class="wc-menu-item">
        <span class="wc-menu-num">${String(index + 1).padStart(2, '0')}</span>
        <span class="wc-menu-key">${esc(item.key)}</span>
        <span class="wc-menu-desc">${esc(item.desc)}</span>
      </div>`).join('')}
    </div>
    <div class="wc-menu-foot"><span>例如「今天」「市场」「发帖」。</span><span>80CC · 校园圈</span></div>`;
  }

  function renderCard(scheme, type) {
    let inner = '';
    if (type === 'post') inner = renderPost(DATA.post);
    else if (type === 'post-video') inner = renderPost(DATA.postVideo, { video: DATA.postVideo.video });
    else if (type === 'post-text') inner = renderPost(DATA.postText);
    else if (type === 'product') inner = renderProduct(DATA.product);
    else if (type === 'lost') inner = renderLost(DATA.lost);
    else if (type === 'board') inner = renderBoard(DATA.board);
    else if (type === 'digest') inner = renderDigest(DATA.digest);
    else if (type === 'menu') inner = renderMenu(DATA.menu);
    else inner = renderPost(DATA.post);
    return `<article class="wc-card wc-s-${scheme}" data-scheme="${scheme}" data-type="${type}"><div class="wc-sheet">${inner}</div></article>`;
  }

  window.WCCards = { SCHEMES, TYPES, DATA, renderCard, icon, brandMark };
})();
