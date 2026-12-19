/* ============================================================
   80CC · 商品 / 失物卡片重做方向 · 预览脚本
   A 图文笔记卡 / B 封面精修卡 / C 紧凑清单卡
   ============================================================ */
(function () {
  'use strict';

  const IMG = '../home-redesign/assets/img/';

  const ICONS = {
    'user-round': '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
    'message-circle': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    'map-pin': '<path d="M12 21s7-5 7-11a7 7 0 1 0-14 0c0 6 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    store: '<path d="M3 9.5 5.5 4h13L21 9.5"/><path d="M4 9.5V20h16V9.5"/><path d="M9 20v-5h6v5"/><path d="M3 9.5h18"/>',
    package: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    star: '<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
    messages: '<path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2Z"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/>',
    pin: '<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
    play: '<path d="M6 3l14 9-14 9V3Z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  };

  function I(name, cls) {
    return `<svg class="cc-ico ${cls || ''}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`;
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

  const fmtNum = (value) => Number(value).toLocaleString('zh-CN');

  /* ---------- 数据 ---------- */

  const POSTS = [
    {
      id: 1, author: '林小满', time: '2 小时前',
      title: '图书馆四楼靠窗的位置今天很空',
      excerpt: '下午两点后人会多一点，想安静自习可以早点来。插座也够用，靠窗一排几乎全空。',
      likes: 12, comments: 5,
      media: { type: 'images', images: ['library.svg'] },
    },
    {
      id: 4, author: '阿禾', time: '昨天',
      title: '求推荐靠谱的自行车维修点',
      excerpt: '后刹车有点松，最好在学校附近，周末想骑去江边。',
      likes: 6, comments: 12,
      media: { type: 'none' },
    },
  ];

  const PRODUCTS = [
    {
      id: 1, type: 'sell', title: '九成新蓝牙耳机', price: 129, negotiable: true,
      author: '许知夏', time: '3 小时前', image: 'headphones.svg',
    },
    {
      id: 2, type: 'buy', title: '求购一辆二手自行车', price: 150, negotiable: false,
      author: '阿泽', time: '45 分钟前', image: 'bicycle.svg',
    },
    {
      id: 3, type: 'sell', title: '考研数学全套资料', price: 60, negotiable: true,
      author: '北北', time: '2 天前', image: null,
    },
    {
      id: 4, type: 'sell', title: '毕业清宿舍，小台灯和插排打包出', price: null, negotiable: false,
      author: '小鱼', time: '昨天', image: 'lamp.svg',
    },
    {
      id: 5, type: 'buy', title: '收一个二手的机械键盘，青轴优先，最好带原包装', price: 200, negotiable: true,
      author: '周周', time: '1 小时前', image: null,
    },
    {
      id: 6, type: 'sell', title: '九成新篮球，打了几次', price: 45, negotiable: true,
      author: '陈屿', time: '今天 10:20', image: 'basketball.svg',
    },
    {
      id: 7, type: 'sell', title: '教材四本打包出', price: 35, negotiable: false,
      author: '周周', time: '昨天', image: 'books.svg',
    },
    {
      id: 8, type: 'buy', title: '求购一个宿舍用小风扇，最好能静音', price: 40, negotiable: false,
      author: '许知夏', time: '2 小时前', image: null,
    },
  ];

  const LOSTS = [
    {
      id: 1, type: 'found', item: '校园卡一张', location: '二食堂二楼', eventTime: '今天 12:10',
      author: '周周', time: '1 小时前', image: 'campuscard.svg', handling: 'submit',
    },
    {
      id: 2, type: 'lost', item: '黑色雨伞', location: '图书馆三楼自习区', eventTime: '今天 16:30',
      author: '阿禾', time: '2 小时前', image: 'umbrella.svg',
    },
    {
      id: 3, type: 'lost', item: '白色水杯', location: '体育馆看台', eventTime: '昨天 19:00',
      author: '北北', time: '昨天', image: null,
    },
    {
      id: 4, type: 'found', item: '一串钥匙', location: '东区教学楼 302', eventTime: '昨天 17:20',
      author: '陈屿', time: '昨天', image: 'keys.svg', handling: 'leave',
    },
    {
      id: 5, type: 'found', item: '学生证（已交至保卫处）', location: '图书馆一楼大厅', eventTime: '昨天 09:40',
      author: '许知夏', time: '昨天', image: null, handling: 'submit',
    },
    {
      id: 6, type: 'found', item: '黑色双肩包', location: '体育馆入口', eventTime: '今天 08:15',
      author: '阿泽', time: '3 小时前', image: null, handling: 'keep',
    },
    {
      id: 7, type: 'found', item: '蓝色水杯', location: '二教 204', eventTime: '昨天 20:30',
      author: '汤圆', time: '昨天', image: 'bottle.svg', handling: 'leave',
    },
    {
      id: 8, type: 'lost', item: '校园卡（姓名陈*）', location: '三食堂一楼', eventTime: '今天 13:05',
      author: '林小满', time: '1 小时前', image: 'campuscard.svg',
    },
    {
      id: 9, type: 'lost', item: '自行车钥匙，挂蓝色钥匙扣', location: '东区车棚', eventTime: '昨天 18:10',
      author: '小鱼', time: '昨天', image: 'keys.svg',
    },
  ];

  const HANDLING = { leave: '原地不动', submit: '送交指定地点', keep: '带走保管' };

  /* ---------- 通用片段 ---------- */

  function avatar() {
    return `<span class="cc-avatar">${I('user-round')}</span>`;
  }

  function productStatus(type) {
    return type === 'sell'
      ? '<span class="cc-status cc-st-sell">出售</span>'
      : '<span class="cc-status cc-st-buy">求购</span>';
  }

  function lostStatus(type) {
    return type === 'lost'
      ? '<span class="cc-status cc-st-lost">寻物</span>'
      : '<span class="cc-status cc-st-found">招领</span>';
  }

  function priceHtml(product, cls) {
    if (product.price == null) {
      return `<span class="${cls}">面议</span>`;
    }
    return `<span class="${cls}"><small>¥</small>${fmtNum(product.price)}</span>`;
  }

  function negText(product) {
    return product.price != null && product.negotiable ? '可议' : '';
  }

  function head(author, time, badge) {
    return `<div class="cc-head is-compact">
      ${avatar()}
      <span class="cc-author">${esc(author)}</span>
      <span class="cc-dot">·</span>
      <span class="cc-time">${esc(time)}</span>
      <span class="cc-head-end">${badge}</span>
    </div>`;
  }

  function toastText(kind, label) {
    return `打开${kind}详情：「${esc(label)}」`;
  }

  function productImage(product) {
    return product.image
      ? `<img src="${IMG}${product.image}" alt="" loading="lazy">`
      : `<span class="cc-empty-cover">${I('package', 'cc-ic-28')}</span>`;
  }

  function lostImage(item) {
    const isLost = item.type === 'lost';
    return item.image
      ? `<img src="${IMG}${item.image}" alt="" loading="lazy">`
      : `<span class="cc-empty-cover">${I(isLost ? 'search' : 'map-pin', 'cc-ic-28')}</span>`;
  }

  /* ============================================================
     方向 A · 图文笔记卡
     ============================================================ */

  function productA(product) {
    const media = product.image
      ? `<div class="va-media"><img src="${IMG}${product.image}" alt="" loading="lazy"></div>`
      : '';
    const neg = negText(product);
    return `<article class="cc-card va va-product" tabindex="0" role="link" aria-label="查看商品：${esc(product.title)}" data-toast="${toastText('商品', product.title)}">
      ${head(product.author, product.time, productStatus(product.type))}
      <h3 class="va-title">${esc(product.title)}</h3>
      <div class="va-price-row">${priceHtml(product, 'va-price')}${neg ? `<span class="va-neg">${neg}</span>` : ''}</div>
      ${media}
    </article>`;
  }

  function lostA(item) {
    const handling = item.handling ? HANDLING[item.handling] : '';
    const media = item.image
      ? `<div class="va-media"><img src="${IMG}${item.image}" alt="" loading="lazy"></div>`
      : '';
    return `<article class="cc-card va va-lost" tabindex="0" role="link" aria-label="查看失物信息：${esc(item.item)}" data-toast="${toastText('失物', item.item)}">
      ${head(item.author, item.time, lostStatus(item.type))}
      <h3 class="va-title">${esc(item.item)}</h3>
      <div class="va-info">
        <span class="va-row">${I('map-pin', 'cc-ic-12')}<span>${esc(item.location)}</span></span>
        <span class="va-row">${I('clock', 'cc-ic-12')}<span>${esc(item.eventTime)}</span></span>
        ${handling ? `<span class="va-row va-handling">${I('info', 'cc-ic-12')}<span>处置：${handling}</span></span>` : ''}
      </div>
      ${media}
    </article>`;
  }

  /* ============================================================
     方向 B · 封面精修卡
     ============================================================ */

  function productB(product, home) {
    if (home) {
      return `<article class="cc-card vb vb-home vb-product" tabindex="0" role="link" aria-label="查看商品：${esc(product.title)}" data-toast="${toastText('商品', product.title)}">
        ${head(product.author, product.time, productStatus(product.type))}
        <div class="vb-home-body">
          <div class="vb-home-text">
            <h3 class="vb-title">${esc(product.title)}</h3>
            <div class="vb-price-row">${priceHtml(product, 'vb-price')}${negText(product) ? `<span class="vb-neg">${negText(product)}</span>` : ''}</div>
          </div>
          <div class="vb-cover">${productImage(product)}</div>
        </div>
      </article>`;
    }
    return `<article class="cc-card vb vb-product" tabindex="0" role="link" aria-label="查看商品：${esc(product.title)}" data-toast="${toastText('商品', product.title)}">
      ${head(product.author, product.time, productStatus(product.type))}
      <div class="vb-cover">${productImage(product)}</div>
      <h3 class="vb-title">${esc(product.title)}</h3>
      <div class="vb-price-row">${priceHtml(product, 'vb-price')}${negText(product) ? `<span class="vb-neg">${negText(product)}</span>` : ''}</div>
    </article>`;
  }

  function lostB(item, home) {
    const handling = item.handling ? HANDLING[item.handling] : '';
    const info = `<div class="vb-info">
      <span class="vb-rowline">${I('map-pin', 'cc-ic-12')}<span>${esc(item.location)}</span></span>
      <span class="vb-rowline">${I('clock', 'cc-ic-12')}<span>${esc(item.eventTime)}</span></span>
      ${handling ? `<span class="vb-rowline vb-handling">${I('info', 'cc-ic-12')}<span>处置：${handling}</span></span>` : ''}
    </div>`;
    if (home) {
      return `<article class="cc-card vb vb-home vb-lost is-${item.type}" tabindex="0" role="link" aria-label="查看失物信息：${esc(item.item)}" data-toast="${toastText('失物', item.item)}">
        ${head(item.author, item.time, lostStatus(item.type))}
        <div class="vb-home-body">
          <div class="vb-home-text">
            <h3 class="vb-title">${esc(item.item)}</h3>
            ${info}
          </div>
          <div class="vb-cover${item.image ? '' : ' vb-empty'}">${item.image ? `<img src="${IMG}${item.image}" alt="" loading="lazy">` : `<span class="vb-empty-icon">${I(item.type === 'lost' ? 'search' : 'map-pin', 'cc-ic-24')}</span>`}</div>
        </div>
      </article>`;
    }
    return `<article class="cc-card vb vb-lost is-${item.type}" tabindex="0" role="link" aria-label="查看失物信息：${esc(item.item)}" data-toast="${toastText('失物', item.item)}">
      ${head(item.author, item.time, lostStatus(item.type))}
      <div class="vb-cover${item.image ? '' : ' vb-empty'}">${item.image ? `<img src="${IMG}${item.image}" alt="" loading="lazy">` : `<span class="vb-empty-icon">${I(item.type === 'lost' ? 'search' : 'map-pin', 'cc-ic-24')}</span>`}</div>
      <h3 class="vb-title">${esc(item.item)}</h3>
      ${info}
    </article>`;
  }

  /* ============================================================
     方向 C · 紧凑清单卡
     ============================================================ */

  function productC(product) {
    return `<article class="cc-card vc vc-product" tabindex="0" role="link" aria-label="查看商品：${esc(product.title)}" data-toast="${toastText('商品', product.title)}">
      ${head(product.author, product.time, productStatus(product.type))}
      <div class="vc-body">
        <div class="vc-text">
          <div class="vc-price-row">${priceHtml(product, 'vc-price')}${negText(product) ? `<span class="vc-neg">${negText(product)}</span>` : ''}</div>
          <h3 class="vc-title">${esc(product.title)}</h3>
        </div>
        <div class="vc-thumb">${productImage(product)}</div>
      </div>
    </article>`;
  }

  function lostC(item) {
    const handling = item.handling ? HANDLING[item.handling] : '';
    return `<article class="cc-card vc vc-lost" tabindex="0" role="link" aria-label="查看失物信息：${esc(item.item)}" data-toast="${toastText('失物', item.item)}">
      ${head(item.author, item.time, lostStatus(item.type))}
      <div class="vc-body">
        <div class="vc-text">
          <h3 class="vc-title">${esc(item.item)}</h3>
          <div class="vc-lost-meta">
            <span class="vc-meta-item">${I('map-pin', 'cc-ic-12')}<span>${esc(item.location)}</span></span>
            <span class="vc-meta-item">${I('clock', 'cc-ic-12')}<span>${esc(item.eventTime)}</span></span>
            ${handling ? `<span class="vc-meta-item vc-handling">${I('info', 'cc-ic-12')}<span>处置：${handling}</span></span>` : ''}
          </div>
        </div>
        <div class="vc-thumb">${lostImage(item)}</div>
      </div>
    </article>`;
  }

  /* ---------- 首页对照用标准帖子卡 ---------- */

  function postP1(post) {
    const media = post.media && post.media.type === 'images' && post.media.images.length
      ? `<div class="p1-media"><img src="${IMG}${post.media.images[0]}" alt="" loading="lazy"></div>`
      : '';
    return `<article class="cc-card p1" tabindex="0" role="link" aria-label="打开帖子：${esc(post.title)}" data-toast="${toastText('帖子', post.title)}">
      <div class="cc-head">
        ${avatar()}
        <span class="cc-author">${esc(post.author)}</span>
        <span class="cc-dot">·</span>
        <span class="cc-time">${esc(post.time)}</span>
        <span class="cc-head-end"><span class="cc-mod cc-mod-post">${I('messages', 'cc-ic-12')}发帖墙</span></span>
      </div>
      <h3 class="p1-title">${esc(post.title)}</h3>
      ${post.excerpt ? `<p class="p1-excerpt">${esc(post.excerpt)}</p>` : ''}
      ${media}
      <div class="p1-foot">
        <span class="cc-stat">${I('heart', 'cc-ic-14')}<span>${post.likes}</span></span>
        <span class="cc-stat">${I('message-circle', 'cc-ic-14')}<span>${post.comments}</span></span>
      </div>
    </article>`;
  }

  /* ============================================================
     场景渲染
     ============================================================ */

  function renderProductCard(item, home) {
    if (state.direction === 'A') return productA(item);
    if (state.direction === 'B') return productB(item, home);
    return productC(item);
  }

  function renderLostCard(item, home) {
    if (state.direction === 'A') return lostA(item);
    if (state.direction === 'B') return lostB(item, home);
    return lostC(item);
  }

  function mockHomeHead(all, postCount, productCount, lostCount) {
    return `<header class="mx-head">
      <div class="mx-head-row">
        <h2 class="mx-title">校园广场</h2>
        <span class="mx-date">12月19日 周六</span>
      </div>
      <div class="mx-announce">
        ${I('flame', 'cc-ic-13')}
        <b>今日热议</b>
        <span>期末周图书馆开放时间调整：本周末起主馆延长至 23:00。</span>
      </div>
      <div class="mx-tabs rl-mock-tabs" role="tablist" aria-label="内容频道">
        <span class="mx-tab on">全部<span>${all}</span></span>
        <span class="mx-tab">发帖墙<span>${postCount}</span></span>
        <span class="mx-tab">交易市场<span>${productCount}</span></span>
        <span class="mx-tab">失物招领<span>${lostCount}</span></span>
        <span class="mx-tab">评分榜<span>5</span></span>
      </div>
    </header>`;
  }

  function sceneProductPage() {
    const items = PRODUCTS.filter((product) => product.type === state.productType);
    return `<div class="ctx">
      <div class="pg-wide">
        <header class="pg-head">
          <h2>交易市场</h2>
          <p>校内二手交易</p>
        </header>
        <div class="pg-toolbar">
          <div class="pg-seg" role="group" aria-label="交易类型">
            <button type="button" class="${state.productType === 'sell' ? 'on' : ''}" data-product-type="sell">出售</button>
            <button type="button" class="${state.productType === 'buy' ? 'on' : ''}" data-product-type="buy">求购</button>
          </div>
          <span class="pg-count">共 ${items.length} 件</span>
        </div>
        <div class="card-grid">
          ${items.map((item) => renderProductCard(item, false)).join('')}
        </div>
      </div>
    </div>`;
  }

  function sceneProductHome() {
    const cards = [
      postP1(POSTS[1]),
      renderProductCard(PRODUCTS[1], true),
      renderProductCard(PRODUCTS[0], true),
      renderProductCard(PRODUCTS[3], true),
    ];
    return `<div class="ctx">
      <div class="pg-col">
        ${mockHomeHead(4, 1, 3, 0)}
        <div class="mx-feed">${cards.join('')}</div>
      </div>
    </div>`;
  }

  function sceneLostPage() {
    const items = LOSTS.filter((item) => item.type === state.lostType);
    return `<div class="ctx">
      <div class="pg-wide">
        <header class="pg-head">
          <h2>失物招领</h2>
          <p>寻物与招领</p>
        </header>
        <div class="pg-toolbar">
          <div class="pg-seg" role="group" aria-label="信息类型">
            <button type="button" class="${state.lostType === 'lost' ? 'on' : ''}" data-lost-type="lost">寻物</button>
            <button type="button" class="${state.lostType === 'found' ? 'on' : ''}" data-lost-type="found">招领</button>
          </div>
          <span class="pg-count">共 ${items.length} 条</span>
        </div>
        <div class="card-grid">
          ${items.map((item) => renderLostCard(item, false)).join('')}
        </div>
      </div>
    </div>`;
  }

  function sceneLostHome() {
    const cards = [
      postP1(POSTS[1]),
      renderLostCard(LOSTS[0], true),
      renderLostCard(LOSTS[1], true),
      renderLostCard(LOSTS[2], true),
    ];
    return `<div class="ctx">
      <div class="pg-col">
        ${mockHomeHead(4, 1, 0, 3)}
        <div class="mx-feed">${cards.join('')}</div>
      </div>
    </div>`;
  }

  const SCENES = ['product-page', 'product-home', 'lost-page', 'lost-home'];
  const DIRECTIONS = ['A', 'B', 'C'];

  const DIRECTION_DESC = {
    A: 'A · 图文笔记卡：完全沿用标准图文卡 P1 的顺序——头部 → 标题 → 价格 / 地点信息 → 媒体；商品与失物都像一篇短笔记，首页和专页最统一。',
    B: 'B · 封面精修卡：专页保留封面优先——头部 → 封面 → 标题 → 价格 / 信息，并取消压在图片上的标签；首页收成左文右图的紧凑横排，文字块垂直居中，不再出现中间空洞。',
    C: 'C · 紧凑清单卡：价格 / 地点信息优先，小方图右置；专页双列与首页单列共用同一套结构，卡片最矮、扫读最快。',
  };

  const state = {
    scene: 'product-page',
    direction: 'A',
    productType: 'sell',
    lostType: 'lost',
  };

  /* ---------- 主题 / 宽度 / Toast ---------- */

  const THEME_KEY = '80cc-card-redesign-theme';
  const WIDTH_KEY = '80cc-card-redesign-width';

  function applyTheme(dark) {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
    } catch (_) {
      /* ignore */
    }
    document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
      button.innerHTML = I(dark ? 'sun' : 'moon', 'cc-ic-18');
      button.setAttribute('aria-label', dark ? '切换到浅色' : '切换到深色');
    });
  }

  function initTheme() {
    const forced = new URLSearchParams(location.search).get('theme');
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch (_) {
      /* ignore */
    }
    applyTheme(forced ? forced === 'dark' : saved === 'dark');
  }

  function setWidth(width) {
    const value = width === 'mobile' ? 'mobile' : 'desktop';
    document.body.dataset.previewWidth = value;
    try {
      localStorage.setItem(WIDTH_KEY, value);
    } catch (_) {
      /* ignore */
    }
    document.querySelectorAll('[data-width-opt]').forEach((button) => {
      const active = button.dataset.widthOpt === value;
      button.classList.toggle('on', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function initWidth() {
    const forced = new URLSearchParams(location.search).get('w');
    let saved = null;
    try {
      saved = localStorage.getItem(WIDTH_KEY);
    } catch (_) {
      /* ignore */
    }
    const initial = forced === 'mobile' || forced === 'desktop'
      ? forced
      : saved === 'mobile' ? 'mobile' : 'desktop';
    setWidth(initial);
  }

  let toastTimer = null;

  function toast(message) {
    let el = document.getElementById('cc-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'cc-toast';
      el.className = 'cc-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => el.classList.remove('show'), 1900);
  }

  /* ---------- 渲染 ---------- */

  function render() {
    const frame = document.getElementById('rl-frame');
    if (!frame) {
      return;
    }
    let html = '';
    switch (state.scene) {
      case 'product-page': html = sceneProductPage(); break;
      case 'product-home': html = sceneProductHome(); break;
      case 'lost-page': html = sceneLostPage(); break;
      case 'lost-home': html = sceneLostHome(); break;
      default: html = sceneProductPage();
    }
    frame.innerHTML = html;

    document.querySelectorAll('[data-scene-tab]').forEach((button) => {
      const active = button.dataset.sceneTab === state.scene;
      button.classList.toggle('on', active);
      button.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    document.querySelectorAll('[data-direction-tab]').forEach((button) => {
      const active = button.dataset.directionTab === state.direction;
      button.classList.toggle('on', active);
      button.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    const desc = document.getElementById('rl-desc');
    if (desc) {
      desc.textContent = DIRECTION_DESC[state.direction] || '';
    }
  }

  function init() {
    initTheme();
    initWidth();
    const params = new URLSearchParams(location.search);
    const scene = params.get('scene');
    const direction = params.get('dir');
    if (scene && SCENES.includes(scene)) {
      state.scene = scene;
    }
    if (direction && DIRECTIONS.includes(direction)) {
      state.direction = direction;
    }
    render();
  }

  /* ---------- 事件委托 ---------- */

  document.addEventListener('click', (event) => {
    const themeButton = event.target.closest('[data-theme-toggle]');
    if (themeButton) {
      event.preventDefault();
      applyTheme(!document.documentElement.classList.contains('dark'));
      return;
    }
    const widthButton = event.target.closest('[data-width-opt]');
    if (widthButton) {
      event.preventDefault();
      setWidth(widthButton.dataset.widthOpt);
      return;
    }
    const sceneButton = event.target.closest('[data-scene-tab]');
    if (sceneButton) {
      event.preventDefault();
      state.scene = sceneButton.dataset.sceneTab;
      render();
      return;
    }
    const directionButton = event.target.closest('[data-direction-tab]');
    if (directionButton) {
      event.preventDefault();
      state.direction = directionButton.dataset.directionTab;
      render();
      return;
    }
    if (event.target.closest('#rl-frame')) {
      const productType = event.target.closest('[data-product-type]');
      if (productType) {
        event.preventDefault();
        state.productType = productType.dataset.productType;
        render();
        return;
      }
      const lostType = event.target.closest('[data-lost-type]');
      if (lostType) {
        event.preventDefault();
        state.lostType = lostType.dataset.lostType;
        render();
        return;
      }
    }
    const card = event.target.closest('[data-toast]');
    if (card) {
      event.preventDefault();
      toast(card.dataset.toast);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') {
      return;
    }
    const card = event.target.closest('[data-toast]');
    if (card && event.target === card) {
      event.preventDefault();
      toast(card.dataset.toast);
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
