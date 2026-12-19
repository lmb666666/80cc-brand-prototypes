/* ============================================================
   80CC · 首页重构原型 · 共享脚本
   图标、模拟数据、壳渲染、主题、Toast
   ============================================================ */
(function () {
  'use strict';

  const ICONS = {
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    messages: '<path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2Z"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/>',
    'message-circle': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    store: '<path d="M3 9.5 5.5 4h13L21 9.5"/><path d="M4 9.5V20h16V9.5"/><path d="M9 20v-5h6v5"/><path d="M3 9.5h18"/>',
    star: '<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
    package: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    bell: '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    'user-round': '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
    'map-pin': '<path d="M12 21s7-5 7-11a7 7 0 1 0-14 0c0 6 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    megaphone: '<path d="m3 11 16-6v14L3 13Z"/><path d="M7 12.5V18a2 2 0 0 0 2 2h1l1.5-5"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    'arrow-up-right': '<path d="M7 17 17 7"/><path d="M7 7h10v10"/>',
    more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    list: '<path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3 6h.01"/><path d="M3 12h.01"/><path d="M3 18h.01"/>',
    calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    tag: '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    pin: '<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  };

  function icon(name, cls) {
    return `<svg class="${cls || 'icon'}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  }

  function avatar(size) {
    const sizeClass = size || 'md';
    return `<span class="avatar ${sizeClass}" aria-hidden="true">${icon('user-round')}</span>`;
  }

  const logoMark = `
    <svg class="brand-mark" viewBox="0 0 48 48" aria-hidden="true">
      <path d="M14.4 0H33.6A14.4 14.4 0 0 1 48 14.4V44.16A3.84 3.84 0 0 1 44.16 48H14.4A14.4 14.4 0 0 1 0 33.6V14.4A14.4 14.4 0 0 1 14.4 0Z" fill="var(--logo-bg)"/>
      <path d="M35.52 48L48 35.52V48Z" fill="var(--logo-fold)"/>
      <text x="24" y="31" text-anchor="middle" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', Arial, sans-serif" font-size="22.1" font-weight="900" letter-spacing="-1.4" fill="var(--logo-fg)">80</text>
    </svg>`;

  const logoBadge = `
    <svg class="brand-badge" viewBox="0 0 96 48" aria-hidden="true">
      <path d="M14.4 0H81.6A14.4 14.4 0 0 1 96 14.4V44.16A3.84 3.84 0 0 1 92.16 48H14.4A14.4 14.4 0 0 1 0 33.6V14.4A14.4 14.4 0 0 1 14.4 0Z" fill="var(--logo-bg)"/>
      <path d="M83.52 48L96 35.52V48Z" fill="var(--logo-fold)"/>
      <text x="48" y="31" text-anchor="middle" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', Arial, sans-serif" font-size="20" font-weight="900" letter-spacing="-1.2" fill="var(--logo-fg)">80CC</text>
    </svg>`;

  const TYPE = {
    post: { label: '发帖墙', short: '帖子', icon: 'messages', tone: 't-post', toast: '进入发帖墙单页（保留现有）' },
    product: { label: '交易市场', short: '市场', icon: 'store', tone: 't-product', toast: '进入交易市场单页（保留现有）' },
    lost: { label: '失物招领', short: '失物', icon: 'package', tone: 't-lost', toast: '进入失物招领单页（保留现有）' },
    rating: { label: '评分榜', short: '评分', icon: 'star', tone: 't-rating', toast: '进入评分榜单页（保留现有）' },
  };

  /* 模拟数据：按时间倒序，字段与真实产品语义一致 */
  const items = [
    {
      type: 'post', id: 1,
      title: '周末操场有人一起打球吗',
      excerpt: '下午四点，东区篮球场，缺两个人。有想来的直接评论，我带球。',
      author: '陈屿', time: '20 分钟前', mins: 20, likes: 3, comments: 8,
      images: ['basketball.svg'],
    },
    {
      type: 'product', id: 1, kind: 'buy',
      title: '求购一辆二手自行车', price: 150, negotiable: false,
      desc: '能正常骑就行，最好带后座，周末可以看车。',
      author: '阿泽', time: '45 分钟前', mins: 45, image: 'bicycle.svg',
    },
    {
      type: 'lost', id: 1, kind: 'found',
      item: '校园卡一张', location: '二食堂二楼', eventTime: '今天 12:10',
      desc: '卡面姓陈，已交到二食堂服务台，失主带学生证领取。',
      author: '周周', time: '1 小时前', mins: 80, image: 'campuscard.svg',
    },
    {
      type: 'rating', objectId: 1,
      name: '一食堂', category: '食堂餐饮', score: 8.4, count: 32, rank: 3,
      excerpt: '番茄牛腩面稳定发挥，窗口阿姨手不抖。',
      reviewer: '汤圆', time: '1 小时前', mins: 95,
    },
    {
      type: 'post', id: 2,
      title: '图书馆四楼靠窗的位置今天很空',
      excerpt: '下午两点后人会多一点，想安静自习可以早点来。插座也够用，靠窗一排几乎全空。',
      author: '林小满', time: '2 小时前', mins: 120, likes: 12, comments: 5,
      images: ['library.svg', 'books.svg', 'notes.svg'],
    },
    {
      type: 'product', id: 2, kind: 'sell',
      title: '九成新蓝牙耳机', price: 129, negotiable: true,
      desc: '去年双十一买的，用了几次，盒子和线都在。东区自提。',
      author: '许知夏', time: '3 小时前', mins: 165, image: 'headphones.svg',
    },
    {
      type: 'post', id: 3,
      title: '食堂三楼新出的番茄牛腩面',
      excerpt: '15 块一碗，分量挺足，番茄味偏酸，牛腩给得还可以。',
      author: '汤圆', time: '3 小时前', mins: 195, likes: 9, comments: 4,
      images: ['noodles.svg'],
    },
    {
      type: 'lost', id: 2, kind: 'lost',
      item: '黑色雨伞', location: '图书馆三楼自习区', eventTime: '今天 16:30',
      desc: '伞柄上有棕色挂绳，落在靠窗第二排，麻烦看到的同学联系我。',
      author: '阿禾', time: '2 小时前', mins: 260, image: 'umbrella.svg',
    },
    {
      type: 'post', id: 4,
      title: '求推荐靠谱的自行车维修点',
      excerpt: '后刹车有点松，最好在学校附近，周末想骑去江边。',
      author: '阿禾', time: '昨天', mins: 1440, likes: 6, comments: 12,
      images: [],
    },
    {
      type: 'rating', objectId: 2,
      name: '图书馆四楼自习区', category: '校园设施', score: 9.1, count: 46, rank: 2,
      excerpt: '插座够用，靠窗安静，就是周末要早起占座。',
      reviewer: '许知夏', time: '昨天', mins: 1460,
    },
    {
      type: 'product', id: 3, kind: 'sell',
      title: '闲置台灯 + 插排', price: 35, negotiable: false,
      desc: '毕业清宿舍，两个一起出，东区自提。',
      author: '小鱼', time: '昨天', mins: 1560, image: 'lamp.svg',
    },
    {
      type: 'lost', id: 3, kind: 'lost',
      item: '白色水杯', location: '体育馆看台', eventTime: '昨天 19:00',
      desc: '杯身贴了图书馆贴纸，里面还有半瓶水。',
      author: '北北', time: '昨天', mins: 1600, image: 'bottle.svg',
    },
    {
      type: 'lost', id: 4, kind: 'found',
      item: '一串钥匙', location: '东区教学楼 302', eventTime: '昨天 17:20',
      desc: '带蓝色钥匙扣，先放在 302 讲台。',
      author: '陈屿', time: '昨天', mins: 1700, image: 'keys.svg',
    },
    {
      type: 'rating', objectId: 3,
      name: '高等数学 A', category: '课程教学', score: 6.4, count: 37, rank: 6,
      excerpt: '老师讲得细，但作业真的不少。',
      reviewer: '北北', time: '2 天前', mins: 2700,
    },
    {
      type: 'product', id: 4, kind: 'sell',
      title: '考研数学全套资料', price: 60, negotiable: true,
      desc: '有笔记，部分题目写过答案，适合打基础。',
      author: '北北', time: '2 天前', mins: 2880, image: 'notes.svg',
    },
    {
      type: 'post', id: 5,
      title: '期末周自习室怎么选？整理了一份清单',
      excerpt: '按开放时间、插座和安静程度整理，欢迎补充。',
      author: '周周', time: '3 天前', mins: 3000, likes: 18, comments: 6,
      images: ['books.svg'],
    },
    {
      type: 'rating', objectId: 4,
      name: '二食堂二楼', category: '食堂餐饮', score: 7.8, count: 21, rank: 5,
      excerpt: '麻辣香锅可以自选，晚上人很多。',
      reviewer: '阿泽', time: '3 天前', mins: 3300,
    },
    {
      type: 'rating', objectId: 5,
      name: '小卖部王叔', category: '人物（外号）', score: 9.3, count: 25, rank: 1,
      excerpt: '永远记得你常买的那瓶水。',
      reviewer: '林小满', time: '3 天前', mins: 3400,
    },
    {
      type: 'rating', objectId: 6,
      name: '校园快递站', category: '校园设施', score: 5.8, count: 41, rank: 7,
      excerpt: '取件高峰期排队很久，建议错峰。',
      reviewer: '阿禾', time: '4 天前', mins: 4500,
    },
    {
      type: 'rating', objectId: 7,
      name: '东区篮球场', category: '校园设施', score: 8.2, count: 18, rank: 4,
      excerpt: '晚上灯光亮，场地有点滑。',
      reviewer: '陈屿', time: '4 天前', mins: 4600,
    },
  ];

  const DATA = {
    announcement: {
      title: '期末周图书馆开放时间调整',
      body: '本周末起主馆延长至 23:00，东区自习室照常 24 小时开放。',
    },
    items,
    byType(type) {
      return type === 'all' ? items : items.filter((item) => item.type === type);
    },
    count(type) {
      return type === 'all' ? items.length : items.filter((item) => item.type === type).length;
    },
    ratingObjects() {
      return items
        .filter((item) => item.type === 'rating')
        .slice()
        .sort((a, b) => a.rank - b.rank);
    },
    topRatings(n) {
      return DATA.ratingObjects().slice(0, n || 5);
    },
  };

  function formatPrice(item) {
    if (item.price == null) return '面议';
    return `¥${item.price}`;
  }

  function itemTitle(item) {
    if (item.type === 'post') return item.title;
    if (item.type === 'product') return item.title;
    if (item.type === 'lost') return item.item;
    return item.name;
  }

  function itemToast(item) {
    if (item.type === 'post') return `打开帖子详情：#${item.id}「${item.title}」`;
    if (item.type === 'product') return `打开商品详情：#${item.id}「${item.title}」`;
    if (item.type === 'lost') return `打开失物详情：#${item.id}「${item.item}」`;
    return `打开评分对象：「${item.name}」`;
  }

  function productBadge(item) {
    return item.kind === 'sell'
      ? '<span class="badge sell">出售</span>'
      : '<span class="badge buy">求购</span>';
  }

  function lostBadge(item) {
    return item.kind === 'lost'
      ? '<span class="badge lost">寻物</span>'
      : '<span class="badge found">招领</span>';
  }

  function itemImage(item) {
    if (item.type === 'post') return item.images && item.images.length ? `assets/img/${item.images[0]}` : '';
    if (item.type === 'lost') return item.image ? `assets/img/${item.image}` : '';
    if (item.type === 'product') return item.image ? `assets/img/${item.image}` : '';
    return '';
  }

  /* 主题 */
  const THEME_KEY = '80cc-home-redesign-theme';

  function applyTheme(dark) {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
    } catch (_) {
      /* 本地文件或隐私模式忽略 */
    }
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.innerHTML = icon(dark ? 'sun' : 'moon', 'icon');
      btn.setAttribute('aria-label', dark ? '切换到浅色' : '切换到深色');
    });
  }

  function initTheme() {
    const params = new URLSearchParams(location.search);
    const forced = params.get('theme');
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch (_) {
      /* ignore */
    }
    applyTheme(forced ? forced === 'dark' : saved === 'dark');
  }

  function toggleTheme() {
    applyTheme(!document.documentElement.classList.contains('dark'));
  }

  /* Toast */
  let toastTimer = null;

  function toast(message) {
    let el = document.getElementById('proto-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'proto-toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => el.classList.remove('show'), 1900);
  }

  /* 壳渲染 */
  function mountChrome() {
    const dHeader = document.getElementById('proto-d-header');
    if (dHeader) {
      dHeader.innerHTML = `
        <div class="d-header-inner">
          <a class="d-brand" href="#" aria-label="80CC 首页" data-toast="返回首页（当前页）">
            ${logoMark}
            <span class="brand-wordmark">80CC</span>
          </a>
          <div class="d-search-wrap">
            <form class="d-search" role="search" data-search-form>
              ${icon('search', 'icon')}
              <input type="search" name="q" maxlength="50" placeholder="搜索帖子、商品、失物、评分对象" aria-label="搜索">
            </form>
          </div>
          <div class="d-actions">
            <button class="icon-btn" type="button" data-theme-toggle aria-label="切换主题"></button>
          </div>
        </div>`;
    }

    const mHeader = document.getElementById('proto-m-header');
    if (mHeader) {
      mHeader.innerHTML = `
        <div class="m-header-inner">
          <a class="m-brand" href="#" aria-label="80CC 首页" data-toast="返回首页（当前页）">${logoBadge}</a>
          <button class="m-search" type="button" data-toast="打开搜索页（原型未展开）">
            ${icon('search', 'icon')}
            <span>搜索帖子、商品、失物、评分</span>
          </button>
          <button class="icon-btn m-theme" type="button" data-theme-toggle aria-label="切换主题"></button>
        </div>`;
    }

    const sidebar = document.getElementById('proto-d-sidebar');
    if (sidebar) {
      sidebar.innerHTML = `
        <nav class="side-nav" aria-label="主导航">
          <a class="side-item active" href="#" aria-current="page">${icon('home', 'icon')}<span>首页</span></a>
          <div class="side-divider"></div>
          <a class="side-item" href="#" data-toast="进入发帖墙单页（保留现有）">${icon('messages', 'icon')}<span>发帖墙</span></a>
          <a class="side-item" href="#" data-toast="进入交易市场单页（保留现有）">${icon('store', 'icon')}<span>交易市场</span></a>
          <a class="side-item" href="#" data-toast="进入评分榜单页（保留现有）">${icon('star', 'icon')}<span>评分榜</span></a>
          <a class="side-item" href="#" data-toast="进入失物招领单页（保留现有）">${icon('package', 'icon')}<span>失物招领</span></a>
        </nav>
        <div class="side-divider"></div>
        <a class="side-publish" href="#" data-toast="打开发布中心（原型未展开）">${icon('plus', 'icon')}<span>发布</span></a>
        <div class="side-divider"></div>
        <a class="side-item" href="#" data-toast="打开消息页（原型未展开）">${icon('bell', 'icon')}<span>消息</span><span class="side-badge">3</span></a>
        <a class="side-item side-me" href="#" data-toast="打开我的页（原型未展开）">${avatar('sm')}<span>林小满</span></a>
        <div class="side-bottom">
          <button class="side-item" type="button" data-toast="更多：主题、设置、退出（原型未展开）">${icon('more', 'icon')}<span>更多</span></button>
        </div>`;
    }

    const mNav = document.getElementById('proto-m-nav');
    if (mNav) {
      mNav.innerHTML = `
        <nav aria-label="底部导航">
          <div class="m-nav-inner">
            <a class="m-nav-item active" href="#" aria-current="page">${icon('home', 'icon')}<span>首页</span></a>
            <a class="m-nav-item" href="#" data-toast="进入模块目录（单页入口保留）">${icon('grid', 'icon')}<span>模块</span></a>
            <a class="m-nav-publish" href="#" data-toast="打开发布中心（原型未展开）">${icon('plus', 'icon')}<span>发布</span></a>
            <a class="m-nav-item" href="#" data-toast="打开消息页（原型未展开）">${icon('bell', 'icon')}<span>消息</span><span class="m-dot" aria-hidden="true"></span></a>
            <a class="m-nav-item" href="#" data-toast="打开我的页（原型未展开）">${icon('user-round', 'icon')}<span>我的</span></a>
          </div>
        </nav>`;
    }
  }

  /* 页面交互初始化 */
  function initInteractions() {
    document.addEventListener('click', (event) => {
      const themeBtn = event.target.closest('[data-theme-toggle]');
      if (themeBtn) {
        event.preventDefault();
        toggleTheme();
        return;
      }
      const target = event.target.closest('[data-toast]');
      if (target) {
        event.preventDefault();
        toast(target.getAttribute('data-toast'));
      }
    });

    document.addEventListener('submit', (event) => {
      const form = event.target.closest('[data-search-form]');
      if (form) {
        event.preventDefault();
        const q = form.querySelector('input')?.value?.trim();
        toast(q ? `搜索「${q}」（原型未展开）` : '搜索页原型未展开');
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') {
        return;
      }
      const target = event.target.closest('[role="link"][data-toast]');
      if (target && event.target === target) {
        event.preventDefault();
        toast(target.getAttribute('data-toast'));
      }
    });

    document.querySelectorAll('[data-icon]').forEach((el) => {
      el.innerHTML = icon(el.getAttribute('data-icon'), el.getAttribute('data-icon-class') || 'icon');
    });
  }

  function hydrateIcons(scope) {
    (scope || document).querySelectorAll('[data-icon]').forEach((el) => {
      el.innerHTML = icon(el.getAttribute('data-icon'), el.getAttribute('data-icon-class') || 'icon');
    });
  }

  const Proto = {
    ICONS,
    DATA,
    TYPE,
    icon,
    avatar,
    formatPrice,
    itemTitle,
    itemToast,
    productBadge,
    lostBadge,
    itemImage,
    toast,
    initTheme,
    toggleTheme,
    mountChrome,
    hydrateIcons,
  };

  window.Proto = Proto;

  mountChrome();
  initTheme();
  initInteractions();
})();
