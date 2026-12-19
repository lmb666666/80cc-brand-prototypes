(function () {
  const P = window.Proto;
  const customLabels = window.SCHEME_A_LABELS || {};
  const filters = [
    ['all', '全部'],
    ['post', '帖子'],
    ['product', '市场'],
    ['lost', '失物'],
    ['rating', '评分'],
  ].map(([key, label]) => [key, customLabels[key] || label]);
  const singleLinks = {
    all: ['模块单页', '打开模块目录（保留现有单页）'],
    post: ['发帖墙', '进入发帖墙单页（保留现有）'],
    product: ['交易市场', '进入交易市场单页（保留现有）'],
    lost: ['失物招领', '进入失物招领单页（保留现有）'],
    rating: ['评分榜', '进入评分榜单页（保留现有）'],
  };

  let active = 'all';
  let visible = 8;

  const feedEl = document.getElementById('a-feed');
  const chipsEl = document.getElementById('a-chips');
  const moreBtn = document.getElementById('a-more');
  const singleLink = document.getElementById('a-single-link');
  const railEl = document.getElementById('a-rail');
  const modsEl = document.getElementById('a-mods');

  const moduleTiles = [
    { type: 'post', unit: '帖' },
    { type: 'product', unit: '件' },
    { type: 'lost', unit: '条' },
    { type: 'rating', unit: '个' },
  ];

  if (modsEl) {
    modsEl.innerHTML = moduleTiles
      .map(({ type, unit }) => {
        const meta = P.TYPE[type];
        return `<a class="a-sum-item" href="#" data-toast="${meta.toast}">
          <span class="a-sum-label">
            <span class="a-sum-dot ${meta.tone}">${P.icon(meta.icon)}</span>
            <span>${meta.label}</span>
          </span>
          <span class="a-sum-num">${P.DATA.count(type)}<small>${unit}</small></span>
        </a>`;
      })
      .join('');
  }

  function typeBadge(type) {
    const meta = P.TYPE[type];
    return `<span class="a-type-badge ${meta.tone}">${P.icon(meta.icon)}<span>${meta.label}</span></span>`;
  }

  function authorHead(item) {
    return `<div class="a-card-head">
      <span class="avatar md" aria-hidden="true">${P.icon('user-round')}</span>
      <span class="a-author">${item.author}</span>
      <span class="a-sep">·</span>
      <span class="a-time">${item.time}</span>
      <span class="a-head-end">${typeBadge(item.type)}</span>
    </div>`;
  }

  function ratingHead(item) {
    return `<div class="a-card-head">
      ${typeBadge('rating')}
      <span class="a-sep">·</span>
      <span class="a-category">${item.category}</span>
      <span class="a-time a-head-end">${item.time}</span>
    </div>`;
  }

  function postMedia(item) {
    const images = item.images || [];
    if (!images.length) return '';
    if (images.length === 1) {
      return `<div class="a-media"><div class="a-media-one"><img src="assets/img/${images[0]}" alt="" loading="lazy"></div></div>`;
    }
    const shown = images.slice(0, 3);
    const extra = images.length - 3;
    return `<div class="a-media">
      <div class="a-media-grid cols-${Math.min(images.length, 3)}">
        ${shown
          .map(
            (img, index) => `<div class="a-media-cell">
              <img src="assets/img/${img}" alt="" loading="lazy">
              ${index === 2 && extra > 0 ? `<span class="a-media-more">+${extra}</span>` : ''}
            </div>`,
          )
          .join('')}
      </div>
    </div>`;
  }

  function postCard(item) {
    return `<a class="a-card" href="#" data-toast="${P.itemToast(item)}">
      ${authorHead(item)}
      <h2 class="a-post-title">${item.title}</h2>
      <p class="a-post-excerpt">${item.excerpt}</p>
      ${postMedia(item)}
      <div class="a-post-foot">
        <span class="a-stat">${P.icon('heart')}<span class="tnum">${item.likes}</span></span>
        <span class="a-stat">${P.icon('message-circle')}<span class="tnum">${item.comments}</span></span>
      </div>
    </a>`;
  }

  function productCard(item) {
    return `<a class="a-card" href="#" data-toast="${P.itemToast(item)}">
      ${authorHead(item)}
      <div class="a-product-row">
        <div class="a-product-main">
          <div class="a-badges">${P.productBadge(item)}</div>
          <h2 class="a-product-title">${item.title}</h2>
          <div class="a-price">${P.formatPrice(item)}${item.negotiable ? '<small>可议</small>' : ''}</div>
        </div>
        <div class="a-thumb"><img src="assets/img/${item.image}" alt="" loading="lazy"></div>
      </div>
    </a>`;
  }

  function lostCard(item) {
    return `<a class="a-card" href="#" data-toast="${P.itemToast(item)}">
      ${authorHead(item)}
      <div class="a-lost-row">
        <div class="a-thumb sm"><img src="assets/img/${item.image}" alt="" loading="lazy"></div>
        <div class="a-lost-main">
          <h2 class="a-lost-title">${P.lostBadge(item)}<span>${item.item}</span></h2>
          <p class="a-meta-line">
            ${P.icon('map-pin')}<span class="ellip">${item.location}</span>
            <span class="dot">·</span>
            ${P.icon('clock')}<span class="ellip">${item.eventTime}</span>
          </p>
        </div>
      </div>
    </a>`;
  }

  function ratingCard(item) {
    return `<a class="a-card" href="#" data-toast="${P.itemToast(item)}">
      ${ratingHead(item)}
      <div class="a-rating-row">
        <div class="a-rating-main">
          <h2 class="a-rating-title">
            <span>${item.name}</span>
            ${item.rank ? `<span class="badge cat">总榜 #${item.rank}</span>` : ''}
          </h2>
          <p class="a-rating-excerpt">“${item.excerpt}”</p>
          <p class="a-rating-by">
            <span class="avatar xs" aria-hidden="true">${P.icon('user-round')}</span>
            <span class="a-by-name">${item.reviewer}</span>
            <span class="a-sep">·</span>
            <span>锐评</span>
          </p>
        </div>
        <div class="a-rating-score">
          <div class="a-score">${item.score.toFixed(1)}<small>/10</small></div>
          <div class="a-score-count">${item.count} 人评分</div>
        </div>
      </div>
    </a>`;
  }

  const cardFor = { post: postCard, product: productCard, lost: lostCard, rating: ratingCard };

  function renderChips() {
    chipsEl.innerHTML = filters
      .map(
        ([key, label]) => `<button
          class="chip${active === key ? ' active' : ''}"
          type="button"
          role="tab"
          aria-selected="${active === key}"
          data-filter="${key}"
        >${label}<span class="chip-count">${P.DATA.count(key)}</span></button>`,
      )
      .join('');
  }

  function renderRail() {
    const ratings = P.DATA.topRatings(5);
    const losts = P.DATA.items.filter((item) => item.type === 'lost').slice(0, 3);
    const products = P.DATA.items.filter((item) => item.type === 'product').slice(0, 3);
    railEl.innerHTML = `
      <section class="rail-card">
        <div class="rail-head">
          <h2 class="rail-title">${P.icon('trophy')}评分榜 · 总榜</h2>
          <a class="rail-more" href="#" data-toast="进入评分榜单页（保留现有）">完整榜单${P.icon('chevron-right')}</a>
        </div>
        ${ratings
          .map(
            (rating) => `<a class="rail-row" href="#" data-toast="${P.itemToast(rating)}">
              <span class="rank-no ${rating.rank === 1 ? 'top' : rating.rank <= 3 ? 'podium' : ''}">${rating.rank}</span>
              <span class="rail-main">
                <span class="rail-name">${rating.name}</span>
                <span class="rail-sub">${rating.category} · ${rating.count} 人评分</span>
              </span>
              <span class="rail-score">${rating.score.toFixed(1)}</span>
            </a>`,
          )
          .join('')}
      </section>
      <section class="rail-card">
        <div class="rail-head">
          <h2 class="rail-title">${P.icon('package')}失物招领 · 最新</h2>
          <a class="rail-more" href="#" data-toast="进入失物招领单页（保留现有）">全部失物${P.icon('chevron-right')}</a>
        </div>
        ${losts
          .map(
            (item) => `<a class="rail-row" href="#" data-toast="${P.itemToast(item)}">
              <span class="rail-thumb"><img src="assets/img/${item.image}" alt="" loading="lazy"></span>
              <span class="rail-main">
                <span class="rail-name">${item.item}</span>
                <span class="rail-sub">${P.lostBadge(item)}<span>${item.location}</span></span>
              </span>
            </a>`,
          )
          .join('')}
      </section>
      <section class="rail-card">
        <div class="rail-head">
          <h2 class="rail-title">${P.icon('store')}交易市场 · 新上</h2>
          <a class="rail-more" href="#" data-toast="进入交易市场单页（保留现有）">全部商品${P.icon('chevron-right')}</a>
        </div>
        ${products
          .map(
            (item) => `<a class="rail-row" href="#" data-toast="${P.itemToast(item)}">
              <span class="rail-thumb"><img src="assets/img/${item.image}" alt="" loading="lazy"></span>
              <span class="rail-main">
                <span class="rail-name">${item.title}</span>
                <span class="rail-sub">${item.author} · ${item.time}</span>
              </span>
              <span class="rail-price">${P.formatPrice(item)}</span>
            </a>`,
          )
          .join('')}
      </section>`;
  }

  function render() {
    renderChips();
    const items = P.DATA.byType(active);
    const shown = items.slice(0, visible);
    feedEl.innerHTML = shown.map((item) => cardFor[item.type](item)).join('');
    const remaining = items.length - shown.length;
    moreBtn.hidden = remaining <= 0;
    moreBtn.textContent = remaining > 0 ? `加载更多（剩余 ${remaining} 条）` : '加载更多';

    const [label, tip] = singleLinks[active];
    singleLink.querySelector('.single-label').textContent = label;
    singleLink.setAttribute('data-toast', tip);
  }

  chipsEl.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-filter]');
    if (!btn) return;
    const next = btn.getAttribute('data-filter');
    if (next === active) return;
    active = next;
    visible = 8;
    render();
  });

  moreBtn.addEventListener('click', () => {
    visible += 6;
    render();
  });

  renderRail();
  render();
})();