/* ============================================================
   80CC · 内容打开页视觉方案原型
   帖子详情 / 商品详情 / 失物招领详情 / 评分对象详情
   每类 4 套结构方案；静态模拟数据，不接后端
   ============================================================ */
(function () {
  'use strict';

  const IMG = '../home-redesign/assets/img/';

  /* ---------- 图标（Lucide 风格线性图标） ---------- */

  const ICONS = {
    'user-round': '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
    'message-circle': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    'map-pin': '<path d="M12 21s7-5 7-11a7 7 0 1 0-14 0c0 6 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    package: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
    shield: '<path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6Z"/><path d="m9.2 12 2 2 3.6-4"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    star: '<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/>',
    calculator: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 18h.01M12 18h.01M16 18h.01"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    lightbulb: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2v.3h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2Z"/>',
    store: '<path d="M3 9.5 5.5 4h13L21 9.5"/><path d="M4 9.5V20h16V9.5"/><path d="M9 20v-5h6v5"/><path d="M3 9.5h18"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    ellipsis: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    flag: '<path d="M5 21V4M5 4h11l-1.5 3.5L16 11H5"/>',
    pencil: '<path d="m4 20 4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10Z"/><path d="m14 6 3 3"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>',
    'arrow-left': '<path d="M19 12H5M11 18l-6-6 6-6"/>',
    'arrow-right': '<path d="M5 12h14M13 6l6 6-6 6"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    archive: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10h14V9M10 13h4"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="m21 16-5-5-8 8"/>',
    tag: '<path d="M20 13 13 20 3 10V3h7Z"/><circle cx="8" cy="8" r="1.5"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5Z"/><path d="m3 13 9 5 9-5"/>',
    'book-open': '<path d="M2 5h7a3 3 0 0 1 3 3v11a2.5 2.5 0 0 0-2.5-2.5H2Z"/><path d="M22 5h-7a3 3 0 0 0-3 3v11a2.5 2.5 0 0 1 2.5-2.5H22Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.6 2Z"/>',
    check: '<path d="m5 12 4.5 4.5L19 7"/>',
    inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13L22 12v7H2v-7Z"/>',
  };

  function icon(name, cls) {
    const body = ICONS[name] || '';
    return `<svg class="dt-ico ${cls || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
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

  /* ---------- 模拟数据 ---------- */

  const POST = {
    author: '林小满',
    time: '2 小时前',
    title: '图书馆四楼靠窗位置实测：插座、安静程度和最佳时段',
    paragraphs: [
      '这几天在四楼靠窗那排自习，顺手记录了一下实际情况，给期末周要占座的同学参考。',
      '靠窗一排几乎每个座位下面都有插座，下午两点前基本都有空位；三点以后阳光会晒进来，怕晒可以选中间那排。四楼整体比三楼安静，走动的人少，适合背书和写题。',
    ],
    images: ['library.svg', 'books.svg', 'notes.svg'],
    likes: 42,
    commentTotal: 4,
    comments: [
      {
        author: '周周', time: '1 小时前',
        text: '靠窗那排下午两点前基本都有位置，插座就在桌沿下面，很方便。',
        replies: [
          { author: '林小满', time: '50 分钟前', text: '对，靠窗第二排最靠里的位置插座最顺手。' },
        ],
      },
      { author: '陈屿', time: '40 分钟前', text: '四楼冷气有点足，久坐记得带件外套。' },
      { author: '汤圆', time: '20 分钟前', text: '三楼新开的自习区人少一些，不过插座没四楼多。' },
    ],
  };

  const PRODUCT = {
    author: '北北',
    time: '2 天前',
    typeLabel: '出售',
    price: 60,
    negotiable: true,
    title: '考研数学全套资料，含教材和笔记',
    paragraphs: [
      '去年考研用的数学全套资料，包括教材、习题册和整理好的笔记。书里有少量铅笔标注，不影响阅读。',
      '东区宿舍楼下自取，周末下午都在；可以小刀，也可以换英语资料。',
    ],
    images: ['books.svg', 'notes.svg', 'library.svg'],
    contact: '微信：beibei_80cc',
    cta: '联系卖家',
  };

  const LOST = {
    author: '周周',
    time: '1 小时前',
    typeLabel: '招领',
    item: '校园卡一张',
    eventTime: '今天 12:10',
    eventFull: '2026-12-19 12:10',
    location: '二食堂二楼',
    handling: '送交指定地点',
    storage: '二食堂一楼失物招领处',
    image: 'campuscard.svg',
    description: '在二食堂二楼靠窗餐桌捡到一张校园卡，卡面姓名已打码。已经交到二食堂一楼失物招领处，失主可以带学生证去领取。',
    contact: '电话：138****0000',
    cta: '联系发布者',
  };

  const RATING = {
    name: '一食堂',
    category: '食堂餐饮',
    description: '东区学生食堂，以家常菜和面食为主，二楼有自习用餐区。',
    score: 8.1,
    count: 8,
    distribution: { 10: 2, 9: 2, 8: 2, 7: 1, 6: 1, 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
    my: { score: 8, review: '番茄牛腩面稳定发挥，窗口阿姨手不抖。' },
    reviews: [
      { user: '汤圆', score: 9, time: '2 小时前', text: '番茄牛腩面稳定发挥，窗口阿姨手不抖。二楼靠窗位置也多，错峰来不用排队。' },
      { user: '陈屿', score: 8, time: '昨天', text: '性价比很高，就是饭点排队有点久，建议 11:20 前到。' },
      { user: '林小满', score: 9, time: '昨天', text: '麻辣香锅窗口新出的干锅土豆片不错，微辣刚好。' },
      { user: '许知夏', score: 7, time: '2 天前', text: '菜品种类多，但口味偏咸，清淡党可以选蒸菜窗口。' },
      { user: '周周', score: 7, time: '3 天前', text: '早餐的豆浆和包子很稳，豆浆是无糖的。' },
      { user: '阿禾', score: 8, time: '5 天前', text: '窗口阿姨会记得熟客，分量给得挺足。' },
    ],
  };

  const SIDEBAR = {
    post: {
      top: {
        title: '热门讨论', icon: 'flame',
        items: [
          { title: '期末周自习室怎么选？整理了一份清单', meta: '18 赞 · 6 评论' },
          { title: '食堂三楼新出的番茄牛腩面', meta: '9 赞 · 4 评论' },
          { title: '周末操场有人一起打球吗', meta: '3 赞 · 8 评论' },
          { title: '求推荐靠谱的自行车维修点', meta: '6 赞 · 12 评论' },
          { title: '图书馆四楼靠窗位置实测', meta: '42 赞 · 4 评论' },
        ],
      },
      tips: {
        title: '发帖提示', icon: 'lightbulb',
        items: ['发帖前先搜一下，避免重复', '证件、手机号等信息请打码', '友善讨论，不发布广告与攻击内容'],
        link: '发布帖子',
      },
    },
    product: {
      top: {
        title: '最新求购', icon: 'package',
        items: [
          { title: '求购一辆二手自行车', meta: '¥150', img: 'bicycle.svg' },
          { title: '收一个二手的机械键盘，青轴优先', meta: '¥200', img: null },
          { title: '求购一个宿舍用小风扇，最好能静音', meta: '¥40', img: null },
          { title: '求购考研英语真题解析', meta: '¥35', img: 'books.svg' },
          { title: '收一个宿舍用小台灯', meta: '面议', img: 'lamp.svg' },
        ],
      },
      tips: {
        title: '交易提醒', icon: 'shield',
        items: ['当面交易，验货后再付款', '不提前转账，不扫陌生码'],
        link: '发布商品',
      },
    },
    lost: {
      top: {
        title: '最新招领', icon: 'map-pin',
        items: [
          { title: '校园卡（姓名陈*）', meta: '三食堂一楼', img: 'campuscard.svg' },
          { title: '一串钥匙', meta: '东区教学楼 302', img: 'keys.svg' },
          { title: '黑色雨伞', meta: '图书馆三楼自习区', img: 'umbrella.svg' },
          { title: '白色水杯', meta: '体育馆看台', img: null },
          { title: '蓝牙耳机盒', meta: '二食堂二楼', img: null },
        ],
      },
      tips: {
        title: '失物提醒', icon: 'shield',
        items: ['证件、学号、手机号请打码', '登录后可查看联系方式'],
        link: '发布寻物或招领',
      },
    },
    rating: {
      top: {
        title: '评分前 5', icon: 'trophy',
        items: [
          { title: '图书馆四楼自习区', meta: '8 人评分', score: 8.3, rank: 1 },
          { title: '小卖部（王叔）', meta: '7 人评分', score: 8.2, rank: 2 },
          { title: '期末周图书馆延时', meta: '5 人评分', score: 8.2, rank: 3 },
          { title: '一食堂', meta: '8 人评分', score: 8.1, rank: 4 },
          { title: '东区篮球场', meta: '6 人评分', score: 8.0, rank: 5 },
        ],
      },
      tips: {
        title: '评分规则', icon: 'calculator',
        items: ['满 5 人评分后进入榜单', '每个评分对象只能评分一次'],
        link: '申请新增评分对象',
      },
    },
  };

  const SCHEMES = {
    post: [
      {
        key: 'post-a', code: 'A', name: '纸页长文', old: true,
        ref: '知乎 / 微信文章 / Medium',
        desc: '居中阅读栏 + 独立评论区，标题和正文按杂志长文排版，信息层级最安静。',
        points: ['正文纸页卡片，阅读宽度约 700px', '媒体一大两小宫格', '评论区独立卡片，与正文分区', '桌面上右侧保留热门讨论'],
      },
      {
        key: 'post-b', code: 'B', name: '论坛讨论串', old: true,
        ref: '百度贴吧 / Reddit',
        desc: '单卡高密度：帖子正文、胶囊互动条和楼中楼评论集中在同一讨论串里。',
        points: ['紧凑卡头 + 三列方形图', '胶囊式点赞 / 评论按钮', '评论用竖线时间轴串联楼中楼', '帖子与评论同卡，翻页更少'],
      },
      {
        key: 'post-c', code: 'C', name: '图文笔记分栏', old: true,
        ref: '小红书网页版笔记',
        desc: '桌面端左图右文沉浸分栏：深色图廊固定在左，标题、正文、评论与输入框在右栏滚动。',
        points: ['桌面 56/44 左右分栏，隐藏右侧栏', '深色图廊 + 缩略图切换', '右栏内评论与输入框一体', '移动端回到上图下文'],
      },
      {
        key: 'post-d', code: 'D', name: '极简动态 · 侧边互动', old: true,
        ref: 'Medium / 微博',
        desc: '隐藏右栏，阅读列收窄；桌面端把点赞和评论做成左侧悬浮互动栏，评论改为气泡对话。',
        points: ['窄阅读列约 700px，无右侧栏', '桌面左侧悬浮互动栏', '评论为对话气泡与嵌套回复', '移动端互动栏落到正文下方'],
      },
      {
        key: 'post-e', code: 'E', name: '小红书笔记',
        ref: '小红书网页版 / App 笔记',
        desc: '桌面左右分栏、移动端上图下文圆角衔接；浅暖图廊 + 圆润面板，弱化边框，把评论和输入框收进同一张纸页。',
        points: ['桌面 57/43 分栏，隐藏右侧栏', '移动端图片置顶、面板圆角上叠', '浅暖图廊 + 圆角图片卡', '评论与输入框收进内容面板'],
      },
      {
        key: 'post-f', code: 'F', name: '知乎专栏',
        ref: '知乎专栏 / 微信文章 / Medium',
        desc: '封面大图 + 编辑式长文排版：大标题、宽松正文行距和留白，把帖子当成一篇真正文章来读。',
        points: ['顶部通栏封面图，圆角卡片', '28px 大标题 + 1.9 行距正文', '正文后接双图图集与互动栏', '独立评论区，保留右侧热门'],
      },
      {
        key: 'post-g', code: 'G', name: 'Threads 动态',
        ref: 'Threads / X / 微博',
        desc: '无右侧栏的居中动态流：头像、正文、大图拼贴与回复落在一条时间线上，轻量、现代。',
        points: ['760px 居中窄栏，无右侧栏', '一大两小图片拼贴', '回复列表 + 顶部回复输入框', '图标式互动栏，少卡片感'],
      },
      {
        key: 'post-h', code: 'H', name: '杂志封面',
        ref: '豆瓣广播 / Apple News / 小红书封面',
        desc: '头图铺满顶部、标题压在底部渐变压暗层上，视觉冲击最强；下方衔接正文、图集与评论。',
        points: ['通栏头图 + 底部渐变压暗', '标题与作者压在封面图内', '正文 + 双图 + 评论卡片', '保留右侧热门讨论'],
      },
    ],
    product: [
      {
        key: 'product-a', code: 'A', name: '经典电商 · 左图右信息', old: true,
        ref: '闲鱼 / 转转 / 淘宝',
        desc: '最熟悉的二手交易结构：左侧大图画廊，右侧价格、标题、描述、风险提示与联系方式直接展示。',
        points: ['桌面左图右文，图文各占一半', '大图轮播 + 缩略图', '直接显示卖家联系方式与复制按钮', '风险提示放在信息栏底部'],
      },
      {
        key: 'product-b', code: 'B', name: '价签优先 · 左文右图', old: true,
        ref: '得物 / 闲鱼价签',
        desc: '把价格和标题提到左侧最前，用超大号价签建立交易第一眼；图片作为右侧图集补充。',
        points: ['左侧信息栏用柔和品牌底色', '超大价格 + 出售/可议标签', '右侧大图 + 缩略图', '联系方式直接展示在信息栏'],
      },
      {
        key: 'product-c', code: 'C', name: '画廊沉浸 · 大图舞台', old: true,
        ref: 'Apple Store / Instagram Shopping',
        desc: '顶部通栏大图画廊先看物品，再用下方双栏收束标题、描述与右侧购买卡。',
        points: ['顶部大图画廊，宽幅沉浸', '下方左文右价格卡', '卖家信息与直接联系方式', '适合多图商品展示'],
      },
      {
        key: 'product-d', code: 'D', name: '分段卡片 · 信任优先', old: true,
        ref: 'Facebook Marketplace / Carousell',
        desc: '把物品、描述、卖家与风险拆成独立卡片；左侧粘性封面，右侧逐卡阅读，更像市集摊位。',
        points: ['左侧封面卡，右侧三段信息卡', '标题价格 / 描述 / 卖家联系分开', '交易提醒单独成块提升信任', '联系方式直接显示'],
      },
      {
        key: 'product-e', code: 'E', name: 'Airbnb 画廊',
        ref: 'Airbnb 房源详情 / 贝壳',
        desc: '顶部一大两小照片马赛克，下方左文右联系卡；像房源详情一样先看图、再看价格与直接联系方式。',
        points: ['顶部大图 + 双小图马赛克', '标题与价格同一行，信息清晰', '右侧独立联系卡，联系方式直出', '隐藏右侧栏，全宽画廊'],
      },
      {
        key: 'product-f', code: 'F', name: 'Apple 商店',
        ref: 'Apple Store / 小米商城',
        desc: '柔色大图舞台 + 居中标题与价格，留白充足；卖家与联系方式分成两张安静的信息卡。',
        points: ['大幅柔色图片舞台 + 缩略图', '居中大标题与大号价格', '双卡片：卖家 / 联系方式', '整体像品牌商店产品页'],
      },
      {
        key: 'product-g', code: 'G', name: '小红书好物',
        ref: '小红书图文笔记 / 闲鱼个人闲置',
        desc: '社区笔记式居中单列：图片叠价格贴纸，作者行、正文与直接联系卡自然衔接，像同学发的一条闲置笔记。',
        points: ['720px 居中笔记卡', '封面图左下价格贴纸 + 可议', '作者行 + 标题 + 正文', '直接联系卡与风险提示'],
      },
      {
        key: 'product-h', code: 'H', name: 'Bento 卡片',
        ref: 'Apple Bento / 小红书桌面',
        desc: '图片、价格、联系卡、描述拆成大小不一的圆角卡片网格，节奏现代，联系方式单独成块直接可见。',
        points: ['12 列 Bento 网格布局', '图片 7 列、价格标题 5 列', '联系卡与卖家单独成块', '移动端改单列卡片流'],
      },
    ],
    lost: [
      {
        key: 'lost-a', code: 'A', name: '招领启事海报', old: true,
        ref: '校园公告栏 / 寻物启事',
        desc: '大字物品名 + 时间地点信息块，像一张干净的招领启事；联系方式直接展示在底部。',
        points: ['启事式大标题与状态标签', '时间 / 地点双信息块', '大图 + 处置存放提示框', '直接显示发布者联系方式'],
      },
      {
        key: 'lost-b', code: 'B', name: '登记档案卡', old: true,
        ref: '失物登记表 / 档案详情',
        desc: '字段表优先：时间、地点、处置方式、存放地点逐行列出，图片作为档案照片放在右侧。',
        points: ['左侧字段表 + 描述', '右侧方形照片，像档案附件', '字段行有清晰分隔线', '联系方式直接展示'],
      },
      {
        key: 'lost-c', code: 'C', name: '线索时间线', old: true,
        ref: '高德 / 滴滴行程详情 / 快递轨迹',
        desc: '右侧用竖向时间线讲清「捡到 → 处置 → 存放 → 发布者」，物品图在左侧作为现场照片。',
        points: ['左图右时间线结构', '竖向节点串联地点、处置、存放', '发布者与联系方式直接显示', '移动端图片后接时间线'],
      },
      {
        key: 'lost-d', code: 'D', name: '极简信息清单', old: true,
        ref: 'Airbnb / Apple Notes',
        desc: '去掉重卡片感，用 2×2 极简信息格与宽幅图片呈现物品；留白最多，阅读最轻。',
        points: ['2×2 信息格，发丝线分隔', '宽幅图片居中展示', '风险提示弱化为底部小字', '联系方式直接展示'],
      },
      {
        key: 'lost-e', code: 'E', name: '小红书寻物',
        ref: '小红书寻物笔记 / 闲鱼鱼塘',
        desc: '左图右文（桌面）/ 上图下文圆角衔接（移动），状态标签与地点压在图上，社区笔记感更强。',
        points: ['46/54 左右分栏，隐藏右侧栏', '图上状态 + 地点胶囊', '时间地点双信息块 + 处置提示', '直接联系卡 + 复制'],
      },
      {
        key: 'lost-f', code: 'F', name: '地图位置卡',
        ref: '高德 / 滴滴行程详情 / 美团地址',
        desc: '顶部校园地图式位置横幅 + 大号地点标记，下面接物品照片、字段与直接联系卡；地点线索最醒目。',
        points: ['抽象校园地图横幅 + 定位 Pin', '照片 + 字段表双栏', '处置与存放地点清晰列出', '联系方式直接展示'],
      },
      {
        key: 'lost-g', code: 'G', name: '极简信息卡',
        ref: 'Apple 卡片 / 微信服务通知',
        desc: '大标题 + 柔和色块信息格 + 干净联系卡，信息密度低、层级清楚，适合证件与贵重物品。',
        points: ['大号标题 + 双信息格', '处置 / 存放发丝分隔行', '右侧照片 + 描述 + 联系卡', '类似系统卡片的高级简洁感'],
      },
      {
        key: 'lost-h', code: 'H', name: 'Bento 招领',
        ref: 'iOS 小组件 / Bento Grid',
        desc: '图片与多个信息小卡拼成圆角网格，时间、地点、处置、联系卡各占一格，现代有节奏。',
        points: ['12 列 Bento 网格', '图片 / 标题 / 信息格 / 联系卡', '招领状态色小块点缀', '移动端两列小卡 + 单列详情'],
      },
    ],
    rating: [
      {
        key: 'rating-a', code: 'A', name: '评分仪表盘', old: true,
        ref: '豆瓣电影 / IMDb / 大众点评',
        desc: '经典评分站结构：左侧大号综合分与刻度，右侧 10 至 1 分横向分布条，下方我的评分与锐评列表。',
        points: ['综合分 + 10 格变色刻度', '10→1 分横向分布条', '我的评分独立一行', '锐评单列列表，信息完整'],
      },
      {
        key: 'rating-b', code: 'B', name: '杂志评分条', old: true,
        ref: 'Letterboxd / 豆瓣短评',
        desc: '横向评分带配 1–10 竖向分布柱状图，锐评做成两列摘录卡，社区内容更像杂志书摘。',
        points: ['横向评分带 + 竖向分布柱状图', '锐评两列摘录卡', '大引号 + 分数徽标强调观点', '移动端柱状图压缩但仍保留'],
      },
      {
        key: 'rating-c', code: 'C', name: '侧栏摘要 · 评价列表', old: true,
        ref: 'Steam / Amazon 评价页',
        desc: '桌面端左栏固定摘要（综合分、分布、我的评分），右侧专注浏览评价列表，适合评价多的对象。',
        points: ['左摘要右评价双栏', '摘要包含对象信息、分布和我的评分', '评价列表独立卡片、加载更多', '移动端摘要顶置'],
      },
      {
        key: 'rating-d', code: 'D', name: '轻社交 · 评价卡片墙', old: true,
        ref: '小红书 / 美团评价',
        desc: '总览紧凑：双列 5 行分布、我的评分和综合分收在一张概览卡，锐评做成双列轻卡片墙。',
        points: ['双列紧凑分布概览', '我的评分以柔和底色块呈现', '评价卡片墙两列排布', '分数徽标按分数段变色'],
      },
      {
        key: 'rating-e', code: 'E', name: '点评式',
        ref: '大众点评 / 美团',
        desc: '柔和品牌色氛围头图托起名称与综合分，下面接分布、我的评分与双列评价卡，生活感更强。',
        points: ['渐变氛围头图 + 大号综合分', '下接分布与我的评分双栏', '评价卡两列圆角卡片', '保留右侧评分前 5'],
      },
      {
        key: 'rating-f', code: 'F', name: '豆瓣条目',
        ref: '豆瓣电影 / 豆瓣读书',
        desc: '左侧用分类图标与大字做成封面卡，右侧评分、分布与我的评分，下方单列短评，书影音条目感。',
        points: ['左侧视觉封面卡', '右侧大分数 + 分布 + 我的评分', '下方单列短评 + 加载更多', '克制、书卷气的排版'],
      },
      {
        key: 'rating-g', code: 'G', name: '沉浸深色头图',
        ref: 'Letterboxd / Spotify / Apple Music',
        desc: '深青苔绿渐变头图区承载大号分数、名称与刻度，下面接分布与双列锐评；全页最有记忆点。',
        points: ['深青苔绿渐变 Hero', '奶油色大号 8.1 分与刻度', '头图内我的评分操作', '隐藏右侧栏，沉浸全宽'],
      },
      {
        key: 'rating-h', code: 'H', name: 'App Store 评分',
        ref: 'App Store / Google Play',
        desc: '极简大分数概览 + 紧凑分布 + 圆角评价卡墙，留白多、阅读轻，适合评价数量多的对象。',
        points: ['App 图标式标题行', '大分数 / 分布 / 我的评分三栏', '双列圆角评价卡', '清爽留白，保留右侧栏'],
      },
    ],
  };

  /* ---------- 通用小组件 ---------- */

  function avatar(cls) {
    return `<span class="dt-avatar ${cls || ''}">${icon('user-round')}</span>`;
  }

  function chip(text, cls) {
    return `<span class="dt-chip ${cls || ''}">${esc(text)}</span>`;
  }

  function moreButton(label) {
    return `<button type="button" class="dt-icon-btn" aria-label="${esc(label)}" data-action="toast" data-toast="更多操作（原型演示）">${icon('ellipsis')}</button>`;
  }

  function likeButton(count) {
    return `<button type="button" class="dt-like-btn" aria-pressed="false" data-action="like">${icon('heart')}<span data-like-count>${count}</span></button>`;
  }

  function ticksHtml(score) {
    const filled = Math.round(score);
    return `<div class="dt-ticks${filled >= 8 ? ' is-high' : filled >= 6 ? ' is-mid' : ' is-low'}" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<i${i < filled ? ' class="on"' : ''}></i>`).join('')}</div>`;
  }

  function scoreClass(score) {
    if (score >= 8) return 'is-high';
    if (score >= 6) return 'is-mid';
    return 'is-low';
  }

  function gallery(images, extraClass) {
    return `<div class="dt-gallery ${extraClass || ''}" data-gallery>
      <div class="dt-gallery-stage">
        ${images.map((name, i) => `<div class="dt-slide${i === 0 ? ' is-active' : ''}" data-slide="${i}"><img src="${IMG}${name}" alt="图片 ${i + 1}" loading="lazy"></div>`).join('')}
        <button type="button" class="dt-gallery-nav is-prev" aria-label="上一张图片" data-action="gallery-step" data-dir="-1">${icon('chevron-left')}</button>
        <button type="button" class="dt-gallery-nav is-next" aria-label="下一张图片" data-action="gallery-step" data-dir="1">${icon('chevron-right')}</button>
        <span class="dt-gallery-counter" data-gallery-counter>1 / ${images.length}</span>
      </div>
      <div class="dt-gallery-thumbs">
        ${images.map((name, i) => `<button type="button" class="dt-thumb${i === 0 ? ' is-active' : ''}" data-action="gallery-go" data-index="${i}" aria-label="查看第 ${i + 1} 张图片"><img src="${IMG}${name}" alt="" loading="lazy"></button>`).join('')}
      </div>
    </div>`;
  }

  function backbar(type) {
    const labels = { post: '返回发帖墙', product: '返回交易市场', lost: '返回失物招领', rating: '返回评分榜' };
    return `<div class="dt-backbar"><button type="button" class="dt-back-btn" data-action="toast" data-toast="${labels[type]}（原型演示）">${icon('chevron-left')}<span>返回</span></button></div>`;
  }

  function riskNote(text, cls) {
    return `<div class="dt-risk ${cls || ''}">${icon('shield')}<p>${esc(text)}</p></div>`;
  }

  function contactCard(value, label, cls) {
    return `<div class="dt-contact-card ${cls || ''}">
      <span class="dt-contact-icon">${icon('message-circle')}</span>
      <span class="dt-contact-main"><small>${esc(label || '联系方式')}</small><strong>${esc(value)}</strong></span>
      <button type="button" class="dt-copy-btn" data-action="copy-text" data-copy="${esc(value)}">${icon('copy')}<span>复制</span></button>
    </div>`;
  }

  function sortTabs() {
    return `<div class="dt-sort" role="group" aria-label="锐评排序" data-sort-group>
      <button type="button" class="is-active" data-action="sort" data-sort="latest" aria-pressed="true">最新</button>
      <button type="button" data-action="sort" data-sort="high" aria-pressed="false">高分</button>
      <button type="button" data-action="sort" data-sort="low" aria-pressed="false">低分</button>
    </div>`;
  }

  function distRows(extraClass) {
    const total = Math.max(1, Object.values(RATING.distribution).reduce((a, b) => a + b, 0));
    return `<div class="dt-dist-rows ${extraClass || ''}">${Array.from({ length: 10 }, (_, i) => {
      const score = 10 - i;
      const count = RATING.distribution[score] || 0;
      const pct = Math.round((count / total) * 100);
      return `<div class="dt-dist-row"><span class="dt-dist-label">${score}</span><span class="dt-dist-track"><span class="dt-dist-fill" style="width:${pct}%"></span></span><span class="dt-dist-count">${count}</span></div>`;
    }).join('')}</div>`;
  }

  function sideList(type) {
    const data = SIDEBAR[type];
    const top = data.top;
    const tip = data.tips;
    const items = top.items.map((item, index) => {
      if (type === 'post') {
        return `<button type="button" class="dt-side-item" data-action="toast" data-toast="打开帖子（原型演示）">
          <span class="dt-side-rank${index < 3 ? ' is-top' : ''}">${index + 1}</span>
          <span class="dt-side-main"><span class="dt-side-title">${esc(item.title)}</span><span class="dt-side-meta">${esc(item.meta)}</span></span>
        </button>`;
      }
      if (type === 'rating') {
        return `<button type="button" class="dt-side-item" data-action="toast" data-toast="打开评分对象（原型演示）">
          <span class="dt-side-rank${item.rank <= 3 ? ' is-top' : ''}">${item.rank}</span>
          <span class="dt-side-main"><span class="dt-side-title">${esc(item.title)}</span><span class="dt-side-meta">${esc(item.meta)}</span></span>
          <span class="dt-side-score">${item.score.toFixed(1)}</span>
        </button>`;
      }
      return `<button type="button" class="dt-side-item" data-action="toast" data-toast="打开条目（原型演示）">
        <span class="dt-side-thumb">${item.img ? `<img src="${IMG}${item.img}" alt="" loading="lazy">` : icon('package')}</span>
        <span class="dt-side-main"><span class="dt-side-title">${esc(item.title)}</span><span class="dt-side-meta">${esc(item.meta)}</span></span>
      </button>`;
    }).join('');

    return `<section class="dt-widget">
      <h2 class="dt-widget-title">${icon(top.icon)}${esc(top.title)}</h2>
      <div class="dt-side-list">${items}</div>
    </section>
    <section class="dt-widget">
      <h2 class="dt-widget-title">${icon(tip.icon)}${esc(tip.title)}</h2>
      <ul class="dt-widget-tips">${tip.items.map((text) => `<li>${esc(text)}</li>`).join('')}</ul>
      <button type="button" class="dt-widget-link" data-action="toast" data-toast="${esc(tip.link)}（原型演示）">${esc(tip.link)}${icon('arrow-right')}</button>
    </section>`;
  }

  function layout(type, mainHtml, noAside) {
    return `<div class="dt-page dt-page-${type}">
      <div class="dt-layout${noAside ? ' is-full' : ''}">
        <div class="dt-main">${mainHtml}</div>
        ${noAside ? '' : `<aside class="dt-aside">${sideList(type)}</aside>`}
      </div>
    </div>`;
  }

  /* ---------- 帖子详情 ---------- */

  function postCommentsA() {
    return `<div class="dp-a-comments-list">${POST.comments.map((comment) => `
      <article class="dp-a-comment">
        ${avatar('md')}
        <div class="dp-a-comment-main">
          <div class="dp-a-comment-head"><strong>${esc(comment.author)}</strong><span>${esc(comment.time)}</span></div>
          <p class="dp-a-comment-text">${esc(comment.text)}</p>
          <div class="dp-a-comment-foot"><button type="button" data-action="toast" data-toast="回复评论（原型演示）">回复</button></div>
          ${comment.replies ? `<div class="dp-a-replies">${comment.replies.map((reply) => `
            <div class="dp-a-reply">
              <div class="dp-a-comment-head"><strong>${esc(reply.author)}</strong><span>${esc(reply.time)}</span></div>
              <p class="dp-a-comment-text">${esc(reply.text)}</p>
            </div>`).join('')}</div>` : ''}
        </div>
      </article>`).join('')}</div>`;
  }

  function postA() {
    const main = `${backbar('post')}
    <article class="dt-surface dp-post-a">
      <header class="dp-a-author">
        ${avatar('lg')}
        <div class="dp-a-author-info"><strong>${POST.author}</strong><span>${POST.time}</span></div>
        ${moreButton('帖子更多操作')}
      </header>
      <h1 class="dp-a-title">${esc(POST.title)}</h1>
      <div class="dp-a-prose">${POST.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
      <div class="dp-a-media">
        <div class="dp-a-hero"><img src="${IMG}${POST.images[0]}" alt="图书馆四楼"></div>
        <div class="dp-a-grid">
          <img src="${IMG}${POST.images[1]}" alt="自习资料">
          <img src="${IMG}${POST.images[2]}" alt="笔记">
        </div>
      </div>
      <footer class="dp-a-actions">
        ${likeButton(POST.likes)}
        <span class="dp-a-stat">${icon('message-circle')}<strong>${POST.commentTotal}</strong></span>
        <span class="dp-a-stat">${icon('image')}3 图</span>
      </footer>
    </article>
    <section class="dt-surface dp-a-comments">
      <div class="dp-a-comments-head"><h2>评论</h2><span>${POST.commentTotal}</span></div>
      <form class="dp-a-composer" onsubmit="return false">
        ${avatar('md')}
        <textarea rows="2" placeholder="写下你的评论" aria-label="写评论"></textarea>
        <button type="button" class="dt-btn brand" data-action="toast" data-toast="评论已发布（原型演示）">${icon('send')}<span>发送</span></button>
      </form>
      ${postCommentsA()}
    </section>`;
    return layout('post', main, false);
  }

  function postCommentsB() {
    return `<div class="dp-b-thread">${POST.comments.map((comment) => `
      <article class="dp-b-comment">
        ${avatar('sm')}
        <div class="dp-b-comment-main">
          <div class="dp-b-comment-head"><strong>${esc(comment.author)}</strong><span>${esc(comment.time)}</span><button type="button" data-action="toast" data-toast="回复评论（原型演示）">回复</button></div>
          <p>${esc(comment.text)}</p>
          ${comment.replies ? `<div class="dp-b-replies">${comment.replies.map((reply) => `
            <div class="dp-b-reply"><strong>${esc(reply.author)}</strong><span>${esc(reply.time)}</span><p>${esc(reply.text)}</p></div>`).join('')}</div>` : ''}
        </div>
      </article>`).join('')}</div>`;
  }

  function postB() {
    const main = `${backbar('post')}
    <article class="dt-surface dp-post-b">
      <header class="dp-b-head">
        ${avatar('md')}
        <div class="dp-b-author"><strong>${POST.author}</strong><span>${POST.time}</span></div>
        <span class="dt-chip t-post">${icon('message-circle')}发帖墙</span>
        ${moreButton('帖子更多操作')}
      </header>
      <div class="dp-b-body">
        <h1 class="dp-b-title">${esc(POST.title)}</h1>
        <div class="dp-b-prose">${POST.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
        <div class="dp-b-media">${POST.images.map((name, i) => `<div class="dp-b-media-cell"><img src="${IMG}${name}" alt="图片 ${i + 1}" loading="lazy"></div>`).join('')}</div>
        <div class="dp-b-actions">
          ${likeButton(POST.likes)}
          <button type="button" class="dt-like-btn" data-action="toast" data-toast="聚焦评论框（原型演示）">${icon('message-circle')}<span>${POST.commentTotal}</span></button>
          <span class="dp-b-actions-meta">3 张图片</span>
        </div>
      </div>
      <section class="dp-b-comments">
        <div class="dp-b-comments-title"><h2>全部评论</h2><span>${POST.commentTotal}</span></div>
        <form class="dp-b-composer" onsubmit="return false">
          ${avatar('sm')}
          <input type="text" placeholder="回复楼主…" aria-label="写评论">
          <button type="button" class="dt-btn brand sm" data-action="toast" data-toast="评论已发布（原型演示）">发布</button>
        </form>
        ${postCommentsB()}
      </section>
    </article>`;
    return layout('post', main, false);
  }

  function postC() {
    const main = `${backbar('post')}
    <article class="dt-surface dp-post-c">
      <div class="dp-c-media">
        ${gallery(POST.images, 'is-dark')}
      </div>
      <div class="dp-c-panel">
        <header class="dp-c-author">
          ${avatar('md')}
          <div class="dp-c-author-info"><strong>${POST.author}</strong><span>${POST.time}</span></div>
          ${moreButton('帖子更多操作')}
        </header>
        <h1 class="dp-c-title">${esc(POST.title)}</h1>
        <div class="dp-c-prose">${POST.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
        <div class="dp-c-actions">
          ${likeButton(POST.likes)}
          <button type="button" class="dt-like-btn" data-action="toast" data-toast="聚焦评论框（原型演示）">${icon('message-circle')}<span>${POST.commentTotal}</span></button>
        </div>
        <div class="dp-c-divider"></div>
        <section class="dp-c-comments">
          <div class="dp-c-comments-head"><h2>评论</h2><span>${POST.commentTotal}</span></div>
          ${POST.comments.map((comment) => `
            <article class="dp-c-comment">
              ${avatar('xs')}
              <div class="dp-c-comment-main">
                <div><strong>${esc(comment.author)}</strong><span>${esc(comment.time)}</span></div>
                <p>${esc(comment.text)}</p>
                ${comment.replies ? comment.replies.map((reply) => `<div class="dp-c-reply"><strong>${esc(reply.author)}</strong>：${esc(reply.text)}</div>`).join('') : ''}
              </div>
            </article>`).join('')}
        </section>
        <form class="dp-c-composer" onsubmit="return false">
          ${avatar('xs')}
          <input type="text" placeholder="说点什么…" aria-label="写评论">
          <button type="button" class="dt-icon-btn is-brand" aria-label="发布评论" data-action="toast" data-toast="评论已发布（原型演示）">${icon('send')}</button>
        </form>
      </div>
    </article>`;
    return layout('post', main, true);
  }

  function postD() {
    const main = `${backbar('post')}
    <div class="dp-d-shell">
      <aside class="dp-d-rail" aria-label="互动操作">
        ${likeButton(POST.likes)}
        <button type="button" class="dp-d-rail-btn" data-action="toast" data-toast="聚焦评论（原型演示）">${icon('message-circle')}<span>${POST.commentTotal}</span></button>
      </aside>
      <div class="dp-d-main">
        <article class="dt-surface dp-post-d">
          <header class="dp-d-head">
            ${avatar('lg')}
            <div class="dp-d-author"><strong>${POST.author}</strong><span>${POST.time}</span></div>
            ${moreButton('帖子更多操作')}
          </header>
          <h1 class="dp-d-title">${esc(POST.title)}</h1>
          <div class="dp-d-prose">${POST.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
          <div class="dp-d-media">${POST.images.map((name, i) => `<div class="dp-d-media-cell"><img src="${IMG}${name}" alt="图片 ${i + 1}" loading="lazy"></div>`).join('')}</div>
        </article>
        <section class="dp-d-comments">
          <div class="dp-d-comments-head"><h2>评论</h2><span>${POST.commentTotal}</span></div>
          <form class="dp-d-composer" onsubmit="return false">
            ${avatar('sm')}
            <input type="text" placeholder="写下你的评论…" aria-label="写评论">
            <button type="button" class="dt-icon-btn is-brand" aria-label="发布评论" data-action="toast" data-toast="评论已发布（原型演示）">${icon('send')}</button>
          </form>
          ${POST.comments.map((comment) => `
            <article class="dp-d-comment">
              ${avatar('sm')}
              <div class="dp-d-bubble">
                <div class="dp-d-bubble-head"><strong>${esc(comment.author)}</strong><span>${esc(comment.time)}</span></div>
                <p>${esc(comment.text)}</p>
                ${comment.replies ? comment.replies.map((reply) => `<div class="dp-d-reply"><strong>${esc(reply.author)}</strong><span>${esc(reply.time)}</span><p>${esc(reply.text)}</p></div>`).join('') : ''}
                <div class="dp-d-bubble-foot"><button type="button" data-action="toast" data-toast="回复评论（原型演示）">回复</button></div>
              </div>
            </article>`).join('')}
        </section>
      </div>
    </div>`;
    return layout('post', main, true);
  }

  /* ---------- 商品详情 ---------- */

  function productRisk(cls) {
    return riskNote('平台不参与交易、不提供担保或赔付，建议双方当面交易。', cls);
  }

  function productA() {
    const main = `${backbar('product')}
    <article class="dt-surface dp-prod-a">
      <div class="dp-pa-gallery">${gallery(PRODUCT.images)}</div>
      <div class="dp-pa-info">
        <header class="dp-pa-author">
          ${avatar('md')}
          <div class="dp-pa-author-info"><strong>${PRODUCT.author}</strong><span>${PRODUCT.time}</span></div>
          ${moreButton('商品更多操作')}
        </header>
        <div class="dp-pa-title-row">${chip(PRODUCT.typeLabel, 't-product')}<h1>${esc(PRODUCT.title)}</h1></div>
        <div class="dp-pa-price-row"><span class="dp-pa-price"><small>¥</small>${PRODUCT.price}</span>${PRODUCT.negotiable ? '<span class="dp-negotiable">可议</span>' : ''}</div>
        <div class="dp-pa-desc">${PRODUCT.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
        ${productRisk('is-inline')}
        ${contactCard(PRODUCT.contact, '卖家联系方式')}
      </div>
    </article>`;
    return layout('product', main, false);
  }

  function productB() {
    const main = `${backbar('product')}
    <article class="dt-surface dp-prod-b">
      <div class="dp-pb-info">
        <div class="dp-pb-top">${chip(PRODUCT.typeLabel, 't-product')}${moreButton('商品更多操作')}</div>
        <div class="dp-pb-price">${icon('tag')}<span><small>¥</small>${PRODUCT.price}</span>${PRODUCT.negotiable ? '<em>可议</em>' : ''}</div>
        <h1>${esc(PRODUCT.title)}</h1>
        <header class="dp-pb-author">${avatar('sm')}<strong>${PRODUCT.author}</strong><span>${PRODUCT.time}</span></header>
        <div class="dp-pb-desc">${PRODUCT.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
        ${productRisk('is-inline')}
        ${contactCard(PRODUCT.contact, '卖家联系方式')}
      </div>
      <div class="dp-pb-gallery">${gallery(PRODUCT.images)}</div>
    </article>`;
    return layout('product', main, false);
  }

  function productC() {
    const main = `${backbar('product')}
    <article class="dt-surface dp-prod-c">
      <div class="dp-pc-gallery">${gallery(PRODUCT.images)}</div>
      <div class="dp-pc-body">
        <div class="dp-pc-main">
          <div class="dp-pc-tagrow">${chip(PRODUCT.typeLabel, 't-product')}<span class="dp-pc-meta">${PRODUCT.author} · ${PRODUCT.time}</span></div>
          <h1>${esc(PRODUCT.title)}</h1>
          <div class="dp-pc-desc">${PRODUCT.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
          ${productRisk('is-inline')}
        </div>
        <aside class="dp-pc-buy">
          <span class="dp-pc-buy-label">售价</span>
          <div class="dp-pc-price"><small>¥</small>${PRODUCT.price}${PRODUCT.negotiable ? '<em>可议</em>' : ''}</div>
          <div class="dp-pc-seller">${avatar('sm')}<div><strong>${PRODUCT.author}</strong><span>${PRODUCT.time}发布</span></div></div>
          ${contactCard(PRODUCT.contact, '卖家联系方式', 'is-compact')}
        </aside>
      </div>
    </article>`;
    return layout('product', main, false);
  }

  function productD() {
    const main = `${backbar('product')}
    <div class="dp-prod-d">
      <div class="dt-surface dp-pd-gallery">${gallery(PRODUCT.images)}</div>
      <div class="dp-pd-cards">
        <article class="dt-surface dp-pd-card dp-pd-head">
          <div class="dp-pd-toprow">${chip(PRODUCT.typeLabel, 't-product')}${moreButton('商品更多操作')}</div>
          <h1>${esc(PRODUCT.title)}</h1>
          <div class="dp-pd-price-row"><span class="dp-pd-price"><small>¥</small>${PRODUCT.price}</span>${PRODUCT.negotiable ? '<span class="dp-negotiable">可议</span>' : ''}</div>
        </article>
        <article class="dt-surface dp-pd-card dp-pd-desc">
          <h2>${icon('book-open')}物品描述</h2>
          ${PRODUCT.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}
        </article>
        <article class="dt-surface dp-pd-card dp-pd-seller">
          <h2>${icon('user-round')}卖家信息</h2>
          <header class="dp-pd-author">${avatar('md')}<div><strong>${PRODUCT.author}</strong><span>${PRODUCT.time}发布</span></div></header>
          ${contactCard(PRODUCT.contact, '卖家联系方式')}
          ${productRisk('is-inline')}
        </article>
      </div>
    </div>`;
    return layout('product', main, false);
  }

  /* ---------- 失物招领详情 ---------- */

  function lostRisk(cls) {
    return riskNote('请勿公开完整证件号、学号、银行卡号或手机号；证件类物品建议送交指定地点。', cls);
  }

  function lostA() {
    const main = `${backbar('lost')}
    <article class="dt-surface dp-lost-a">
      <header class="dp-la-head">
        ${avatar('sm')}
        <div class="dp-la-author"><strong>${LOST.author}</strong><span>${LOST.time}</span></div>
        ${moreButton('失物信息更多操作')}
      </header>
      <div class="dp-la-title">
        ${chip(LOST.typeLabel, 't-found')}
        <h1>${esc(LOST.item)}</h1>
      </div>
      <div class="dp-la-tiles">
        <div class="dp-la-tile"><span class="dp-la-tile-icon">${icon('clock')}</span><div><small>时间</small><strong>${LOST.eventTime}</strong></div></div>
        <div class="dp-la-tile"><span class="dp-la-tile-icon">${icon('map-pin')}</span><div><small>地点</small><strong>${LOST.location}</strong></div></div>
      </div>
      <div class="dp-la-image"><img src="${IMG}${LOST.image}" alt="${esc(LOST.item)}"></div>
      <div class="dp-la-detail">
        <div class="dp-la-callout">${icon('inbox')}<div><strong>处置方式：${LOST.handling}</strong><p>存放地点：${LOST.storage}</p></div></div>
        <p class="dp-la-desc">${esc(LOST.description)}</p>
      </div>
      ${contactCard(LOST.contact, '发布者联系方式')}
      ${lostRisk('is-inline')}
    </article>`;
    return layout('lost', main, false);
  }

  function lostB() {
    const main = `${backbar('lost')}
    <article class="dt-surface dp-lost-b">
      <header class="dp-lb-head">
        ${avatar('md')}
        <div class="dp-lb-author"><strong>${LOST.author}</strong><span>${LOST.time}</span></div>
        ${chip(LOST.typeLabel, 't-found')}
        ${moreButton('失物信息更多操作')}
      </header>
      <h1 class="dp-lb-title">${esc(LOST.item)}</h1>
      <div class="dp-lb-grid">
        <div class="dp-lb-fields">
          <h2>物品信息</h2>
          <dl>
            <div><dt>时间</dt><dd>${LOST.eventFull}</dd></div>
            <div><dt>地点</dt><dd>${LOST.location}</dd></div>
            <div><dt>处置方式</dt><dd>${LOST.handling}</dd></div>
            <div><dt>存放地点</dt><dd>${LOST.storage}</dd></div>
          </dl>
          <p class="dp-lb-desc">${esc(LOST.description)}</p>
        </div>
        <figure class="dp-lb-photo">
          <img src="${IMG}${LOST.image}" alt="${esc(LOST.item)}">
          <figcaption>${icon('image')}现场照片</figcaption>
        </figure>
      </div>
      ${contactCard(LOST.contact, '发布者联系方式')}
      ${lostRisk('is-inline')}
    </article>`;
    return layout('lost', main, false);
  }

  function lostC() {
    const main = `${backbar('lost')}
    <article class="dt-surface dp-lost-c">
      <header class="dp-lc-head">
        ${avatar('md')}
        <div class="dp-lc-author"><strong>${LOST.author}</strong><span>${LOST.time}</span></div>
        ${chip(LOST.typeLabel, 't-found')}
        ${moreButton('失物信息更多操作')}
      </header>
      <h1 class="dp-lc-title">${esc(LOST.item)}</h1>
      <div class="dp-lc-grid">
        <div class="dp-lc-media">
          <img src="${IMG}${LOST.image}" alt="${esc(LOST.item)}">
          <span class="dp-lc-media-tag">${icon('map-pin')}${esc(LOST.location)}</span>
        </div>
        <div class="dp-lc-trail">
          <h2>${icon('layers')}线索与处置</h2>
          <ol class="dp-lc-steps">
            <li><span class="dp-lc-node">${icon('map-pin')}</span><div><small>捡到地点</small><strong>${esc(LOST.location)}</strong><span>${LOST.eventTime}</span></div></li>
            <li><span class="dp-lc-node">${icon('inbox')}</span><div><small>处置方式</small><strong>${esc(LOST.handling)}</strong></div></li>
            <li><span class="dp-lc-node">${icon('archive')}</span><div><small>存放地点</small><strong>${esc(LOST.storage)}</strong></div></li>
            <li><span class="dp-lc-node">${icon('user-round')}</span><div><small>发布者</small><strong>${esc(LOST.author)}</strong><span>${LOST.time}发布</span></div></li>
          </ol>
        </div>
      </div>
      <p class="dp-lc-desc">${esc(LOST.description)}</p>
      ${contactCard(LOST.contact, '发布者联系方式')}
      ${lostRisk('is-inline')}
    </article>`;
    return layout('lost', main, false);
  }

  function lostD() {
    const main = `${backbar('lost')}
    <article class="dt-surface dp-lost-d">
      <header class="dp-ld-head">
        ${avatar('md')}
        <div class="dp-ld-author"><strong>${LOST.author}</strong><span>${LOST.time}</span></div>
        ${moreButton('失物信息更多操作')}
      </header>
      <div class="dp-ld-title">${chip(LOST.typeLabel, 't-found')}<h1>${esc(LOST.item)}</h1></div>
      <div class="dp-ld-stats">
        <div><small>${icon('clock')}时间</small><strong>${LOST.eventTime}</strong></div>
        <div><small>${icon('map-pin')}地点</small><strong>${LOST.location}</strong></div>
        <div><small>${icon('inbox')}处置方式</small><strong>${LOST.handling}</strong></div>
        <div><small>${icon('archive')}存放地点</small><strong>${LOST.storage}</strong></div>
      </div>
      <div class="dp-ld-image"><img src="${IMG}${LOST.image}" alt="${esc(LOST.item)}"></div>
      <p class="dp-ld-desc">${esc(LOST.description)}</p>
      <div class="dp-ld-foot">
        ${contactCard(LOST.contact, '发布者联系方式')}
        ${lostRisk('is-plain')}
      </div>
    </article>`;
    return layout('lost', main, false);
  }

  /* ---------- 评分对象详情 ---------- */

  function reviewA() {
    return `<div class="dp-ra-reviews-list" data-review-list>${RATING.reviews.map((r, i) => `
      <article class="dp-ra-review" data-review-item data-score="${r.score}" data-order="${i}">
        ${avatar('md')}
        <div class="dp-ra-review-main">
          <div class="dp-ra-review-head">
            <strong>${esc(r.user)}</strong>
            <span class="dp-score-pill ${scoreClass(r.score)}">${r.score} 分</span>
            <span class="dp-review-time">${esc(r.time)}</span>
          </div>
          <p>${esc(r.text)}</p>
          <button type="button" class="dp-review-more" data-action="toast" data-toast="举报锐评（原型演示）">${icon('flag')}举报</button>
        </div>
      </article>`).join('')}</div>
      <div class="dp-loadmore"><button type="button" class="dt-btn outline" data-action="toast" data-toast="加载更多锐评（原型演示）">加载更多</button></div>`;
  }

  function reviewsHeader(title, sub) {
    return `<div class="dt-reviews-head"><div class="dt-reviews-title"><h2>${esc(title)}</h2><span>${esc(sub)}</span></div>${sortTabs()}</div>`;
  }

  function ratingA() {
    const main = `${backbar('rating')}
    <article class="dt-surface dp-rating-a">
      <header class="dp-ra-head">
        <div>
          <div class="dp-ra-tags">${chip(RATING.category, 't-rating')}</div>
          <h1>${esc(RATING.name)}</h1>
          <p class="dp-ra-desc">${esc(RATING.description)}</p>
        </div>
        ${moreButton('评分对象更多操作')}
      </header>
      <div class="dp-ra-hero">
        <div class="dp-ra-score">
          <div class="dp-ra-big">${RATING.score.toFixed(1)}<small>/10</small></div>
          <p>综合评分 · ${RATING.count} 人评分</p>
          ${ticksHtml(RATING.score)}
        </div>
        <div class="dp-ra-dist">
          <h2>评分分布</h2>
          ${distRows()}
        </div>
      </div>
      <div class="dp-ra-my">
        <div class="dp-ra-my-main">
          <span class="dp-score-pill ${scoreClass(RATING.my.score)}">我的评分 ${RATING.my.score} 分</span>
          <p>${esc(RATING.my.review)}</p>
        </div>
        <div class="dp-ra-my-actions">
          <button type="button" class="dt-btn outline sm" data-action="rate">修改</button>
          <button type="button" class="dt-btn ghost sm is-danger" data-action="cancel-rate">取消评分</button>
        </div>
      </div>
    </article>
    <section class="dt-surface dp-reviews-section dp-ra-reviews" data-reviews>
      ${reviewsHeader('锐评', `${RATING.reviews.length} 条`)}
      ${reviewA()}
    </section>`;
    return layout('rating', main, false);
  }

  function reviewB() {
    return `<div class="dp-rb-quotes" data-review-list>${RATING.reviews.map((r, i) => `
      <article class="dp-rb-quote" data-review-item data-score="${r.score}" data-order="${i}">
        <span class="dp-rb-mark" aria-hidden="true">“</span>
        <p class="dp-rb-text">${esc(r.text)}</p>
        <footer class="dp-rb-quote-foot">
          ${avatar('sm')}
          <div class="dp-rb-quote-author"><strong>${esc(r.user)}</strong><span>${esc(r.time)}</span></div>
          <span class="dp-score-pill ${scoreClass(r.score)}">${r.score}</span>
          <button type="button" class="dp-review-more" aria-label="举报锐评" data-action="toast" data-toast="举报锐评（原型演示）">${icon('ellipsis')}</button>
        </footer>
      </article>`).join('')}</div>
      <div class="dp-loadmore"><button type="button" class="dt-btn outline" data-action="toast" data-toast="加载更多锐评（原型演示）">加载更多</button></div>`;
  }

  function ratingB() {
    const maxCount = Math.max(...Object.values(RATING.distribution), 1);
    const columns = Array.from({ length: 10 }, (_, i) => {
      const score = i + 1;
      const count = RATING.distribution[score] || 0;
      const height = count ? Math.max(4, Math.round((count / maxCount) * 44)) : 3;
      return `<div class="dp-rb-col${count === 0 ? ' is-empty' : ''}" title="${score} 分 · ${count} 人"><span class="dp-rb-col-count">${count || ''}</span><span class="dp-rb-col-bar" style="height:${height}px"></span><span class="dp-rb-col-label">${score}</span></div>`;
    }).join('');
    const main = `${backbar('rating')}
    <article class="dt-surface dp-rating-b">
      <header class="dp-rb-head">
        <div class="dp-rb-title">
          ${chip(RATING.category, 't-rating')}
          <h1>${esc(RATING.name)}</h1>
          <p>${esc(RATING.description)}</p>
        </div>
        ${moreButton('评分对象更多操作')}
      </header>
      <div class="dp-rb-band">
        <div class="dp-rb-score">
          <div class="dp-rb-big">${RATING.score.toFixed(1)}<small>/10</small></div>
          <span>${RATING.count} 人评分</span>
          ${ticksHtml(RATING.score)}
        </div>
        <div class="dp-rb-chart">
          <div class="dp-rb-chart-head"><h2>分数分布</h2><span>1–10 分</span></div>
          <div class="dp-rb-cols">${columns}</div>
        </div>
      </div>
      <div class="dp-rb-my">
        <div><span class="dp-score-pill ${scoreClass(RATING.my.score)}">我的评分 ${RATING.my.score} 分</span><p>${esc(RATING.my.review)}</p></div>
        <div class="dp-ra-my-actions">
          <button type="button" class="dt-btn outline sm" data-action="rate">修改</button>
          <button type="button" class="dt-btn ghost sm is-danger" data-action="cancel-rate">取消评分</button>
        </div>
      </div>
    </article>
    <section class="dp-rb-reviews" data-reviews>
      ${reviewsHeader('大家怎么说', `${RATING.reviews.length} 条锐评`)}
      ${reviewB()}
    </section>`;
    return layout('rating', main, false);
  }

  function reviewC() {
    return `<div class="dp-rc-list" data-review-list>${RATING.reviews.map((r, i) => `
      <article class="dp-rc-review" data-review-item data-score="${r.score}" data-order="${i}">
        ${avatar('md')}
        <div class="dp-rc-review-main">
          <div class="dp-rc-review-head">
            <strong>${esc(r.user)}</strong>
            <span class="dp-rc-review-time">${esc(r.time)}</span>
            <span class="dp-score-pill ${scoreClass(r.score)}">${r.score} 分</span>
          </div>
          <p>${esc(r.text)}</p>
          <button type="button" class="dp-review-more" data-action="toast" data-toast="举报锐评（原型演示）">${icon('flag')}举报</button>
        </div>
      </article>`).join('')}</div>
      <div class="dp-loadmore"><button type="button" class="dt-btn outline" data-action="toast" data-toast="加载更多锐评（原型演示）">加载更多</button></div>`;
  }

  function ratingC() {
    const main = `${backbar('rating')}
    <div class="dp-rc-grid">
      <aside class="dt-surface dp-rc-summary">
        <div class="dp-rc-title">
          ${chip(RATING.category, 't-rating')}
          ${moreButton('评分对象更多操作')}
        </div>
        <h1>${esc(RATING.name)}</h1>
        <p class="dp-rc-desc">${esc(RATING.description)}</p>
        <div class="dp-rc-score-row">
          <div class="dp-rc-big">${RATING.score.toFixed(1)}<small>/10</small></div>
          <div><strong>综合评分</strong><span>${RATING.count} 人评分</span></div>
        </div>
        ${ticksHtml(RATING.score)}
        <div class="dp-rc-dist">
          <h2>评分分布</h2>
          ${distRows()}
        </div>
        <div class="dp-rc-my">
          <div class="dp-rc-my-head"><span class="dp-score-pill ${scoreClass(RATING.my.score)}">我的评分 ${RATING.my.score} 分</span></div>
          <p>${esc(RATING.my.review)}</p>
          <div class="dp-ra-my-actions">
            <button type="button" class="dt-btn outline sm" data-action="rate">修改</button>
            <button type="button" class="dt-btn ghost sm is-danger" data-action="cancel-rate">取消评分</button>
          </div>
        </div>
      </aside>
      <section class="dt-surface dp-rc-feed" data-reviews>
        ${reviewsHeader('锐评', `${RATING.reviews.length} 条`)}
        ${reviewC()}
      </section>
    </div>`;
    return layout('rating', main, false);
  }

  function ratingD() {
    const totals = Object.values(RATING.distribution).reduce((a, b) => a + b, 0) || 1;
    const miniRows = Array.from({ length: 10 }, (_, i) => {
      const score = 10 - i;
      const count = RATING.distribution[score] || 0;
      const pct = Math.round((count / totals) * 100);
      return `<div class="dp-rd-mini"><span class="dp-rd-mini-label">${score}</span><span class="dp-rd-mini-track"><span style="width:${pct}%"></span></span><span class="dp-rd-mini-count">${count}</span></div>`;
    }).join('');
    const main = `${backbar('rating')}
    <article class="dt-surface dp-rating-d">
      <header class="dp-rd-head">
        <div>
          <div class="dp-rd-tags">${chip(RATING.category, 't-rating')}</div>
          <h1>${esc(RATING.name)}</h1>
          <p>${esc(RATING.description)}</p>
        </div>
        ${moreButton('评分对象更多操作')}
      </header>
      <div class="dp-rd-overview">
        <div class="dp-rd-score">
          <div class="dp-rd-big">${RATING.score.toFixed(1)}<small>/10</small></div>
          <span>${RATING.count} 人评分</span>
          ${ticksHtml(RATING.score)}
        </div>
        <div class="dp-rd-minis">
          <h2>评分分布</h2>
          <div class="dp-rd-mini-grid">${miniRows}</div>
        </div>
        <div class="dp-rd-my">
          <div class="dp-rd-my-head"><span class="dp-score-pill ${scoreClass(RATING.my.score)}">我的评分 ${RATING.my.score} 分</span></div>
          <p>${esc(RATING.my.review)}</p>
          <div class="dp-ra-my-actions">
            <button type="button" class="dt-btn outline sm" data-action="rate">修改</button>
            <button type="button" class="dt-btn ghost sm is-danger" data-action="cancel-rate">取消评分</button>
          </div>
        </div>
      </div>
    </article>
    <section class="dp-rd-reviews" data-reviews>
      ${reviewsHeader('锐评', `${RATING.reviews.length} 条`)}
      <div class="dp-rd-grid" data-review-list>
        ${RATING.reviews.map((r, i) => `
          <article class="dt-surface dp-rd-card" data-review-item data-score="${r.score}" data-order="${i}">
            <header class="dp-rd-card-head">
              ${avatar('sm')}
              <div><strong>${esc(r.user)}</strong><span>${esc(r.time)}</span></div>
              <span class="dp-score-pill ${scoreClass(r.score)}">${r.score} 分</span>
            </header>
            <p>${esc(r.text)}</p>
            <footer><button type="button" class="dp-review-more" data-action="toast" data-toast="举报锐评（原型演示）">${icon('flag')}举报</button></footer>
          </article>`).join('')}
      </div>
      <div class="dp-loadmore"><button type="button" class="dt-btn outline" data-action="toast" data-toast="加载更多锐评（原型演示）">加载更多</button></div>
    </section>`;
    return layout('rating', main, false);
  }


  /* ============================================================
     第二轮方案（E–H）：更贴近成熟产品的内容打开页
     ============================================================ */

  /* ---------- 帖子 E 小红书笔记 ---------- */

  function postE() {
    const main = `${backbar('post')}
    <article class="dt-surface dp-post-e">
      <div class="dp-e-media">${gallery(POST.images)}</div>
      <div class="dp-e-panel">
        <header class="dp-e-author">
          ${avatar('md')}
          <div class="dp-e-author-info"><strong>${POST.author}</strong><span>${POST.time}</span></div>
          ${moreButton('帖子更多操作')}
        </header>
        <h1 class="dp-e-title">${esc(POST.title)}</h1>
        <div class="dp-e-prose">${POST.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
        <div class="dp-e-actions">
          ${likeButton(POST.likes)}
          <button type="button" class="dt-like-btn" data-action="toast" data-toast="聚焦评论框（原型演示）">${icon('message-circle')}<span>${POST.commentTotal}</span></button>
        </div>
        <section class="dp-e-comments">
          <div class="dp-e-comments-head"><h2>共 ${POST.commentTotal} 条评论</h2></div>
          ${POST.comments.map((comment) => `
            <article class="dp-e-comment">
              ${avatar('xs')}
              <div class="dp-e-comment-main">
                <div class="dp-e-comment-head"><strong>${esc(comment.author)}</strong><span>${esc(comment.time)}</span></div>
                <p>${esc(comment.text)}</p>
                ${comment.replies ? comment.replies.map((reply) => `<div class="dp-e-reply"><strong>${esc(reply.author)}</strong>：${esc(reply.text)}</div>`).join('') : ''}
              </div>
            </article>`).join('')}
        </section>
        <form class="dp-e-composer" onsubmit="return false">
          ${avatar('xs')}
          <input type="text" placeholder="说点什么…" aria-label="写评论">
          <button type="button" class="dt-icon-btn is-brand" aria-label="发布评论" data-action="toast" data-toast="评论已发布（原型演示）">${icon('send')}</button>
        </form>
      </div>
    </article>`;
    return layout('post', main, true);
  }

  /* ---------- 帖子 F 知乎专栏 ---------- */

  function postF() {
    const main = `${backbar('post')}
    <article class="dt-surface dp-post-f">
      <div class="dp-f-cover"><img src="${IMG}${POST.images[0]}" alt="图书馆四楼"></div>
      <div class="dp-f-body">
        <div class="dp-f-tags"><span class="dt-chip t-post">${icon('message-circle')}发帖墙</span><span class="dp-f-count">${POST.images.length} 图</span></div>
        <h1 class="dp-f-title">${esc(POST.title)}</h1>
        <div class="dp-f-meta">
          ${avatar('sm')}
          <div class="dp-f-meta-info"><strong>${POST.author}</strong><span>${POST.time}</span></div>
          ${moreButton('帖子更多操作')}
        </div>
        <div class="dp-f-prose">${POST.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
        <div class="dp-f-photos">
          <img src="${IMG}${POST.images[1]}" alt="自习资料">
          <img src="${IMG}${POST.images[2]}" alt="笔记">
        </div>
        <footer class="dp-f-actions">
          ${likeButton(POST.likes)}
          <span class="dp-a-stat">${icon('message-circle')}<strong>${POST.commentTotal}</strong></span>
          <span class="dp-a-stat">${icon('image')}3 图</span>
        </footer>
      </div>
    </article>
    <section class="dt-surface dp-f-comments">
      <div class="dp-a-comments-head"><h2>评论</h2><span>${POST.commentTotal}</span></div>
      <form class="dp-f-composer" onsubmit="return false">
        ${avatar('sm')}
        <input type="text" placeholder="写下你的评论…" aria-label="写评论">
        <button type="button" class="dt-btn brand sm" data-action="toast" data-toast="评论已发布（原型演示）">${icon('send')}<span>发布</span></button>
      </form>
      <div class="dp-f-comments-list">
        ${POST.comments.map((comment) => `
          <article class="dp-f-comment">
            ${avatar('sm')}
            <div class="dp-f-comment-main">
              <div class="dp-f-comment-head"><strong>${esc(comment.author)}</strong><span>${esc(comment.time)}</span><button type="button" data-action="toast" data-toast="回复评论（原型演示）">回复</button></div>
              <p>${esc(comment.text)}</p>
              ${comment.replies ? comment.replies.map((reply) => `<div class="dp-f-reply"><strong>${esc(reply.author)}</strong><span>${esc(reply.time)}</span><p>${esc(reply.text)}</p></div>`).join('') : ''}
            </div>
          </article>`).join('')}
      </div>
    </section>`;
    return layout('post', main, false);
  }

  /* ---------- 帖子 G Threads 动态 ---------- */

  function postG() {
    const main = `${backbar('post')}
    <div class="dp-g-shell">
      <article class="dp-post-g">
        <header class="dp-g-head">
          ${avatar('lg')}
          <div class="dp-g-author"><strong>${POST.author}</strong><span>${POST.time}</span></div>
          ${moreButton('帖子更多操作')}
        </header>
        <h1 class="dp-g-title">${esc(POST.title)}</h1>
        <div class="dp-g-prose">${POST.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
        <div class="dp-g-media">
          <div class="dp-g-media-main"><img src="${IMG}${POST.images[0]}" alt="图书馆四楼"></div>
          <div class="dp-g-media-small"><img src="${IMG}${POST.images[1]}" alt="自习资料"></div>
          <div class="dp-g-media-small"><img src="${IMG}${POST.images[2]}" alt="笔记"></div>
        </div>
        <footer class="dp-g-actions">
          ${likeButton(POST.likes)}
          <button type="button" class="dt-like-btn" data-action="toast" data-toast="聚焦回复（原型演示）">${icon('message-circle')}<span>${POST.commentTotal}</span></button>
          <span class="dp-g-actions-meta">${icon('image')}3 图</span>
        </footer>
      </article>
      <section class="dp-g-replies">
        <form class="dp-g-composer" onsubmit="return false">
          ${avatar('sm')}
          <input type="text" placeholder="写下你的回复…" aria-label="写回复">
          <button type="button" class="dt-icon-btn is-brand" aria-label="发布回复" data-action="toast" data-toast="回复已发布（原型演示）">${icon('send')}</button>
        </form>
        <div class="dp-g-replies-head"><h2>回复</h2><span>${POST.commentTotal}</span></div>
        <div class="dp-g-replies-list">
          ${POST.comments.map((comment) => `
            <article class="dp-g-reply-item">
              ${avatar('sm')}
              <div class="dp-g-reply-main">
                <div class="dp-g-reply-head"><strong>${esc(comment.author)}</strong><span>${esc(comment.time)}</span></div>
                <p>${esc(comment.text)}</p>
                <div class="dp-g-reply-foot"><button type="button" data-action="toast" data-toast="回复评论（原型演示）">回复</button><button type="button" data-action="toast" data-toast="举报评论（原型演示）">举报</button></div>
                ${comment.replies ? comment.replies.map((reply) => `<div class="dp-g-nested"><div class="dp-g-reply-head"><strong>${esc(reply.author)}</strong><span>${esc(reply.time)}</span></div><p>${esc(reply.text)}</p></div>`).join('') : ''}
              </div>
            </article>`).join('')}
        </div>
      </section>
    </div>`;
    return layout('post', main, true);
  }

  /* ---------- 帖子 H 杂志封面 ---------- */

  function postH() {
    const main = `${backbar('post')}
    <article class="dt-surface dp-post-h">
      <div class="dp-h-cover">
        <img src="${IMG}${POST.images[0]}" alt="图书馆四楼">
        <div class="dp-h-scrim"></div>
        <div class="dp-h-cover-content">
          <span class="dp-h-chip">${icon('message-circle')}发帖墙</span>
          <h1 class="dp-h-title">${esc(POST.title)}</h1>
          <div class="dp-h-cover-meta">${avatar('xs')}<strong>${POST.author}</strong><span>${POST.time}</span></div>
        </div>
      </div>
      <div class="dp-h-body">
        <div class="dp-h-prose">${POST.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
        <div class="dp-h-photos">
          <img src="${IMG}${POST.images[1]}" alt="自习资料">
          <img src="${IMG}${POST.images[2]}" alt="笔记">
        </div>
        <footer class="dp-h-actions">
          ${likeButton(POST.likes)}
          <span class="dp-a-stat">${icon('message-circle')}<strong>${POST.commentTotal}</strong></span>
          <span class="dp-h-more">${moreButton('帖子更多操作')}</span>
        </footer>
      </div>
    </article>
    <section class="dt-surface dp-h-comments">
      <div class="dp-a-comments-head"><h2>评论</h2><span>${POST.commentTotal}</span></div>
      <form class="dp-h-composer" onsubmit="return false">
        ${avatar('sm')}
        <input type="text" placeholder="写下你的评论…" aria-label="写评论">
        <button type="button" class="dt-btn brand sm" data-action="toast" data-toast="评论已发布（原型演示）">发布</button>
      </form>
      <div class="dp-h-comments-list">
        ${POST.comments.map((comment) => `
          <article class="dp-h-comment">
            ${avatar('sm')}
            <div class="dp-h-comment-main">
              <div class="dp-h-comment-head"><strong>${esc(comment.author)}</strong><span>${esc(comment.time)}</span></div>
              <p>${esc(comment.text)}</p>
              ${comment.replies ? comment.replies.map((reply) => `<div class="dp-h-reply"><strong>${esc(reply.author)}</strong>：${esc(reply.text)}</div>`).join('') : ''}
            </div>
          </article>`).join('')}
      </div>
    </section>`;
    return layout('post', main, false);
  }

  /* ---------- 商品 E Airbnb 画廊 ---------- */

  function productE() {
    const main = `${backbar('product')}
    <article class="dt-surface dp-prod-e">
      <div class="dp-e-mosaic" data-gallery>
        <div class="dp-e-mosaic-main"><img src="${IMG}${PRODUCT.images[0]}" alt="商品图片 1"></div>
        <div class="dp-e-mosaic-side">
          <img src="${IMG}${PRODUCT.images[1]}" alt="商品图片 2">
          <img src="${IMG}${PRODUCT.images[2]}" alt="商品图片 3">
        </div>
        <button type="button" class="dp-e-mosaic-more" data-action="toast" data-toast="查看全部图片（原型演示）">${icon('image')}全部 3 张</button>
      </div>
      <div class="dp-e-head">
        <div class="dp-e-head-main">
          <div class="dp-e-tags">${chip(PRODUCT.typeLabel, 't-product')}<span class="dp-e-time">${PRODUCT.time}发布</span></div>
          <h1>${esc(PRODUCT.title)}</h1>
        </div>
        <div class="dp-e-price"><small>¥</small>${PRODUCT.price}${PRODUCT.negotiable ? '<em>可议</em>' : ''}</div>
      </div>
      <div class="dp-e-body">
        <div class="dp-e-info">
          <div class="dp-e-desc">${PRODUCT.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
          <div class="dp-e-seller">${avatar('md')}<div><strong>${PRODUCT.author}</strong><span>${PRODUCT.time}发布</span></div></div>
          ${productRisk('is-inline')}
        </div>
        <aside class="dp-e-card">
          <span class="dp-e-card-label">直接联系卖家</span>
          ${contactCard(PRODUCT.contact)}
          <p class="dp-e-card-hint">${icon('shield')}建议当面验货，确认无误后再付款</p>
        </aside>
      </div>
    </article>`;
    return layout('product', main, true);
  }

  /* ---------- 商品 F Apple 商店 ---------- */

  function productF() {
    const main = `${backbar('product')}
    <article class="dp-prod-f">
      <div class="dp-f-stage">${gallery(PRODUCT.images)}</div>
      <div class="dp-f-info">
        <div class="dp-f-eyebrow">${chip(PRODUCT.typeLabel, 't-product')}<span>校园二手 · ${PRODUCT.time}发布</span></div>
        <h1>${esc(PRODUCT.title)}</h1>
        <div class="dp-f-price"><span><small>¥</small>${PRODUCT.price}</span>${PRODUCT.negotiable ? '<em>可议</em>' : ''}</div>
        <p class="dp-f-lead">${esc(PRODUCT.paragraphs[0])}</p>
      </div>
      <div class="dp-f-cards">
        <section class="dt-surface dp-f-card">
          <h2>${icon('user-round')}卖家</h2>
          <div class="dp-f-seller">${avatar('md')}<div><strong>${PRODUCT.author}</strong><span>${PRODUCT.time}发布</span></div></div>
          <p class="dp-f-desc">${esc(PRODUCT.paragraphs[1])}</p>
          ${productRisk('is-plain')}
        </section>
        <section class="dt-surface dp-f-card is-contact">
          <h2>${icon('message-circle')}联系方式</h2>
          ${contactCard(PRODUCT.contact)}
          <p class="dp-f-note">${icon('shield')}平台不参与交易，请双方当面验货</p>
        </section>
      </div>
    </article>`;
    return layout('product', main, true);
  }

  /* ---------- 商品 G 小红书好物 ---------- */

  function productG() {
    const main = `${backbar('product')}
    <article class="dt-surface dp-prod-g">
      <div class="dp-g-gallery">
        ${gallery(PRODUCT.images)}
        <span class="dp-g-price-pill"><small>¥</small>${PRODUCT.price}${PRODUCT.negotiable ? '<em>可议</em>' : ''}</span>
      </div>
      <div class="dp-g-content">
        <header class="dp-g-author">
          ${avatar('md')}
          <div class="dp-g-author-info"><strong>${PRODUCT.author}</strong><span>${PRODUCT.time}发布 · ${PRODUCT.typeLabel}</span></div>
          ${moreButton('商品更多操作')}
        </header>
        <h1>${esc(PRODUCT.title)}</h1>
        <div class="dp-g-desc">${PRODUCT.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
        <div class="dp-g-contact">${contactCard(PRODUCT.contact, '直接联系卖家')}</div>
        ${productRisk('is-plain')}
      </div>
    </article>`;
    return layout('product', main, true);
  }

  /* ---------- 商品 H Bento 卡片 ---------- */

  function productH() {
    const main = `${backbar('product')}
    <div class="dp-prod-h">
      <div class="dt-surface dp-h-gallery">${gallery(PRODUCT.images)}</div>
      <section class="dt-surface dp-h-head">
        <div class="dp-h-head-top">${chip(PRODUCT.typeLabel, 't-product')}${moreButton('商品更多操作')}</div>
        <h1>${esc(PRODUCT.title)}</h1>
        <div class="dp-h-price"><small>¥</small>${PRODUCT.price}${PRODUCT.negotiable ? '<em>可议</em>' : ''}</div>
      </section>
      <section class="dt-surface dp-h-contact">
        <h2>${icon('message-circle')}直接联系卖家</h2>
        ${contactCard(PRODUCT.contact)}
        <div class="dp-h-seller">${avatar('sm')}<div><strong>${PRODUCT.author}</strong><span>${PRODUCT.time}发布</span></div></div>
      </section>
      <section class="dt-surface dp-h-desc">
        <h2>${icon('book-open')}物品描述</h2>
        ${PRODUCT.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}
      </section>
      <section class="dt-surface dp-h-risk">${productRisk('is-plain')}</section>
    </div>`;
    return layout('product', main, false);
  }

  /* ---------- 失物 E 小红书寻物 ---------- */

  function lostE() {
    const main = `${backbar('lost')}
    <article class="dt-surface dp-lost-e">
      <div class="dp-e-media">
        <img src="${IMG}${LOST.image}" alt="${esc(LOST.item)}">
        <span class="dp-e-media-type">${LOST.typeLabel}</span>
        <span class="dp-e-media-loc">${icon('map-pin')}${esc(LOST.location)}</span>
      </div>
      <div class="dp-e-content">
        <header class="dp-e-author">
          ${avatar('md')}
          <div class="dp-e-author-info"><strong>${LOST.author}</strong><span>${LOST.time}发布</span></div>
          ${moreButton('失物信息更多操作')}
        </header>
        <h1>${esc(LOST.item)}</h1>
        <div class="dp-e-facts">
          <div><small>${icon('clock')}时间</small><strong>${LOST.eventTime}</strong></div>
          <div><small>${icon('map-pin')}地点</small><strong>${esc(LOST.location)}</strong></div>
        </div>
        <p class="dp-e-desc">${esc(LOST.description)}</p>
        <div class="dp-e-handle">
          <span class="dp-e-handle-icon">${icon('inbox')}</span>
          <div><small>处置方式</small><strong>${esc(LOST.handling)}</strong><span>存放地点：${esc(LOST.storage)}</span></div>
        </div>
        ${contactCard(LOST.contact, '直接联系发布者')}
        ${lostRisk('is-plain')}
      </div>
    </article>`;
    return layout('lost', main, true);
  }

  /* ---------- 失物 F 地图位置卡 ---------- */

  function mapArt() {
    return `<svg class="dp-lf-mapart" viewBox="0 0 900 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="900" height="240" class="dp-lf-bg"/>
      <path d="M-20 186 C 150 130 300 164 470 106 S 760 70 920 118" class="dp-lf-river"/>
      <path d="M0 62 H900 M0 132 H900 M130 0 V240 M330 0 V240 M560 0 V240 M754 0 V240" class="dp-lf-grid"/>
      <g class="dp-lf-blocks">
        <rect x="36" y="18" width="66" height="28" rx="8"/>
        <rect x="160" y="155" width="108" height="42" rx="10"/>
        <rect x="176" y="28" width="96" height="24" rx="8"/>
        <rect x="360" y="18" width="128" height="30" rx="8"/>
        <rect x="372" y="152" width="140" height="44" rx="10"/>
        <rect x="586" y="22" width="110" height="28" rx="8"/>
        <rect x="606" y="148" width="96" height="40" rx="10"/>
        <rect x="776" y="146" width="92" height="40" rx="10"/>
        <rect x="780" y="26" width="76" height="24" rx="8"/>
      </g>
      <path d="M-20 196 C 160 124 360 190 560 112 S 800 92 920 58" class="dp-lf-road"/>
    </svg>`;
  }

  function lostF() {
    const main = `${backbar('lost')}
    <article class="dt-surface dp-lost-f">
      <div class="dp-lf-map">
        ${mapArt()}
        <span class="dp-lf-chip">${chip(LOST.typeLabel, 't-found')}</span>
        <div class="dp-lf-pin">
          <span class="dp-lf-pin-icon">${icon('map-pin')}</span>
          <span class="dp-lf-pin-label"><small>捡到地点</small><strong>${esc(LOST.location)}</strong></span>
        </div>
      </div>
      <div class="dp-lf-body">
        <header class="dp-lf-author">
          ${avatar('md')}
          <div class="dp-lf-author-info"><strong>${LOST.author}</strong><span>${LOST.time}发布</span></div>
          ${moreButton('失物信息更多操作')}
        </header>
        <h1>${esc(LOST.item)}</h1>
        <div class="dp-lf-grid">
          <figure class="dp-lf-photo"><img src="${IMG}${LOST.image}" alt="${esc(LOST.item)}"></figure>
          <div class="dp-lf-info">
            <dl class="dp-lf-dl">
              <div><dt>${icon('clock')}时间</dt><dd>${LOST.eventFull}</dd></div>
              <div><dt>${icon('inbox')}处置方式</dt><dd>${esc(LOST.handling)}</dd></div>
              <div><dt>${icon('archive')}存放地点</dt><dd>${esc(LOST.storage)}</dd></div>
            </dl>
            <p class="dp-lf-desc">${esc(LOST.description)}</p>
            ${contactCard(LOST.contact, '直接联系发布者')}
          </div>
        </div>
        ${lostRisk('is-plain')}
      </div>
    </article>`;
    return layout('lost', main, false);
  }

  /* ---------- 失物 G 极简信息卡 ---------- */

  function lostG() {
    const main = `${backbar('lost')}
    <article class="dt-surface dp-lost-g">
      <div class="dp-g-left">
        <div class="dp-g-statusrow">${chip(LOST.typeLabel, 't-found')}<span>${LOST.time}发布</span></div>
        <h1>${esc(LOST.item)}</h1>
        <div class="dp-g-tiles">
          <div><small>${icon('clock')}捡到时间</small><strong>${LOST.eventTime}</strong></div>
          <div><small>${icon('map-pin')}捡到地点</small><strong>${esc(LOST.location)}</strong></div>
        </div>
        <div class="dp-g-rows">
          <div class="dp-g-row"><span>${icon('inbox')}处置方式</span><strong>${esc(LOST.handling)}</strong></div>
          <div class="dp-g-row"><span>${icon('archive')}存放地点</span><strong>${esc(LOST.storage)}</strong></div>
        </div>
        <div class="dp-g-author">${avatar('sm')}<div><strong>${LOST.author}</strong><span>${LOST.time}发布</span></div></div>
      </div>
      <div class="dp-g-right">
        <div class="dp-g-photo"><img src="${IMG}${LOST.image}" alt="${esc(LOST.item)}"></div>
        <p class="dp-g-desc">${esc(LOST.description)}</p>
        ${contactCard(LOST.contact, '直接联系发布者')}
        ${lostRisk('is-plain')}
      </div>
    </article>`;
    return layout('lost', main, false);
  }

  /* ---------- 失物 H Bento 招领 ---------- */

  function lostH() {
    const main = `${backbar('lost')}
    <div class="dp-lost-h">
      <section class="dt-surface dp-h-title">
        <span class="dp-h-kicker">${icon('search')}失物招领 · ${LOST.time}发布</span>
        <h1>${esc(LOST.item)}</h1>
        <div class="dp-h-author">${avatar('sm')}<div><strong>${LOST.author}</strong><span>${LOST.typeLabel}</span></div></div>
      </section>
      <div class="dt-surface dp-h-photo">
        <img src="${IMG}${LOST.image}" alt="${esc(LOST.item)}">
        <span class="dp-h-photo-chip">${LOST.typeLabel}</span>
      </div>
      <section class="dt-surface dp-h-tile is-time">
        <small>${icon('clock')}捡到时间</small>
        <strong>${LOST.eventTime}</strong>
      </section>
      <section class="dt-surface dp-h-tile is-loc">
        <small>${icon('map-pin')}捡到地点</small>
        <strong>${esc(LOST.location)}</strong>
      </section>
      <section class="dt-surface dp-h-desc">
        <h2>${icon('book-open')}详情</h2>
        <p>${esc(LOST.description)}</p>
        <div class="dp-h-store">${icon('inbox')}<div><small>处置方式</small><strong>${esc(LOST.handling)}</strong><span>存放地点：${esc(LOST.storage)}</span></div></div>
      </section>
      <section class="dt-surface dp-h-contact">
        <h2>${icon('message-circle')}直接联系发布者</h2>
        ${contactCard(LOST.contact)}
        ${lostRisk('is-plain')}
      </section>
    </div>`;
    return layout('lost', main, false);
  }

  /* ---------- 评分 E 点评式 ---------- */

  function ratingReviewsCards(variant) {
    return `<div class="dp-${variant}-grid" data-review-list>${RATING.reviews.map((r, i) => `
      <article class="${variant === 're' ? 'dt-surface dp-re-card' : 'dt-surface dp-rh-card'}" data-review-item data-score="${r.score}" data-order="${i}">
        <header class="dp-${variant}-card-head">
          ${avatar('md')}
          <div class="dp-${variant}-card-author"><strong>${esc(r.user)}</strong><span>${esc(r.time)}</span></div>
          <span class="dp-score-pill ${scoreClass(r.score)}">${r.score} 分</span>
        </header>
        <p>${esc(r.text)}</p>
        <footer><button type="button" class="dp-review-more" data-action="toast" data-toast="举报评价（原型演示）">${icon('flag')}举报</button></footer>
      </article>`).join('')}</div>
      <div class="dp-loadmore"><button type="button" class="dt-btn outline" data-action="toast" data-toast="加载更多评价（原型演示）">加载更多</button></div>`;
  }

  function ratingE() {
    const main = `${backbar('rating')}
    <article class="dt-surface dp-rating-e">
      <div class="dp-re-hero">
        <div class="dp-re-hero-main">
          <span class="dt-chip t-rating">${RATING.category}</span>
          <h1>${esc(RATING.name)}</h1>
          <p>${esc(RATING.description)}</p>
          <div class="dp-re-hero-meta"><span>${RATING.count} 人评分</span><span>·</span><span>校园评分榜</span></div>
        </div>
        <div class="dp-re-hero-score">
          <div class="dp-re-big">${RATING.score.toFixed(1)}<small>/10</small></div>
          ${ticksHtml(RATING.score)}
        </div>
        <div class="dp-re-hero-more">${moreButton('评分对象更多操作')}</div>
      </div>
      <div class="dp-re-body">
        <div class="dp-re-dist">
          <h2>评分分布</h2>
          ${distRows()}
        </div>
        <div class="dp-re-my">
          <div class="dp-re-my-head">
            <span class="dp-score-pill ${scoreClass(RATING.my.score)}">我的评分 ${RATING.my.score} 分</span>
            <div class="dp-ra-my-actions">
              <button type="button" class="dt-btn outline sm" data-action="rate">修改</button>
              <button type="button" class="dt-btn ghost sm is-danger" data-action="cancel-rate">取消评分</button>
            </div>
          </div>
          <p>${esc(RATING.my.review)}</p>
        </div>
      </div>
    </article>
    <section class="dp-re-reviews" data-reviews>
      ${reviewsHeader('大家评价', `${RATING.reviews.length} 条`)}
      ${ratingReviewsCards('re')}
    </section>`;
    return layout('rating', main, false);
  }

  /* ---------- 评分 F 豆瓣条目 ---------- */

  function ratingF() {
    const main = `${backbar('rating')}
    <article class="dt-surface dp-rating-f">
      <div class="dp-rf-top">
        <div class="dp-rf-poster">
          <span class="dp-rf-poster-icon">${icon('star')}</span>
          <div><small>${RATING.category}</small><strong>${esc(RATING.name)}</strong></div>
        </div>
        <div class="dp-rf-main">
          <div class="dp-rf-head">
            <div><span class="dt-chip t-rating">${RATING.category}</span><h1>${esc(RATING.name)}</h1><p>${esc(RATING.description)}</p></div>
            ${moreButton('评分对象更多操作')}
          </div>
          <div class="dp-rf-score-row">
            <div class="dp-rf-score">${RATING.score.toFixed(1)}<small>/10</small></div>
            <div class="dp-rf-score-info"><strong>综合评分</strong><span>${RATING.count} 人评分</span>${ticksHtml(RATING.score)}</div>
          </div>
          <div class="dp-rf-mid">
            <div class="dp-rf-dist"><h2>评分分布</h2>${distRows()}</div>
            <div class="dp-rf-my">
              <div class="dp-rf-my-head"><span class="dp-score-pill ${scoreClass(RATING.my.score)}">我的评分 ${RATING.my.score} 分</span></div>
              <p>${esc(RATING.my.review)}</p>
              <div class="dp-ra-my-actions">
                <button type="button" class="dt-btn outline sm" data-action="rate">修改</button>
                <button type="button" class="dt-btn ghost sm is-danger" data-action="cancel-rate">取消评分</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
    <section class="dt-surface dp-rf-reviews" data-reviews>
      ${reviewsHeader('短评', `${RATING.reviews.length} 条`)}
      <div class="dp-rf-list" data-review-list>
        ${RATING.reviews.map((r, i) => `
          <article class="dp-rf-review" data-review-item data-score="${r.score}" data-order="${i}">
            ${avatar('sm')}
            <div class="dp-rf-review-main">
              <div class="dp-rf-review-head"><strong>${esc(r.user)}</strong><span class="dp-score-pill ${scoreClass(r.score)}">${r.score} 分</span><span class="dp-review-time">${esc(r.time)}</span></div>
              <p>${esc(r.text)}</p>
              <button type="button" class="dp-review-more" data-action="toast" data-toast="举报短评（原型演示）">${icon('flag')}举报</button>
            </div>
          </article>`).join('')}
      </div>
      <div class="dp-loadmore"><button type="button" class="dt-btn outline" data-action="toast" data-toast="加载更多短评（原型演示）">加载更多</button></div>
    </section>`;
    return layout('rating', main, false);
  }

  /* ---------- 评分 G 沉浸深色头图 ---------- */

  function ratingG() {
    const main = `${backbar('rating')}
    <div class="dp-rg-shell">
      <article class="dp-rating-g">
        <div class="dp-rg-hero">
          <div class="dp-rg-hero-top">
            <span class="dp-rg-chip">${RATING.category}</span>
            <button type="button" class="dp-rg-more" aria-label="评分对象更多操作" data-action="toast" data-toast="更多操作（原型演示）">${icon('ellipsis')}</button>
          </div>
          <div class="dp-rg-hero-main">
            <div class="dp-rg-info">
              <span class="dp-rg-kicker">校园评分 · ${RATING.count} 人评分</span>
              <h1>${esc(RATING.name)}</h1>
              <p>${esc(RATING.description)}</p>
            </div>
            <div class="dp-rg-score">
              <div class="dp-rg-big">${RATING.score.toFixed(1)}<small>/10</small></div>
              ${ticksHtml(RATING.score)}
            </div>
          </div>
          <div class="dp-rg-my">
            <div class="dp-rg-my-main">
              <span class="dp-rg-my-pill">我的评分 ${RATING.my.score} 分</span>
              <p>${esc(RATING.my.review)}</p>
            </div>
            <div class="dp-rg-actions">
              <button type="button" class="dp-rg-btn" data-action="rate">修改</button>
              <button type="button" class="dp-rg-btn is-ghost" data-action="cancel-rate">取消评分</button>
            </div>
          </div>
        </div>
        <section class="dt-surface dp-rg-dist">
          <div class="dp-rg-card-head"><h2>评分分布</h2><span>${RATING.count} 人评分</span></div>
          ${distRows()}
        </section>
      </article>
      <section class="dp-rg-reviews" data-reviews>
        ${reviewsHeader('锐评', `${RATING.reviews.length} 条`)}
        <div class="dp-rg-grid" data-review-list>
          ${RATING.reviews.map((r, i) => `
            <article class="dp-rg-card" data-review-item data-score="${r.score}" data-order="${i}">
              <header class="dp-rg-card-head">
                ${avatar('sm')}
                <div><strong>${esc(r.user)}</strong><span>${esc(r.time)}</span></div>
                <span class="dp-rg-score-pill ${scoreClass(r.score)}">${r.score} 分</span>
              </header>
              <p>${esc(r.text)}</p>
              <footer><button type="button" class="dp-review-more" data-action="toast" data-toast="举报锐评（原型演示）">${icon('flag')}举报</button></footer>
            </article>`).join('')}
        </div>
        <div class="dp-loadmore"><button type="button" class="dt-btn outline" data-action="toast" data-toast="加载更多锐评（原型演示）">加载更多</button></div>
      </section>
    </div>`;
    return layout('rating', main, true);
  }

  /* ---------- 评分 H App Store ---------- */

  function ratingH() {
    const main = `${backbar('rating')}
    <article class="dt-surface dp-rating-h">
      <header class="dp-rh-head">
        <span class="dp-rh-icon">${icon('star')}</span>
        <div class="dp-rh-title"><span>${RATING.category}</span><h1>${esc(RATING.name)}</h1><p>${esc(RATING.description)}</p></div>
        ${moreButton('评分对象更多操作')}
      </header>
      <div class="dp-rh-summary">
        <div class="dp-rh-score">
          <div><span>${RATING.score.toFixed(1)}</span><small>/10</small></div>
          <p>${RATING.count} 人评分</p>
          ${ticksHtml(RATING.score)}
        </div>
        <div class="dp-rh-dist"><h2>评分分布</h2>${distRows()}</div>
        <div class="dp-rh-my">
          <span class="dp-score-pill ${scoreClass(RATING.my.score)}">我的评分 ${RATING.my.score} 分</span>
          <p>${esc(RATING.my.review)}</p>
          <div class="dp-ra-my-actions">
            <button type="button" class="dt-btn outline sm" data-action="rate">修改</button>
            <button type="button" class="dt-btn ghost sm is-danger" data-action="cancel-rate">取消评分</button>
          </div>
        </div>
      </div>
    </article>
    <section class="dp-rh-reviews" data-reviews>
      ${reviewsHeader('评价', `${RATING.reviews.length} 条`)}
      ${ratingReviewsCards('rh')}
    </section>`;
    return layout('rating', main, false);
  }

  const RENDERERS = {
    'post-a': postA,
    'post-b': postB,
    'post-c': postC,
    'post-d': postD,
    'post-e': postE,
    'post-f': postF,
    'post-g': postG,
    'post-h': postH,
    'product-a': productA,
    'product-b': productB,
    'product-c': productC,
    'product-d': productD,
    'product-e': productE,
    'product-f': productF,
    'product-g': productG,
    'product-h': productH,
    'lost-a': lostA,
    'lost-b': lostB,
    'lost-c': lostC,
    'lost-d': lostD,
    'lost-e': lostE,
    'lost-f': lostF,
    'lost-g': lostG,
    'lost-h': lostH,
    'rating-a': ratingA,
    'rating-b': ratingB,
    'rating-c': ratingC,
    'rating-d': ratingD,
    'rating-e': ratingE,
    'rating-f': ratingF,
    'rating-g': ratingG,
    'rating-h': ratingH,
  };

  function render(type, schemeKey) {
    const fn = RENDERERS[schemeKey];
    if (!fn) {
      return '';
    }
    return fn(type);
  }

  /* ---------- 交互 ---------- */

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

  function closeModal() {
    const existing = document.querySelector('.dv-modal-backdrop');
    if (existing) {
      existing.remove();
    }
  }

  function openModal(content) {
    closeModal();
    const wrap = document.createElement('div');
    wrap.className = 'dv-modal-backdrop';
    wrap.innerHTML = `<div class="dv-modal" role="dialog" aria-modal="true">${content}</div>`;
    wrap.addEventListener('click', (event) => {
      if (event.target === wrap) {
        closeModal();
      }
    });
    document.body.appendChild(wrap);
  }

  function openRateModal() {
    openModal(`<div class="dv-modal-head"><h3>修改评分</h3><button type="button" class="dt-icon-btn" data-action="modal-close" aria-label="关闭">${icon('x')}</button></div>
      <p class="dv-modal-label">选择分数（1–10）</p>
      <div class="dv-rate-grid">${Array.from({ length: 10 }, (_, i) => `<button type="button" class="${i + 1 === RATING.my.score ? 'is-active' : ''}" data-action="pick-rate" data-score="${i + 1}">${i + 1}</button>`).join('')}</div>
      <label class="dv-modal-label" for="dv-rate-review">锐评（可选）</label>
      <textarea id="dv-rate-review" rows="3" placeholder="说说你的体验…">${esc(RATING.my.review)}</textarea>
      <div class="dv-modal-actions">
        <button type="button" class="dt-btn outline" data-action="modal-close">取消</button>
        <button type="button" class="dt-btn brand" data-action="save-rate">保存评分</button>
      </div>`);
  }

  function switchGallery(button) {
    const galleryEl = button.closest('[data-gallery]');
    if (!galleryEl) return;
    const slides = [...galleryEl.querySelectorAll('[data-slide]')];
    if (!slides.length) return;
    const current = Math.max(0, slides.findIndex((slide) => slide.classList.contains('is-active')));
    let next;
    if (button.dataset.index != null) {
      next = Number(button.dataset.index);
    } else {
      next = current + Number(button.dataset.dir || 0);
    }
    next = ((next % slides.length) + slides.length) % slides.length;
    slides.forEach((slide, index) => slide.classList.toggle('is-active', index === next));
    galleryEl.querySelectorAll('[data-action="gallery-go"]').forEach((thumb) => {
      thumb.classList.toggle('is-active', Number(thumb.dataset.index) === next);
    });
    const counter = galleryEl.querySelector('[data-gallery-counter]');
    if (counter) {
      counter.textContent = `${next + 1} / ${slides.length}`;
    }
  }

  function sortReviews(button) {
    const section = button.closest('[data-reviews]');
    if (!section) return;
    const list = section.querySelector('[data-review-list]');
    if (!list) return;
    const mode = button.dataset.sort;
    const items = [...list.querySelectorAll('[data-review-item]')];
    items.sort((a, b) => {
      const scoreA = Number(a.dataset.score || 0);
      const scoreB = Number(b.dataset.score || 0);
      const orderA = Number(a.dataset.order || 0);
      const orderB = Number(b.dataset.order || 0);
      if (mode === 'high') return scoreB - scoreA || orderA - orderB;
      if (mode === 'low') return scoreA - scoreB || orderA - orderB;
      return orderA - orderB;
    });
    items.forEach((item) => list.appendChild(item));
    section.querySelectorAll('[data-action="sort"]').forEach((btn) => {
      const active = btn === button;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  document.addEventListener('click', (event) => {
    const target = event.target.closest('[data-action]');
    if (!target) return;
    const action = target.dataset.action;
    if (action === 'toast') {
      showToast(target.dataset.toast || '原型演示');
    } else if (action === 'like') {
      const pressed = target.getAttribute('aria-pressed') === 'true';
      target.setAttribute('aria-pressed', pressed ? 'false' : 'true');
      target.classList.toggle('is-liked', !pressed);
      const count = target.querySelector('[data-like-count]');
      if (count) {
        const value = Number(count.textContent || 0);
        count.textContent = String(pressed ? value - 1 : value + 1);
      }
    } else if (action === 'gallery-step' || action === 'gallery-go') {
      switchGallery(target);
    } else if (action === 'sort') {
      sortReviews(target);
    } else if (action === 'copy-text') {
      const text = target.dataset.copy || '';
      const done = () => showToast(`已复制：${text}`);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(done);
      } else {
        done();
      }
    } else if (action === 'rate') {
      openRateModal();
    } else if (action === 'cancel-rate') {
      showToast('已取消评分（原型演示）');
    } else if (action === 'modal-close') {
      closeModal();
    } else if (action === 'pick-rate') {
      target.closest('.dv-rate-grid')?.querySelectorAll('button').forEach((btn) => btn.classList.toggle('is-active', btn === target));
    } else if (action === 'save-rate') {
      closeModal();
      showToast('评分已保存（原型演示）');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeModal();
    }
  });

  window.DetailPrototype = {
    TYPES: [
      { key: 'post', label: '帖子详情', page: 'posts.html', schemePrefix: 'post' },
      { key: 'product', label: '商品详情', page: 'products.html', schemePrefix: 'product' },
      { key: 'lost', label: '失物招领详情', page: 'lost.html', schemePrefix: 'lost' },
      { key: 'rating', label: '评分对象详情', page: 'ratings.html', schemePrefix: 'rating' },
    ],
    SCHEMES,
    render,
    showToast,
    icon,
  };
})();
