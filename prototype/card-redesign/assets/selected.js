/* ============================================================
   80CC · 选型确认预览 · 数据、卡片渲染与交互
   已选方案：
   - 帖子：标准图文卡 P1
   - 商品：专页 封面标签卡 M4 / 首页 横向清单卡 M2
   - 失物：专页 封面标签卡（对齐 M4）/ 首页 档案卡 L2
   - 评分：刻度条卡 R4（刻度随分数变色；锐评单行滚动、评分人同行）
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
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    megaphone: '<path d="m3 11 16-6v14L3 13Z"/><path d="M7 12.5V18a2 2 0 0 0 2 2h1l1.5-5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
    'arrow-up-right': '<path d="M7 17 17 7"/><path d="M7 7h10v10"/>',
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
      id: 8, type: 'sell', title: '保温杯全新未拆', price: 50, negotiable: false,
      author: '林小满', time: '2 天前', image: 'bottle.svg',
    },
    {
      id: 9, type: 'buy', title: '求购一个宿舍用小风扇，最好能静音', price: 40, negotiable: false,
      author: '许知夏', time: '2 小时前', image: null,
    },
    {
      id: 10, type: 'buy', title: '求购考研英语真题，有笔记也可以', price: 25, negotiable: true,
      author: '北北', time: '昨天', image: 'notes.svg',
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
    {
      id: 10, type: 'lost', item: '图书馆借阅证', location: '图书馆二楼借还处', eventTime: '昨天 15:45',
      author: '汤圆', time: '昨天', image: null,
    },
  ];

  const RATINGS = [
    {
      id: 1, name: '一食堂', category: '食堂餐饮', score: 8.4, count: 32,
      excerpt: '番茄牛腩面稳定发挥，窗口阿姨手不抖，就是饭点排队有点久，建议错峰来。',
      reviewer: '汤圆', time: '1 小时前',
    },
    {
      id: 2, name: '小卖部王叔', category: '人物（外号）', score: 9.3, count: 25,
      excerpt: '永远记得你常买的那瓶水，晚自习回来还会问你今天怎么这么晚，像家里人一样。',
      reviewer: '林小满', time: '3 小时前',
    },
    {
      id: 3, name: '图书馆四楼自习区', category: '校园设施', score: 9.1, count: 46,
      excerpt: null, reviewer: null, time: '昨天',
    },
    {
      id: 4, name: '东区篮球场', category: '校园设施', score: 8.2, count: 18,
      excerpt: '晚上灯光很亮，场地稍微有点滑，打球的人也多，记得提前来占场，晚了没位置。',
      reviewer: '陈屿', time: '1 小时前',
    },
    {
      id: 5, name: '高等数学 A', category: '课程教学', score: 6.4, count: 37,
      excerpt: '老师讲得细，但作业真的不少，每周的习题册都能写到凌晨，考前还是要多刷题。',
      reviewer: '北北', time: '2 天前',
    },
    {
      id: 6, name: '校园快递站', category: '校园设施', score: 5.8, count: 41,
      excerpt: '取件高峰期排队很久，货架有时候也会放错，建议错峰取件，别赶在下课的时候来。',
      reviewer: '阿禾', time: '4 天前',
    },
    {
      id: 7, name: '东区宿舍热水', category: '校园设施', score: 4.6, count: 29,
      excerpt: '冬天热水时有时无，晚上十点以后基本就是温水，希望能尽快检修一下，真的很难受。',
      reviewer: '周周', time: '昨天',
    },
    {
      id: 8, name: '东区咖啡角', category: '食堂餐饮', score: 0, count: 3,
      excerpt: null, reviewer: null, time: '今天', insufficient: true,
    },
    {
      id: 9, name: '校医院门诊', category: '其他', score: 7.5, count: 12,
      excerpt: '挂号快，医生耐心，药房取药也方便，就是下午上班时间有点短，希望多开半天。',
      reviewer: '许知夏', time: '昨天',
    },
    {
      id: 10, name: '期末周图书馆延时', category: '校园事件', score: 8.8, count: 15,
      excerpt: '期末周延长到二十三点真的很救命，座位多了不少，安静又暖和，希望能长期固定下来。',
      reviewer: '小鱼', time: '2 天前',
    },
  ];

  const TYPE_META = {
    post: { label: '发帖墙', icon: 'messages', cls: 'cc-mod-post' },
    product: { label: '交易市场', icon: 'store', cls: 'cc-mod-product' },
    lost: { label: '失物招领', icon: 'package', cls: 'cc-mod-lost' },
    rating: { label: '评分榜', icon: 'star', cls: 'cc-mod-rating' },
  };

  const HANDLING = { leave: '原地不动', submit: '送交指定地点', keep: '带走保管' };

  const RATING_CATEGORIES = ['食堂餐饮', '课程教学', '校园设施', '校园事件', '人物（外号）', '其他'];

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

  function toastText(kind, label) {
    return `打开${kind}详情：「${esc(label)}」`;
  }

  /* ============================================================
     已选卡片渲染
     ============================================================ */

  /* 帖子 · 标准图文卡 P1 */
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
    return `<article class="cc-card p1" tabindex="0" role="link" aria-label="打开帖子：${esc(post.title)}" data-toast="${toastText('帖子', post.title)}">
      <div class="cc-head">
        ${avatar()}
        <span class="cc-author">${esc(post.author)}</span>
        <span class="cc-dot">·</span>
        <span class="cc-time">${esc(post.time)}</span>
        <span class="cc-head-end">${post.pinned ? pinBadge() : ''}${showType ? modBadge('post') : ''}</span>
      </div>
      <h3 class="p1-title">${esc(post.title)}</h3>
      ${post.excerpt ? `<p class="p1-excerpt">${esc(post.excerpt)}</p>` : ''}
      ${mediaHtml}
      <div class="p1-foot">${statLike(post.likes)}${statComment(post.comments)}</div>
    </article>`;
  }

  /* 商品 · 横向清单卡 M2（首页综合信息流） */
  function productM2(product, opts) {
    const showType = opts.showType !== false;
    const cover = product.image
      ? `<img src="${IMG}${product.image}" alt="" loading="lazy">`
      : I('package', 'cc-ic-28');
    return `<article class="cc-card m2" tabindex="0" role="link" aria-label="查看商品：${esc(product.title)}" data-toast="${toastText('商品', product.title)}">
      <div class="cc-head">
        ${avatar()}
        <span class="cc-author">${esc(product.author)}</span>
        <span class="cc-dot">·</span>
        <span class="cc-time">${esc(product.time)}</span>
        <span class="cc-head-end">${productStatus(product.type)}${showType ? modBadge('product') : ''}</span>
      </div>
      <div class="m2-row">
        <div class="m2-main">
          <h3 class="m2-title">${esc(product.title)}</h3>
          <div class="m2-price-row">${priceHtml(product, 'm2-price')}${negHtml(product)}</div>
        </div>
        <div class="m2-cover">${cover}</div>
      </div>
    </article>`;
  }

  /* 商品 · 封面标签卡 M4（商品专页） */
  function productM4(product, opts) {
    const showType = opts.showType !== false;
    const cover = product.image
      ? `<img src="${IMG}${product.image}" alt="" loading="lazy">`
      : `<span class="cc-empty-cover">${I('package', 'cc-ic-28')}</span>`;
    const price = product.price == null ? '面议' : `<small>¥</small>${fmtNum(product.price)}`;
    const neg = product.price != null && product.negotiable ? '<span class="cc-neg">可议</span>' : '';
    return `<article class="cc-card m4" tabindex="0" role="link" aria-label="查看商品：${esc(product.title)}" data-toast="${toastText('商品', product.title)}">
      <div class="cc-head is-compact">
        ${avatar()}
        <span class="cc-author">${esc(product.author)}</span>
        <span class="cc-dot">·</span>
        <span class="cc-time">${esc(product.time)}</span>
        <span class="cc-head-end">${productStatus(product.type)}${showType ? modBadge('product') : ''}</span>
      </div>
      <div class="m4-cover">
        ${cover}
        <span class="m4-price">${price}${neg}</span>
      </div>
      <div class="m4-body">
        <h3 class="m4-title">${esc(product.title)}</h3>
      </div>
    </article>`;
  }

  /* 失物 · 档案卡 L2（首页综合信息流） */
  function lostL2(item, opts) {
    const showType = opts.showType !== false;
    const handling = item.handling ? HANDLING[item.handling] : '';
    const cover = item.image
      ? `<div class="l2-cover"><img src="${IMG}${item.image}" alt="" loading="lazy"></div>`
      : '';
    return `<article class="cc-card l2 l2-${item.type}" tabindex="0" role="link" aria-label="查看失物信息：${esc(item.item)}" data-toast="${toastText('失物', item.item)}">
      <div class="cc-head">
        ${avatar()}
        <span class="cc-author">${esc(item.author)}</span>
        <span class="cc-dot">·</span>
        <span class="cc-time">${esc(item.time)}</span>
        <span class="cc-head-end">${lostStatus(item.type)}${showType ? modBadge('lost') : ''}</span>
      </div>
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

  /* 失物 · 封面标签卡（失物招领专页，对齐商品 M4） */
  function lostCover(item) {
    const isLost = item.type === 'lost';
    const handling = item.handling ? HANDLING[item.handling] : '';
    const cover = item.image
      ? `<img src="${IMG}${item.image}" alt="" loading="lazy">`
      : `<span class="lc-empty-icon">${I(isLost ? 'search' : 'map-pin', 'cc-ic-28')}</span>`;
    return `<article class="cc-card lc lc-${item.type}" tabindex="0" role="link" aria-label="查看失物信息：${esc(item.item)}" data-toast="${toastText('失物', item.item)}">
      <div class="cc-head is-compact">
        ${avatar()}
        <span class="cc-author">${esc(item.author)}</span>
        <span class="cc-dot">·</span>
        <span class="cc-time">${esc(item.time)}</span>
        <span class="cc-head-end">${lostStatus(item.type)}</span>
      </div>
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

  /* 评分 · 刻度条卡 R4（刻度随分数变色 + 锐评单行滚动） */
  function ratingR4(rating, opts) {
    const showType = opts.showType !== false;
    const insufficient = !!rating.insufficient;
    const band = insufficient ? 'none' : rating.score < 6 ? 'low' : rating.score < 8 ? 'mid' : 'high';
    const filled = insufficient ? 0 : Math.min(10, Math.max(0, Math.round(rating.score)));
    const bars = Array.from({ length: 10 }, (_, index) => `<i${index < filled ? ' class="on"' : ''}></i>`).join('');
    const score = insufficient
      ? '<span class="r4-insuff">评分不足</span>'
      : `${rating.score.toFixed(1)}<small>/10</small>`;
    const sub = `${rating.count} 人评分${insufficient ? ' · 满 5 人上榜' : ''}`;
    const rank = opts.showRank && opts.rank != null
      ? `<span class="r4-rank${opts.rank <= 3 ? ' top' : ''}">#${opts.rank}</span>`
      : '';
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
          <div class="r4-top">${rank}<span class="cc-cat">${esc(rating.category)}</span><h3 class="r4-name">${esc(rating.name)}</h3></div>
        </div>
        <div class="r4-score">${score}</div>
      </div>
      <div class="r4-bar" aria-hidden="true">${bars}</div>
      <div class="r4-sub"><span>${sub}</span>${showType ? modBadge('rating') : ''}</div>
      ${review}
    </article>`;
  }

  /* ============================================================
     页面上下文渲染
     ============================================================ */

  const HOME_ITEMS = [
    { type: 'post', item: POSTS[4] },
    { type: 'product', item: PRODUCTS[1] },
    { type: 'lost', item: LOSTS[0] },
    { type: 'post', item: POSTS[0] },
    { type: 'rating', item: RATINGS[0] },
    { type: 'product', item: PRODUCTS[0] },
    { type: 'lost', item: LOSTS[1] },
    { type: 'post', item: POSTS[1] },
    { type: 'rating', item: RATINGS[1] },
    { type: 'product', item: PRODUCTS[3] },
    { type: 'rating', item: RATINGS[4] },
    { type: 'post', item: POSTS[2] },
    { type: 'lost', item: LOSTS[2] },
    { type: 'rating', item: RATINGS[6] },
    { type: 'post', item: POSTS[3] },
    { type: 'rating', item: RATINGS[7] },
  ];

  function renderHomeCard(entry) {
    switch (entry.type) {
      case 'post': return postP1(entry.item, { showType: true });
      case 'product': return productM2(entry.item, { showType: true });
      case 'lost': return lostL2(entry.item, { showType: true });
      case 'rating': return ratingR4(entry.item, { showType: true, showRank: false });
      default: return '';
    }
  }

  function renderHome() {
    const counts = { all: HOME_ITEMS.length, post: 0, product: 0, lost: 0, rating: 0 };
    HOME_ITEMS.forEach((entry) => { counts[entry.type] += 1; });
    const tabs = [
      { key: 'all', label: '全部' },
      { key: 'post', label: '发帖墙' },
      { key: 'product', label: '交易市场' },
      { key: 'lost', label: '失物招领' },
      { key: 'rating', label: '评分榜' },
    ];
    const filtered = state.homeTab === 'all'
      ? HOME_ITEMS
      : HOME_ITEMS.filter((entry) => entry.type === state.homeTab);
    return `<div class="ctx">
      <div class="pg-col">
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
              <button class="mx-tab${state.homeTab === tab.key ? ' on' : ''}" type="button" role="tab" aria-selected="${state.homeTab === tab.key}" data-home-tab="${tab.key}">
                ${tab.label}<span>${counts[tab.key]}</span>
              </button>`).join('')}
          </div>
        </header>
        <div class="mx-feed">
          ${filtered.length
            ? filtered.map(renderHomeCard).join('')
            : '<p class="mx-empty">这个频道还没有内容</p>'}
        </div>
      </div>
    </div>`;
  }

  function renderWall() {
    const rest = [POSTS[0], POSTS[1], POSTS[2], POSTS[3]];
    const orderedRest = state.wallSort === 'hot'
      ? [...rest].sort((a, b) => b.likes - a.likes)
      : rest;
    const posts = [POSTS[4], ...orderedRest];
    return `<div class="ctx">
      <div class="pg-col">
        <header class="pg-head">
          <h2>发帖墙</h2>
          <p>校内最新帖子</p>
        </header>
        <div class="pg-toolbar">
          <div class="pg-seg" role="group" aria-label="排序方式">
            <button type="button" class="${state.wallSort === 'latest' ? 'on' : ''}" data-wall-sort="latest">最新</button>
            <button type="button" class="${state.wallSort === 'hot' ? 'on' : ''}" data-wall-sort="hot">热门</button>
          </div>
          <span class="pg-count">共 ${posts.length} 条</span>
        </div>
        <div class="wall-announce">
          ${I('megaphone', 'cc-ic-16')}
          <div>
            <p>期末周图书馆开放时间调整</p>
            <small>本周末起主馆延长至 23:00，东区自习室照常 24 小时开放。</small>
          </div>
        </div>
        <div class="pg-stack">
          ${posts.map((post) => postP1(post, { showType: false })).join('')}
        </div>
      </div>
    </div>`;
  }

  function renderMarket() {
    const items = PRODUCTS.filter((product) => product.type === state.marketType);
    return `<div class="ctx">
      <div class="pg-wide">
        <header class="pg-head">
          <h2>交易市场</h2>
          <p>校内二手交易</p>
        </header>
        <div class="pg-toolbar">
          <div class="pg-seg" role="group" aria-label="交易类型">
            <button type="button" class="${state.marketType === 'sell' ? 'on' : ''}" data-market-tab="sell">出售</button>
            <button type="button" class="${state.marketType === 'buy' ? 'on' : ''}" data-market-tab="buy">求购</button>
          </div>
          <span class="pg-count">共 ${items.length} 件</span>
        </div>
        <div class="card-grid">
          ${items.map((product) => productM4(product, { showType: false })).join('')}
        </div>
      </div>
    </div>`;
  }

  function renderLost() {
    const items = LOSTS.filter((item) => item.type === state.lostType);
    return `<div class="ctx">
      <div class="pg-wide">
        <header class="pg-head">
          <h2>失物招领</h2>
          <p>寻物与招领</p>
        </header>
        <div class="pg-toolbar">
          <div class="pg-seg" role="group" aria-label="信息类型">
            <button type="button" class="${state.lostType === 'lost' ? 'on' : ''}" data-lost-tab="lost">寻物</button>
            <button type="button" class="${state.lostType === 'found' ? 'on' : ''}" data-lost-tab="found">招领</button>
          </div>
          <span class="pg-count">共 ${items.length} 条</span>
        </div>
        <div class="card-grid">
          ${items.map(lostCover).join('')}
        </div>
      </div>
    </div>`;
  }

  function renderRatings() {
    const filtered = RATINGS.filter((rating) => !state.ratingCategory || rating.category === state.ratingCategory);
    const qualified = filtered.filter((rating) => !rating.insufficient);
    const insufficient = filtered.filter((rating) => rating.insufficient);
    const sorters = {
      overall: (a, b) => b.score - a.score || b.count - a.count,
      high: (a, b) => b.score - a.score || b.count - a.count,
      low: (a, b) => a.score - b.score || b.count - a.count,
      most_rated: (a, b) => b.count - a.count || b.score - a.score,
    };
    qualified.sort(sorters[state.ratingBoard] || sorters.overall);
    const ordered = [...qualified, ...insufficient];
    const cards = ordered.map((rating, index) => ratingR4(rating, {
      showType: false,
      showRank: !rating.insufficient,
      rank: rating.insufficient ? null : index + 1,
    }));
    const boards = [
      { key: 'overall', label: '总榜' },
      { key: 'high', label: '高分' },
      { key: 'low', label: '低分' },
      { key: 'most_rated', label: '最多评价' },
    ];
    return `<div class="ctx">
      <div class="pg-col">
        <header class="pg-head">
          <h2>评分榜</h2>
          <p>按分类查看评分榜单</p>
        </header>
        <div class="rating-toolbar">
          <div class="chip-row" role="group" aria-label="评分分类">
            <button type="button" class="chip${state.ratingCategory === '' ? ' on' : ''}" data-rating-category="">全部</button>
            ${RATING_CATEGORIES.map((category) => `
              <button type="button" class="chip${state.ratingCategory === category ? ' on' : ''}" data-rating-category="${category}">${category}</button>`).join('')}
          </div>
          <div class="rating-controls-row">
            <div class="pg-seg" role="group" aria-label="榜单类型">
              ${boards.map((board) => `
                <button type="button" class="${state.ratingBoard === board.key ? 'on' : ''}" data-rating-board="${board.key}">${board.label}</button>`).join('')}
            </div>
            <span class="pg-count">共 ${ordered.length} 个对象</span>
          </div>
        </div>
        <div class="pg-stack">
          ${cards.length ? cards.join('') : '<p class="mx-empty">这个分类还没有评分对象</p>'}
        </div>
      </div>
    </div>`;
  }

  const CONTEXTS = ['home', 'wall', 'market', 'lost', 'ratings'];

  const state = {
    context: 'home',
    homeTab: 'all',
    wallSort: 'latest',
    marketType: 'sell',
    lostType: 'lost',
    ratingCategory: '',
    ratingBoard: 'overall',
  };

  /* ---------- 滚动锐评初始化 ---------- */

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
    const frame = document.getElementById('sel-frame');
    if (frame) {
      window.requestAnimationFrame(() => initTickers(frame));
    }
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

  /* ---------- 渲染与调度 ---------- */

  function render() {
    const frame = document.getElementById('sel-frame');
    if (!frame) {
      return;
    }
    let html = '';
    switch (state.context) {
      case 'home': html = renderHome(); break;
      case 'wall': html = renderWall(); break;
      case 'market': html = renderMarket(); break;
      case 'lost': html = renderLost(); break;
      case 'ratings': html = renderRatings(); break;
      default: html = renderHome();
    }
    frame.innerHTML = html;
    document.querySelectorAll('[data-context-tab]').forEach((button) => {
      const active = button.dataset.contextTab === state.context;
      button.classList.toggle('on', active);
      button.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    window.requestAnimationFrame(() => initTickers(frame));
  }

  function setContext(key) {
    if (!CONTEXTS.includes(key)) {
      return;
    }
    state.context = key;
    try {
      history.replaceState(null, '', `#${key}`);
    } catch (_) {
      /* ignore */
    }
    render();
  }

  function init() {
    initTheme();
    initWidth();
    const hash = location.hash.replace('#', '');
    if (CONTEXTS.includes(hash)) {
      state.context = hash;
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
    const contextButton = event.target.closest('[data-context-tab]');
    if (contextButton) {
      event.preventDefault();
      setContext(contextButton.dataset.contextTab);
      return;
    }

    const inFrame = event.target.closest('#sel-frame');
    if (inFrame) {
      const homeTab = event.target.closest('[data-home-tab]');
      if (homeTab) {
        event.preventDefault();
        state.homeTab = homeTab.dataset.homeTab;
        render();
        return;
      }
      const wallSort = event.target.closest('[data-wall-sort]');
      if (wallSort) {
        event.preventDefault();
        state.wallSort = wallSort.dataset.wallSort;
        render();
        return;
      }
      const marketTab = event.target.closest('[data-market-tab]');
      if (marketTab) {
        event.preventDefault();
        state.marketType = marketTab.dataset.marketTab;
        render();
        return;
      }
      const lostTab = event.target.closest('[data-lost-tab]');
      if (lostTab) {
        event.preventDefault();
        state.lostType = lostTab.dataset.lostTab;
        render();
        return;
      }
      const ratingCategory = event.target.closest('[data-rating-category]');
      if (ratingCategory) {
        event.preventDefault();
        state.ratingCategory = ratingCategory.dataset.ratingCategory;
        render();
        return;
      }
      const ratingBoard = event.target.closest('[data-rating-board]');
      if (ratingBoard) {
        event.preventDefault();
        state.ratingBoard = ratingBoard.dataset.ratingBoard;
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
