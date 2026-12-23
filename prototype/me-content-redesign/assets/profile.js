/* ============================================================
   80CC · 我的页资料区方案原型
   4 套方案：P1 极简名片 / P2 封面主页 / P3 数据面板 / P4 纸页手帐
   桌面端渲染左侧资料卡，移动端渲染顶部资料区域
   ============================================================ */
(function () {
  'use strict';

  const { icon, esc, USER } = window.MeContentData;

  const PROFILE_SCHEMES = [
    {
      key: 'me-p1',
      code: 'P1',
      name: '极简名片',
      ref: 'Linear / 即刻',
      desc: '去掉封面与装饰大水印，头像、昵称、数据和入口压进一张安静名片；移动端顶部最省空间。',
      points: ['顶部最省空间', '信息干净直接', '适合作为默认方案'],
    },
    {
      key: 'me-p2',
      code: 'P2',
      name: '封面主页',
      ref: '小红书 / Bilibili',
      desc: '保留封面与头像叠层，编辑按钮上浮到封面，数据和入口做成胶囊与磁贴；主页氛围最强。',
      points: ['主页氛围最强', '封面头像有辨识度', '头部占用稍高'],
    },
    {
      key: 'me-p3',
      code: 'P3',
      name: '数据面板',
      ref: 'GitHub / 滴答清单',
      desc: '浅品牌色头部 + 悬浮三格数据卡 + 分组服务清单，像个人控制台；信息层次最清楚。',
      points: ['数据一眼可见', '服务入口分组', '控制台气质'],
    },
    {
      key: 'me-p4',
      code: 'P4',
      name: '纸页手帐',
      ref: '豆瓣 / 手帐扉页',
      desc: '暖纸底、折角与淡 80 水印，分数便签胶囊、虚线分隔和文字箭头入口；最贴合青苔纸页。',
      points: ['品牌感最强', '纸页手帐气质', '视觉最安静'],
    },
  ];

  const STATS = [
    { label: '帖子', value: USER.stats.posts, icon: 'file-text', tone: 'brand' },
    { label: '获赞', value: USER.stats.likes_received, icon: 'heart', tone: 'highlight' },
    { label: '评分', value: USER.stats.ratings, icon: 'star', tone: 'success' },
  ];

  const DESK_LINKS = [
    { label: '举报与申诉', icon: 'file-text', tone: 'info' },
    { label: '处罚记录', icon: 'shield-alert', tone: 'warning' },
    { label: '账号与设置', icon: 'settings', tone: 'brand' },
  ];

  const MOB_LINKS = [
    ...DESK_LINKS,
    { label: '帮助', icon: 'circle-help', tone: 'danger' },
  ];

  function toastAttrs(text) {
    return `data-action="toast" data-toast="${esc(text)}（原型演示）"`;
  }

  function editIconBtn(cls) {
    return `<button type="button" class="${cls}" ${toastAttrs('编辑资料')} aria-label="编辑资料" title="编辑资料">${icon('pencil')}</button>`;
  }

  function statsChips(cls, tag = 'span') {
    return STATS.map(
      (stat) => `<${tag} class="${cls}"><b>${stat.value}</b>${stat.label}</${tag}>`,
    ).join('');
  }

  /* ============================================================
     P1 · 极简名片
     ============================================================ */

  function p1Desktop() {
    return `<aside class="mc-aside mcp-p1">
      <div class="p1-head">
        <span class="mcp-avatar p1-avatar">${icon('user-round')}</span>
        <div class="p1-id">
          <div class="p1-name-row">
            <h2>${esc(USER.nickname)}</h2>
            ${editIconBtn('mcp-icon-btn p1-edit')}
          </div>
          <p class="p1-uid">账号 ID ${esc(USER.id)}</p>
        </div>
      </div>
      <p class="p1-bio">${esc(USER.bio)}</p>
      <div class="p1-stats">
        ${STATS.map((stat) => `<div><b>${stat.value}</b><span>${stat.label}</span></div>`).join('')}
      </div>
      <nav class="p1-menu" aria-label="个人服务">
        ${DESK_LINKS.map(
          (link) => `<button type="button" class="p1-link" ${toastAttrs(`打开${link.label}`)}>
            ${icon(link.icon)}<span>${link.label}</span>${icon('chevron-right')}
          </button>`,
        ).join('')}
      </nav>
      <button type="button" class="p1-logout" ${toastAttrs('退出登录')}>${icon('log-out')} 退出登录</button>
    </aside>`;
  }

  function p1Mobile() {
    return `<div class="mcp-mob mcp-p1m">
      <div class="p1m-head">
        <span class="mcp-avatar p1m-avatar">${icon('user-round')}</span>
        <div class="p1m-id">
          <div class="p1m-name-row">
            <h1>${esc(USER.nickname)}</h1>
            ${editIconBtn('mcp-icon-btn p1m-edit')}
          </div>
          <p class="p1m-uid">账号 ID ${esc(USER.id)}</p>
        </div>
      </div>
      <p class="p1m-bio">${esc(USER.bio)}</p>
      <div class="p1m-stats">
        ${STATS.map(
          (stat, index) => `${index ? '<i></i>' : ''}<span><b>${stat.value}</b> ${stat.label}</span>`,
        ).join('')}
      </div>
      <nav class="p1m-links" aria-label="个人服务">
        ${MOB_LINKS.map(
          (link, index) => `${index ? '<i></i>' : ''}<button type="button" ${toastAttrs(`打开${link.label}`)}>${link.label}</button>`,
        ).join('')}
      </nav>
    </div>`;
  }

  /* ============================================================
     P2 · 封面主页
     ============================================================ */

  function p2Desktop() {
    return `<aside class="mc-aside mcp-p2">
      <div class="p2-cover">
        <span class="p2-brand">80CC</span>
        <span class="p2-mark" aria-hidden="true">80</span>
        <button type="button" class="mc-btn outline sm p2-edit" ${toastAttrs('编辑资料')}>${icon('pencil')} 编辑资料</button>
      </div>
      <div class="p2-body">
        <span class="mcp-avatar p2-avatar">${icon('user-round')}</span>
        <h2>${esc(USER.nickname)}</h2>
        <p class="p2-uid">账号 ID ${esc(USER.id)}</p>
        <p class="p2-bio">${esc(USER.bio)}</p>
        <div class="p2-stats">${statsChips('', 'span')}</div>
        <nav class="p2-tiles" aria-label="个人服务">
          ${DESK_LINKS.map(
            (link) => `<button type="button" class="p2-tile" ${toastAttrs(`打开${link.label}`)}>
              <span class="p2-tile-ico tone-${link.tone}">${icon(link.icon)}</span><span>${link.label}</span>
            </button>`,
          ).join('')}
        </nav>
        <button type="button" class="p2-logout" ${toastAttrs('退出登录')}>${icon('log-out')} 退出登录</button>
      </div>
    </aside>`;
  }

  function p2Mobile() {
    return `<div class="mcp-mob mcp-p2m">
      <div class="p2m-cover">
        <span class="p2m-brand">80CC</span>
        <span class="p2m-mark" aria-hidden="true">80</span>
        <button type="button" class="mc-btn outline sm p2m-edit" ${toastAttrs('编辑资料')}>${icon('pencil')} 编辑资料</button>
      </div>
      <div class="p2m-profile">
        <span class="mcp-avatar p2m-avatar">${icon('user-round')}</span>
        <div class="p2m-name-row">
          <h1>${esc(USER.nickname)}</h1>
          <span class="p2m-uid">账号 ID ${esc(USER.id)}</span>
        </div>
        <p class="p2m-bio">${esc(USER.bio)}</p>
        <div class="p2m-stats">${statsChips('', 'span')}</div>
      </div>
      <nav class="p2m-tiles" aria-label="个人服务">
        ${MOB_LINKS.map(
          (link) => `<button type="button" class="p2m-tile" ${toastAttrs(`打开${link.label}`)}>
            <span class="p2-tile-ico tone-${link.tone}">${icon(link.icon)}</span>
            <span class="p2m-tile-label">${link.label}</span>
            ${icon('chevron-right')}
          </button>`,
        ).join('')}
      </nav>
    </div>`;
  }

  /* ============================================================
     P3 · 数据面板
     ============================================================ */

  function metricsHtml(prefix) {
    return STATS.map(
      (stat) => `<div class="${prefix}-metric">
        <span class="${prefix}-metric-ico tone-${stat.tone}">${icon(stat.icon)}</span>
        <b>${stat.value}</b>
        <small>${stat.label}</small>
      </div>`,
    ).join('');
  }

  function p3Desktop() {
    return `<aside class="mc-aside mcp-p3">
      <div class="p3-head">
        <div class="p3-top">
          <span class="mcp-avatar p3-avatar">${icon('user-round')}</span>
          <div class="p3-id">
            <div class="p3-name-row">
              <h2>${esc(USER.nickname)}</h2>
              ${editIconBtn('mcp-icon-btn p3-edit')}
            </div>
            <p class="p3-uid">账号 ID ${esc(USER.id)}</p>
          </div>
        </div>
        <p class="p3-bio">${esc(USER.bio)}</p>
      </div>
      <div class="p3-metrics">${metricsHtml('p3')}</div>
      <div class="p3-body">
        <div class="p3-label">服务</div>
        <nav class="p3-menu" aria-label="个人服务">
          ${DESK_LINKS.map(
            (link) => `<button type="button" class="p3-link" ${toastAttrs(`打开${link.label}`)}>
              <span class="p3-link-ico tone-${link.tone}">${icon(link.icon)}</span>
              <span>${link.label}</span>
              ${icon('chevron-right')}
            </button>`,
          ).join('')}
        </nav>
        <button type="button" class="p3-logout" ${toastAttrs('退出登录')}>${icon('log-out')} 退出登录</button>
      </div>
    </aside>`;
  }

  function p3Mobile() {
    return `<div class="mcp-mob mcp-p3m">
      <div class="p3m-head">
        <div class="p3m-top">
          <span class="mcp-avatar p3m-avatar">${icon('user-round')}</span>
          <div class="p3m-id">
            <div class="p3m-name-row">
              <h1>${esc(USER.nickname)}</h1>
              ${editIconBtn('mcp-icon-btn p3m-edit')}
            </div>
            <p class="p3m-uid">账号 ID ${esc(USER.id)}</p>
          </div>
        </div>
        <p class="p3m-bio">${esc(USER.bio)}</p>
      </div>
      <div class="p3m-metrics">${metricsHtml('p3m')}</div>
      <nav class="p3m-quick" aria-label="个人服务">
        ${MOB_LINKS.map(
          (link) => `<button type="button" class="p3m-quick-item" ${toastAttrs(`打开${link.label}`)}>
            <span class="p3m-quick-ico tone-${link.tone}">${icon(link.icon)}</span>
            <span>${link.label}</span>
          </button>`,
        ).join('')}
      </nav>
    </div>`;
  }

  /* ============================================================
     P4 · 纸页手帐
     ============================================================ */

  function p4Desktop() {
    return `<aside class="mc-aside mcp-p4">
      <span class="p4-fold" aria-hidden="true"></span>
      <span class="p4-mark" aria-hidden="true">80</span>
      <div class="p4-head">
        <span class="mcp-avatar p4-avatar">${icon('user-round')}</span>
        <div class="p4-id">
          <div class="p4-name-row">
            <h2>${esc(USER.nickname)}</h2>
            <button type="button" class="p4-edit" ${toastAttrs('编辑资料')} aria-label="编辑资料">${icon('pencil')} 编辑</button>
          </div>
          <span class="p4-uid">账号 ID ${esc(USER.id)}</span>
        </div>
      </div>
      <p class="p4-bio">${esc(USER.bio)}</p>
      <div class="p4-stats">${statsChips('p4-chip', 'span')}</div>
      <div class="p4-rule" aria-hidden="true"></div>
      <nav class="p4-links" aria-label="个人服务">
        ${DESK_LINKS.map(
          (link) => `<button type="button" class="p4-link" ${toastAttrs(`打开${link.label}`)}>
            ${link.label}${icon('chevron-right')}
          </button>`,
        ).join('')}
      </nav>
      <button type="button" class="p4-logout" ${toastAttrs('退出登录')}>${icon('log-out')} 退出登录</button>
    </aside>`;
  }

  function p4Mobile() {
    return `<div class="mcp-mob mcp-p4m">
      <span class="p4m-fold" aria-hidden="true"></span>
      <span class="p4m-mark" aria-hidden="true">80</span>
      <div class="p4m-head">
        <span class="mcp-avatar p4m-avatar">${icon('user-round')}</span>
        <div class="p4m-id">
          <div class="p4m-name-row">
            <h1>${esc(USER.nickname)}</h1>
            <button type="button" class="p4m-edit" ${toastAttrs('编辑资料')} aria-label="编辑资料">${icon('pencil')} 编辑</button>
          </div>
          <span class="p4m-uid">账号 ID ${esc(USER.id)}</span>
        </div>
      </div>
      <p class="p4m-bio">${esc(USER.bio)}</p>
      <div class="p4m-stats">${statsChips('p4m-chip', 'span')}</div>
      <nav class="p4m-links" aria-label="个人服务">
        ${MOB_LINKS.map(
          (link) => `<button type="button" class="p4m-link" ${toastAttrs(`打开${link.label}`)}>
            ${link.label}${icon('chevron-right')}
          </button>`,
        ).join('')}
      </nav>
    </div>`;
  }

  function normalizeKey(key) {
    return PROFILE_SCHEMES.some((scheme) => scheme.key === key) ? key : PROFILE_SCHEMES[0].key;
  }

  function render(profileKey, platform) {
    const key = normalizeKey(profileKey);
    const mobile = platform === 'mobile';
    if (key === 'me-p2') return mobile ? p2Mobile() : p2Desktop();
    if (key === 'me-p3') return mobile ? p3Mobile() : p3Desktop();
    if (key === 'me-p4') return mobile ? p4Mobile() : p4Desktop();
    return mobile ? p1Mobile() : p1Desktop();
  }

  window.MeProfilePrototype = {
    SCHEMES: PROFILE_SCHEMES,
    render,
  };
})();
