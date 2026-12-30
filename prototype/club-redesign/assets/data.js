/* ============================================================
   80CC · 足球社专属页原型 · 模拟数据
   球员由管理员按球队手动录入，不绑定站内注册用户
   ============================================================ */
(function () {
  'use strict';

  const CLUB = {
    slug: 'football',
    kicker: '80CC · 校足球社',
    name: '足球社',
    slogan: '每周三、周五傍晚训练，周末约球和校内联赛都在这里。',
    intro: '校足球社现有男足、女足两支队伍。平时一起训练、约球，赛季参加校内联赛和友谊赛。零基础也欢迎，先来试训看看。',
    recruiting: {
      open: true,
      label: '招新中',
      deadline: '1 月 10 日截止',
      title: '来和我们一起踢球',
      desc: '不限年级，零基础也欢迎。每周两次训练，周末联赛和约球。',
      positions: ['门将', '后卫', '中场', '前锋'],
    },
    record: { season: '2026 秋季联赛', wins: 2, draws: 1, losses: 1, text: '2 胜 1 平 1 负' },
    contact: {
      person: '陈屿',
      role: '社长',
      note: '负责招新与日常训练',
      qq: '887 204 315',
      qqRaw: '887204315',
      wechat: 'football80cc',
      training: '周三、周五 18:00 · 东操场北半场',
      rain: '雨天改到体育馆一层',
    },
    note: '球员名单由管理员按球队手动录入，不绑定站内账号。',
  };

  const TEAMS = [
    {
      key: 'men',
      name: '男足',
      short: '男足',
      record: '2 胜 1 平 1 负',
      season: '2026 秋季联赛',
      players: [
        { name: '周予安', number: 1, position: '门将', apps: 5 },
        { name: '江澈', number: 12, position: '门将', apps: 2 },
        { name: '陈屿', number: 3, position: '后卫', apps: 5, goals: 1, assists: 2, captain: true },
        { name: '顾北', number: 4, position: '后卫', apps: 5 },
        { name: '沈言', number: 5, position: '后卫', apps: 4 },
        { name: '陆一', number: 15, position: '后卫', apps: 3 },
        { name: '贺青', number: 22, position: '后卫', apps: 2 },
        { name: '林一航', number: 6, position: '中场', apps: 5, goals: 1, assists: 1 },
        { name: '许嘉木', number: 8, position: '中场', apps: 5, goals: 1, assists: 1 },
        { name: '宋野', number: 10, position: '中场', apps: 4, goals: 1 },
        { name: '何川', number: 17, position: '中场', apps: 3 },
        { name: '唐嘉', number: 21, position: '中场', apps: 2 },
        { name: '周野', number: 7, position: '前锋', apps: 5, goals: 3, assists: 1 },
        { name: '程砚', number: 9, position: '前锋', apps: 4, goals: 1 },
        { name: '夏至', number: 11, position: '前锋', apps: 3 },
        { name: '白川', number: 19, position: '前锋', apps: 2 },
      ],
    },
    {
      key: 'women',
      name: '女足',
      short: '女足',
      record: '2 胜 1 平 0 负',
      season: '2026 秋季联赛',
      players: [
        { name: '林知夏', number: 1, position: '门将', apps: 3 },
        { name: '苏晴', number: 2, position: '后卫', apps: 3 },
        { name: '温然', number: 3, position: '后卫', apps: 3, assists: 1, captain: true },
        { name: '叶一', number: 4, position: '后卫', apps: 2 },
        { name: '白露', number: 5, position: '中场', apps: 3, assists: 1 },
        { name: '江禾', number: 6, position: '中场', apps: 3, assists: 2 },
        { name: '陈念', number: 7, position: '中场', apps: 3, goals: 3, assists: 1 },
        { name: '许愿', number: 8, position: '前锋', apps: 3, goals: 2 },
        { name: '周遥', number: 9, position: '前锋', apps: 1 },
      ],
    },
  ];

  const MATCHES = [
    {
      id: 'men-r5', team: 'men', state: 'upcoming', date: '2027-01-03', month: '1 月', day: '03', weekday: '周日',
      time: '15:00', comp: '校内联赛 · 第 5 轮', opponent: '计算机学院', oppShort: '计', home: true,
      venue: '东操场', format: '11 人制', countdown: '距开赛 6 天', featured: true,
    },
    {
      id: 'women-r4', team: 'women', state: 'upcoming', date: '2027-01-04', month: '1 月', day: '04', weekday: '周一',
      time: '14:00', comp: '校内联赛 · 第 4 轮', opponent: '外语学院', oppShort: '外', home: true,
      venue: '东操场', format: '7 人制', countdown: '距开赛 7 天',
    },
    {
      id: 'men-r4', team: 'men', state: 'finished', month: '12 月', day: '20', weekday: '周日',
      comp: '校内联赛 · 第 4 轮', opponent: '经管联队', oppShort: '经', home: true,
      venue: '东操场', score: '3 : 1', result: '胜', resultKey: 'win', scorers: ['周野 ×2', '林一航'],
    },
    {
      id: 'men-r3', team: 'men', state: 'finished', month: '12 月', day: '13', weekday: '周日',
      comp: '校内联赛 · 第 3 轮', opponent: '教工队', oppShort: '教', home: true,
      venue: '东操场', score: '1 : 1', result: '平', resultKey: 'draw', scorers: ['许嘉木'],
    },
    {
      id: 'men-r2', team: 'men', state: 'finished', month: '12 月', day: '06', weekday: '周日',
      comp: '校内联赛 · 第 2 轮', opponent: '文传学院', oppShort: '文', home: true,
      venue: '东操场', score: '0 : 2', result: '负', resultKey: 'loss', scorers: [],
    },
    {
      id: 'women-r3', team: 'women', state: 'finished', month: '11 月', day: '29', weekday: '周日',
      comp: '校内联赛 · 第 3 轮', opponent: '文传学院', oppShort: '文', home: true,
      venue: '东操场', score: '2 : 0', result: '胜', resultKey: 'win', scorers: ['陈念', '许愿'],
    },
    {
      id: 'men-fr', team: 'men', state: 'finished', month: '11 月', day: '29', weekday: '周日',
      comp: '友谊赛', opponent: '数院', oppShort: '数', home: false,
      venue: '南苑足球场', score: '2 : 0', result: '胜', resultKey: 'win', scorers: ['程砚', '宋野'],
    },
    {
      id: 'women-r2', team: 'women', state: 'finished', month: '11 月', day: '22', weekday: '周日',
      comp: '校内联赛 · 第 2 轮', opponent: '经管联队', oppShort: '经', home: true,
      venue: '东操场', score: '1 : 1', result: '平', resultKey: 'draw', scorers: ['许愿'],
    },
    {
      id: 'men-r1', team: 'men', state: 'finished', month: '11 月', day: '22', weekday: '周日',
      comp: '校内联赛 · 第 1 轮', opponent: '机械学院', oppShort: '机', home: true,
      venue: '东操场', score: '2 : 1', result: '胜', resultKey: 'win', scorers: ['周野', '陈屿'],
    },
    {
      id: 'women-r1', team: 'women', state: 'finished', month: '11 月', day: '15', weekday: '周日',
      comp: '校内联赛 · 第 1 轮', opponent: '数院', oppShort: '数', home: true,
      venue: '东操场', score: '2 : 1', result: '胜', resultKey: 'win', scorers: ['陈念 ×2'],
    },
  ];

  const NOTICES = [
    {
      id: 'n1', category: '训练通知', tone: 'neutral', pinned: true, date: '12-26',
      title: '下周三训练改到东操场北半场',
      excerpt: '1 月 7 日（周三）18:00 改到东操场北半场，南侧草皮在养护。记得带深色和浅色两件训练背心。',
    },
    {
      id: 'n2', category: '招新', tone: 'hot', pinned: false, date: '12-22',
      title: '2026 春季招新开始，欢迎来试训',
      excerpt: '即日起到 1 月 10 日，每周三、周五训练日可以直接来试训。零基础也可以，先填个报名表方便我们联系你。',
    },
    {
      id: 'n3', category: '战报', tone: 'brand', pinned: false, date: '12-20',
      title: '3:1 拿下经管联队，周野梅开二度',
      excerpt: '上半场林一航先拔头筹，下半场周野连进两球。陈屿两次助攻，全场最佳给到周野。',
      photo: 'photo-goal',
    },
    {
      id: 'n4', category: '公告', tone: 'neutral', pinned: false, date: '12-15',
      title: '冬季训练装备和请假说明',
      excerpt: '气温低于 5℃ 改穿长袖训练服；需要请假提前在群里说一声。',
    },
    {
      id: 'n5', category: '战报', tone: 'brand', pinned: false, date: '12-13',
      title: '1:1 战平教工队，许嘉木扳平',
      excerpt: '先丢一球，下半场许嘉木禁区外远射扳平。门将周予安扑出一次单刀。',
    },
  ];

  const ALBUM = [
    { id: 'p1', group: 'match', caption: '对经管联队赛后合影', date: '12 月 20 日', kind: '比赛', photo: 'photo-team', featured: true },
    { id: 'p2', group: 'match', caption: '周野梅开二度', date: '12 月 20 日', kind: '比赛', photo: 'photo-goal' },
    { id: 'p3', group: 'match', caption: '赛前热身', date: '12 月 6 日', kind: '比赛', photo: 'photo-warmup' },
    { id: 'p4', group: 'training', caption: '队内 5v5 对抗', date: '11 月 29 日', kind: '训练', photo: 'photo-topdown' },
    { id: 'p5', group: 'training', caption: '训练日传球练习', date: '11 月 29 日', kind: '训练', photo: 'photo-training' },
    { id: 'p6', group: 'training', caption: '雨天加练', date: '10 月 18 日', kind: '训练', photo: 'photo-rain' },
  ];

  const MESSAGES = {
    pending: {
      author: '我',
      body: '请问新生现在还能直接来试训吗',
      time: '刚刚',
    },
    threads: [
      {
        id: 't1', author: '顾北', time: '28 分钟前',
        body: '下周三训练求带一个门将手套，我的落在老家了',
        replies: [
          { author: '陈屿', role: '社长', to: '顾北', time: '12 分钟前', body: '我这有多的，周三带给你' },
        ],
      },
      {
        id: 't2', author: '周野', time: '昨天 22:14',
        body: '12·20 那场最后一球有回放吗？想看看自己有没有越位 😂',
        replies: [
          { author: '林一航', to: '周野', time: '昨天 22:31', body: '我也想看，谁拍的？' },
        ],
      },
    ],
  };

  const SCHEMES = [
    {
      key: 'a',
      code: 'A',
      name: '初版轻页',
      short: '轻页',
      status: '旧版',
      statusKey: 'old',
      ref: '上一轮通用社团页',
      desc: '浅苔渐变 Hero + 球场线稿 + 标准卡片列表。信息完整，但视觉比较平，保留作对照。',
      points: ['轻量通用', '标准卡片流', '本次不再推荐'],
    },
    {
      key: 'b',
      code: 'B',
      name: '比赛日节目单',
      short: '节目单',
      status: '新方案',
      statusKey: 'new',
      ref: '体育刊物 / 比赛日节目单',
      desc: '编辑部式排版，深青绿球票做视觉中心；大号比分、等宽数字与细线分隔，像一页翻开的比赛日手册。',
      points: ['球票式下一场', '刊物排版', '记分牌感强'],
    },
    {
      key: 'c',
      code: 'C',
      name: '主场封面',
      short: '封面',
      status: '新方案',
      statusKey: 'new',
      ref: '俱乐部官网 / 主场封面',
      desc: '大幅球场封面插画 + 叠层圆形队徽，下面用 Bento 卡片组合下一场、招新、公告、射手和相册，整体更像真实俱乐部主页。',
      points: ['大幅封面', '叠层队徽', 'Bento 布局'],
    },
    {
      key: 'd',
      code: 'D',
      name: '球衣看板',
      short: '看板',
      status: '新方案',
      statusKey: 'new',
      ref: '更衣室 / 球场记分牌',
      desc: '浅色身份卡 + 深青绿比分看板，球员用球衣号码卡呈现，主色对比更强、足球身份最直接。',
      points: ['记分牌 Hero', '球衣号码卡', '主色更浓'],
    },
    {
      key: 'e',
      code: 'E',
      name: '战术手帐',
      short: '手帐',
      status: '新方案',
      statusKey: 'new',
      ref: '教练战术本 / 暖纸手帐',
      desc: '折角纸页、4-3-3 战术板和虚线手帐元素，和品牌折角便签呼应；气质安静、品牌感最强。',
      points: ['战术板', '折角纸页', '暖纸手帐'],
    },
  ];

  window.CLUB_PROTO = { CLUB, TEAMS, MATCHES, NOTICES, ALBUM, MESSAGES, SCHEMES };
})();
