/* ============================================================
   80CC · 我的内容卡片视觉方案原型
   4 套结构方案：轻量清单 / 卡片网格 / 纸页索引 / 管理清单
   只重构「我的内容」卡片，保留 5 个 Tab 与全部管理能力
   ============================================================ */
(function () {
  'use strict';

  const D = window.MeContentData;
  const { IMG_BASE, icon, esc, USER, COUNTS, TABS, POSTS, PRODUCTS, LOST, RATINGS, APPS, LIKES } = D;

  const SCHEMES = [
    {
      key: 'me-a',
      code: 'A',
      name: '轻量清单',
      ref: '微信收藏 / 小红书列表',
      desc: '保留一张卡片与下划线标签，把列表行减噪：默认状态收起、无图换轻图标、操作改为安静的小图标。',
      points: ['改动最小', '信息密度适中', '适合作为默认方案'],
    },
    {
      key: 'me-b',
      code: 'B',
      name: '卡片网格',
      ref: '闲鱼 / 小红书主页',
      desc: '内容变成独立卡片，桌面双列、移动单列；有图用图，无图用摘要便签，评分用大号数字当封面。',
      points: ['视觉更年轻', '图片内容更突出', '长列表需要更多滚动'],
    },
    {
      key: 'me-c',
      code: 'C',
      name: '纸页索引',
      ref: '手帐目录 / 杂志索引',
      desc: '桌面左侧竖排分类索引，条目以日期为轴、弱化图片；像翻自己的内容目录，安静有序。',
      points: ['品牌感最强', '纯文字内容更整齐', '商品与失物封面被弱化'],
    },
    {
      key: 'me-d',
      code: 'D',
      name: '管理清单',
      ref: '滴答清单 / GitHub 列表',
      desc: '顶部 5 个数据格当分类切换，下方表格式清单分列状态、数据与时间，编辑删除直接外露。',
      points: ['一屏信息最多', '状态与操作最清楚', '视觉偏工作台'],
    },
  ];

  const STATUS = {
    published: { label: '已发布', tone: 'ok' },
    pending_ai: { label: '审核中', tone: 'warn' },
    pending_manual: { label: '审核中', tone: 'warn' },
    pending: { label: '审核中', tone: 'warn' },
    rejected: { label: '审核未通过', tone: 'danger' },
    hidden: { label: '已隐藏', tone: 'muted' },
    active: { label: '已通过', tone: 'ok' },
    withdrawn: { label: '已撤回', tone: 'muted' },
  };

  const APP_STATUS = {
    pending: { label: '审核中', tone: 'warn' },
    active: { label: '已通过', tone: 'ok' },
    rejected: { label: '已驳回', tone: 'danger' },
    withdrawn: { label: '已撤回', tone: 'muted' },
  };

  const CATEGORY_META = {
    餐饮: { icon: 'utensils', tone: 'highlight' },
    课程: { icon: 'book-open', tone: 'brand' },
    设施: { icon: 'building-2', tone: 'info' },
    活动: { icon: 'calendar', tone: 'success' },
  };

  const EMPTY = {
    posts: {
      icon: 'file-text',
      title: '还没有帖子',
      desc: '发布第一条帖子后会显示在这里',
    },
    products: {
      icon: 'tag',
      title: '还没有商品',
      desc: '发布商品后会显示在这里',
    },
    'lost-found': {
      icon: 'search',
      title: '还没有失物信息',
      desc: '发布寻物或招领后会显示在这里',
    },
    ratings: {
      icon: 'star',
      title: '还没有评分',
      desc: '',
      cta: '去评分榜',
    },
    likes: {
      icon: 'heart',
      title: '还没有点赞',
      desc: '点赞过的帖子会显示在这里',
    },
    applications: {
      icon: 'inbox',
      title: '还没有申请',
      desc: '申请新的评分对象后会显示在这里',
      cta: '申请新增评分对象',
    },
  };

  function totalContent() {
    return COUNTS.posts + COUNTS.products + COUNTS['lost-found'] + COUNTS.ratings;
  }

  function tabLabel(key) {
    return (TABS.find((tab) => tab.key === key) || TABS[0]).label;
  }

  function statusMeta(status, app) {
    const table = app ? APP_STATUS : STATUS;
    return table[status] || { label: status, tone: 'muted' };
  }

  function chip(status, app, extra) {
    const meta = statusMeta(status, app);
    return `<span class="mc-chip ${meta.tone}${extra ? ' ' + extra : ''}">${esc(meta.label)}</span>`;
  }

  function statusDot(status, app) {
    const meta = statusMeta(status, app);
    return `<span class="mcd-status tone-${meta.tone}"><i></i>${esc(meta.label)}</span>`;
  }

  function kindLabel(kind) {
    return kind === 'lost' ? '寻物' : '招领';
  }

  function kindHtml(kind) {
    return `<span class="mc-kind ${kind === 'lost' ? 'is-lost' : 'is-found'}">${kindLabel(kind)}</span>`;
  }

  function typeLabel(type) {
    return type === 'buy' ? '求购' : '出售';
  }

  function catMeta(category) {
    return CATEGORY_META[category] || { icon: 'star', tone: 'brand' };
  }

  function dateBlock(item) {
    const date = item.date || { day: '--', month: '' };
    return `<div class="mcc-date"><b>${esc(date.day)}</b><span>${esc(date.month)}</span></div>`;
  }

  function titleHtml(text, toast, cls) {
    const classes = `mc-title ${cls || ''}`.trim();
    if (toast) {
      return `<button type="button" class="${classes} is-link" data-action="toast" data-toast="${esc(toast)}（原型演示）">${esc(text)}</button>`;
    }
    return `<span class="${classes}">${esc(text)}</span>`;
  }

  function thumb(cover, iconName) {
    if (cover) {
      return `<span class="mc-thumb"><img src="${IMG_BASE}${esc(cover)}" alt="" loading="lazy"></span>`;
    }
    return `<span class="mc-thumb is-placeholder">${icon(iconName)}</span>`;
  }

  function iconBtn(iconName, label, cls) {
    return `<button type="button" class="mc-icon-btn${cls ? ' ' + cls : ''}" data-action="toast" data-toast="${esc(label)}（原型演示）" aria-label="${esc(label)}" title="${esc(label)}">${icon(iconName)}</button>`;
  }

  function actBtn(label, toast, cls) {
    return `<button type="button" class="mc-act-btn${cls ? ' ' + cls : ''}" data-action="toast" data-toast="${esc(toast || label)}（原型演示）">${esc(label)}</button>`;
  }

  function pillBtn(label, toast, cls) {
    return `<button type="button" class="mc-btn${cls ? ' ' + cls : ''}" data-action="toast" data-toast="${esc(toast || label)}（原型演示）">${esc(label)}</button>`;
  }

  function moreBtn(cls) {
    return `<div class="mc-more${cls ? ' ' + cls : ''}"><button type="button" class="mc-more-btn" data-action="toast" data-toast="加载更多（原型演示）">加载更多 ${icon('chevron-down')}</button></div>`;
  }

  function emptyState(tab, state, cls) {
    let meta = EMPTY[tab] || EMPTY.posts;
    if (tab === 'ratings' && state.ratingView === 'applications') {
      meta = EMPTY.applications;
    }
    return `<div class="mc-empty${cls ? ' ' + cls : ''}">
      <span class="mc-empty-ico">${icon(meta.icon)}</span>
      <h3>${esc(meta.title)}</h3>
      ${meta.desc ? `<p>${esc(meta.desc)}</p>` : ''}
      ${meta.cta ? `<button type="button" class="mc-btn brand" data-action="toast" data-toast="${esc(meta.cta)}（原型演示）">${esc(meta.cta)}</button>` : ''}
    </div>`;
  }

  /* ============================================================
     共用页面上下文：我的资料头 / 侧栏
     ============================================================ */

  function renderAside() {
    return `<aside class="mc-aside">
      <div class="mc-aside-cover"><span class="mc-aside-mark">80</span></div>
      <div class="mc-aside-body">
        <span class="mc-avatar">${icon('user-round')}</span>
        <h2>${esc(USER.nickname)}</h2>
        <p class="mc-id">账号 ID ${esc(USER.id)}</p>
        <p class="mc-bio">${esc(USER.bio)}</p>
        <button type="button" class="mc-btn outline full" data-action="toast" data-toast="编辑资料（原型演示）">${icon('pencil')} 编辑资料</button>
        <div class="mc-stats">
          <div><b>${USER.stats.posts}</b><span>帖子</span></div>
          <div><b>${USER.stats.likes_received}</b><span>获赞</span></div>
          <div><b>${USER.stats.ratings}</b><span>评分</span></div>
        </div>
        <div class="mc-links">
          <button type="button" class="mc-link" data-action="toast" data-toast="打开举报与申诉（原型演示）">
            <span class="mc-link-ico tone-info">${icon('file-text')}</span>
            <span>举报与申诉</span>
            ${icon('chevron-right', 'mc-chev')}
          </button>
          <button type="button" class="mc-link" data-action="toast" data-toast="打开处罚记录（原型演示）">
            <span class="mc-link-ico tone-warning">${icon('shield-alert')}</span>
            <span>处罚记录</span>
            ${icon('chevron-right', 'mc-chev')}
          </button>
          <button type="button" class="mc-link" data-action="toast" data-toast="打开账号与设置（原型演示）">
            <span class="mc-link-ico tone-brand">${icon('settings')}</span>
            <span>账号与设置</span>
            ${icon('chevron-right', 'mc-chev')}
          </button>
        </div>
        <button type="button" class="mc-logout" data-action="toast" data-toast="退出登录（原型演示）">
          ${icon('log-out')} 退出登录
        </button>
      </div>
    </aside>`;
  }

  function renderMobileHeader() {
    const quick = [
      { label: '举报与申诉', icon: 'file-text', tone: 'info' },
      { label: '处罚记录', icon: 'shield-alert', tone: 'warning' },
      { label: '账号与设置', icon: 'settings', tone: 'brand' },
      { label: '帮助', icon: 'circle-help', tone: 'danger' },
    ];
    return `<div class="mc-mob-cover"><span class="mc-mob-mark">80</span></div>
    <section class="mc-mob-profile">
      <div class="mc-mob-top">
        <span class="mc-avatar">${icon('user-round')}</span>
        <button type="button" class="mc-btn outline sm" data-action="toast" data-toast="编辑资料（原型演示）">${icon('pencil')} 编辑资料</button>
      </div>
      <div class="mc-mob-name">
        <h1>${esc(USER.nickname)}</h1>
        <span>账号 ID ${esc(USER.id)}</span>
      </div>
      <p class="mc-bio">${esc(USER.bio)}</p>
      <div class="mc-stats">
        <div><b>${USER.stats.posts}</b><span>帖子</span></div>
        <div><b>${USER.stats.likes_received}</b><span>获赞</span></div>
        <div><b>${USER.stats.ratings}</b><span>评分</span></div>
      </div>
    </section>
    <nav class="mc-mob-quick" aria-label="个人服务">
      ${quick
        .map(
          (item) => `<button type="button" class="mc-quick-item" data-action="toast" data-toast="${esc(item.label)}（原型演示）">
            <span class="mc-quick-ico tone-${item.tone}">${icon(item.icon)}</span>
            <span>${esc(item.label)}</span>
          </button>`,
        )
        .join('')}
    </nav>`;
  }

  /* ============================================================
     A · 轻量清单
     ============================================================ */

  function renderA(platform, state) {
    const tabs = TABS.map((tab) => {
      const count = COUNTS[tab.key];
      const active = tab.key === state.tab;
      return `<button type="button" role="tab" aria-selected="${active}" class="mca-tab${active ? ' is-active' : ''}" data-mc-tab="${tab.key}">${esc(tab.label)}${count != null ? `<span class="mca-tab-count">${count}</span>` : ''}</button>`;
    }).join('');

    const subbar =
      state.tab === 'ratings'
        ? `<div class="mca-subbar">
            <div class="mc-seg" role="group" aria-label="评分视图">
              <button type="button" class="${state.ratingView === 'ratings' ? 'is-active' : ''}" data-mc-rating-view="ratings">我的评分</button>
              <button type="button" class="${state.ratingView === 'applications' ? 'is-active' : ''}" data-mc-rating-view="applications">申请记录</button>
            </div>
          </div>`
        : '';

    return `<section class="mc-card mca is-${platform}">
      <div class="mca-head">
        <div class="mca-title-wrap"><h2>我的内容</h2><span>${totalContent()} 条</span></div>
        <div class="mca-tabs" role="tablist" aria-label="我的内容">${tabs}</div>
      </div>
      ${subbar}
      ${listA(state)}
    </section>`;
  }

  function listA(state) {
    const { tab, ratingView, empty } = state;
    if (tab === 'ratings' && ratingView === 'applications') {
      if (empty || !APPS.length) return emptyState(tab, state, 'mca-empty');
      return `<div class="mca-list">${APPS.map(appRowA).join('')}${moreBtn()}</div>`;
    }
    const items = { posts: POSTS, products: PRODUCTS, 'lost-found': LOST, ratings: RATINGS, likes: LIKES }[tab] || [];
    if (empty || !items.length) return emptyState(tab, state, 'mca-empty');
    const renderers = {
      posts: postRowA,
      products: productRowA,
      'lost-found': lostRowA,
      ratings: ratingRowA,
      likes: likeRowA,
    };
    return `<div class="mca-list">${items.map((item) => renderers[tab](item)).join('')}${moreBtn()}</div>`;
  }

  function postRowA(post) {
    return `<article class="mca-row">
      ${thumb(post.cover, 'file-text')}
      <div class="mca-main">
        <div class="mca-title-line">
          ${titleHtml(post.title, post.status === 'published' ? '打开帖子详情' : null, 'clamp-2')}
          ${post.status !== 'published' ? chip(post.status) : ''}
        </div>
        <p class="mca-meta">${post.likes} 赞 · ${post.comments} 评论 · ${esc(post.time)}</p>
        ${post.reason ? `<p class="mca-reason">${esc(post.reason)}</p>` : ''}
      </div>
      <div class="mca-actions">${iconBtn('pencil', '编辑帖子')}${iconBtn('trash-2', '删除帖子', 'danger')}</div>
    </article>`;
  }

  function productRowA(product) {
    const note = product.priceNote ? ` · ${product.priceNote}` : '';
    return `<article class="mca-row">
      ${thumb(product.cover, 'tag')}
      <div class="mca-main">
        <div class="mca-title-line">
          ${titleHtml(product.title, product.status === 'published' ? '打开商品详情' : null, 'clamp-1')}
          ${product.status !== 'published' ? chip(product.status) : ''}
        </div>
        <p class="mca-meta"><b class="mc-price">${esc(product.price)}</b> · ${typeLabel(product.type)}${esc(note)} · ${esc(product.time)}</p>
        ${product.reason ? `<p class="mca-reason">${esc(product.reason)}</p>` : ''}
      </div>
      <div class="mca-actions">${iconBtn('pencil', '编辑商品')}${iconBtn('trash-2', '删除商品', 'danger')}</div>
    </article>`;
  }

  function lostRowA(item) {
    return `<article class="mca-row">
      ${thumb(item.cover, 'search')}
      <div class="mca-main">
        <div class="mca-title-line">
          ${titleHtml(item.name, item.status === 'published' ? '打开失物详情' : null, 'clamp-1')}
          ${item.status !== 'published' ? chip(item.status) : ''}
        </div>
        <p class="mca-meta">${kindHtml(item.kind)} · ${esc(item.location)} · ${esc(item.handling)} · ${esc(item.time)}</p>
        ${item.reason ? `<p class="mca-reason">${esc(item.reason)}</p>` : ''}
      </div>
      <div class="mca-actions">${iconBtn('pencil', '编辑失物信息')}${iconBtn('trash-2', '删除失物信息', 'danger')}</div>
    </article>`;
  }

  function ratingRowA(rating) {
    return `<article class="mca-row">
      <span class="mca-score-tile"><b>${rating.score}</b><small>分</small></span>
      <div class="mca-main">
        <div class="mca-title-line">
          ${titleHtml(rating.name, '打开评分详情', 'clamp-1')}
          <span class="mc-chip neutral">${esc(rating.category)}</span>
        </div>
        ${rating.review ? `<p class="mca-excerpt clamp-2">${esc(rating.review)}</p>` : ''}
        <p class="mca-meta">${esc(rating.time)}</p>
      </div>
      <div class="mca-actions">${iconBtn('pencil', '修改评分')}${iconBtn('trash-2', '取消评分', 'danger')}</div>
    </article>`;
  }

  function appRowA(app) {
    const meta = catMeta(app.category);
    const action =
      app.status === 'pending'
        ? pillBtn('撤回', '撤回申请', 'outline sm')
        : app.status === 'rejected' || app.status === 'withdrawn'
          ? pillBtn('重新申请', '重新申请评分对象', 'outline sm brand-text')
          : '';
    return `<article class="mca-row">
      <span class="mca-cat-tile tone-${meta.tone}">${icon(meta.icon)}</span>
      <div class="mca-main">
        <div class="mca-title-line">
          ${titleHtml(app.name, app.status === 'active' ? '打开评分详情' : null, 'clamp-1')}
          ${chip(app.status, true)}
        </div>
        <p class="mca-meta">${esc(app.category)} · ${esc(app.time)}</p>
        ${app.reject_reason ? `<p class="mca-reason">${esc(app.reject_reason)}</p>` : ''}
      </div>
      <div class="mca-actions">${action}</div>
    </article>`;
  }

  function likeRowA(post) {
    return `<article class="mca-row">
      ${thumb(post.cover, 'file-text')}
      <div class="mca-main">
        <div class="mca-title-line">${titleHtml(post.title, '打开帖子详情', 'clamp-2')}</div>
        <p class="mca-excerpt clamp-1">${esc(post.excerpt)}</p>
        <p class="mca-meta">${esc(post.author)} · ${post.likes} 赞 · 点赞于 ${esc(post.time)}</p>
      </div>
    </article>`;
  }

  /* ============================================================
     B · 卡片网格
     ============================================================ */

  function renderB(platform, state) {
    const tabs = TABS.map((tab) => {
      const count = COUNTS[tab.key];
      const active = tab.key === state.tab;
      return `<button type="button" role="tab" aria-selected="${active}" class="mcb-tab${active ? ' is-active' : ''}" data-mc-tab="${tab.key}">${icon(tab.icon)}<span>${esc(tab.label)}</span>${count != null ? `<em>${count}</em>` : ''}</button>`;
    }).join('');

    const subbar =
      state.tab === 'ratings'
        ? `<div class="mcb-subbar">
            <span class="mcb-subbar-label">评分记录</span>
            <div class="mc-seg" role="group" aria-label="评分视图">
              <button type="button" class="${state.ratingView === 'ratings' ? 'is-active' : ''}" data-mc-rating-view="ratings">我的评分</button>
              <button type="button" class="${state.ratingView === 'applications' ? 'is-active' : ''}" data-mc-rating-view="applications">申请记录</button>
            </div>
          </div>`
        : '';

    return `<section class="mcb is-${platform}">
      <div class="mcb-head"><h2>我的内容</h2><span>${totalContent()} 条</span></div>
      <div class="mcb-tabs" role="tablist" aria-label="我的内容">${tabs}</div>
      ${subbar}
      ${gridB(state)}
    </section>`;
  }

  function gridB(state) {
    const { tab, ratingView, empty } = state;
    if (tab === 'ratings' && ratingView === 'applications') {
      if (empty || !APPS.length) return emptyState(tab, state, 'mcb-empty');
      return `<div class="mcb-grid">${APPS.map(appCardB).join('')}</div>${moreBtn('mcb-more')}`;
    }
    const items = { posts: POSTS, products: PRODUCTS, 'lost-found': LOST, ratings: RATINGS, likes: LIKES }[tab] || [];
    if (empty || !items.length) return emptyState(tab, state, 'mcb-empty');
    const renderers = {
      posts: postCardB,
      products: productCardB,
      'lost-found': lostCardB,
      ratings: ratingCardB,
      likes: likeCardB,
    };
    return `<div class="mcb-grid">${items.map((item) => renderers[tab](item)).join('')}</div>${moreBtn('mcb-more')}`;
  }

  function flagB(status) {
    if (status === 'published') return '';
    const meta = statusMeta(status);
    return `<span class="mcb-flag is-${meta.tone}">${esc(meta.label)}</span>`;
  }

  function postCardB(post) {
    const media = post.cover
      ? `<div class="mcb-media">
          <img src="${IMG_BASE}${esc(post.cover)}" alt="" loading="lazy">
          ${flagB(post.status)}
        </div>`
      : `<div class="mcb-media is-note tone-brand">
          <span class="mcb-media-tag">${icon('file-text')} 帖子</span>
          <p class="mcb-note-text">${esc(post.excerpt || post.title)}</p>
          ${flagB(post.status)}
        </div>`;
    return `<article class="mcb-card">
      ${media}
      <div class="mcb-body">
        <div class="mcb-title-line">${titleHtml(post.title, post.status === 'published' ? '打开帖子详情' : null, 'clamp-2')}</div>
        ${post.reason ? `<p class="mcb-reason">${esc(post.reason)}</p>` : ''}
        <div class="mcb-foot">
          <span class="mcb-meta">${esc(post.time)} · ${post.likes} 赞 · ${post.comments} 评论</span>
          <div class="mcb-actions">${iconBtn('pencil', '编辑帖子')}${iconBtn('trash-2', '删除帖子', 'danger')}</div>
        </div>
      </div>
    </article>`;
  }

  function productCardB(product) {
    const isBuy = product.type === 'buy';
    const media = product.cover
      ? `<div class="mcb-media">
          <img src="${IMG_BASE}${esc(product.cover)}" alt="" loading="lazy">
          ${flagB(product.status)}
        </div>`
      : `<div class="mcb-media is-note is-center tone-highlight">
          <span class="mcb-media-tag">${icon('tag')} ${typeLabel(product.type)}</span>
          <strong class="mcb-big">${esc(product.price)}</strong>
          <p class="mcb-note-sub">${esc(product.excerpt || '成色不限，价格可聊')}</p>
          ${flagB(product.status)}
        </div>`;
    const sub = product.cover
      ? `<p class="mcb-sub"><b class="mc-price">${esc(product.price)}</b><span>${typeLabel(product.type)}${product.priceNote ? ` · ${esc(product.priceNote)}` : ''}</span></p>`
      : product.priceNote
        ? `<p class="mcb-sub"><span>${typeLabel(product.type)} · ${esc(product.priceNote)}</span></p>`
        : '';
    return `<article class="mcb-card${isBuy ? ' is-buy' : ''}">
      ${media}
      <div class="mcb-body">
        <div class="mcb-title-line">${titleHtml(product.title, product.status === 'published' ? '打开商品详情' : null, 'clamp-2')}</div>
        ${sub}
        ${product.reason ? `<p class="mcb-reason">${esc(product.reason)}</p>` : ''}
        <div class="mcb-foot">
          <span class="mcb-meta">${esc(product.time)}</span>
          <div class="mcb-actions">${iconBtn('pencil', '编辑商品')}${iconBtn('trash-2', '删除商品', 'danger')}</div>
        </div>
      </div>
    </article>`;
  }

  function lostCardB(item) {
    const tone = item.kind === 'lost' ? 'warning' : 'success';
    const media = item.cover
      ? `<div class="mcb-media">
          <img src="${IMG_BASE}${esc(item.cover)}" alt="" loading="lazy">
          ${flagB(item.status)}
        </div>`
      : `<div class="mcb-media is-note is-center tone-${tone}">
          <span class="mcb-media-tag">${icon('search')} ${kindLabel(item.kind)}</span>
          <strong class="mcb-big-sm">${esc(item.name)}</strong>
          <p class="mcb-note-sub">${esc(item.location)}</p>
          ${flagB(item.status)}
        </div>`;
    return `<article class="mcb-card">
      ${media}
      <div class="mcb-body">
        <div class="mcb-title-line">${titleHtml(item.name, item.status === 'published' ? '打开失物详情' : null, 'clamp-1')}</div>
        <p class="mcb-sub">${kindHtml(item.kind)}<span>${esc(item.location)} · ${esc(item.handling)}</span></p>
        ${item.reason ? `<p class="mcb-reason">${esc(item.reason)}</p>` : ''}
        <div class="mcb-foot">
          <span class="mcb-meta">${esc(item.time)}</span>
          <div class="mcb-actions">${iconBtn('pencil', '编辑失物信息')}${iconBtn('trash-2', '删除失物信息', 'danger')}</div>
        </div>
      </div>
    </article>`;
  }

  function ratingCardB(rating) {
    const meta = catMeta(rating.category);
    const ticks = Array.from({ length: 10 }, (_, index) => `<span${index < rating.score ? ' class="is-on"' : ''}></span>`).join('');
    return `<article class="mcb-card">
      <div class="mcb-media is-score">
        <span class="mcb-media-tag">${icon(meta.icon)} ${esc(rating.category)}</span>
        <div class="mcb-score-big"><strong>${rating.score}</strong><span>分</span></div>
        <div class="mcb-ticks" aria-hidden="true">${ticks}</div>
      </div>
      <div class="mcb-body">
        <div class="mcb-title-line">${titleHtml(rating.name, '打开评分详情', 'clamp-1')}</div>
        ${rating.review ? `<p class="mcb-excerpt clamp-2">${esc(rating.review)}</p>` : ''}
        <div class="mcb-foot">
          <span class="mcb-meta">${esc(rating.time)}</span>
          <div class="mcb-actions">${iconBtn('pencil', '修改评分')}${iconBtn('trash-2', '取消评分', 'danger')}</div>
        </div>
      </div>
    </article>`;
  }

  function likeCardB(post) {
    const media = post.cover
      ? `<div class="mcb-media">
          <img src="${IMG_BASE}${esc(post.cover)}" alt="" loading="lazy">
        </div>`
      : `<div class="mcb-media is-note">
          <span class="mcb-media-tag">${icon('heart')} 点赞</span>
          <p class="mcb-note-text">${esc(post.excerpt)}</p>
        </div>`;
    const excerpt = post.cover ? `<p class="mcb-excerpt clamp-2">${esc(post.excerpt)}</p>` : '';
    return `<article class="mcb-card">
      ${media}
      <div class="mcb-body">
        <div class="mcb-title-line">${titleHtml(post.title, '打开帖子详情', 'clamp-2')}</div>
        ${excerpt}
        <div class="mcb-foot">
          <span class="mcb-meta">${esc(post.author)} · ${post.likes} 赞 · 点赞于 ${esc(post.time)}</span>
        </div>
      </div>
    </article>`;
  }

  function appCardB(app) {
    const meta = catMeta(app.category);
    const action =
      app.status === 'pending'
        ? pillBtn('撤回', '撤回申请', 'outline sm')
        : app.status === 'rejected' || app.status === 'withdrawn'
          ? pillBtn('重新申请', '重新申请评分对象', 'outline sm brand-text')
          : '';
    const note = app.reject_reason
      ? `<p class="mcb-reason">${esc(app.reject_reason)}</p>`
      : app.reason
        ? `<p class="mcb-excerpt clamp-2">${esc(app.reason)}</p>`
        : '';
    return `<article class="mcb-card is-app">
      <div class="mcb-app-head">
        <span class="mcb-app-ico tone-${meta.tone}">${icon(meta.icon)}</span>
        <span class="mcb-app-cat">${esc(app.category)}</span>
        <span class="mcb-app-status">${chip(app.status, true)}</span>
      </div>
      <div class="mcb-body">
        <div class="mcb-title-line">${titleHtml(app.name, app.status === 'active' ? '打开评分详情' : null, 'clamp-1')}</div>
        ${note}
        <div class="mcb-foot">
          <span class="mcb-meta">${esc(app.time)}</span>
          <div class="mcb-actions">${action}</div>
        </div>
      </div>
    </article>`;
  }

  /* ============================================================
     C · 纸页索引
     ============================================================ */

  function renderC(platform, state) {
    const nav = TABS.map((tab) => {
      const count = COUNTS[tab.key];
      const active = tab.key === state.tab;
      return `<button type="button" role="tab" aria-selected="${active}" class="mcc-nav-item${active ? ' is-active' : ''}" data-mc-tab="${tab.key}">${icon(tab.icon)}<span>${esc(tab.label)}</span>${count != null ? `<em>${count}</em>` : ''}</button>`;
    }).join('');

    const count = COUNTS[state.tab];
    const headRight =
      state.tab === 'ratings'
        ? `<div class="mcc-seg" role="group" aria-label="评分视图">
            <button type="button" class="${state.ratingView === 'ratings' ? 'is-active' : ''}" data-mc-rating-view="ratings">我的评分</button>
            <button type="button" class="${state.ratingView === 'applications' ? 'is-active' : ''}" data-mc-rating-view="applications">申请记录</button>
          </div>`
        : `<span class="mcc-body-count">${count != null ? `${count} 条` : '最近点赞'}</span>`;

    return `<section class="mc-card mcc is-${platform}">
      <aside class="mcc-rail">
        <div class="mcc-rail-head"><h2>我的内容</h2><span>共 ${totalContent()} 条</span></div>
        <div class="mcc-nav" role="tablist" aria-label="我的内容">${nav}</div>
      </aside>
      <div class="mcc-body">
        <div class="mcc-body-head"><h3>${esc(tabLabel(state.tab))}</h3>${headRight}</div>
        ${listC(state)}
      </div>
    </section>`;
  }

  function listC(state) {
    const { tab, ratingView, empty } = state;
    if (tab === 'ratings' && ratingView === 'applications') {
      if (empty || !APPS.length) return emptyState(tab, state, 'mcc-empty');
      return `<div class="mcc-list">${APPS.map(appRowC).join('')}${moreBtn('mcc-more')}</div>`;
    }
    const items = { posts: POSTS, products: PRODUCTS, 'lost-found': LOST, ratings: RATINGS, likes: LIKES }[tab] || [];
    if (empty || !items.length) return emptyState(tab, state, 'mcc-empty');
    const renderers = {
      posts: postRowC,
      products: productRowC,
      'lost-found': lostRowC,
      ratings: ratingRowC,
      likes: likeRowC,
    };
    return `<div class="mcc-list">${items.map((item) => renderers[tab](item)).join('')}${moreBtn('mcc-more')}</div>`;
  }

  function postRowC(post) {
    const side = `<div class="mcc-side">${post.cover ? thumb(post.cover, 'file-text') : ''}</div>`;
    return `<article class="mcc-row">
      ${dateBlock(post)}
      <div class="mcc-main">
        <div class="mcc-title-line">
          ${titleHtml(post.title, post.status === 'published' ? '打开帖子详情' : null, 'clamp-2')}
          ${post.status !== 'published' ? chip(post.status) : ''}
        </div>
        ${post.excerpt ? `<p class="mcc-excerpt clamp-2">${esc(post.excerpt)}</p>` : ''}
        ${post.reason ? `<p class="mcc-reason">${esc(post.reason)}</p>` : ''}
        <div class="mcc-meta">
          <span>${post.likes} 赞 · ${post.comments} 评论 · ${esc(post.time)}</span>
          <span class="mcc-row-actions">${actBtn('编辑', '编辑帖子')}${actBtn('删除', '删除帖子', 'danger')}</span>
        </div>
      </div>
      ${side}
    </article>`;
  }

  function productRowC(product) {
    const side = `<div class="mcc-side">${product.cover ? thumb(product.cover, 'tag') : ''}</div>`;
    const note = product.priceNote ? ` · ${product.priceNote}` : '';
    return `<article class="mcc-row">
      ${dateBlock(product)}
      <div class="mcc-main">
        <div class="mcc-title-line">
          ${titleHtml(product.title, product.status === 'published' ? '打开商品详情' : null, 'clamp-1')}
          ${product.status !== 'published' ? chip(product.status) : ''}
        </div>
        ${product.excerpt ? `<p class="mcc-excerpt clamp-2">${esc(product.excerpt)}</p>` : ''}
        ${product.reason ? `<p class="mcc-reason">${esc(product.reason)}</p>` : ''}
        <div class="mcc-meta">
          <span><b class="mc-price">${esc(product.price)}</b> · ${typeLabel(product.type)}${esc(note)} · ${esc(product.time)}</span>
          <span class="mcc-row-actions">${actBtn('编辑', '编辑商品')}${actBtn('删除', '删除商品', 'danger')}</span>
        </div>
      </div>
      ${side}
    </article>`;
  }

  function lostRowC(item) {
    const side = `<div class="mcc-side">${item.cover ? thumb(item.cover, 'search') : ''}</div>`;
    return `<article class="mcc-row">
      ${dateBlock(item)}
      <div class="mcc-main">
        <div class="mcc-title-line">
          ${titleHtml(item.name, item.status === 'published' ? '打开失物详情' : null, 'clamp-1')}
          ${item.status !== 'published' ? chip(item.status) : ''}
        </div>
        ${item.reason ? `<p class="mcc-reason">${esc(item.reason)}</p>` : ''}
        <div class="mcc-meta">
          <span>${kindHtml(item.kind)} · ${esc(item.location)} · ${esc(item.handling)} · ${esc(item.time)}</span>
          <span class="mcc-row-actions">${actBtn('编辑', '编辑失物信息')}${actBtn('删除', '删除失物信息', 'danger')}</span>
        </div>
      </div>
      ${side}
    </article>`;
  }

  function ratingRowC(rating) {
    const side = `<div class="mcc-side"><span class="mcc-score-stamp"><b>${rating.score}</b><small>分</small></span></div>`;
    return `<article class="mcc-row">
      ${dateBlock(rating)}
      <div class="mcc-main">
        <div class="mcc-title-line">
          ${titleHtml(rating.name, '打开评分详情', 'clamp-1')}
          <span class="mc-chip neutral">${esc(rating.category)}</span>
        </div>
        ${rating.review ? `<p class="mcc-excerpt clamp-2">${esc(rating.review)}</p>` : ''}
        <div class="mcc-meta">
          <span>${esc(rating.time)}</span>
          <span class="mcc-row-actions">${actBtn('改分', '修改评分')}${actBtn('取消', '取消评分', 'danger')}</span>
        </div>
      </div>
      ${side}
    </article>`;
  }

  function appRowC(app) {
    const action =
      app.status === 'pending'
        ? `<span class="mcc-row-actions">${actBtn('撤回', '撤回申请')}</span>`
        : app.status === 'rejected' || app.status === 'withdrawn'
          ? `<span class="mcc-row-actions">${actBtn('重新申请', '重新申请评分对象')}</span>`
          : '';
    return `<article class="mcc-row">
      ${dateBlock(app)}
      <div class="mcc-main">
        <div class="mcc-title-line">
          ${titleHtml(app.name, app.status === 'active' ? '打开评分详情' : null, 'clamp-1')}
          ${chip(app.status, true)}
        </div>
        ${app.reject_reason ? `<p class="mcc-reason">${esc(app.reject_reason)}</p>` : app.reason ? `<p class="mcc-excerpt clamp-2">${esc(app.reason)}</p>` : ''}
        <div class="mcc-meta">
          <span>${esc(app.category)} · ${esc(app.time)}</span>
          ${action}
        </div>
      </div>
      <div class="mcc-side"></div>
    </article>`;
  }

  function likeRowC(post) {
    const side = `<div class="mcc-side">${post.cover ? thumb(post.cover, 'file-text') : ''}</div>`;
    return `<article class="mcc-row">
      ${dateBlock(post)}
      <div class="mcc-main">
        <div class="mcc-title-line">${titleHtml(post.title, '打开帖子详情', 'clamp-2')}</div>
        <p class="mcc-excerpt clamp-2">${esc(post.excerpt)}</p>
        <div class="mcc-meta">
          <span>${esc(post.author)} · ${post.likes} 赞 · 点赞于 ${esc(post.time)}</span>
        </div>
      </div>
      ${side}
    </article>`;
  }

  /* ============================================================
     D · 管理清单
     ============================================================ */

  function renderD(platform, state) {
    const tiles = TABS.map((tab) => {
      const count = COUNTS[tab.key];
      const active = tab.key === state.tab;
      return `<button type="button" role="tab" aria-selected="${active}" class="mcd-tile${active ? ' is-active' : ''}" data-mc-tab="${tab.key}">
        <span class="mcd-tile-ico">${icon(tab.icon)}</span>
        <span class="mcd-tile-val">${count != null ? count : icon('heart')}</span>
        <span class="mcd-tile-label">${esc(tab.label)}</span>
      </button>`;
    }).join('');

    const subbar =
      state.tab === 'ratings'
        ? `<div class="mcd-subbar">
            <span class="mcd-subbar-label">评分记录</span>
            <div class="mc-seg" role="group" aria-label="评分视图">
              <button type="button" class="${state.ratingView === 'ratings' ? 'is-active' : ''}" data-mc-rating-view="ratings">我的评分</button>
              <button type="button" class="${state.ratingView === 'applications' ? 'is-active' : ''}" data-mc-rating-view="applications">申请记录</button>
            </div>
          </div>`
        : '';

    return `<section class="mc-card mcd is-${platform}">
      <div class="mcd-head"><h2>我的内容</h2><span>${totalContent()} 条</span></div>
      <div class="mcd-tiles" role="tablist" aria-label="我的内容">${tiles}</div>
      ${subbar}
      ${platform === 'mobile' ? mobileListD(state) : tableD(state)}
    </section>`;
  }

  function tableD(state) {
    const { tab, ratingView, empty } = state;
    if (tab === 'ratings' && ratingView === 'applications') {
      if (empty || !APPS.length) return emptyState(tab, state, 'mcd-empty');
      const head = ['评分对象', '状态', '分类', '提交时间', '操作'];
      return `<div class="mcd-table">
        <div class="mcd-thead">${head.map((item) => `<span>${item}</span>`).join('')}</div>
        <div class="mcd-tbody">${APPS.map(appRowD).join('')}</div>
        ${moreBtn('mcd-more')}
      </div>`;
    }
    if (tab === 'ratings') {
      if (empty || !RATINGS.length) return emptyState(tab, state, 'mcd-empty');
      const head = ['评分对象', '评分', '分类', '更新时间', '操作'];
      return `<div class="mcd-table">
        <div class="mcd-thead">${head.map((item) => `<span>${item}</span>`).join('')}</div>
        <div class="mcd-tbody">${RATINGS.map(ratingRowD).join('')}</div>
        ${moreBtn('mcd-more')}
      </div>`;
    }
    if (tab === 'likes') {
      if (empty || !LIKES.length) return emptyState(tab, state, 'mcd-empty');
      const head = ['帖子', '作者', '获赞', '点赞时间'];
      return `<div class="mcd-table">
        <div class="mcd-thead is-likes">${head.map((item) => `<span>${item}</span>`).join('')}</div>
        <div class="mcd-tbody">${LIKES.map(likeRowD).join('')}</div>
        ${moreBtn('mcd-more')}
      </div>`;
    }
    const config = {
      posts: {
        items: POSTS,
        head: ['内容', '状态', '数据', '更新时间', '操作'],
        row: postRowD,
      },
      products: {
        items: PRODUCTS,
        head: ['内容', '状态', '价格', '更新时间', '操作'],
        row: productRowD,
      },
      'lost-found': {
        items: LOST,
        head: ['内容', '状态', '处理方式', '更新时间', '操作'],
        row: lostRowD,
      },
    }[tab];
    if (empty || !config.items.length) return emptyState(tab, state, 'mcd-empty');
    return `<div class="mcd-table">
      <div class="mcd-thead">${config.head.map((item) => `<span>${item}</span>`).join('')}</div>
      <div class="mcd-tbody">${config.items.map((item) => config.row(item)).join('')}</div>
      ${moreBtn('mcd-more')}
    </div>`;
  }

  function rowD(cells, cls) {
    return `<article class="mcd-row${cls ? ' ' + cls : ''}">${cells}</article>`;
  }

  function mainCellD(cover, iconName, title, toast, sub, subDanger) {
    return `<div class="mcd-cell-main">
      ${thumb(cover, iconName)}
      <div class="mcd-cell-text">
        ${titleHtml(title, toast, 'clamp-1')}
        ${sub ? `<p class="mcd-sub${subDanger ? ' is-danger' : ''}">${esc(sub)}</p>` : ''}
      </div>
    </div>`;
  }

  function actionsCellD(buttons) {
    return `<div class="mcd-cell-actions">${buttons}</div>`;
  }

  function postRowD(post) {
    return rowD(`
      ${mainCellD(post.cover, 'file-text', post.title, post.status === 'published' ? '打开帖子详情' : null, post.reason || post.excerpt, Boolean(post.reason))}
      <div class="mcd-cell-status">${statusDot(post.status)}</div>
      <div class="mcd-cell-data"><span class="mcd-data">${post.likes} 赞 · ${post.comments} 评</span></div>
      <div class="mcd-cell-time"><span class="mcd-time">${esc(post.time)}</span></div>
      ${actionsCellD(actBtn('编辑', '编辑帖子') + actBtn('删除', '删除帖子', 'danger'))}
    `);
  }

  function productRowD(product) {
    const data = `<b class="mc-price">${esc(product.price)}</b> · ${typeLabel(product.type)}`;
    return rowD(`
      ${mainCellD(product.cover, 'tag', product.title, product.status === 'published' ? '打开商品详情' : null, product.reason, Boolean(product.reason))}
      <div class="mcd-cell-status">${statusDot(product.status)}</div>
      <div class="mcd-cell-data"><span class="mcd-data">${data}</span></div>
      <div class="mcd-cell-time"><span class="mcd-time">${esc(product.time)}</span></div>
      ${actionsCellD(actBtn('编辑', '编辑商品') + actBtn('删除', '删除商品', 'danger'))}
    `);
  }

  function lostRowD(item) {
    const sub = `${kindLabel(item.kind)} · ${item.location}${item.reason ? ` · ${item.reason}` : ''}`;
    return rowD(`
      ${mainCellD(item.cover, 'search', item.name, item.status === 'published' ? '打开失物详情' : null, sub, Boolean(item.reason))}
      <div class="mcd-cell-status">${statusDot(item.status)}</div>
      <div class="mcd-cell-data"><span class="mcd-data">${esc(item.handling)}</span></div>
      <div class="mcd-cell-time"><span class="mcd-time">${esc(item.time)}</span></div>
      ${actionsCellD(actBtn('编辑', '编辑失物信息') + actBtn('删除', '删除失物信息', 'danger'))}
    `);
  }

  function ratingRowD(rating) {
    const meta = catMeta(rating.category);
    return rowD(`
      <div class="mcd-cell-main">
        <span class="mcd-cat-ico tone-${meta.tone}">${icon(meta.icon)}</span>
        <div class="mcd-cell-text">
          ${titleHtml(rating.name, '打开评分详情', 'clamp-1')}
          ${rating.review ? `<p class="mcd-sub">${esc(rating.review)}</p>` : ''}
        </div>
      </div>
      <div class="mcd-cell-data"><span class="mcd-score"><b>${rating.score}</b> 分</span></div>
      <div class="mcd-cell-data"><span class="mcd-data">${esc(rating.category)}</span></div>
      <div class="mcd-cell-time"><span class="mcd-time">${esc(rating.time)}</span></div>
      ${actionsCellD(actBtn('改分', '修改评分') + actBtn('取消', '取消评分', 'danger'))}
    `);
  }

  function appRowD(app) {
    const meta = catMeta(app.category);
    const action =
      app.status === 'pending'
        ? actBtn('撤回', '撤回申请')
        : app.status === 'rejected' || app.status === 'withdrawn'
          ? actBtn('重新申请', '重新申请评分对象')
          : '';
    return rowD(`
      <div class="mcd-cell-main">
        <span class="mcd-cat-ico tone-${meta.tone}">${icon(meta.icon)}</span>
        <div class="mcd-cell-text">
          ${titleHtml(app.name, app.status === 'active' ? '打开评分详情' : null, 'clamp-1')}
          ${app.reject_reason ? `<p class="mcd-sub is-danger">${esc(app.reject_reason)}</p>` : app.reason ? `<p class="mcd-sub">${esc(app.reason)}</p>` : ''}
        </div>
      </div>
      <div class="mcd-cell-status">${statusDot(app.status, true)}</div>
      <div class="mcd-cell-data"><span class="mcd-data">${esc(app.category)}</span></div>
      <div class="mcd-cell-time"><span class="mcd-time">${esc(app.time)}</span></div>
      ${actionsCellD(action)}
    `);
  }

  function likeRowD(post) {
    return rowD(`
      ${mainCellD(post.cover, 'file-text', post.title, '打开帖子详情', post.excerpt)}
      <div class="mcd-cell-data"><span class="mcd-data">${esc(post.author)}</span></div>
      <div class="mcd-cell-data"><span class="mcd-data">${post.likes} 赞</span></div>
      <div class="mcd-cell-time"><span class="mcd-time">${esc(post.time)}</span></div>
    `, 'is-likes');
  }

  function mobileListD(state) {
    const { tab, ratingView, empty } = state;
    if (tab === 'ratings' && ratingView === 'applications') {
      if (empty || !APPS.length) return emptyState(tab, state, 'mcd-empty');
      return `<div class="mcd-mlist">${APPS.map(appMobileD).join('')}${moreBtn('mcd-more')}</div>`;
    }
    if (tab === 'ratings') {
      if (empty || !RATINGS.length) return emptyState(tab, state, 'mcd-empty');
      return `<div class="mcd-mlist">${RATINGS.map(ratingMobileD).join('')}${moreBtn('mcd-more')}</div>`;
    }
    if (tab === 'likes') {
      if (empty || !LIKES.length) return emptyState(tab, state, 'mcd-empty');
      return `<div class="mcd-mlist">${LIKES.map(likeMobileD).join('')}${moreBtn('mcd-more')}</div>`;
    }
    const items = { posts: POSTS, products: PRODUCTS, 'lost-found': LOST }[tab] || [];
    if (empty || !items.length) return emptyState(tab, state, 'mcd-empty');
    const renderers = { posts: postMobileD, products: productMobileD, 'lost-found': lostMobileD };
    return `<div class="mcd-mlist">${items.map((item) => renderers[tab](item)).join('')}${moreBtn('mcd-more')}</div>`;
  }

  function postMobileD(post) {
    return `<article class="mcd-mrow">
      <div class="mcd-mtop">
        ${thumb(post.cover, 'file-text')}
        <div class="mcd-mtext">
          ${titleHtml(post.title, post.status === 'published' ? '打开帖子详情' : null, 'clamp-2')}
          <div class="mcd-mmeta-line">${statusDot(post.status)}<span class="mcd-mtime">${esc(post.time)}</span></div>
        </div>
      </div>
      ${post.reason ? `<p class="mcd-reason">${esc(post.reason)}</p>` : ''}
      <div class="mcd-mfoot">
        <span class="mcd-data">${post.likes} 赞 · ${post.comments} 评论</span>
        <div class="mcd-mactions">${pillBtn('编辑', '编辑帖子', 'outline sm')}${pillBtn('删除', '删除帖子', 'outline sm danger-text')}</div>
      </div>
    </article>`;
  }

  function productMobileD(product) {
    return `<article class="mcd-mrow">
      <div class="mcd-mtop">
        ${thumb(product.cover, 'tag')}
        <div class="mcd-mtext">
          ${titleHtml(product.title, product.status === 'published' ? '打开商品详情' : null, 'clamp-2')}
          <div class="mcd-mmeta-line">${statusDot(product.status)}<span class="mcd-mtime">${esc(product.time)}</span></div>
        </div>
      </div>
      ${product.reason ? `<p class="mcd-reason">${esc(product.reason)}</p>` : ''}
      <div class="mcd-mfoot">
        <span class="mcd-data"><b class="mc-price">${esc(product.price)}</b> · ${typeLabel(product.type)}</span>
        <div class="mcd-mactions">${pillBtn('编辑', '编辑商品', 'outline sm')}${pillBtn('删除', '删除商品', 'outline sm danger-text')}</div>
      </div>
    </article>`;
  }

  function lostMobileD(item) {
    return `<article class="mcd-mrow">
      <div class="mcd-mtop">
        ${thumb(item.cover, 'search')}
        <div class="mcd-mtext">
          ${titleHtml(item.name, item.status === 'published' ? '打开失物详情' : null, 'clamp-1')}
          <div class="mcd-mmeta-line">${statusDot(item.status)}<span class="mcd-mtime">${esc(item.time)}</span></div>
        </div>
      </div>
      ${item.reason ? `<p class="mcd-reason">${esc(item.reason)}</p>` : ''}
      <div class="mcd-mfoot">
        <span class="mcd-data">${kindHtml(item.kind)} · ${esc(item.location)} · ${esc(item.handling)}</span>
        <div class="mcd-mactions">${pillBtn('编辑', '编辑失物信息', 'outline sm')}${pillBtn('删除', '删除失物信息', 'outline sm danger-text')}</div>
      </div>
    </article>`;
  }

  function ratingMobileD(rating) {
    const meta = catMeta(rating.category);
    return `<article class="mcd-mrow">
      <div class="mcd-mtop">
        <span class="mcd-cat-ico tone-brand mcd-mscore"><b>${rating.score}</b><small>分</small></span>
        <div class="mcd-mtext">
          ${titleHtml(rating.name, '打开评分详情', 'clamp-1')}
          <div class="mcd-mmeta-line"><span class="mc-chip neutral">${esc(rating.category)}</span><span class="mcd-mtime">${esc(rating.time)}</span></div>
        </div>
      </div>
      ${rating.review ? `<p class="mcd-mexcerpt">${esc(rating.review)}</p>` : ''}
      <div class="mcd-mfoot">
        <span class="mcd-data">${icon(meta.icon)} ${esc(rating.category)}</span>
        <div class="mcd-mactions">${pillBtn('改分', '修改评分', 'outline sm')}${pillBtn('取消', '取消评分', 'outline sm danger-text')}</div>
      </div>
    </article>`;
  }

  function appMobileD(app) {
    const meta = catMeta(app.category);
    const action =
      app.status === 'pending'
        ? pillBtn('撤回', '撤回申请', 'outline sm')
        : app.status === 'rejected' || app.status === 'withdrawn'
          ? pillBtn('重新申请', '重新申请评分对象', 'outline sm brand-text')
          : '';
    return `<article class="mcd-mrow">
      <div class="mcd-mtop">
        <span class="mcd-cat-ico tone-${meta.tone}">${icon(meta.icon)}</span>
        <div class="mcd-mtext">
          ${titleHtml(app.name, app.status === 'active' ? '打开评分详情' : null, 'clamp-1')}
          <div class="mcd-mmeta-line">${statusDot(app.status, true)}<span class="mcd-mtime">${esc(app.time)}</span></div>
        </div>
      </div>
      ${app.reject_reason ? `<p class="mcd-reason">${esc(app.reject_reason)}</p>` : app.reason ? `<p class="mcd-mexcerpt">${esc(app.reason)}</p>` : ''}
      <div class="mcd-mfoot">
        <span class="mcd-data">${esc(app.category)}</span>
        <div class="mcd-mactions">${action}</div>
      </div>
    </article>`;
  }

  function likeMobileD(post) {
    return `<article class="mcd-mrow">
      <div class="mcd-mtop">
        ${thumb(post.cover, 'file-text')}
        <div class="mcd-mtext">
          ${titleHtml(post.title, '打开帖子详情', 'clamp-2')}
          <div class="mcd-mmeta-line"><span class="mcd-mtime">${esc(post.author)} · ${post.likes} 赞 · 点赞于 ${esc(post.time)}</span></div>
        </div>
      </div>
      <p class="mcd-mexcerpt">${esc(post.excerpt)}</p>
    </article>`;
  }

  /* ============================================================
     分发与绑定
     ============================================================ */

  function normalizeState(state) {
    const input = state || {};
    const tabValid = TABS.some((tab) => tab.key === input.tab);
    return {
      tab: tabValid ? input.tab : 'posts',
      ratingView: input.ratingView === 'applications' ? 'applications' : 'ratings',
      empty: Boolean(input.empty),
    };
  }

  function renderScheme(schemeKey, platform, state) {
    const safe = normalizeState(state);
    if (schemeKey === 'me-b') return renderB(platform, safe);
    if (schemeKey === 'me-c') return renderC(platform, safe);
    if (schemeKey === 'me-d') return renderD(platform, safe);
    return renderA(platform, safe);
  }

  function render(schemeKey, platform, state) {
    const inner = renderScheme(schemeKey, platform, state);
    if (platform === 'mobile') {
      return `<div class="mc-root is-mobile">
        ${renderMobileHeader()}
        <div class="mc-mob-content">${inner}</div>
      </div>`;
    }
    return `<div class="mc-root is-desktop">
      <header class="mc-desk-title"><h1>我的</h1></header>
      <div class="mc-desk-grid">
        ${renderAside()}
        <div class="mc-desk-main">${inner}</div>
      </div>
    </div>`;
  }

  function bind(frameEl, getState, setState) {
    frameEl.addEventListener('click', (event) => {
      const tabButton = event.target.closest('[data-mc-tab]');
      if (tabButton) {
        setState({ ...getState(), tab: tabButton.dataset.mcTab, ratingView: 'ratings' });
        return;
      }
      const viewButton = event.target.closest('[data-mc-rating-view]');
      if (viewButton) {
        setState({ ...getState(), ratingView: viewButton.dataset.mcRatingView });
      }
    });
  }

  let toastTimer = null;

  function showToast(message) {
    let toast = document.querySelector('.mc-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'mc-toast';
      toast.setAttribute('role', 'status');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-show'), 1800);
  }

  document.addEventListener('click', (event) => {
    const target = event.target.closest('[data-action="toast"]');
    if (!target) return;
    showToast(target.dataset.toast || '原型演示');
  });

  window.MeContentPrototype = {
    SCHEMES,
    render,
    bind,
    showToast,
    icon,
  };
})();
