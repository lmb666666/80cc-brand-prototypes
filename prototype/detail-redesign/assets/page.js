/* ============================================================
   80CC · 内容打开页单类预览页
   方案切换 / 平台切换 / 查询参数同步
   ============================================================ */
(function () {
  'use strict';

  const TYPE_META = {
    post: {
      eyebrow: 'POST DETAIL · 帖子详情',
      title: '帖子详情页 · 8 套方案',
      desc: '第二轮 E–H 参考小红书笔记、知乎专栏、Threads 与杂志封面重新设计；初版 A–D 保留对照。保留发帖墙侧栏与全部能力，只重排打开后的浏览节奏与信息层级。',
    },
    product: {
      eyebrow: 'PRODUCT DETAIL · 商品详情',
      title: '商品详情页 · 8 套方案',
      desc: '第二轮 E–H 参考 Airbnb、Apple Store、小红书好物与 Bento 卡片重新设计；商品联系方式改为直接展示，不再需要点击按钮。初版 A–D 保留对照。',
    },
    lost: {
      eyebrow: 'LOST & FOUND DETAIL · 失物招领详情',
      title: '失物招领详情页 · 8 套方案',
      desc: '第二轮 E–H 参考小红书寻物、地图位置卡、极简信息卡与 Bento 重新设计；发布者联系方式直接展示，不再需要点击按钮。初版 A–D 保留对照。',
    },
    rating: {
      eyebrow: 'RATING DETAIL · 评分对象详情',
      title: '评分对象详情页 · 8 套方案',
      desc: '第二轮 E–H 参考大众点评、豆瓣条目、Letterboxd / Spotify 深色头图与 App Store 评分页重新设计；初版 A–D 保留对照。',
    },
  };

  const type = document.body.dataset.detailType;
  const meta = TYPE_META[type];
  const schemes = window.DetailPrototype.SCHEMES[type];
  const params = new URLSearchParams(location.search);
  const frame = document.getElementById('dv-frame');
  const schemesEl = document.getElementById('dv-schemes');
  const pointsEl = document.getElementById('dv-points');
  const hintEl = document.getElementById('dv-platform-hint');

  const PLATFORM_KEY = '80cc-detail-redesign-platform';

  const newSchemes = schemes.filter((scheme) => !scheme.old);
  const oldSchemes = schemes.filter((scheme) => scheme.old);
  let schemeKey = params.get('scheme');
  if (!schemes.some((scheme) => scheme.key === schemeKey)) {
    schemeKey = (newSchemes[0] || schemes[0]).key;
  }
  let platform = params.get('platform');
  if (platform !== 'desktop' && platform !== 'mobile') {
    try {
      platform = localStorage.getItem(PLATFORM_KEY) === 'mobile' ? 'mobile' : 'desktop';
    } catch (_) {
      platform = 'desktop';
    }
  }

  document.title = `${meta.title} · 80CC`;
  document.getElementById('dv-eyebrow').textContent = meta.eyebrow;
  document.getElementById('dv-title').textContent = meta.title;
  document.getElementById('dv-desc').textContent = meta.desc;

  function schemeCard(scheme) {
    return `<button type="button" class="dv-scheme-card${scheme.key === schemeKey ? ' is-active' : ''}${scheme.old ? ' is-old' : ''}" data-scheme="${scheme.key}" aria-pressed="${scheme.key === schemeKey}">
      <span class="dv-scheme-top"><span class="dv-scheme-code">${scheme.code}</span><span class="dv-scheme-name">${scheme.name}</span>${scheme.old ? '<span class="dv-scheme-old">初版</span>' : ''}</span>
      <span class="dv-scheme-ref">${scheme.ref}</span>
      <span class="dv-scheme-desc">${scheme.desc}</span>
    </button>`;
  }
  schemesEl.innerHTML = `
    <div class="dv-scheme-group"><span>第二轮 · 新方案</span><em>参考成熟产品重新设计 · 默认展示</em></div>
    ${newSchemes.map(schemeCard).join('')}
    <div class="dv-scheme-group is-old"><span>第一轮 · 初版参考</span><em>已反馈不好看，保留对照</em></div>
    ${oldSchemes.map(schemeCard).join('')}`;

  function updateUrl() {
    const next = new URLSearchParams(location.search);
    next.set('scheme', schemeKey);
    next.set('platform', platform);
    next.delete('theme');
    const url = `${location.pathname}?${next.toString()}${location.hash}`;
    try {
      history.replaceState(null, '', url);
    } catch (_) {
      /* ignore */
    }
  }

  function render() {
    const scheme = schemes.find((item) => item.key === schemeKey) || newSchemes[0] || schemes[0];
    frame.dataset.platform = platform;
    frame.innerHTML = window.DetailPrototype.render(type, scheme.key);
    schemesEl.querySelectorAll('[data-scheme]').forEach((button) => {
      const active = button.dataset.scheme === scheme.key;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (pointsEl) {
      pointsEl.innerHTML = `<span class="dv-points-label">${scheme.code} · ${scheme.name}</span>${scheme.points.map((point) => `<span>${point}</span>`).join('')}`;
    }
    document.querySelectorAll('[data-platform-opt]').forEach((button) => {
      const active = button.dataset.platformOpt === platform;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (hintEl) {
      hintEl.textContent = platform === 'desktop' ? '桌面端 · 1180px 画框' : '移动端 · 390px 画框';
    }
    updateUrl();
  }

  schemesEl.addEventListener('click', (event) => {
    const button = event.target.closest('[data-scheme]');
    if (!button) return;
    schemeKey = button.dataset.scheme;
    render();
  });

  document.querySelectorAll('[data-platform-opt]').forEach((button) => {
    button.addEventListener('click', () => {
      platform = button.dataset.platformOpt;
      try {
        localStorage.setItem(PLATFORM_KEY, platform);
      } catch (_) {
        /* ignore */
      }
      render();
    });
  });

  render();
})();
