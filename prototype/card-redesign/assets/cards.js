/* ============================================================
   80CC · 信息卡片视觉方案原型 · 数据、渲染与交互
   静态原型，不接后端；4 类内容 × 4 套卡片方案
   ============================================================ */
(function () {
  'use strict';

  const IMG = '../home-redesign/assets/img/';

  /* ---------- 图标（Lucide 24 线性图标路径） ---------- */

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
    'arrow-up-right': '<path d="M7 17 17 7"/><path d="M7 7h10v10"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    'arrow-left': '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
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

  /* ---------- 模拟数据（字段口径与真实摘要接口一致） ---------- */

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
      id: 1, name: '一食堂', category: '食堂餐饮', score: 8.4, count: 32, rank: 3,
      excerpt: '番茄牛腩面稳定发挥，窗口阿姨手不抖。', reviewer: '汤圆', time: '1 小时前',
    },
    {
      id: 2, name: '小卖部王叔', category: '人物（外号）', score: 9.3, count: 25, rank: 1,
      excerpt: '永远记得你常买的那瓶水。', reviewer: '林小满', time: '3 小时前',
    },
    {
      id: 3, name: '高等数学 A', category: '课程教学', score: 6.4, count: 37, rank: 6,
      excerpt: '老师讲得细，但作业真的不少。', reviewer: '北北', time: '2 天前',
    },
    {
      id: 4, name: '图书馆四楼自习区', category: '校园设施', score: 9.1, count: 46, rank: 2,
      excerpt: null, reviewer: null, time: '昨天',
    },
    {
      id: 5, name: '东区咖啡角', category: '食堂餐饮', score: 0, count: 3, rank: null,
      excerpt: null, reviewer: null, time: '今天', insufficient: true,
    },
  ];

  const TYPE_META = {
    post: { label: '发帖墙', icon: 'messages', cls: 'cc-mod-post' },
    product: { label: '交易市场', icon: 'store', cls: 'cc-mod-product' },
    lost: { label: '失物招领', icon: 'package', cls: 'cc-mod-lost' },
    rating: { label: '评分榜', icon: 'star', cls: 'cc-mod-rating' },
  };

  const HANDLING = { leave: '原地不动', submit: '送交指定地点', keep: '带走保管' };

  /* ---------- 通用片段 ---------- */

  function modBadge(type, solid) {
    const meta = TYPE_META[type];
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

  function pinBadge() {
    return `<span class="cc-pin">${I('pin', 'cc-ic-11')}置顶</span>`;
  }

  function statLike(count) {
    return `<span class="cc-stat">${I('heart', 'cc-ic-14')}<span>${count}</span></span>`;
  }

  function statComment(count) {
    return `<span class="cc-stat">${I('message-circle', 'cc-ic-14')}<span>${count}</span></span>`;
  }

  function avatar() {
    return `<span class="cc-avatar">${I('user-round')}</span>`;
  }

  function priceHtml(product, cls) {
    if (product.price == null) {
      return `<span class="${cls}">面议</span>`;
    }
    return `<span class="${cls}"><small>¥</small>${fmtNum(product.price)}</span>`;
  }

  function negHtml(product) {
    return product.price != null && product.negotiable ? '<span class="cc-neg">可议</span>' : '';
  }

  function breadcrumb(kind, id, label) {
    return `打开${kind}详情：「${esc(label)}」`;
  }

  /* ============================================================
     帖子卡 · P1–P4
     ============================================================ */

  function postP1(post, opts) {
    const showType = opts.showType !== false;
    const media = post.media || { type: 'none' };
    let mediaHtml = '';
    if (media.type === 'images' && (media.images || []).length) {
      const files = media.images;
      if (files.length === 1) {
        mediaHtml = `<div class="p1-media"><img src="${IMG}${files[0]}" alt="" loading="lazy"></div>`;
      } else {
        const shown = files.slice(0, 3);
        const more = files.length - shown.length;
        mediaHtml = `<div class="p1-grid ${shown.length === 2 ? 'two' : ''}">${shown.map((file, index) => `
          <div class="p1-grid-cell">
            <img src="${IMG}${file}" alt="" loading="lazy">
            ${index === 2 && more > 0 ? `<span class="cc-count-pill">+${more}</span>` : ''}
          </div>`).join('')}</div>`;
      }
    } else if (media.type === 'video') {
      mediaHtml = `<div class="p1-media">
        <img src="${IMG}${media.cover}" alt="" loading="lazy">
        <div class="cc-play"><span>${I('play', 'cc-ic-16')}</span></div>
        ${media.duration ? `<span class="cc-dur">${esc(media.duration)}</span>` : ''}
      </div>`;
    }
    return `<article class="cc-card p1" tabindex="0" role="link" aria-label="打开帖子：${esc(post.title)}" data-toast="${breadcrumb('帖子', post.id, post.title)}">
      <div class="p1-head">
        ${avatar()}
        <span class="p1-author">${esc(post.author)}</span>
        <span class="cc-dot">·</span>
        <span class="p1-time">${esc(post.time)}</span>
        <span class="p1-end">${post.pinned ? pinBadge() : ''}${showType ? modBadge('post') : ''}</span>
      </div>
      <h3 class="p1-title">${esc(post.title)}</h3>
      ${post.excerpt ? `<p class="p1-excerpt">${esc(post.excerpt)}</p>` : ''}
      ${mediaHtml}
      <div class="p1-foot">${statLike(post.likes)}${statComment(post.comments)}</div>
    </article>`;
  }

  function postP2(post, opts) {
    const showType = opts.showType !== false;
    const media = post.media || { type: 'none' };
    let side = '';
    if (media.type === 'images' && (media.images || []).length) {
      const files = media.images;
      const more = files.length - 1;
      side = `<div class="p2-side">
        <img src="${IMG}${files[0]}" alt="" loading="lazy">
        ${more > 0 ? `<span class="cc-count-pill">+${more}</span>` : ''}
      </div>`;
    } else if (media.type === 'video') {
      side = `<div class="p2-side">
        <img src="${IMG}${media.cover}" alt="" loading="lazy">
        <div class="cc-play"><span>${I('play', 'cc-ic-13')}</span></div>
      </div>`;
    }
    return `<article class="cc-card p2" tabindex="0" role="link" aria-label="打开帖子：${esc(post.title)}" data-toast="${breadcrumb('帖子', post.id, post.title)}">
      <div class="p2-row">
        <div class="p2-main">
          <div class="p2-head">
            ${avatar()}
            <span class="p2-author">${esc(post.author)}</span>
            <span class="cc-dot">·</span>
            <span class="p2-time">${esc(post.time)}</span>
            ${post.pinned ? pinBadge() : ''}
          </div>
          <h3 class="p2-title">${esc(post.title)}</h3>
          ${post.excerpt ? `<p class="p2-excerpt">${esc(post.excerpt)}</p>` : ''}
          <div class="p2-foot">
            ${statLike(post.likes)}${statComment(post.comments)}
            ${showType ? `<span class="p2-end">${modBadge('post')}</span>` : ''}
          </div>
        </div>
        ${side}
      </div>
    </article>`;
  }

  function postP3(post, opts) {
    const showType = opts.showType !== false;
    const media = post.media || { type: 'none' };
    const badges = `${post.pinned ? `<span class="cc-pin cc-chip-solid">${I('pin', 'cc-ic-11')}置顶</span>` : ''}${showType ? modBadge('post', true) : ''}`;
    let mediaHtml = '';
    if (media.type === 'images' && (media.images || []).length) {
      const files = media.images;
      if (files.length === 1) {
        mediaHtml = `<div class="p3-media">
          <img src="${IMG}${files[0]}" alt="" loading="lazy">
          <div class="p3-top">${badges}</div>
        </div>`;
      } else {
        const shown = files.slice(0, 3);
        mediaHtml = `<div class="p3-media">
          <div class="p3-grid">${shown.map((file) => `<div class="p3-grid-cell"><img src="${IMG}${file}" alt="" loading="lazy"></div>`).join('')}</div>
          <div class="p3-top">${badges}</div>
          <span class="cc-count-pill">1/${files.length}</span>
        </div>`;
      }
    } else if (media.type === 'video') {
      mediaHtml = `<div class="p3-media">
        <img src="${IMG}${media.cover}" alt="" loading="lazy">
        <div class="cc-play"><span>${I('play', 'cc-ic-16')}</span></div>
        <div class="p3-top">${badges}</div>
        ${media.duration ? `<span class="cc-dur">${esc(media.duration)}</span>` : ''}
      </div>`;
    }
    const isText = mediaHtml === '';
    const topRow = isText && (post.pinned || showType)
      ? `<div class="p3-toprow">${post.pinned ? pinBadge() : ''}${showType ? modBadge('post') : ''}</div>`
      : '';
    return `<article class="cc-card p3${isText ? ' p3-text' : ''}" tabindex="0" role="link" aria-label="打开帖子：${esc(post.title)}" data-toast="${breadcrumb('帖子', post.id, post.title)}">
      ${mediaHtml}
      <div class="p3-body">
        ${topRow}
        <h3 class="p3-title">${esc(post.title)}</h3>
        ${post.excerpt ? `<p class="p3-excerpt">${esc(post.excerpt)}</p>` : ''}
        <div class="p3-foot">
          ${avatar()}
          <span class="p3-name">${esc(post.author)}</span>
          <span class="p3-time">${esc(post.time)}</span>
          <span class="p3-stats">${statLike(post.likes)}${statComment(post.comments)}</span>
        </div>
      </div>
    </article>`;
  }

  function postP4(post, opts) {
    const showType = opts.showType !== false;
    const media = post.media || { type: 'none' };
    let mediaHtml = '';
    if (media.type === 'images' && (media.images || []).length) {
      const files = media.images;
      if (files.length === 1) {
        mediaHtml = `<div class="p4-photo"><img src="${IMG}${files[0]}" alt="" loading="lazy"></div>`;
      } else {
        const shown = files.slice(0, 3);
        const more = files.length - shown.length;
        mediaHtml = `<div class="p4-photos ${shown.length === 2 ? 'two' : ''}">${shown.map((file, index) => `
          <div class="p4-photo-cell">
            <img src="${IMG}${file}" alt="" loading="lazy">
            ${index === 2 && more > 0 ? `<span class="cc-count-pill">+${more}</span>` : ''}
          </div>`).join('')}</div>`;
      }
    } else if (media.type === 'video') {
      mediaHtml = `<div class="p4-photo">
        <img src="${IMG}${media.cover}" alt="" loading="lazy">
        <div class="cc-play"><span>${I('play', 'cc-ic-16')}</span></div>
        ${media.duration ? `<span class="cc-dur">${esc(media.duration)}</span>` : ''}
      </div>`;
    }
    return `<article class="cc-card p4" tabindex="0" role="link" aria-label="打开帖子：${esc(post.title)}" data-toast="${breadcrumb('帖子', post.id, post.title)}">
      <div class="p4-head">
        ${avatar()}
        <span class="p4-author">${esc(post.author)}</span>
        <span class="p4-stamp">${esc(post.time)}</span>
      </div>
      <h3 class="p4-title">${esc(post.title)}</h3>
      ${post.excerpt ? `<p class="p4-excerpt">${esc(post.excerpt)}</p>` : ''}
      ${mediaHtml}
      <div class="p4-foot">
        ${statLike(post.likes)}${statComment(post.comments)}
        <span class="p4-end">${post.pinned ? pinBadge() : ''}${showType ? modBadge('post') : ''}</span>
      </div>
    </article>`;
  }

  /* ============================================================
     商品卡 · M1–M4
     ============================================================ */

  function productM1(product, opts) {
    const showType = opts.showType !== false;
    const cover = product.image
      ? `<img src="${IMG}${product.image}" alt="" loading="lazy">`
      : `<span class="cc-empty-cover">${I('package', 'cc-ic-28')}</span>`;
    return `<article class="cc-card m1" tabindex="0" role="link" aria-label="查看商品：${esc(product.title)}" data-toast="${breadcrumb('商品', product.id, product.title)}">
      <div class="m1-cover">
        ${cover}
        <div class="m1-cover-top">${productStatus(product.type)}${showType ? modBadge('product', true) : ''}</div>
      </div>
      <div class="m1-body">
        <div class="m1-price-row">${priceHtml(product, 'm1-price')}${negHtml(product)}</div>
        <h3 class="m1-title">${esc(product.title)}</h3>
        <div class="m1-meta"><span class="m1-seller">${esc(product.author)}</span><span class="cc-tnum">${esc(product.time)}</span></div>
      </div>
    </article>`;
  }

  function productM2(product, opts) {
    const showType = opts.showType !== false;
    const cover = product.image
      ? `<img src="${IMG}${product.image}" alt="" loading="lazy">`
      : I('package', 'cc-ic-28');
    return `<article class="cc-card m2" tabindex="0" role="link" aria-label="查看商品：${esc(product.title)}" data-toast="${breadcrumb('商品', product.id, product.title)}">
      <div class="m2-row">
        <div class="m2-cover">${cover}</div>
        <div class="m2-main">
          <div class="m2-title-line">${productStatus(product.type)}<h3 class="m2-title">${esc(product.title)}</h3></div>
          <div class="m2-price-row">${priceHtml(product, 'm2-price')}${negHtml(product)}</div>
          <div class="m2-meta">
            <span class="m2-seller">${esc(product.author)}</span>
            <span class="cc-dot">·</span>
            <span class="cc-tnum">${esc(product.time)}</span>
            ${showType ? `<span class="m2-end">${modBadge('product')}</span>` : ''}
          </div>
        </div>
      </div>
    </article>`;
  }

  function productM3(product, opts) {
    const showType = opts.showType !== false;
    const thumb = product.image
      ? `<div class="m3-thumb"><img src="${IMG}${product.image}" alt="" loading="lazy"></div>`
      : '';
    return `<article class="cc-card m3" tabindex="0" role="link" aria-label="查看商品：${esc(product.title)}" data-toast="${breadcrumb('商品', product.id, product.title)}">
      <div class="m3-rail">
        ${productStatus(product.type)}
        ${priceHtml(product, 'm3-price')}
        ${product.price != null && product.negotiable ? '<span class="cc-neg">可议</span>' : ''}
      </div>
      <div class="m3-main">
        <div class="m3-text">
          ${showType ? `<div class="m3-top">${modBadge('product')}</div>` : ''}
          <h3 class="m3-title">${esc(product.title)}</h3>
          <div class="m3-meta">
            ${avatar()}
            <span class="m3-seller">${esc(product.author)}</span>
            <span class="cc-dot">·</span>
            <span class="cc-tnum">${esc(product.time)}</span>
          </div>
        </div>
        ${thumb}
      </div>
    </article>`;
  }

  function productM4(product, opts) {
    const showType = opts.showType !== false;
    const cover = product.image
      ? `<img src="${IMG}${product.image}" alt="" loading="lazy">`
      : `<span class="cc-empty-cover">${I('package', 'cc-ic-28')}</span>`;
    const price = product.price == null
      ? '面议'
      : `<small>¥</small>${fmtNum(product.price)}`;
    const neg = product.price != null && product.negotiable ? '<span class="cc-neg">可议</span>' : '';
    return `<article class="cc-card m4" tabindex="0" role="link" aria-label="查看商品：${esc(product.title)}" data-toast="${breadcrumb('商品', product.id, product.title)}">
      <div class="m4-cover">
        ${cover}
        <div class="m4-top">${productStatus(product.type)}${showType ? modBadge('product', true) : ''}</div>
        <span class="m4-price">${price}${neg}</span>
      </div>
      <div class="m4-body">
        <h3 class="m4-title">${esc(product.title)}</h3>
        <div class="m4-meta"><span>${esc(product.author)}</span><span class="cc-tnum">${esc(product.time)}</span></div>
      </div>
    </article>`;
  }

  /* ============================================================
     失物招领卡 · L1–L4
     ============================================================ */

  function lostL1(item, opts) {
    const showType = opts.showType !== false;
    const handling = item.handling ? HANDLING[item.handling] : '';
    const cover = item.image
      ? `<div class="l1-cover"><img src="${IMG}${item.image}" alt="" loading="lazy"></div>`
      : '';
    return `<article class="cc-card l1 l1-${item.type}" tabindex="0" role="link" aria-label="查看失物信息：${esc(item.item)}" data-toast="${breadcrumb('失物', item.id, item.item)}">
      <div class="l1-rail" aria-hidden="true"></div>
      <div class="l1-body">
        <div class="l1-top">${lostStatus(item.type)}${showType ? modBadge('lost') : ''}</div>
        <div class="l1-main">
          <div class="l1-content">
            <h3 class="l1-title">${esc(item.item)}</h3>
            <div class="l1-rows">
              <span class="l1-row">${I('map-pin', 'cc-ic-13')}<span>${esc(item.location)}</span></span>
              <span class="l1-row">${I('clock', 'cc-ic-13')}<span>${esc(item.eventTime)}</span></span>
              ${handling ? `<span class="l1-row">${I('info', 'cc-ic-13')}<span>处置：${handling}</span></span>` : ''}
            </div>
          </div>
          ${cover}
        </div>
        <div class="l1-foot">${avatar()}<span class="l1-foot-author">${esc(item.author)}</span><span class="cc-dot">·</span><span>${esc(item.time)}</span></div>
      </div>
    </article>`;
  }

  function lostL2(item, opts) {
    const showType = opts.showType !== false;
    const handling = item.handling ? HANDLING[item.handling] : '';
    const cover = item.image
      ? `<div class="l2-cover"><img src="${IMG}${item.image}" alt="" loading="lazy"></div>`
      : '';
    return `<article class="cc-card l2 l2-${item.type}" tabindex="0" role="link" aria-label="查看失物信息：${esc(item.item)}" data-toast="${breadcrumb('失物', item.id, item.item)}">
      <div class="l2-head">
        ${lostStatus(item.type)}
        <h3 class="l2-title">${esc(item.item)}</h3>
        ${showType ? modBadge('lost') : ''}
      </div>
      <div class="l2-body">
        <div class="l2-fields">
          <span class="l2-label">地点</span><span class="l2-value">${esc(item.location)}</span>
          <span class="l2-label">时间</span><span class="l2-value">${esc(item.eventTime)}</span>
          ${handling ? `<span class="l2-label">处置</span><span class="l2-value">${handling}</span>` : ''}
        </div>
        ${cover}
      </div>
      <div class="l2-foot">${avatar()}<span>${esc(item.author)}</span><span class="cc-dot">·</span><span>${esc(item.time)}</span></div>
    </article>`;
  }

  function lostL3(item, opts) {
    const showType = opts.showType !== false;
    const isLost = item.type === 'lost';
    const badges = `${lostStatus(item.type, true)}${showType ? modBadge('lost', true) : ''}`;
    const cover = item.image
      ? `<div class="l3-cover">
          <img src="${IMG}${item.image}" alt="" loading="lazy">
          <div class="l3-top">${badges}</div>
        </div>`
      : `<div class="l3-cover l3-empty">
          <span class="l3-empty-icon">${I(isLost ? 'search' : 'map-pin', 'cc-ic-28')}</span>
          <div class="l3-top">${badges}</div>
        </div>`;
    const handling = item.handling ? `<span class="cc-dot">·</span><span>处置：${HANDLING[item.handling]}</span>` : '';
    return `<article class="cc-card l3 l3-${item.type}" tabindex="0" role="link" aria-label="查看失物信息：${esc(item.item)}" data-toast="${breadcrumb('失物', item.id, item.item)}">
      ${cover}
      <div class="l3-body">
        <h3 class="l3-title">${esc(item.item)}</h3>
        <div class="l3-meta">
          ${I('map-pin', 'cc-ic-13')}<span>${esc(item.location)}</span>
          <span class="cc-dot">·</span>
          ${I('clock', 'cc-ic-13')}<span>${esc(item.eventTime)}</span>
        </div>
        <div class="l3-foot">${avatar()}<span>${esc(item.author)}</span><span class="cc-dot">·</span><span>${esc(item.time)}</span>${handling}</div>
      </div>
    </article>`;
  }

  function lostL4(item, opts) {
    const showType = opts.showType !== false;
    const isLost = item.type === 'lost';
    const thumb = item.image
      ? `<div class="l4-thumb"><img src="${IMG}${item.image}" alt="" loading="lazy"></div>`
      : '';
    return `<article class="cc-card l4 l4-${item.type}" tabindex="0" role="link" aria-label="查看失物信息：${esc(item.item)}" data-toast="${breadcrumb('失物', item.id, item.item)}">
      <div class="l4-icon">${I(isLost ? 'search' : 'map-pin', 'cc-ic-20')}</div>
      <div class="l4-main">
        <div class="l4-title-row">
          ${lostStatus(item.type)}
          <span class="l4-name">${esc(item.item)}</span>
          ${showType ? modBadge('lost') : ''}
        </div>
        <div class="l4-meta">${I('map-pin', 'cc-ic-12')}${esc(item.location)}<span class="cc-dot">·</span>${esc(item.eventTime)}<span class="cc-dot">·</span>${esc(item.author)}<span class="cc-dot">·</span>${esc(item.time)}</div>
      </div>
      ${thumb}
    </article>`;
  }

  /* ============================================================
     评分卡 · R1–R4
     ============================================================ */

  function ratingR1(rating, opts) {
    const showType = opts.showType !== false;
    const insufficient = !!rating.insufficient;
    const scoreNum = insufficient
      ? '评分不足'
      : `${rating.score.toFixed(1)}<small>/10</small>`;
    const count = insufficient ? `${rating.count} 人评分 · 暂不上榜` : `${rating.count} 人评分`;
    const quote = rating.excerpt
      ? `<p class="r1-quote">“${esc(rating.excerpt)}”</p>`
      : '<p class="r1-quote r1-quiet">暂无锐评</p>';
    const by = rating.reviewer
      ? `<div class="r1-by">${avatar()}<strong>${esc(rating.reviewer)}</strong><span class="cc-dot">·</span><span>锐评</span></div>`
      : '';
    return `<article class="cc-card r1${insufficient ? ' r1-insufficient' : ''}" tabindex="0" role="link" aria-label="查看评分对象：${esc(rating.name)}" data-toast="${breadcrumb('评分对象', rating.id, rating.name)}">
      <div class="r1-row">
        <div class="r1-main">
          <div class="r1-top">
            <span class="cc-cat">${esc(rating.category)}</span>
            <h3 class="r1-name">${esc(rating.name)}</h3>
            ${showType ? `<span class="r1-end">${modBadge('rating')}</span>` : ''}
          </div>
          ${quote}
          ${by}
        </div>
        <div class="r1-score">
          <div class="r1-num">${scoreNum}</div>
          <div class="r1-cnt">${count}</div>
        </div>
      </div>
    </article>`;
  }

  function ratingR2(rating, opts) {
    const showType = opts.showType !== false;
    const insufficient = !!rating.insufficient;
    const rank = rating.rank != null ? String(rating.rank) : '—';
    const quote = rating.excerpt
      ? `<p class="r2-quote">“${esc(rating.excerpt)}”</p>`
      : '<p class="r2-quote">暂无锐评</p>';
    const reviewer = rating.reviewer
      ? `${avatar()}<span>${esc(rating.reviewer)}</span>`
      : '';
    const byRow = reviewer || showType
      ? `<div class="r2-by">${reviewer}${showType ? `<span class="r2-mod">${modBadge('rating')}</span>` : ''}</div>`
      : '';
    const score = insufficient
      ? `<div class="r2-insuff">评分不足</div><div class="r2-cnt">${rating.count} 人</div>`
      : `<div class="r2-num">${rating.score.toFixed(1)}</div>
        <div class="r2-bar" aria-hidden="true"><i style="width:${Math.max(4, Math.min(100, rating.score * 10))}%"></i></div>
        <div class="r2-cnt">${rating.count} 人评分</div>`;
    return `<article class="cc-card r2" tabindex="0" role="link" aria-label="查看评分对象：${esc(rating.name)}" data-toast="${breadcrumb('评分对象', rating.id, rating.name)}">
      <div class="r2-rank ${rating.rank != null && rating.rank <= 3 ? 'top' : ''}">${rank}</div>
      <div class="r2-main">
        <div class="r2-top"><span class="cc-cat">${esc(rating.category)}</span><h3 class="r2-name">${esc(rating.name)}</h3></div>
        ${quote}
        ${byRow}
      </div>
      <div class="r2-score">${score}</div>
    </article>`;
  }

  function ratingR3(rating, opts) {
    const showType = opts.showType !== false;
    const insufficient = !!rating.insufficient;
    const top = `<div class="r3-top">${showType ? modBadge('rating') : ''}<span class="r3-time">${esc(rating.time || '')}</span></div>`;
    const quote = rating.excerpt
      ? `<div class="r3-quote"><span class="r3-mark">“</span>${esc(rating.excerpt)}<span class="r3-mark">”</span></div>`
      : '<p class="r3-empty">还没有锐评，来写第一条。</p>';
    const by = rating.reviewer
      ? `<div class="r3-by">${avatar()}<strong>${esc(rating.reviewer)}</strong><span class="cc-dot">·</span><span>锐评</span></div>`
      : '';
    const score = insufficient
      ? `<span class="r3-insuff">评分不足 · ${rating.count} 人</span>`
      : `<span class="r3-score">${rating.score.toFixed(1)}<small>/10</small><span class="r3-count">${rating.count} 人</span></span>`;
    return `<article class="cc-card r3" tabindex="0" role="link" aria-label="查看评分对象：${esc(rating.name)}" data-toast="${breadcrumb('评分对象', rating.id, rating.name)}">
      ${top}
      ${quote}
      ${by}
      <div class="r3-foot">
        <div class="r3-object">
          <span class="cc-cat">${esc(rating.category)}</span>
          <span class="r3-name">${esc(rating.name)}</span>
        </div>
        ${score}
      </div>
    </article>`;
  }

  function ratingR4(rating, opts) {
    const showType = opts.showType !== false;
    const insufficient = !!rating.insufficient;
    const filled = insufficient ? 0 : Math.round(rating.score);
    const bars = Array.from({ length: 10 }, (_, index) => `<i${index < filled ? ' class="on"' : ''}></i>`).join('');
    const score = insufficient
      ? '<span class="r4-insuff">评分不足</span>'
      : `${rating.score.toFixed(1)}<small>/10</small>`;
    const sub = `${rating.count} 人评分${insufficient ? ' · 满 5 人上榜' : ''}`;
    const quote = rating.excerpt
      ? `<p class="r4-quote">“${esc(rating.excerpt)}”</p>`
      : '';
    const by = rating.reviewer
      ? `<div class="r4-by">${avatar()}<span>${esc(rating.reviewer)}</span><span class="cc-dot">·</span><span>${esc(rating.time || '')}</span></div>`
      : '';
    return `<article class="cc-card r4" tabindex="0" role="link" aria-label="查看评分对象：${esc(rating.name)}" data-toast="${breadcrumb('评分对象', rating.id, rating.name)}">
      <div class="r4-head">
        <div class="r4-main">
          <div class="r4-top"><span class="cc-cat">${esc(rating.category)}</span><h3 class="r4-name">${esc(rating.name)}</h3></div>
        </div>
        <div class="r4-score">${score}</div>
      </div>
      <div class="r4-bar" aria-hidden="true">${bars}</div>
      <div class="r4-sub"><span>${sub}</span>${showType ? modBadge('rating') : ''}</div>
      ${quote}
      ${by}
    </article>`;
  }

  function renderCard(type, scheme, item, opts) {
    const options = opts || {};
    switch (scheme) {
      case 'p1': return postP1(item, options);
      case 'p2': return postP2(item, options);
      case 'p3': return postP3(item, options);
      case 'p4': return postP4(item, options);
      case 'm1': return productM1(item, options);
      case 'm2': return productM2(item, options);
      case 'm3': return productM3(item, options);
      case 'm4': return productM4(item, options);
      case 'l1': return lostL1(item, options);
      case 'l2': return lostL2(item, options);
      case 'l3': return lostL3(item, options);
      case 'l4': return lostL4(item, options);
      case 'r1': return ratingR1(item, options);
      case 'r2': return ratingR2(item, options);
      case 'r3': return ratingR3(item, options);
      case 'r4': return ratingR4(item, options);
      default: return '';
    }
  }

  /* ============================================================
     方案元数据
     ============================================================ */

  const TYPES = [
    {
      key: 'post',
      module: '发帖墙',
      noun: '帖子卡',
      page: 'posts.html',
      sectionDesc: '帖子卡同时出现在首页混合流和发帖墙，需要兼容单图、三图、视频、纯文字与置顶状态。四套方案结构各不相同，点开完整预览可以看每一种状态。',
      pageDesc: '帖子摘要包含作者、标题、正文摘要、图片 / 视频、点赞与评论数。下面用同一组口径的数据，把四套方案在单图、三图、视频、纯文字、置顶五种状态下的样子全部铺开。',
      samples: POSTS,
      sampleLabels: ['单图帖子', '三图帖子', '视频帖子', '纯文字帖子', '置顶帖子'],
      schemes: [
        {
          key: 'p1', code: 'P1', name: '标准图文卡', ref: '参考 小红书笔记流 / 微博',
          desc: '作者行 → 标题摘要 → 大图 → 互动栏，层级稳定；单图、多图、视频、纯文字都能自然收口。',
          tags: ['稳妥百搭', '信息均衡', '推荐默认'], sample: POSTS[0],
        },
        {
          key: 'p2', code: 'P2', name: '左文右图紧凑卡', ref: '参考 今日头条 / 知乎信息流',
          desc: '正文在左、方形封面在右，卡片更矮；无图时自动收为纯文字行，适合高密度浏览。',
          tags: ['高密度', '扫读快', '适合手机'], sample: POSTS[1],
        },
        {
          key: 'p3', code: 'P3', name: '封面大图卡', ref: '参考 小红书图片流 / Instagram',
          desc: '封面通栏置顶，作者与互动下沉到底部；多图显示数量角标，纯文字时退化为简洁文字卡。',
          tags: ['图片优先', '视觉冲击', '内容型'], sample: POSTS[2],
        },
        {
          key: 'p4', code: 'P4', name: '手帐便签卡', ref: '参考 豆瓣 / Notion 手帐',
          desc: '以文字为主，时间做成日期戳、媒体装进细边相纸、分隔用虚线，更安静、更有校园手帐气质。',
          tags: ['纸感', '文字友好', '品牌气质'], sample: POSTS[3],
        },
      ],
    },
    {
      key: 'product',
      module: '交易市场',
      noun: '商品卡',
      page: 'products.html',
      sectionDesc: '商品卡以价格和封面为第一眼信息，既要适配双列瀑布，也要适配单列列表。四套方案覆盖出售 / 求购、有图 / 无图、可议 / 面议。',
      pageDesc: '商品摘要包含类型（出售 / 求购）、标题、价格与是否可议、封面、卖家与时间。下面用五组样本展示四套方案在有无封面、长标题、面议等情况下的表现。',
      samples: PRODUCTS,
      sampleLabels: ['出售 · 有图', '求购 · 有图', '出售 · 无图', '面议 · 有图', '求购 · 长标题无图'],
      schemes: [
        {
          key: 'm1', code: 'M1', name: '电商竖卡', ref: '参考 闲鱼 / 小红书商品',
          desc: '封面 16:10 通栏 + 大号价格 + 两行标题 + 卖家时间，标准双列电商卡，扫图效率高。',
          tags: ['经典', '适合双列'], sample: PRODUCTS[0],
        },
        {
          key: 'm2', code: 'M2', name: '横向清单卡', ref: '参考 58 同城 / 闲鱼列表',
          desc: '左侧方图、右侧标题与价格，一行信息更紧凑；无封面时用图标占位，适合列表模式。',
          tags: ['高密度', '列表友好'], sample: PRODUCTS[1],
        },
        {
          key: 'm3', code: 'M3', name: '价签票卡', ref: '参考 分类广告 / 票根',
          desc: '左侧色块价签栏（类型 + 价格）+ 虚线齿孔 + 右侧标题与卖家，价格一眼可见，辨识度最高。',
          tags: ['价格优先', '最有记忆点'], sample: PRODUCTS[0],
        },
        {
          key: 'm4', code: 'M4', name: '封面标签卡', ref: '参考 Instagram Shopping',
          desc: '封面内嵌留白，价格与类型直接压在图片角落，图片下只留标题和卖家，更偏视觉展示。',
          tags: ['视觉优先', '轻电商感'], sample: PRODUCTS[3],
        },
      ],
    },
    {
      key: 'lost',
      module: '失物招领',
      noun: '失物卡',
      page: 'lost.html',
      sectionDesc: '失物卡的核心是类型（寻物 / 招领）、物品名、地点和时间；有无封面都要成立。四套方案在信息密度与视觉权重上各不相同。',
      pageDesc: '失物摘要有类型（寻物 / 招领）、物品名、地点、时间、处置方式、封面与发布者。下面用五组样本覆盖有图 / 无图、寻物 / 招领与不同处置方式。',
      samples: LOSTS,
      sampleLabels: ['招领 · 有图', '寻物 · 有图', '寻物 · 无图', '招领 · 原地不动', '招领 · 送交指定地点'],
      schemes: [
        {
          key: 'l1', code: 'L1', name: '启事卡', ref: '参考 校园公告栏',
          desc: '左侧色条区分寻物 / 招领，物品名 + 地点 / 时间 / 处置逐行排列，右侧小图，信息最完整。',
          tags: ['信息完整', '稳妥'], sample: LOSTS[0],
        },
        {
          key: 'l2', code: 'L2', name: '档案卡', ref: '参考 失物登记表 / 档案卡',
          desc: '类型标签 + 字段表（地点 / 时间 / 处置）+ 小缩略图，像一张失物登记单，结构感强。',
          tags: ['结构化', '易扫读'], sample: LOSTS[1],
        },
        {
          key: 'l3', code: 'L3', name: '图卡', ref: '参考 小红书 / 朋友圈寻物',
          desc: '有图时图片通栏置顶，无图时用柔和色块 + 图标兜底；底部物品名和地点时间两级信息。',
          tags: ['图片优先', '发现感'], sample: LOSTS[0],
        },
        {
          key: 'l4', code: 'L4', name: '紧凑行卡', ref: '参考 消息列表 / 通知行',
          desc: '单行图标 + 物品名 + 地点时间，右侧小图，一屏能看到最多条，适合手机列表。',
          tags: ['最紧凑', '高密度'], sample: LOSTS[1],
        },
      ],
    },
    {
      key: 'rating',
      module: '评分榜',
      noun: '评分卡',
      page: 'ratings.html',
      sectionDesc: '评分卡需要同时表达对象、分类、加权分、评分人数与最新锐评，并兼容评分不足与无锐评。四套方案分别把分数、排名、锐评、刻度作为第一视觉。',
      pageDesc: '评分摘要包含对象名、分类、加权分、评分人数、最新锐评与评分人。下面用五组样本覆盖高分 / 低分、有 / 无锐评与评分不足状态。',
      samples: RATINGS,
      sampleLabels: ['高分 · 有锐评', '榜首 · 有锐评', '低分 · 有锐评', '无锐评', '评分不足'],
      schemes: [
        {
          key: 'r1', code: 'R1', name: '分数右置卡', ref: '参考 大众点评 / 豆瓣条目',
          desc: '左侧分类、名称和锐评，右侧大号加权分与人数，信息克制、在混合流里不抢戏。',
          tags: ['稳妥', '百搭'], sample: RATINGS[0],
        },
        {
          key: 'r2', code: 'R2', name: '榜单行卡', ref: '参考 豆瓣 Top250 / 榜单',
          desc: '左侧大排名，中间对象与最新锐评，右侧分数与刻度条；适合评分榜列表，也可带排名。',
          tags: ['榜单感', '排名清晰'], sample: RATINGS[1],
        },
        {
          key: 'r3', code: 'R3', name: '摘录卡', ref: '参考 杂志书摘 / 豆瓣短评',
          desc: '把最新锐评置顶当主角，下方分隔线收束对象名、分类与分数，社区感与可读性最强。',
          tags: ['锐评优先', '有编辑感'], sample: RATINGS[2],
        },
        {
          key: 'r4', code: 'R4', name: '刻度条卡', ref: '参考 评分仪表 / 刻度条',
          desc: '名称和分数在上，十条刻度可视化加权分，下方锐评与评分人，评分含义一眼看懂。',
          tags: ['评分直觉', '信息图形'], sample: RATINGS[0],
        },
      ],
    },
  ];

  const TYPE_BY_KEY = {};
  TYPES.forEach((type) => { TYPE_BY_KEY[type.key] = type; });

  /* ============================================================
     主题 / 宽度 / Toast
     ============================================================ */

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
      button.classList.toggle('on', button.dataset.widthOpt === value);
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

  /* ============================================================
     页面渲染
     ============================================================ */

  function renderIndex() {
    const root = document.getElementById('rp-sections');
    if (!root) {
      return;
    }
    root.innerHTML = TYPES.map((type, index) => `
      <section class="rp-section" id="sec-${type.key}">
        <div class="rp-sec-head">
          <div class="rp-sec-main">
            <p class="rp-sec-no">${String(index + 1).padStart(2, '0')} / ${type.module}</p>
            <h2>${type.noun}</h2>
            <p class="rp-sec-desc">${type.sectionDesc}</p>
          </div>
          <a class="rp-sec-link" href="${type.page}">打开完整预览 ${I('arrow-up-right', 'cc-ic-14')}</a>
        </div>
        <div class="rp-list">
          ${type.schemes.map((scheme) => `
            <article class="rp-item" id="${scheme.key}">
              <div class="rp-copy">
                <div class="rp-code-row">
                  <span class="rp-code">${scheme.code}</span>
                  <span class="rp-ref">${scheme.ref}</span>
                </div>
                <h3>${scheme.name}</h3>
                <p>${scheme.desc}</p>
                <div class="rp-tags">${scheme.tags.map((tag) => `<span>${tag}</span>`).join('')}</div>
                <a class="rp-item-link" href="${type.page}#${scheme.key}">看它在全部状态下的表现 ${I('arrow-right', 'cc-ic-12')}</a>
              </div>
              <div class="rp-stage">${renderCard(type.key, scheme.key, scheme.sample, { showType: true })}</div>
            </article>`).join('')}
        </div>
      </section>`).join('');
  }

  function renderTypePage() {
    const type = TYPE_BY_KEY[document.body.dataset.type || ''];
    const tabs = document.getElementById('pv-tabs');
    const root = document.getElementById('pv-sections');
    if (!type || !tabs || !root) {
      return;
    }

    tabs.innerHTML = [
      '<button class="pv-tab on" type="button" data-scheme-tab="all">全部方案</button>',
      ...type.schemes.map((scheme) => `<button class="pv-tab" type="button" data-scheme-tab="${scheme.key}">${scheme.code} ${scheme.name}</button>`),
    ].join('');

    root.innerHTML = type.schemes.map((scheme) => `
      <section class="pv-section" id="${scheme.key}" data-scheme-section="${scheme.key}">
        <div class="pv-sec-head">
          <div class="rp-code-row">
            <span class="rp-code">${scheme.code}</span>
            <span class="rp-ref">${scheme.ref}</span>
          </div>
          <h2>${scheme.name}</h2>
          <p>${scheme.desc}</p>
          <div class="rp-tags">${scheme.tags.map((tag) => `<span>${tag}</span>`).join('')}</div>
        </div>
        <div class="pv-grid">
          ${type.samples.map((sample, index) => `
            <div class="pv-sample">
              <div class="pv-label">${type.sampleLabels[index]}</div>
              <div class="pv-stage">${renderCard(type.key, scheme.key, sample, { showType: false })}</div>
            </div>`).join('')}
        </div>
      </section>`).join('');

    function applyFilter(key) {
      tabs.querySelectorAll('[data-scheme-tab]').forEach((button) => {
        button.classList.toggle('on', button.dataset.schemeTab === key);
      });
      root.querySelectorAll('[data-scheme-section]').forEach((section) => {
        section.hidden = key !== 'all' && section.dataset.schemeSection !== key;
      });
    }

    tabs.addEventListener('click', (event) => {
      const button = event.target.closest('[data-scheme-tab]');
      if (!button) {
        return;
      }
      const key = button.dataset.schemeTab;
      applyFilter(key);
      if (key !== 'all') {
        const section = document.getElementById(key);
        if (section) {
          section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });

    const hash = location.hash.replace('#', '');
    if (hash && type.schemes.some((scheme) => scheme.key === hash)) {
      applyFilter(hash);
      window.requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ block: 'start' });
      });
    }
  }

  function renderMixed() {
    const controls = document.getElementById('mx-controls');
    const app = document.getElementById('mx-app');
    const summary = document.getElementById('mx-summary');
    if (!controls || !app) {
      return;
    }

    const state = { post: 'p1', product: 'm1', lost: 'l1', rating: 'r1' };
    let activeTab = 'all';

    const items = [
      { type: 'post', item: POSTS[4] },
      { type: 'product', item: PRODUCTS[1] },
      { type: 'lost', item: LOSTS[0] },
      { type: 'post', item: POSTS[0] },
      { type: 'rating', item: RATINGS[1] },
      { type: 'product', item: PRODUCTS[0] },
      { type: 'lost', item: LOSTS[1] },
      { type: 'post', item: POSTS[1] },
      { type: 'rating', item: RATINGS[0] },
      { type: 'product', item: PRODUCTS[3] },
      { type: 'lost', item: LOSTS[3] },
      { type: 'post', item: POSTS[3] },
      { type: 'rating', item: RATINGS[3] },
    ];

    const counts = { all: items.length, post: 0, product: 0, lost: 0, rating: 0 };
    items.forEach((entry) => { counts[entry.type] += 1; });

    const tabs = [
      { key: 'all', label: '全部' },
      { key: 'post', label: '发帖墙' },
      { key: 'product', label: '交易市场' },
      { key: 'lost', label: '失物招领' },
      { key: 'rating', label: '评分榜' },
    ];

    controls.innerHTML = `
      <h2>选择每类卡片方案</h2>
      <p>四类卡片各自选择一套，右侧首页混合流会立即更新。也可返回总览逐个对比。</p>
      ${TYPES.map((type) => `
        <label class="mx-field">
          <span>${type.module} · ${type.noun}</span>
          <select data-mx-select="${type.key}">
            ${type.schemes.map((scheme) => `<option value="${scheme.key}">${scheme.code} · ${scheme.name}</option>`).join('')}
          </select>
        </label>`).join('')}
      <div class="mx-tip">这是「全部」频道下的混合排序示意；切换频道标签可以按模块筛选。想单独看某类卡片的全部状态，可打开 <a href="index.html">方案总览</a> 里的完整预览。</div>`;

    function updateSummary() {
      if (!summary) {
        return;
      }
      summary.textContent = TYPES.map((type) => {
        const scheme = type.schemes.find((item) => item.key === state[type.key]);
        return scheme ? scheme.code : '';
      }).filter(Boolean).join(' · ');
    }

    function draw() {
      const filtered = activeTab === 'all'
        ? items
        : items.filter((entry) => entry.type === activeTab);
      app.innerHTML = `
        <header class="mx-head">
          <div class="mx-head-row">
            <h2 class="mx-title">校园广场</h2>
            <span class="mx-date">12月19日 周六</span>
          </div>
          <div class="mx-announce">
            ${I('flame', 'cc-ic-13')}
            <b>今日热议</b>
            <span>期末周图书馆开放时间调整：本周末起主馆延长至 23:00。</span>
          </div>
          <div class="mx-tabs" role="tablist" aria-label="内容频道">
            ${tabs.map((tab) => `
              <button class="mx-tab${activeTab === tab.key ? ' on' : ''}" type="button" role="tab" aria-selected="${activeTab === tab.key}" data-mx-tab="${tab.key}">
                ${tab.label}<span>${counts[tab.key]}</span>
              </button>`).join('')}
          </div>
        </header>
        <div class="mx-feed">
          ${filtered.length
            ? filtered.map((entry) => renderCard(entry.type, state[entry.type], entry.item, { showType: true })).join('')
            : '<p class="mx-empty">这个频道还没有内容</p>'}
        </div>`;
      updateSummary();
    }

    controls.addEventListener('change', (event) => {
      const select = event.target.closest('[data-mx-select]');
      if (!select) {
        return;
      }
      state[select.dataset.mxSelect] = select.value;
      draw();
    });

    app.addEventListener('click', (event) => {
      const tab = event.target.closest('[data-mx-tab]');
      if (!tab) {
        return;
      }
      activeTab = tab.dataset.mxTab;
      draw();
    });

    draw();
  }

  /* ============================================================
     全局交互
     ============================================================ */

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

  function init() {
    initTheme();
    initWidth();
    const page = document.body.dataset.page;
    if (page === 'index') {
      renderIndex();
    } else if (page === 'type') {
      renderTypePage();
    } else if (page === 'mixed') {
      renderMixed();
    }
  }

  // 供方案选择器复用第一轮全部基础方案渲染器
  window.CardPrototype = { renderCard };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
