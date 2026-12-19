/* ============================================================
   80CC · 卡片方案选择器
   汇总前文出现的全部方案（含已否 / 被替换版本），按情形挑选并生成选型
   ============================================================ */
(function () {
  'use strict';

  const IMG = '../home-redesign/assets/img/';

  /* ---------- 图标 ---------- */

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
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
    play: '<path d="M6 3l14 9-14 9V3Z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    megaphone: '<path d="m3 11 16-6v14L3 13Z"/><path d="M7 12.5V18a2 2 0 0 0 2 2h1l1.5-5"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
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

  /* ---------- 模拟数据 ---------- */

  const POSTS = [
    {
      id: 1, author: '林小满', time: '2 小时前',
      title: '图书馆四楼靠窗的位置今天很空',
      excerpt: '下午两点后人会多一点，想安静自习可以早点来。插座也够用，靠窗一排几乎全空。',
      likes: 12, comments: 5,
      media: { type: 'images', images: ['library.svg'] },
    },
    {
      id: 2, author: '周周', time: '3 小时前',
      title: '期末周自习室怎么选？整理了一份清单',
      excerpt: '按开放时间、插座和安静程度整理，欢迎补充。',
      likes: 18, comments: 6,
      media: { type: 'images', images: ['library.svg', 'books.svg', 'notes.svg'] },
    },
    {
      id: 3, author: '汤圆', time: '3 小时前',
      title: '食堂三楼新出的番茄牛腩面',
      excerpt: '15 块一碗，分量挺足，番茄味偏酸，牛腩给得还可以。',
      likes: 9, comments: 4,
      media: { type: 'video', cover: 'noodles.svg', duration: '0:14' },
    },
    {
      id: 4, author: '阿禾', time: '昨天',
      title: '求推荐靠谱的自行车维修点',
      excerpt: '后刹车有点松，最好在学校附近，周末想骑去江边。',
      likes: 6, comments: 12,
      media: { type: 'none' },
    },
    {
      id: 5, author: '陈屿', time: '20 分钟前',
      title: '周末操场有人一起打球吗',
      excerpt: '下午四点，东区篮球场，缺两个人。有想来的直接评论，我带球。',
      likes: 3, comments: 8,
      media: { type: 'images', images: ['basketball.svg'] },
      pinned: true,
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
  ];

  const RATINGS = [
    {
      id: 1, name: '一食堂', category: '食堂餐饮', score: 8.4, count: 32, rank: 4,
      excerpt: '番茄牛腩面稳定发挥，窗口阿姨手不抖，就是饭点排队有点久，建议错峰来。',
      reviewer: '汤圆', time: '1 小时前',
    },
    {
      id: 2, name: '小卖部王叔', category: '人物（外号）', score: 9.3, count: 25, rank: 1,
      excerpt: '永远记得你常买的那瓶水，晚自习回来还会问你今天怎么这么晚，像家里人一样。',
      reviewer: '林小满', time: '3 小时前',
    },
    {
      id: 3, name: '图书馆四楼自习区', category: '校园设施', score: 9.1, count: 46, rank: 2,
      excerpt: null, reviewer: null, time: '昨天',
    },
    {
      id: 4, name: '东区篮球场', category: '校园设施', score: 8.2, count: 18, rank: 5,
      excerpt: '晚上灯光很亮，场地稍微有点滑，打球的人也多，记得提前来占场，晚了没位置。',
      reviewer: '陈屿', time: '1 小时前',
    },
    {
      id: 5, name: '高等数学 A', category: '课程教学', score: 6.4, count: 37, rank: 7,
      excerpt: '老师讲得细，但作业真的不少，每周的习题册都能写到凌晨，考前还是要多刷题。',
      reviewer: '北北', time: '2 天前',
    },
    {
      id: 6, name: '校园快递站', category: '校园设施', score: 5.8, count: 41, rank: 8,
      excerpt: '取件高峰期排队很久，货架有时候也会放错，建议错峰取件，别赶在下课的时候来。',
      reviewer: '阿禾', time: '4 天前',
    },
    {
      id: 7, name: '东区宿舍热水', category: '校园设施', score: 4.6, count: 29, rank: 9,
      excerpt: '冬天热水时有时无，晚上十点以后基本就是温水，希望能尽快检修一下，真的很难受。',
      reviewer: '周周', time: '昨天',
    },
    {
      id: 8, name: '东区咖啡角', category: '食堂餐饮', score: 0, count: 3, rank: null,
      excerpt: null, reviewer: null, time: '今天', insufficient: true,
    },
    {
      id: 9, name: '校医院门诊', category: '其他', score: 7.5, count: 12, rank: 6,
      excerpt: '挂号快，医生耐心，药房取药也方便，就是下午上班时间有点短，希望多开半天。',
      reviewer: '许知夏', time: '昨天',
    },
    {
      id: 10, name: '期末周图书馆延时', category: '校园事件', score: 8.8, count: 15, rank: 3,
      excerpt: '期末周延长到二十三点真的很救命，座位多了不少，安静又暖和，希望能长期固定下来。',
      reviewer: '小鱼', time: '2 天前',
    },
  ];

  const HANDLING = { leave: '原地不动', submit: '送交指定地点', keep: '带走保管' };

  /* ---------- 通用片段 ---------- */

  function modBadge(type, solid) {
    const meta = {
      post: { label: '发帖墙', icon: 'messages', cls: 'cc-mod-post' },
      product: { label: '交易市场', icon: 'store', cls: 'cc-mod-product' },
      lost: { label: '失物招领', icon: 'package', cls: 'cc-mod-lost' },
      rating: { label: '评分榜', icon: 'star', cls: 'cc-mod-rating' },
    }[type];
    return `<span class="cc-mod ${meta.cls}${solid ? ' cc-chip-solid' : ''}">${I(meta.icon, 'cc-ic-12')}${meta.label}</span>`;
  }

  function productStatus(type) {
    return type === 'sell'
      ? '<span class="cc-status cc-st-sell">出售</span>'
      : '<span class="cc-status cc-st-buy">求购</span>';
  }

  function lostStatus(type, solid) {
    const label = type === 'lost' ? '寻物' : '招领';
    const cls = type === 'lost' ? 'cc-st-lost' : 'cc-st-found';
    return `<span class="cc-status ${cls}${solid ? ' cc-chip-solid' : ''}">${label}</span>`;
  }

  function avatar() {
    return `<span class="cc-avatar">${I('user-round')}</span>`;
  }

  function headCompact(author, time, badge) {
    return `<div class="cc-head is-compact">
      ${avatar()}
      <span class="cc-author">${esc(author)}</span>
      <span class="cc-dot">·</span>
      <span class="cc-time">${esc(time)}</span>
      <span class="cc-head-end">${badge}</span>
    </div>`;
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

  function toastText(kind, label) {
    return `打开${kind}详情：「${esc(label)}」`;
  }

  function productImage(product) {
    return product.image
      ? `<img src="${IMG}${product.image}" alt="" loading="lazy">`
      : `<span class="cc-empty-cover">${I('package', 'cc-ic-28')}</span>`;
  }

  /* ============================================================
     第二轮：统一头部版（已否）
     ============================================================ */

  function productM2Unified(product, opts) {
    const showType = opts && opts.showType;
    const cover = product.image
      ? `<img src="${IMG}${product.image}" alt="" loading="lazy">`
      : I('package', 'cc-ic-28');
    return `<article class="cc-card m2" tabindex="0" role="link" aria-label="查看商品：${esc(product.title)}" data-toast="${toastText('商品', product.title)}">
      ${headCompact(product.author, product.time, `${productStatus(product.type)}${showType ? modBadge('product') : ''}`)}
      <div class="m2-row">
        <div class="m2-main">
          <h3 class="m2-title">${esc(product.title)}</h3>
          <div class="m2-price-row">${priceHtml(product, 'm2-price')}${negText(product) ? `<span class="cc-neg">${negText(product)}</span>` : ''}</div>
        </div>
        <div class="m2-cover">${cover}</div>
      </div>
    </article>`;
  }

  function productM4Unified(product, opts) {
    const showType = opts && opts.showType;
    const cover = product.image
      ? `<img src="${IMG}${product.image}" alt="" loading="lazy">`
      : `<span class="cc-empty-cover">${I('package', 'cc-ic-28')}</span>`;
    const price = product.price == null ? '面议' : `<small>¥</small>${fmtNum(product.price)}`;
    const neg = product.price != null && product.negotiable ? '<span class="cc-neg">可议</span>' : '';
    return `<article class="cc-card m4" tabindex="0" role="link" aria-label="查看商品：${esc(product.title)}" data-toast="${toastText('商品', product.title)}">
      ${headCompact(product.author, product.time, `${productStatus(product.type)}${showType ? modBadge('product') : ''}`)}
      <div class="m4-cover">
        ${cover}
        <span class="m4-price">${price}${neg}</span>
      </div>
      <div class="m4-body">
        <h3 class="m4-title">${esc(product.title)}</h3>
      </div>
    </article>`;
  }

  function lostL2Unified(item, opts) {
    const showType = opts && opts.showType;
    const handling = item.handling ? HANDLING[item.handling] : '';
    const cover = item.image
      ? `<div class="l2-cover"><img src="${IMG}${item.image}" alt="" loading="lazy"></div>`
      : '';
    return `<article class="cc-card l2 l2-${item.type}" tabindex="0" role="link" aria-label="查看失物信息：${esc(item.item)}" data-toast="${toastText('失物', item.item)}">
      ${headCompact(item.author, item.time, `${lostStatus(item.type)}${showType ? modBadge('lost') : ''}`)}
      <h3 class="l2-title">${esc(item.item)}</h3>
      <div class="l2-body">
        <div class="l2-fields">
          <span class="l2-label">地点</span><span class="l2-value">${esc(item.location)}</span>
          <span class="l2-label">时间</span><span class="l2-value">${esc(item.eventTime)}</span>
          ${handling ? `<span class="l2-label">处置</span><span class="l2-value">${handling}</span>` : ''}
        </div>
        ${cover}
      </div>
    </article>`;
  }

  function lostCoverInitial(item) {
    const isLost = item.type === 'lost';
    const handling = item.handling ? HANDLING[item.handling] : '';
    const cover = item.image
      ? `<img src="${IMG}${item.image}" alt="" loading="lazy">`
      : `<span class="lc-empty-icon">${I(isLost ? 'search' : 'map-pin', 'cc-ic-28')}</span>`;
    return `<article class="cc-card lc lc-${item.type}" tabindex="0" role="link" aria-label="查看失物信息：${esc(item.item)}" data-toast="${toastText('失物', item.item)}">
      <div class="lc-cover${item.image ? '' : ' lc-empty'}">
        ${cover}
        <div class="lc-top">${lostStatus(item.type, true)}</div>
        <span class="lc-time">${I('clock', 'cc-ic-11')}${esc(item.eventTime)}</span>
      </div>
      <div class="lc-body">
        <h3 class="lc-title">${esc(item.item)}</h3>
        <div class="lc-loc">${I('map-pin', 'cc-ic-12')}<span>${esc(item.location)}</span></div>
        ${handling ? `<div class="lc-handling">${I('info', 'cc-ic-11')}<span>处置：${handling}</span></div>` : ''}
        <div class="lc-meta">${avatar()}<span class="lc-author">${esc(item.author)}</span><span class="cc-dot">·</span><span>${esc(item.time)}</span></div>
      </div>
    </article>`;
  }

  function lostCoverUnified(item) {
    const isLost = item.type === 'lost';
    const handling = item.handling ? HANDLING[item.handling] : '';
    const cover = item.image
      ? `<img src="${IMG}${item.image}" alt="" loading="lazy">`
      : `<span class="lc-empty-icon">${I(isLost ? 'search' : 'map-pin', 'cc-ic-28')}</span>`;
    return `<article class="cc-card lc lc-${item.type}" tabindex="0" role="link" aria-label="查看失物信息：${esc(item.item)}" data-toast="${toastText('失物', item.item)}">
      ${headCompact(item.author, item.time, lostStatus(item.type))}
      <div class="lc-cover${item.image ? '' : ' lc-empty'}">
        ${cover}
        <span class="lc-time">${I('clock', 'cc-ic-11')}${esc(item.eventTime)}</span>
      </div>
      <div class="lc-body">
        <h3 class="lc-title">${esc(item.item)}</h3>
        <div class="lc-loc">${I('map-pin', 'cc-ic-12')}<span>${esc(item.location)}</span></div>
        ${handling ? `<div class="lc-handling">${I('info', 'cc-ic-11')}<span>处置：${handling}</span></div>` : ''}
      </div>
    </article>`;
  }

  /* ============================================================
     评分改版：R4 变色滚动版
     ============================================================ */

  function ratingR4Color(rating, opts) {
    const showType = opts && opts.showType;
    const insufficient = !!rating.insufficient;
    const band = insufficient ? 'none' : rating.score < 6 ? 'low' : rating.score < 8 ? 'mid' : 'high';
    const filled = insufficient ? 0 : Math.min(10, Math.max(0, Math.round(rating.score)));
    const bars = Array.from({ length: 10 }, (_, index) => `<i${index < filled ? ' class="on"' : ''}></i>`).join('');
    const score = insufficient
      ? '<span class="r4-insuff">评分不足</span>'
      : `${rating.score.toFixed(1)}<small>/10</small>`;
    const sub = `${rating.count} 人评分${insufficient ? ' · 满 5 人上榜' : ''}`;
    const review = rating.excerpt
      ? `<div class="r4-review">
          <div class="r4-ticker-viewport" data-ticker>
            <div class="r4-ticker" data-ticker-track>
              <span class="r4-ticker-item">
                <span class="r4-ticker-content">
                  <span class="r4-mark">“</span><span>${esc(rating.excerpt)}</span><span class="r4-mark">”</span>
                </span>
              </span>
            </div>
          </div>
          ${rating.reviewer ? `<span class="r4-by-inline">${avatar()}<strong>${esc(rating.reviewer)}</strong>${rating.time ? `<span class="cc-dot">·</span><span>${esc(rating.time)}</span>` : ''}</span>` : ''}
        </div>`
      : '';
    return `<article class="cc-card r4" data-band="${band}" tabindex="0" role="link" aria-label="查看评分对象：${esc(rating.name)}" data-toast="${toastText('评分对象', rating.name)}">
      <div class="r4-head">
        <div class="r4-main">
          <div class="r4-top"><span class="cc-cat">${esc(rating.category)}</span><h3 class="r4-name">${esc(rating.name)}</h3></div>
        </div>
        <div class="r4-score">${score}</div>
      </div>
      <div class="r4-bar" aria-hidden="true">${bars}</div>
      <div class="r4-sub"><span>${sub}</span>${showType ? modBadge('rating') : ''}</div>
      ${review}
    </article>`;
  }

  /* ============================================================
     第三轮：重做方向 A / B / C
     ============================================================ */

  function productA(product) {
    const media = product.image
      ? `<div class="va-media"><img src="${IMG}${product.image}" alt="" loading="lazy"></div>`
      : '';
    const neg = negText(product);
    return `<article class="cc-card va va-product" tabindex="0" role="link" aria-label="查看商品：${esc(product.title)}" data-toast="${toastText('商品', product.title)}">
      ${headCompact(product.author, product.time, productStatus(product.type))}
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
      ${headCompact(item.author, item.time, lostStatus(item.type))}
      <h3 class="va-title">${esc(item.item)}</h3>
      <div class="va-info">
        <span class="va-row">${I('map-pin', 'cc-ic-12')}<span>${esc(item.location)}</span></span>
        <span class="va-row">${I('clock', 'cc-ic-12')}<span>${esc(item.eventTime)}</span></span>
        ${handling ? `<span class="va-row va-handling">${I('info', 'cc-ic-12')}<span>处置：${handling}</span></span>` : ''}
      </div>
      ${media}
    </article>`;
  }

  function productB(product, home) {
    if (home) {
      return `<article class="cc-card vb vb-home vb-product" tabindex="0" role="link" aria-label="查看商品：${esc(product.title)}" data-toast="${toastText('商品', product.title)}">
        ${headCompact(product.author, product.time, productStatus(product.type))}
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
      ${headCompact(product.author, product.time, productStatus(product.type))}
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
    const cover = item.image
      ? `<div class="vb-cover"><img src="${IMG}${item.image}" alt="" loading="lazy"></div>`
      : `<div class="vb-cover vb-empty"><span class="vb-empty-icon">${I(item.type === 'lost' ? 'search' : 'map-pin', 'cc-ic-24')}</span></div>`;
    if (home) {
      return `<article class="cc-card vb vb-home vb-lost is-${item.type}" tabindex="0" role="link" aria-label="查看失物信息：${esc(item.item)}" data-toast="${toastText('失物', item.item)}">
        ${headCompact(item.author, item.time, lostStatus(item.type))}
        <div class="vb-home-body">
          <div class="vb-home-text">
            <h3 class="vb-title">${esc(item.item)}</h3>
            ${info}
          </div>
          ${cover}
        </div>
      </article>`;
    }
    return `<article class="cc-card vb vb-lost is-${item.type}" tabindex="0" role="link" aria-label="查看失物信息：${esc(item.item)}" data-toast="${toastText('失物', item.item)}">
      ${headCompact(item.author, item.time, lostStatus(item.type))}
      ${cover}
      <h3 class="vb-title">${esc(item.item)}</h3>
      ${info}
    </article>`;
  }

  function productC(product) {
    return `<article class="cc-card vc vc-product" tabindex="0" role="link" aria-label="查看商品：${esc(product.title)}" data-toast="${toastText('商品', product.title)}">
      ${headCompact(product.author, product.time, productStatus(product.type))}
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
    const thumb = item.image
      ? `<div class="vc-thumb"><img src="${IMG}${item.image}" alt="" loading="lazy"></div>`
      : `<div class="vc-thumb">${I(item.type === 'lost' ? 'search' : 'map-pin', 'cc-ic-24')}</div>`;
    return `<article class="cc-card vc vc-lost" tabindex="0" role="link" aria-label="查看失物信息：${esc(item.item)}" data-toast="${toastText('失物', item.item)}">
      ${headCompact(item.author, item.time, lostStatus(item.type))}
      <div class="vc-body">
        <div class="vc-text">
          <h3 class="vc-title">${esc(item.item)}</h3>
          <div class="vc-lost-meta">
            <span class="vc-meta-item">${I('map-pin', 'cc-ic-12')}<span>${esc(item.location)}</span></span>
            <span class="vc-meta-item">${I('clock', 'cc-ic-12')}<span>${esc(item.eventTime)}</span></span>
            ${handling ? `<span class="vc-meta-item vc-handling">${I('info', 'cc-ic-12')}<span>处置：${handling}</span></span>` : ''}
          </div>
        </div>
        ${thumb}
      </div>
    </article>`;
  }

  /* ============================================================
     候选项定义
     ============================================================ */

  const STATUS_LABEL = {
    current: '当前沿用',
    chosen: '曾选用',
    rejected: '已否',
    first: '第一轮',
    rework: '重做方向',
  };

  function base(type, id, code, name, status, tags, desc, opts) {
    return {
      id, code, name, status, tags, desc, base: true,
      render: (item) => window.CardPrototype.renderCard(type, id, item, opts),
    };
  }

  function productCandidates(context) {
    const home = context === 'home';
    const showType = home;
    return [
      base('product', 'm1', 'M1', '电商竖卡', 'first',
        ['经典', '双列电商'],
        '第一轮方案：封面通栏 + 大号价格 + 标题卖家，经典双列电商卡。',
        { showType }),
      base('product', 'm2', 'M2', '横向清单卡',
        home ? 'chosen' : 'first',
        ['高密度', '列表友好'],
        home
          ? '第一轮方案：左方图右文，作者与模块在底部 meta；首页曾选用，第二轮被统一头部版替换后否决。'
          : '第一轮方案：左方图右文，作者与模块在底部 meta。',
        { showType }),
      base('product', 'm3', 'M3', '价签票卡', 'first',
        ['价格优先', '价签'],
        '第一轮方案：左侧色块价签 + 虚线齿孔 + 右侧标题卖家，价格最突出。',
        { showType }),
      base('product', 'm4', 'M4', '封面标签卡',
        home ? 'first' : 'chosen',
        ['封面优先', '标签'],
        home
          ? '第一轮方案：内嵌封面 + 图上类型/价格角标 + 标题 + 作者底部。'
          : '第一轮方案：内嵌封面 + 图上类型/价格角标 + 标题 + 作者底部；第二轮曾用于专页。',
        { showType }),
      {
        group: '第二轮改版 · 统一头部（已否）',
        id: 'm2-unified', code: 'M2 改', name: '横向清单卡 · 统一头部版', status: 'rejected',
        tags: ['已否', '统一头部'],
        desc: '顶部作者行与类型/模块徽标，正文左文右图；统一头部后显得松散，已否。',
        render: (item) => productM2Unified(item, { showType }),
      },
      {
        group: '第二轮改版 · 统一头部（已否）',
        id: 'm4-unified', code: 'M4 改', name: '封面标签卡 · 统一头部版', status: 'rejected',
        tags: ['已否', '统一头部'],
        desc: '顶部作者行与类型徽标，封面保留价格胶囊，标题在下；统一头部后显得头重，已否。',
        render: (item) => productM4Unified(item, { showType }),
      },
      {
        group: '第三轮重做方向',
        id: 'a', code: 'A', name: '图文笔记卡', status: 'rework',
        tags: ['统一', '图文笔记'],
        desc: '头部 → 标题 → 价格 → 图；完全沿用标准图文卡 P1 的顺序，最统一但偏高。',
        render: (item) => productA(item),
      },
      {
        group: '第三轮重做方向',
        id: 'b', code: 'B', name: '封面精修卡', status: 'rework',
        tags: ['封面优先', '平衡'],
        desc: home
          ? '首页版：头部 → 左文（标题 / 价格垂直居中）+ 右方图，去掉压图标签。'
          : '专页版：头部 → 封面 → 标题 → 价格，去掉压在图片上的标签。',
        render: (item) => productB(item, home),
      },
      {
        group: '第三轮重做方向',
        id: 'c', code: 'C', name: '紧凑清单卡', status: 'rework',
        tags: ['最紧凑', '价格优先'],
        desc: home
          ? '首页版：价格优先 + 小方图右置，卡片最矮。'
          : '专页版：价格优先 + 小方图右置，扫读最快。',
        render: (item) => productC(item),
      },
    ];
  }

  function lostCandidates(context) {
    const home = context === 'home';
    const showType = home;
    return [
      base('lost', 'l1', 'L1', '启事卡', 'first',
        ['信息完整', '稳妥'],
        '第一轮方案：左侧状态色条 + 地点/时间/处置逐行 + 右侧小图。',
        { showType }),
      base('lost', 'l2', 'L2', '档案卡', home ? 'chosen' : 'first',
        ['结构化', '档案'],
        home
          ? '第一轮方案：类型徽标 + 标题 + 字段表 + 缩略图 + 底部作者；首页曾选用，第二轮被统一头部版替换后否决。'
          : '第一轮方案：类型徽标 + 标题 + 字段表 + 缩略图 + 底部作者。',
        { showType }),
      base('lost', 'l3', 'L3', '图卡', 'first',
        ['图片优先', '发现感'],
        '第一轮方案：封面通栏置顶，无图时用柔和色块 + 图标兜底。',
        { showType }),
      base('lost', 'l4', 'L4', '紧凑行卡', 'first',
        ['最紧凑', '高密度'],
        '第一轮方案：单行图标 + 物品名 + 地点时间 + 右侧小图。',
        { showType }),
      {
        group: '第二轮方案',
        id: 'lc', code: 'LC', name: '封面标签卡 · 初版', status: home ? 'first' : 'chosen',
        tags: ['封面优先', '曾用于专页'],
        desc: '图左上类型、图底时间胶囊，下方标题 / 地点 / 处置 + 底部作者；失物专页曾选用。',
        render: (item) => lostCoverInitial(item),
      },
      {
        group: '第二轮方案',
        id: 'l2-unified', code: 'L2 改', name: '档案卡 · 统一头部版', status: 'rejected',
        tags: ['已否', '统一头部'],
        desc: '顶部作者行与类型/模块徽标，标题、字段与缩略图在下；统一头部后已否。',
        render: (item) => lostL2Unified(item, { showType }),
      },
      {
        group: '第二轮方案',
        id: 'lc-unified', code: 'LC 改', name: '封面标签卡 · 统一头部版', status: 'rejected',
        tags: ['已否', '统一头部'],
        desc: '顶部作者行与类型徽标，图底时间胶囊，下方标题 / 地点 / 处置；统一头部后已否。',
        render: (item) => lostCoverUnified(item),
      },
      {
        group: '第三轮重做方向',
        id: 'a', code: 'A', name: '图文笔记卡', status: 'rework',
        tags: ['统一', '图文笔记'],
        desc: '头部 → 标题 → 地点 / 时间 / 处置 → 图；完全沿用标准图文卡 P1 的顺序。',
        render: (item) => lostA(item),
      },
      {
        group: '第三轮重做方向',
        id: 'b', code: 'B', name: '封面精修卡', status: 'rework',
        tags: ['封面优先', '平衡'],
        desc: home
          ? '首页版：头部 → 左文（标题 / 地点时间）+ 右方图。'
          : '专页版：头部 → 封面 → 标题 → 地点 / 时间 / 处置。',
        render: (item) => lostB(item, home),
      },
      {
        group: '第三轮重做方向',
        id: 'c', code: 'C', name: '紧凑清单卡', status: 'rework',
        tags: ['最紧凑', '信息优先'],
        desc: home
          ? '首页版：标题 + 地点 / 时间单行 + 小方图右置，卡片最矮。'
          : '专页版：标题 + 地点 / 时间单行 + 小方图右置。',
        render: (item) => lostC(item),
      },
    ];
  }

  function postCandidates() {
    const opts = { showType: true };
    return [
      base('post', 'p1', 'P1', '标准图文卡', 'current',
        ['稳妥百搭', '信息均衡'],
        '第一轮方案：作者行 → 标题摘要 → 大图 → 互动栏；单图、多图、视频、纯文字都成立，当前继续沿用。',
        opts),
      base('post', 'p2', 'P2', '左文右图紧凑卡', 'first',
        ['高密度', '扫读快'],
        '第一轮方案：正文在左、方形封面在右，无图时收为纯文字行。',
        opts),
      base('post', 'p3', 'P3', '封面大图卡', 'first',
        ['图片优先', '视觉冲击'],
        '第一轮方案：封面通栏置顶，作者与互动下沉到底部；多图显示数量角标。',
        opts),
      base('post', 'p4', 'P4', '手帐便签卡', 'first',
        ['纸感', '文字友好'],
        '第一轮方案：日期戳、相纸边框、虚线分隔，更安静、更有校园手帐气质。',
        opts),
    ];
  }

  function ratingCandidates() {
    const opts = { showType: true };
    return [
      base('rating', 'r1', 'R1', '分数右置卡', 'first',
        ['稳妥', '百搭'],
        '第一轮方案：左侧分类、名称和锐评，右侧大号加权分与人数。',
        opts),
      base('rating', 'r2', 'R2', '榜单行卡', 'first',
        ['榜单感', '排名清晰'],
        '第一轮方案：左侧大排名，中间对象与最新锐评，右侧分数与刻度条。',
        opts),
      base('rating', 'r3', 'R3', '摘录卡', 'first',
        ['锐评优先', '编辑感'],
        '第一轮方案：最新锐评置顶当主角，下方分隔线收束对象名、分类与分数。',
        opts),
      base('rating', 'r4', 'R4', '刻度条卡', 'first',
        ['评分直觉', '初版'],
        '第一轮方案：十条单色刻度可视化加权分，锐评与评分人分两行显示。',
        opts),
      {
        group: '评分改版',
        id: 'r4-color', code: 'R4+', name: '刻度条卡 · 变色滚动版', status: 'current',
        tags: ['当前沿用', '变色刻度', '滚动锐评'],
        desc: '刻度与分数随分数段变色（低于 6 红 / 6–7.9 柿橙 / 8 及以上青苔绿）；锐评在刻度下方单行横向滚动，评分人与时间固定在同行右侧；评分榜页带排名。',
        render: (item) => ratingR4Color(item, { showType: true }),
      },
    ];
  }

  const SITUATIONS = [
    {
      key: 'post',
      title: '帖子卡片',
      sub: '首页 / 发帖墙',
      label: '帖子卡片（首页 / 发帖墙）',
      type: 'post',
      kind: 'feed',
      contextNote: '首页 / 发帖墙 · 单列卡片',
      samples: [POSTS[0]],
      candidates: postCandidates(),
    },
    {
      key: 'product-page',
      title: '商品卡片 · 专页',
      sub: '交易市场双列',
      label: '商品卡片 · 交易市场专页',
      type: 'product',
      kind: 'page',
      contextNote: '交易市场专页',
      samples: [PRODUCTS[0], PRODUCTS[1], PRODUCTS[2]],
      candidates: productCandidates('page'),
    },
    {
      key: 'product-home',
      title: '商品卡片 · 首页',
      sub: '综合信息流',
      label: '商品卡片 · 首页综合信息流',
      type: 'product',
      kind: 'feed',
      contextNote: '首页综合信息流 · 单列卡片',
      samples: [PRODUCTS[0]],
      candidates: productCandidates('home'),
    },
    {
      key: 'lost-page',
      title: '失物卡片 · 专页',
      sub: '失物招领双列',
      label: '失物招领卡片 · 失物招领专页',
      type: 'lost',
      kind: 'page',
      contextNote: '失物招领专页',
      samples: [LOSTS[0], LOSTS[1], LOSTS[2]],
      candidates: lostCandidates('page'),
    },
    {
      key: 'lost-home',
      title: '失物卡片 · 首页',
      sub: '综合信息流',
      label: '失物招领卡片 · 首页综合信息流',
      type: 'lost',
      kind: 'feed',
      contextNote: '首页综合信息流 · 单列卡片',
      samples: [LOSTS[0]],
      candidates: lostCandidates('home'),
    },
    {
      key: 'rating',
      title: '评分卡片',
      sub: '首页 / 评分榜',
      label: '评分卡片（首页 / 评分榜）',
      type: 'rating',
      kind: 'feed',
      contextNote: '评分卡 · 首页单列（评分榜页可显示排名）',
      samples: [RATINGS[0], RATINGS[4], RATINGS[6], RATINGS[7]],
      candidates: ratingCandidates(),
    },
  ];

  const PLATFORMS = [
    { key: 'desktop', label: '桌面端' },
    { key: 'mobile', label: '移动端' },
  ];

  const SLOTS = [];
  SITUATIONS.forEach((situation) => {
    PLATFORMS.forEach((platform) => {
      SLOTS.push({
        ...situation,
        key: `${situation.key}-${platform.key}`,
        situationKey: situation.key,
        platform: platform.key,
        platformLabel: platform.label,
        label: `${situation.label} · ${platform.label}`,
      });
    });
  });

  const SLOT_BY_KEY = {};
  SLOTS.forEach((slot) => { SLOT_BY_KEY[slot.key] = slot; });

  /* ============================================================
     状态与持久化
     ============================================================ */

  const STORAGE_KEY = '80cc-card-picker-v2';

  const state = {
    activeSlot: SLOTS[0].key,
    preview: {},
    selection: {},
    layouts: {},
  };

  function layoutOf(slot) {
    if (slot.kind !== 'page') {
      return 'single';
    }
    return state.layouts[slot.key] === 'single' ? 'single' : 'double';
  }

  function candidateOf(slot, id) {
    return slot.candidates.find((candidate) => candidate.id === id) || null;
  }

  function ensurePreview(slot) {
    if (!state.preview[slot.key] || !candidateOf(slot, state.preview[slot.key])) {
      state.preview[slot.key] = state.selection[slot.key] || slot.candidates[0].id;
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        activeSlot: state.activeSlot,
        preview: state.preview,
        selection: state.selection,
        layouts: state.layouts,
      }));
    } catch (_) {
      /* ignore */
    }
  }

  function restore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return;
      }
      const saved = JSON.parse(raw);
      if (saved && typeof saved === 'object') {
        if (saved.selection && typeof saved.selection === 'object') {
          Object.keys(saved.selection).forEach((slotKey) => {
            const slot = SLOT_BY_KEY[slotKey];
            const id = saved.selection[slotKey];
            if (slot && candidateOf(slot, id)) {
              state.selection[slotKey] = id;
            }
          });
        }
        if (saved.preview && typeof saved.preview === 'object') {
          Object.keys(saved.preview).forEach((slotKey) => {
            const slot = SLOT_BY_KEY[slotKey];
            const id = saved.preview[slotKey];
            if (slot && candidateOf(slot, id)) {
              state.preview[slotKey] = id;
            }
          });
        }
        if (saved.layouts && typeof saved.layouts === 'object') {
          Object.keys(saved.layouts).forEach((slotKey) => {
            const slot = SLOT_BY_KEY[slotKey];
            const value = saved.layouts[slotKey];
            if (slot && slot.kind === 'page' && (value === 'single' || value === 'double')) {
              state.layouts[slotKey] = value;
            }
          });
        }
        if (saved.activeSlot && SLOT_BY_KEY[saved.activeSlot]) {
          state.activeSlot = saved.activeSlot;
        }
      }
    } catch (_) {
      /* ignore */
    }
  }

  /* ============================================================
     Toast / 滚动锐评
     ============================================================ */

  let toastTimer = null;

  function toast(message) {
    let el = document.getElementById('pk-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'pk-toast';
      el.className = 'pk-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => el.classList.remove('show'), 1900);
  }

  function initTickers(scope) {
    (scope || document).querySelectorAll('[data-ticker]').forEach((viewport) => {
      const track = viewport.querySelector('[data-ticker-track]');
      if (!track) {
        return;
      }
      viewport.classList.remove('is-scrolling');
      track.classList.remove('is-scrolling');
      track.style.removeProperty('--ticker-duration');
      track.querySelectorAll('[data-ticker-clone]').forEach((node) => node.remove());

      const item = track.querySelector('.r4-ticker-item');
      if (!item) {
        return;
      }
      const content = item.querySelector('.r4-ticker-content') || item;
      const needed = content.getBoundingClientRect().width;
      const available = viewport.clientWidth;
      if (needed <= available + 1) {
        return;
      }
      const clone = item.cloneNode(true);
      clone.setAttribute('data-ticker-clone', '');
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);

      const itemWidth = item.getBoundingClientRect().width;
      const duration = Math.max(8, itemWidth / 34);
      track.style.setProperty('--ticker-duration', `${duration.toFixed(1)}s`);
      void track.offsetWidth;
      track.classList.add('is-scrolling');
      viewport.classList.add('is-scrolling');
    });
  }

  /* ============================================================
     渲染
     ============================================================ */

  function activeSlot() {
    return SLOT_BY_KEY[state.activeSlot] || SLOTS[0];
  }

  function activeCandidate(slot) {
    ensurePreview(slot);
    return candidateOf(slot, state.preview[slot.key]) || slot.candidates[0];
  }

  function renderSlots() {
    const el = document.getElementById('pk-slots');
    if (!el) {
      return;
    }
    el.innerHTML = `<div class="pk-slots-title">选择情形与平台</div>` + SITUATIONS.map((situation) => {
      const buttons = PLATFORMS.map((platform) => {
        const slot = SLOT_BY_KEY[`${situation.key}-${platform.key}`];
        const picked = candidateOf(slot, state.selection[slot.key]);
        return `<button class="pk-platform${slot.key === state.activeSlot ? ' on' : ''}" type="button" data-slot="${slot.key}">
          <span class="pk-platform-label">${platform.label}</span>
          <span class="pk-slot-pick${picked ? ' has' : ''}">${picked ? picked.code : '—'}</span>
        </button>`;
      }).join('');
      return `<div class="pk-situation">
        <div class="pk-situation-title"><strong>${situation.title}</strong><small>${situation.sub}</small></div>
        <div class="pk-platforms">${buttons}</div>
      </div>`;
    }).join('');
  }

  function renderCandidates() {
    const el = document.getElementById('pk-candidates');
    const slot = activeSlot();
    if (!el) {
      return;
    }
    const current = activeCandidate(slot);
    let lastGroup = '';
    const html = `<div class="pk-candidates-title">${slot.title} · ${slot.platformLabel}</div>` + slot.candidates.map((candidate) => {
      let groupHtml = '';
      if (candidate.group && candidate.group !== lastGroup) {
        groupHtml = `<div class="pk-group">${candidate.group}</div>`;
        lastGroup = candidate.group;
      }
      const picked = state.selection[slot.key] === candidate.id;
      return `${groupHtml}<button class="pk-cand${candidate.id === current.id ? ' on' : ''}" type="button" data-cand="${candidate.id}">
        <span class="pk-cand-code">${candidate.code}</span>
        <span class="pk-cand-info">
          <strong>${candidate.name}</strong>
          <small>${STATUS_LABEL[candidate.status]} · ${candidate.tags.join(' / ')}</small>
        </span>
        ${picked ? '<span class="pk-cand-picked">✓</span>' : ''}
      </button>`;
    }).join('');
    el.innerHTML = html;
  }

  function wrapCard(html, candidate) {
    return `<div class="pk-card-wrap${candidate.base ? ' pk-base' : ''}">${html}</div>`;
  }

  function renderPreview() {
    const slot = activeSlot();
    const candidate = activeCandidate(slot);
    const stage = document.getElementById('pk-stage');
    const frame = document.getElementById('pk-frame');
    const head = document.getElementById('pk-preview-head');
    const actions = document.getElementById('pk-preview-actions');
    const note = document.getElementById('pk-context-note');
    if (!stage || !frame || !head || !actions) {
      return;
    }

    const layout = layoutOf(slot);
    document.body.dataset.previewWidth = slot.platform;
    stage.className = `pk-stage ${slot.kind === 'page' ? 'is-page' : 'is-home'}`;

    let detail = slot.contextNote;
    if (slot.kind === 'page') {
      detail += layout === 'single'
        ? ' · 单列卡片'
        : slot.platform === 'mobile'
          ? ' · 双列卡片网格（单卡约 179px 宽）'
          : ' · 双列卡片网格';
    }
    if (note) {
      note.textContent = `${slot.platformLabel} · ${detail}`;
    }

    const layoutCtl = document.getElementById('pk-layout-ctl');
    if (layoutCtl) {
      if (slot.kind === 'page') {
        layoutCtl.innerHTML = `<span class="pk-layout-label">卡片排列</span>
          <div class="pg-seg" role="group" aria-label="卡片排列">
            <button type="button" class="${layout === 'double' ? 'on' : ''}" data-layout-opt="double" aria-pressed="${layout === 'double'}">双列</button>
            <button type="button" class="${layout === 'single' ? 'on' : ''}" data-layout-opt="single" aria-pressed="${layout === 'single'}">单列</button>
          </div>`;
      } else {
        layoutCtl.innerHTML = '';
      }
    }

    const cards = slot.samples.map((sample) => wrapCard(candidate.render(sample), candidate));
    frame.innerHTML = slot.kind === 'page' && layout === 'double'
      ? `<div class="pk-grid">${cards.join('')}</div>`
      : `<div class="pk-feed">${cards.join('')}</div>`;

    const picked = state.selection[slot.key] === candidate.id;
    head.innerHTML = `
      <div class="pk-preview-title">
        <span class="rp-code">${candidate.code}</span>
        <h2>${candidate.name}</h2>
        <span class="pk-status ${candidate.status}">${STATUS_LABEL[candidate.status]}</span>
      </div>
      <p class="pk-preview-desc">${candidate.desc}</p>
      <div class="pk-preview-tags">${candidate.tags.map((tag) => `<span>${tag}</span>`).join('')}</div>`;

    actions.innerHTML = `
      <button class="pk-pick-btn${picked ? ' is-picked' : ''}" type="button" data-pick="${candidate.id}">
        ${picked ? '✓ 已选用此方案' : '选用此方案'}
      </button>
      ${picked ? '<button class="pk-cancel-btn" type="button" data-cancel-slot>取消本项选择</button>' : ''}
      <span class="pk-pick-hint">${picked ? '已写入下方方案选型' : '先点选方案，再点「选用此方案」'}</span>`;

    window.requestAnimationFrame(() => initTickers(frame));
  }

  function buildSummary() {
    const lines = ['80CC 卡片方案选型（桌面端 / 移动端分开）'];
    SLOTS.forEach((slot) => {
      const candidate = candidateOf(slot, state.selection[slot.key]);
      const layoutText = slot.kind === 'page'
        ? `（${layoutOf(slot) === 'single' ? '单列' : '双列'}）`
        : '';
      lines.push(`- ${slot.label}：${candidate ? `${candidate.code} ${candidate.name}` : '未选择'}${layoutText}`);
    });
    lines.push('');
    lines.push(`选型码：${SLOTS.map((slot) => {
      const base = `${slot.key}=${state.selection[slot.key] || '-'}`;
      return slot.kind === 'page' ? `${base}/${layoutOf(slot)}` : base;
    }).join(', ')}`);
    return lines.join('\n');
  }

  function renderSummary() {
    const count = SLOTS.filter((slot) => state.selection[slot.key]).length;
    const countEl = document.getElementById('pk-count');
    if (countEl) {
      countEl.textContent = `${count}/${SLOTS.length}`;
    }
    const pre = document.getElementById('pk-summary-text');
    if (pre) {
      pre.textContent = buildSummary();
    }
    const note = document.getElementById('pk-summary-note');
    if (note) {
      note.textContent = count === SLOTS.length
        ? `${SLOTS.length} 项（6 个情形 × 桌面 / 移动）都已选好，点击「复制选型」后发给我即可。`
        : `还有 ${SLOTS.length - count} 项未选择（共 ${SLOTS.length} 项：6 个情形 × 桌面端 / 移动端）；也可以直接复制当前选型发给我。`;
    }
  }

  function renderAll() {
    renderSlots();
    renderCandidates();
    renderPreview();
    renderSummary();
  }

  /* ============================================================
     交互
     ============================================================ */

  function selectSlot(slotKey) {
    if (!SLOT_BY_KEY[slotKey]) {
      return;
    }
    state.activeSlot = slotKey;
    ensurePreview(SLOT_BY_KEY[slotKey]);
    save();
    renderSlots();
    renderCandidates();
    renderPreview();
  }

  function previewCandidate(slotKey, candidateId) {
    const slot = SLOT_BY_KEY[slotKey];
    if (!slot || !candidateOf(slot, candidateId)) {
      return;
    }
    state.preview[slotKey] = candidateId;
    save();
    renderCandidates();
    renderPreview();
  }

  function pickCandidate(slotKey, candidateId) {
    const slot = SLOT_BY_KEY[slotKey];
    const candidate = slot && candidateOf(slot, candidateId);
    if (!slot || !candidate) {
      return;
    }
    state.selection[slotKey] = candidateId;
    state.preview[slotKey] = candidateId;
    save();
    renderAll();
    toast(`已选择「${slot.label}」：${candidate.code} ${candidate.name}`);
  }

  function cancelSlot(slotKey) {
    const slot = SLOT_BY_KEY[slotKey];
    if (!slot) {
      return;
    }
    delete state.selection[slotKey];
    save();
    renderAll();
    toast(`已取消「${slot.label}」的选择`);
  }

  async function copySummary() {
    const text = buildSummary();
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        toast('方案选型已复制，直接发给我即可');
        return;
      } catch (_) {
        /* fall through */
      }
    }
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-1000px';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      if (ok) {
        toast('方案选型已复制，直接发给我即可');
        return;
      }
    } catch (_) {
      /* fall through */
    }
    const pre = document.getElementById('pk-summary-text');
    if (pre) {
      const range = document.createRange();
      range.selectNodeContents(pre);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
    toast('已选中选型文本，请手动复制');
  }

  document.addEventListener('click', (event) => {
    const slotButton = event.target.closest('[data-slot]');
    if (slotButton) {
      event.preventDefault();
      selectSlot(slotButton.dataset.slot);
      return;
    }
    const candButton = event.target.closest('[data-cand]');
    if (candButton) {
      event.preventDefault();
      previewCandidate(state.activeSlot, candButton.dataset.cand);
      return;
    }
    const layoutButton = event.target.closest('[data-layout-opt]');
    if (layoutButton) {
      event.preventDefault();
      const slot = activeSlot();
      if (slot.kind === 'page') {
        state.layouts[slot.key] = layoutButton.dataset.layoutOpt === 'single' ? 'single' : 'double';
        save();
        renderPreview();
        renderSummary();
      }
      return;
    }
    const pickButton = event.target.closest('[data-pick]');
    if (pickButton) {
      event.preventDefault();
      if (state.selection[state.activeSlot] !== pickButton.dataset.pick) {
        pickCandidate(state.activeSlot, pickButton.dataset.pick);
      }
      return;
    }
    if (event.target.closest('[data-cancel-slot]')) {
      event.preventDefault();
      cancelSlot(state.activeSlot);
      return;
    }
    if (event.target.closest('[data-clear-all]')) {
      event.preventDefault();
      state.selection = {};
      state.layouts = {};
      save();
      renderAll();
      toast('已清空全部选择');
      return;
    }
    if (event.target.closest('[data-copy-summary]')) {
      event.preventDefault();
      void copySummary();
      return;
    }
  });

  function init() {
    restore();
    ensurePreview(SLOT_BY_KEY[state.activeSlot] || SLOTS[0]);
    SLOTS.forEach((slot) => ensurePreview(slot));
    renderAll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
