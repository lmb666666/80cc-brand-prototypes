/* ============================================================
   80CC · 首页重构 · 混合流深化公共脚本
   ============================================================ */
(function () {
  'use strict';
  const P = window.Proto;
  const items = P.DATA.items;
  const posts = items.filter((item) => item.type === 'post');

  // 贴吧式热议：回复权重高于点赞
  const hotPosts = posts
    .slice()
    .sort((a, b) => b.comments * 2 + b.likes - (a.comments * 2 + a.likes));

  function railHTML() {
    const ratings = P.DATA.topRatings(5);
    const losts = items.filter((item) => item.type === 'lost').slice(0, 3);
    const products = items.filter((item) => item.type === 'product').slice(0, 3);

    return `
      <section class="rail-card">
        <div class="rail-head">
          <h2 class="rail-title">${P.icon('flame')}校园热议榜</h2>
          <a class="rail-more" href="#" data-toast="进入发帖墙单页（保留现有）">更多帖子${P.icon('chevron-right')}</a>
        </div>
        ${hotPosts
          .slice(0, 5)
          .map(
            (post, index) => `<a class="rail-row" href="#" data-toast="${P.itemToast(post)}">
              <span class="rank-no ${index === 0 ? 'top' : index < 3 ? 'podium' : ''}">${index + 1}</span>
              <span class="rail-main">
                <span class="rail-name">${post.title}</span>
                <span class="rail-sub">${post.comments} 回复 · ${post.likes} 赞</span>
              </span>
            </a>`,
          )
          .join('')}
      </section>
      <section class="rail-card">
        <div class="rail-head">
          <h2 class="rail-title">${P.icon('trophy')}评分榜 · Top 5</h2>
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

  function barTag(type, label, clickable) {
    const meta = P.TYPE[type];
    const tag = clickable === false ? 'span' : 'button';
    const attrs = clickable === false
      ? ''
      : `type="button" data-toast="${meta.toast}"`;
    return `<${tag} class="bar-tag ${meta.tone}" ${attrs}>${P.icon(meta.icon)}<span>${label || meta.label}</span></${tag}>`;
  }

  function thumb(url, cls) {
    return `<span class="feed-thumb ${cls || ''}"><img src="assets/img/${url}" alt="" loading="lazy"></span>`;
  }

  function author(name) {
    return `<span class="meta-author">${P.avatar('xs')}<span>${name}</span></span>`;
  }

  function threadRow(item) {
    let top = barTag(item.type);
    let title = P.itemTitle(item);
    let excerpt = '';
    let info = '';
    let inside = '';
    let right = '';
    let footLeft = '';
    let footRight = '';

    if (item.type === 'post') {
      top += `<span class="thread-time">${item.time}</span>`;
      excerpt = item.excerpt;
      const images = item.images || [];
      if (images.length === 1) {
        right = thumb(images[0]);
      } else if (images.length > 1) {
        const shown = images.slice(0, 3);
        const extra = images.length - 3;
        inside = `<div class="thread-imgs">${shown
          .map(
            (img, index) => `<span class="cell"><img src="assets/img/${img}" alt="" loading="lazy">${
              index === 2 && extra > 0 ? `<span class="more">+${extra}</span>` : ''
            }</span>`,
          )
          .join('')}</div>`;
      }
      footLeft = author(item.author);
      footRight = `<span class="meta-reply">${P.icon('message-circle')}<span>${item.comments} 回复</span></span><span class="meta-stat">${P.icon('heart')}<span>${item.likes}</span></span>`;
    } else if (item.type === 'product') {
      top += `${P.productBadge(item)}<span class="thread-time">${item.time}</span>`;
      excerpt = item.desc;
      right = thumb(item.image, 'sq');
      footLeft = author(item.author);
      footRight = `<span class="meta-price">${P.formatPrice(item)}${
        item.negotiable ? '<small>可议</small>' : ''
      }</span>`;
    } else if (item.type === 'lost') {
      top += `${P.lostBadge(item)}<span class="thread-time">${item.time}</span>`;
      excerpt = item.desc;
      info = `<p class="thread-info">${P.icon('map-pin')}<span>${item.location}</span></p>`;
      right = thumb(item.image, 'sq');
      footLeft = author(item.author);
      footRight = `<span class="meta-stat">${P.icon('clock')}<span>${item.eventTime}</span></span>`;
    } else {
      top += `<span class="badge cat">${item.category}</span><span class="thread-time">${item.time}</span>`;
      title = item.name;
      excerpt = `“${item.excerpt}”`;
      footLeft = `<span class="meta-muted">锐评 · ${item.reviewer}</span>`;
      footRight = `<span class="meta-muted">总榜 #${item.rank}</span>`;
      right = `<span class="score-tile"><b>${item.score.toFixed(1)}<small>/10</small></b><span>${item.count} 人评分</span></span>`;
    }

    return `<article class="thread-row" role="link" tabindex="0" data-toast="${P.itemToast(item)}">
      <div class="thread-main">
        <div class="thread-top">${top}</div>
        <h2 class="thread-title">${title}</h2>
        ${excerpt ? `<p class="thread-excerpt">${excerpt}</p>` : ''}
        ${info}
        ${inside}
        <div class="feed-foot">
          ${footLeft}
          ${footRight ? `<span class="meta-right">${footRight}</span>` : ''}
        </div>
      </div>
      ${right ? `<div class="thread-right">${right}</div>` : ''}
    </article>`;
  }

  function moduleLink(type) {
    return P.TYPE[type].toast;
  }

  window.Feed = {
    items,
    posts,
    hotPosts,
    railHTML,
    barTag,
    thumb,
    threadRow,
    moduleLink,
  };
})();
