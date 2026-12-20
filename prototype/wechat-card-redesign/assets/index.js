/* 总览页：渲染 4 套方案卡片与对比表。 */
(function () {
  'use strict';

  const MATRIX = {
    a: {
      structure: '暖纸底 + 奶白圆角卡；作者行、徽标、正文、媒体、信息、评论分区统一。',
      fit: '全部卡片类型；和站内页面保持同一套视觉语言。',
      tradeoff: '聊天里更接近产品界面，氛围感次之。',
    },
    b: {
      structure: '不套整张外壳，左标签右内容的档案式清单，价格与联系方式单独成行。',
      fit: '商品、失物、评分榜等字段型内容，扫读最快。',
      tradeoff: '帖子正文与评论相对朴素，校园氛围较弱。',
    },
    c: {
      structure: '居中作者行与标题，横向数据带汇总字段，评论为引文式短评。',
      fit: '帖子、评分动态等阅读型内容，刊物感强。',
      tradeoff: '左右留白多，长字段名会占用较多纵向空间。',
    },
    d: {
      structure: '暖纸直接排版，关键信息拆成便签卡，评论使用站内同款对话气泡。',
      fit: '帖子与评论、失物与商品等轻量校园内容。',
      tradeoff: '分区较多时需控制节奏，避免碎片化。',
    },
  };

  const grid = document.getElementById('scheme-grid');
  const matrixBody = document.getElementById('matrix-body');
  if (!grid || !window.WCCards) return;

  grid.innerHTML = window.WCCards.SCHEMES.map((scheme) => `<article class="pv-scheme" data-scheme="${scheme.key}">
    <div class="pv-scheme-head">
      <span class="pv-code">${scheme.code}</span>
      <div class="pv-scheme-title">
        <h2>${scheme.name}</h2>
        <span class="pv-scheme-tag">${scheme.tag}</span>
      </div>
    </div>
    <p>${scheme.desc}</p>
    <div class="pv-traits">${scheme.traits.map((trait) => `<span class="pv-trait">${trait}</span>`).join('')}</div>
    <div class="pv-scheme-preview">
      <span class="pv-preview-label">帖子 · 三图 预览</span>
      <div class="pv-preview-viewport">
        <div class="pv-preview-mount" data-scheme="${scheme.key}"></div>
      </div>
    </div>
    <div class="pv-scheme-actions">
      <a class="pv-btn pv-btn--primary" href="selector.html?scheme=${scheme.key}&type=post">在选择器中查看</a>
      <a class="pv-btn" href="card.html?scheme=${scheme.key}&type=post" target="_blank" rel="noopener">1440 原图 ↗</a>
      <a class="pv-btn" href="selector.html?scheme=${scheme.key}&type=product">看商品卡</a>
    </div>
  </article>`).join('');

  if (matrixBody) {
    matrixBody.innerHTML = window.WCCards.SCHEMES.map((scheme) => {
      const row = MATRIX[scheme.key];
      return `<tr>
        <td>${scheme.code} · ${scheme.name}</td>
        <td>${row.structure}</td>
        <td>${row.fit}</td>
        <td>${row.tradeoff}</td>
      </tr>`;
    }).join('');
  }

  let resizeTimer = 0;
  function renderPreviews() {
    grid.querySelectorAll('.pv-preview-mount').forEach((mount) => {
      const viewport = mount.parentElement;
      const width = viewport ? viewport.clientWidth - 20 : 330;
      window.WCCardView.mount(mount, mount.dataset.scheme, 'post', Math.max(220, width));
    });
  }
  renderPreviews();
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(renderPreviews, 140);
  });
})();
