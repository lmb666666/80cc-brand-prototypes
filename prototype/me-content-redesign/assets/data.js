/* ============================================================
   80CC · 我的内容卡片重构原型 · 模拟数据与图标
   ============================================================ */
(function () {
  'use strict';

  const IMG_BASE = '../home-redesign/assets/img/';

  const ICONS = {
    'user-round': '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    'file-text': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    tag: '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    pencil: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
    'trash-2': '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',
    ellipsis: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'shield-alert': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
    settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    'circle-help': '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    'log-out': '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
    package: '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><polyline points="3.29 7 12 12 20.71 7"/><path d="m7.5 4.27 9 5.15"/>',
    'map-pin': '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    'circle-alert': '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
    utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    'book-open': '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    'building-2': '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
    calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
  };

  function icon(name, cls) {
    return `<svg class="mc-ico ${cls || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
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

  const USER = {
    nickname: '林知夏',
    bio: '大二 · 新闻传播',
    id: 'u_8f3k2m',
    stats: { posts: 8, likes_received: 26, ratings: 4 },
  };

  const COUNTS = {
    posts: 8,
    products: 5,
    'lost-found': 4,
    ratings: 4,
  };

  const TABS = [
    { key: 'posts', label: '帖子', icon: 'file-text' },
    { key: 'products', label: '商品', icon: 'tag' },
    { key: 'lost-found', label: '失物', icon: 'search' },
    { key: 'ratings', label: '评分', icon: 'star' },
    { key: 'likes', label: '点赞', icon: 'heart' },
  ];

  const POSTS = [
    {
      title: '图书馆四楼靠窗座位推荐',
      excerpt: '东侧靠窗下午更亮，插座也够用，避开两点到四点的高峰更好找位置。',
      cover: 'library.svg',
      time: '2 小时前',
      date: { day: '23', month: '12月' },
      likes: 26,
      comments: 4,
      status: 'published',
    },
    {
      title: '期末周自习地点汇总',
      excerpt: '整理了图书馆、教学楼空教室和南区咖啡馆的开放时间与插座情况。',
      cover: '',
      time: '昨天',
      date: { day: '22', month: '12月' },
      likes: 41,
      comments: 9,
      status: 'published',
    },
    {
      title: '二食堂新开窗口测评',
      excerpt: '番茄牛腩饭分量足，就是饭点排队有点久。',
      cover: 'noodles.svg',
      time: '2 天前',
      date: { day: '21', month: '12月' },
      likes: 18,
      comments: 3,
      status: 'pending_manual',
    },
    {
      title: '出一辆二手自行车',
      excerpt: '',
      cover: 'bicycle.svg',
      time: '3 天前',
      date: { day: '20', month: '12月' },
      likes: 0,
      comments: 0,
      status: 'rejected',
      reason: '帖子包含交易信息，请发布到交易市场',
    },
    {
      title: '校医院疫苗预约流程整理',
      excerpt: '先在公众号选时段，到场带校园卡，第二针间隔提醒也会发到手机。',
      cover: 'notes.svg',
      time: '5 天前',
      date: { day: '18', month: '12月' },
      likes: 12,
      comments: 2,
      status: 'published',
    },
  ];

  const PRODUCTS = [
    {
      title: '宿舍护眼台灯',
      type: 'sell',
      price: '¥45',
      priceNote: '可小刀',
      excerpt: '',
      cover: 'lamp.svg',
      time: '2 天前',
      date: { day: '22', month: '12月' },
      status: 'published',
    },
    {
      title: '索尼降噪耳机 WH-1000XM4',
      type: 'sell',
      price: '¥850',
      priceNote: '可小刀',
      excerpt: '',
      cover: 'headphones.svg',
      time: '3 天前',
      date: { day: '21', month: '12月' },
      status: 'published',
    },
    {
      title: '求购 24 寸显示器',
      type: 'buy',
      price: '预算 ¥300',
      priceNote: '',
      excerpt: '成色不限，最好带 HDMI 线。',
      cover: '',
      time: '4 天前',
      date: { day: '20', month: '12月' },
      status: 'published',
    },
    {
      title: '考研英语真题全套',
      type: 'sell',
      price: '¥45',
      priceNote: '',
      excerpt: '',
      cover: 'books.svg',
      time: '6 天前',
      date: { day: '18', month: '12月' },
      status: 'pending_manual',
    },
    {
      title: '折叠自行车',
      type: 'sell',
      price: '¥260',
      priceNote: '',
      excerpt: '',
      cover: 'bicycle.svg',
      time: '8 天前',
      date: { day: '15', month: '12月' },
      status: 'hidden',
      reason: '商品描述与图片不符',
    },
  ];

  const LOST = [
    {
      kind: 'lost',
      name: '黑色雨伞',
      location: '图书馆三楼',
      handling: '原地不动',
      cover: 'umbrella.svg',
      time: '昨天',
      date: { day: '22', month: '12月' },
      status: 'published',
    },
    {
      kind: 'found',
      name: '校园卡一张',
      location: '二食堂二楼',
      handling: '送交指定地点',
      cover: 'campuscard.svg',
      time: '3 天前',
      date: { day: '20', month: '12月' },
      status: 'published',
    },
    {
      kind: 'lost',
      name: '蓝牙耳机充电盒',
      location: '东操场看台',
      handling: '原地不动',
      cover: 'headphones.svg',
      time: '5 天前',
      date: { day: '18', month: '12月' },
      status: 'pending_manual',
    },
    {
      kind: 'found',
      name: '钥匙一串',
      location: '北门保安亭',
      handling: '送交指定地点',
      cover: 'keys.svg',
      time: '7 天前',
      date: { day: '16', month: '12月' },
      status: 'rejected',
      reason: '描述信息不足，请补充物品特征后重新发布',
    },
  ];

  const RATINGS = [
    {
      name: '一食堂二楼 3 号窗口',
      category: '餐饮',
      score: 8,
      review: '番茄炒蛋稳定发挥，饭点排队有点久。',
      time: '2 天前',
      date: { day: '22', month: '12月' },
    },
    {
      name: '中国现代文学史',
      category: '课程',
      score: 9,
      review: '梳理得很清楚，作业量适中。',
      time: '5 天前',
      date: { day: '19', month: '12月' },
    },
    {
      name: '图书馆四楼自习区',
      category: '设施',
      score: 8,
      review: '插座多，晚上八点后基本满座。',
      time: '8 天前',
      date: { day: '16', month: '12月' },
    },
    {
      name: '校园歌手大赛',
      category: '活动',
      score: 7,
      review: '音响一般，选手整体不错。',
      time: '12 天前',
      date: { day: '12', month: '12月' },
    },
  ];

  const APPS = [
    {
      name: '东区快递驿站',
      category: '设施',
      status: 'pending',
      reason: '取件经常排队，想看看大家的体验',
      time: '1 天前',
      date: { day: '22', month: '12月' },
    },
    {
      name: '游泳馆',
      category: '设施',
      status: 'active',
      time: '5 天前',
      date: { day: '18', month: '12月' },
    },
    {
      name: '南区夜宵摊',
      category: '餐饮',
      status: 'rejected',
      reason: '晚上回宿舍路上常买，想知道哪家好吃',
      reject_reason: '范围太宽泛，请改为具体店铺',
      time: '8 天前',
      date: { day: '15', month: '12月' },
    },
    {
      name: '新生迎新晚会',
      category: '活动',
      status: 'withdrawn',
      time: '13 天前',
      date: { day: '10', month: '12月' },
    },
  ];

  const LIKES = [
    {
      title: '图书馆四楼靠窗座位推荐',
      excerpt: '东侧靠窗下午更亮，插座也够用，避开两点到四点的高峰更好找位置。',
      author: '陈屿',
      likes: 26,
      cover: 'library.svg',
      time: '2 小时前',
      date: { day: '23', month: '12月' },
    },
    {
      title: '期末周自习地点汇总',
      excerpt: '整理了图书馆、教学楼空教室和南区咖啡馆的开放时间与插座情况。',
      author: '江念',
      likes: 41,
      cover: '',
      time: '昨天',
      date: { day: '22', month: '12月' },
    },
    {
      title: '校医院疫苗预约流程整理',
      excerpt: '先在公众号选时段，到场带校园卡，第二针间隔提醒也会发到手机。',
      author: '沈予',
      likes: 12,
      cover: 'notes.svg',
      time: '3 天前',
      date: { day: '20', month: '12月' },
    },
    {
      title: '二食堂新开窗口测评',
      excerpt: '番茄牛腩饭分量足，就是饭点排队有点久。',
      author: '阿禾',
      likes: 18,
      cover: 'noodles.svg',
      time: '5 天前',
      date: { day: '18', month: '12月' },
    },
  ];

  window.MeContentData = {
    IMG_BASE,
    ICONS,
    icon,
    esc,
    USER,
    COUNTS,
    TABS,
    POSTS,
    PRODUCTS,
    LOST,
    RATINGS,
    APPS,
    LIKES,
  };
})();
