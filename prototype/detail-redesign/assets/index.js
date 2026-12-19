/* ============================================================
   80CC · 内容打开页方案总览
   ============================================================ */
(function () {
  'use strict';

  const { SCHEMES, icon } = window.DetailPrototype;

  const TYPES = [
    {
      key: 'post',
      label: '帖子详情',
      sub: '发帖墙 · 帖子打开页',
      page: 'posts.html',
      icon: 'book-open',
      tone: '',
      desc: '保留作者信息、标题正文、图片 / 视频、点赞与两级评论；新方案 E–H 分别参考小红书笔记、知乎专栏、Threads 动态和杂志封面。',
    },
    {
      key: 'product',
      label: '商品详情',
      sub: '交易市场 · 商品打开页',
      page: 'products.html',
      icon: 'package',
      tone: 'is-product',
      desc: '围绕看图、价格、描述与卖家重排；新方案 E–H 参考 Airbnb 画廊、Apple 商店、小红书好物和 Bento 卡片，联系方式直接展示。',
    },
    {
      key: 'lost',
      label: '失物招领详情',
      sub: '失物招领 · 信息打开页',
      page: 'lost.html',
      icon: 'map-pin',
      tone: 'is-lost',
      desc: '突出物品、时间、地点、处置与存放地点；新方案 E–H 参考小红书寻物、地图位置卡、极简信息卡和 Bento 招领，联系方式直接展示。',
    },
    {
      key: 'rating',
      label: '评分对象详情',
      sub: '评分榜 · 对象打开页',
      page: 'ratings.html',
      icon: 'star',
      tone: 'is-rating',
      desc: '保留综合分、评分分布、我的评分与锐评分页；新方案 E–H 参考大众点评、豆瓣条目、Letterboxd 深色头图和 App Store 评分页。',
    },
  ];

  const grid = document.getElementById('dv-type-grid');
  grid.innerHTML = TYPES.map((type) => {
    const schemes = SCHEMES[type.key].filter((scheme) => !scheme.old);
    return `<article class="dv-type-card">
      <header class="dv-type-card-head">
        <span class="dv-type-icon ${type.tone}">${icon(type.icon)}</span>
        <div>
          <h2>${type.label}</h2>
          <p>${type.sub}</p>
        </div>
      </header>
      <p class="dv-type-desc">${type.desc}</p>
      <div class="dv-type-schemes">
        ${schemes.map((scheme) => `<a class="dv-type-scheme" href="${type.page}?scheme=${scheme.key}">
          <b>${scheme.code}</b>
          <span class="dv-type-scheme-name">${scheme.name}</span>
          <span>${scheme.ref}</span>
        </a>`).join('')}
      </div>
      <div class="dv-type-oldnote">另有第一轮初版 A–D 保留对照，在单类预览页和选择器中查看。</div>
      <div class="dv-type-links">
        <a href="${type.page}">查看 8 套方案 ${icon('arrow-right')}</a>
        <a href="selector.html?slot=${type.key}-desktop">在 selector 中挑选 ${icon('arrow-right')}</a>
      </div>
    </article>`;
  }).join('');
})();
