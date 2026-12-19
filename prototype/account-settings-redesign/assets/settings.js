/* ============================================================
   80CC · 账号与设置页视觉方案原型
   4 套结构方案：分组清单 / 账户中心 / 侧栏导航 / 卡片面板
   每套方案都按渲染平台（桌面 / 移动）生成对应结构
   ============================================================ */
(function () {
  'use strict';

  const ACCOUNT = {
    nickname: '林知夏',
    bio: '大二 · 新闻传播',
    id: 'u_8f3k2m',
    phone: '138****8000',
    passwordSet: true,
    wechatId: 'wxid_linzhixia',
    wechatConnectedAt: '2026-12-18 21:30',
    version: 'v0.1.0',
  };

  const ICONS = {
    'user-round': '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z"/>',
    'key-round': '<path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"/><path d="m21 2-9.6 9.6"/><circle cx="7.5" cy="15.5" r="5.5"/>',
    'link-2': '<path d="M9 17H7A5 5 0 0 1 7 7h2"/><path d="M15 7h2a5 5 0 1 1 0 10h-2"/><line x1="8" x2="16" y1="12" y2="12"/>',
    'messages-square': '<path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2Z"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/>',
    palette: '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2Z"/>',
    'file-text': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    'shield-alert': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
    'circle-help': '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    'log-out': '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
  };

  function icon(name, cls) {
    return `<svg class="as-ico ${cls || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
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

  function avatar(cls) {
    return `<span class="as-avatar ${cls || ''}">${icon('user-round')}</span>`;
  }

  function themeDark() {
    return document.documentElement.classList.contains('dark');
  }

  function themeSwitch() {
    const dark = themeDark();
    return `<button type="button" class="as-switch" role="switch" aria-checked="${dark}" aria-label="深色模式" data-action="appearance-toggle"><span class="as-switch-thumb"></span></button>`;
  }

  function btn(label, cls, toast) {
    return `<button type="button" class="as-btn ${cls || ''}" data-action="toast" data-toast="${esc(toast || '原型演示')}">${esc(label)}</button>`;
  }

  function toastAction(label, toast, cls) {
    return `<button type="button" class="as-btn ${cls || ''}" data-action="toast" data-toast="${esc(toast)}">${esc(label)}</button>`;
  }

  function chevron() {
    return icon('chevron-right', 'as-chevron');
  }

  function checkedValue(text) {
    return `<span class="as-value is-bound">${icon('check', 'as-check')}${esc(text)}</span>`;
  }

  function badge(text, tone) {
    return `<span class="as-badge ${tone || ''}">${esc(text)}</span>`;
  }

  /* ============================================================
     A · 分组清单（iOS / 微信设置）
     ============================================================ */

  function renderA(platform) {
    const mobile = platform === 'mobile';
    const row = (iconName, tone, label, value, action) => `
      <div class="as-a-row">
        <span class="as-a-ico tone-${tone}">${icon(iconName)}</span>
        <span class="as-a-main"><span class="as-a-title">${esc(label)}</span></span>
        ${value || ''}
        ${action || ''}
      </div>`;

    return `<div class="as-page as-a is-${platform}">
      <div class="as-a-wrap">
        <header class="as-a-head">
          <h1>账号与设置</h1>
        </header>

        <section class="as-a-group">
          <h2 class="as-a-label">账号</h2>
          <div class="as-a-card">
            ${row('phone', 'brand', '手机号', `<span class="as-value">${ACCOUNT.phone}</span>`)}
            ${row('key-round', 'highlight', '登录密码', `<span class="as-value">已设置</span>`, btn('修改', 'is-outline is-sm', '打开修改登录密码弹窗（原型演示）'))}
            ${row('link-2', 'info', '微信登录', checkedValue('已绑定'))}
            ${row('link-2', 'info', 'QQ 登录', `<span class="as-value">未绑定</span>`, btn('绑定', 'is-outline is-sm', '跳转 QQ 绑定（原型演示）'))}
            ${row('user-round', 'muted', '账号 ID', `<span class="as-value is-num">${ACCOUNT.id}</span>`)}
          </div>
        </section>

        <section class="as-a-group">
          <h2 class="as-a-label">微信助手</h2>
          <div class="as-a-card">
            <div class="as-a-row is-wechat">
              <span class="as-a-ico tone-brand">${icon('messages-square')}</span>
              <span class="as-a-main">
                <span class="as-a-title">已连接</span>
                <span class="as-a-sub">${ACCOUNT.wechatId} · ${ACCOUNT.wechatConnectedAt.slice(0, 10)} 连接</span>
              </span>
              <span class="as-a-actions">
                ${btn('重新连接', 'is-outline is-sm', '打开微信连接二维码（原型演示）')}
                ${btn('断开', 'is-outline-danger is-sm', '确认断开微信连接（原型演示）')}
              </span>
            </div>
            <p class="as-a-note">在微信私聊里看帖、逛市场、查评分、发失物或投稿。</p>
          </div>
        </section>

        <section class="as-a-group">
          <h2 class="as-a-label">偏好</h2>
          <div class="as-a-card">
            <div class="as-a-row">
              <span class="as-a-ico tone-highlight">${icon('palette')}</span>
              <span class="as-a-main"><span class="as-a-title">深色模式</span></span>
              ${themeSwitch()}
            </div>
          </div>
        </section>

        <section class="as-a-group">
          <h2 class="as-a-label">记录与支持</h2>
          <div class="as-a-card">
            <button type="button" class="as-a-row is-link" data-action="toast" data-toast="打开举报与申诉记录（原型演示）">
              <span class="as-a-ico tone-info">${icon('file-text')}</span>
              <span class="as-a-main"><span class="as-a-title">举报与申诉</span></span>
              ${chevron()}
            </button>
            <button type="button" class="as-a-row is-link" data-action="toast" data-toast="打开处罚记录（原型演示）">
              <span class="as-a-ico tone-warn">${icon('shield-alert')}</span>
              <span class="as-a-main"><span class="as-a-title">处罚记录</span></span>
              ${chevron()}
            </button>
            <button type="button" class="as-a-row is-link" data-action="toast" data-toast="打开帮助（原型演示）">
              <span class="as-a-ico tone-muted">${icon('circle-help')}</span>
              <span class="as-a-main"><span class="as-a-title">帮助</span></span>
              ${chevron()}
            </button>
            <button type="button" class="as-a-row is-link" data-action="toast" data-toast="打开关于 80CC（原型演示）">
              <span class="as-a-ico tone-muted">${icon('info')}</span>
              <span class="as-a-main"><span class="as-a-title">关于 80CC</span></span>
              <span class="as-value">${ACCOUNT.version}</span>
              ${chevron()}
            </button>
          </div>
        </section>

        <button type="button" class="as-a-logout" data-action="toast" data-toast="确认退出登录（原型演示）">
          ${icon('log-out')}<span>退出登录</span>
        </button>
      </div>
    </div>`;
  }

  /* ============================================================
     B · 账户中心（Apple ID / Linear）
     ============================================================ */

  function renderB(platform) {
    const bRow = (label, value, action) => `
      <div class="as-b-row">
        <span class="as-b-row-label">${esc(label)}</span>
        <span class="as-b-row-right">${value || ''}${action || ''}</span>
      </div>`;

    return `<div class="as-page as-b is-${platform}">
      <div class="as-b-wrap">
        <header class="as-b-head">
          <h1>账号与设置</h1>
          <p>管理账号、连接与偏好</p>
        </header>

        <div class="as-b-layout">
          <aside class="as-b-profile">
            <div class="as-b-profile-main">
              ${avatar('lg')}
              <div class="as-b-profile-text">
                <h2 class="as-b-name">${ACCOUNT.nickname}</h2>
                <p class="as-b-bio">${ACCOUNT.bio}</p>
                <span class="as-b-id">ID ${ACCOUNT.id}</span>
              </div>
            </div>
            <div class="as-b-profile-divider as-desktop-only"></div>
            <button type="button" class="as-btn is-outline-danger as-b-profile-logout as-desktop-only" data-action="toast" data-toast="确认退出登录（原型演示）">
              ${icon('log-out')}<span>退出登录</span>
            </button>
          </aside>

          <div class="as-b-main">
            <section class="as-b-card">
              <div class="as-b-card-head">
                <h2>${icon('shield-alert')}<span>账号安全</span></h2>
                <p>登录方式、密码与第三方绑定</p>
              </div>
              <div class="as-b-card-body">
                ${bRow('手机号', `<span class="as-b-val">${ACCOUNT.phone}</span>`)}
                ${bRow('登录密码', `<span class="as-b-val">已设置</span>`, btn('修改', 'is-outline is-sm', '打开修改登录密码弹窗（原型演示）'))}
                ${bRow('微信登录', checkedValue('已绑定'))}
                ${bRow('QQ 登录', `<span class="as-b-val">未绑定</span>`, btn('绑定 QQ', 'is-outline is-sm', '跳转 QQ 绑定（原型演示）'))}
              </div>
            </section>

            <section class="as-b-card">
              <div class="as-b-card-head">
                <div class="as-b-card-title-row">
                  <h2>${icon('messages-square')}<span>微信助手</span></h2>
                  ${badge('已连接', 'is-success')}
                </div>
                <p>在微信私聊里使用 80CC</p>
              </div>
              <div class="as-b-card-body as-b-wechat-body">
                <div class="as-b-wechat-main">
                  <span class="as-b-wechat-ico">${icon('messages-square')}</span>
                  <div class="as-b-wechat-text">
                    <strong>${ACCOUNT.wechatId}</strong>
                    <span>连接于 ${ACCOUNT.wechatConnectedAt}</span>
                  </div>
                  <div class="as-b-wechat-actions">
                    ${btn('重新连接', 'is-outline is-sm', '打开微信连接二维码（原型演示）')}
                    ${btn('断开', 'is-outline-danger is-sm', '确认断开微信连接（原型演示）')}
                  </div>
                </div>
                <p class="as-b-note">在微信私聊里看帖、逛市场、查评分、发失物或投稿。</p>
              </div>
            </section>

            <section class="as-b-card">
              <div class="as-b-card-head">
                <h2>${icon('palette')}<span>外观</span></h2>
              </div>
              <div class="as-b-card-body">
                <div class="as-b-row">
                  <span class="as-b-row-icon">${icon(themeDark() ? 'moon' : 'sun')}</span>
                  <span class="as-b-row-label">深色模式</span>
                  <span class="as-b-row-right">${themeSwitch()}</span>
                </div>
              </div>
            </section>

            <section class="as-b-card">
              <div class="as-b-card-head">
                <h2>${icon('file-text')}<span>记录与关于</span></h2>
              </div>
              <div class="as-b-card-body">
                <button type="button" class="as-b-row is-link" data-action="toast" data-toast="打开举报与申诉记录（原型演示）">
                  <span class="as-b-row-label">举报与申诉</span>
                  <span class="as-b-row-right">${chevron()}</span>
                </button>
                <button type="button" class="as-b-row is-link" data-action="toast" data-toast="打开处罚记录（原型演示）">
                  <span class="as-b-row-label">处罚记录</span>
                  <span class="as-b-row-right">${chevron()}</span>
                </button>
                <button type="button" class="as-b-row is-link" data-action="toast" data-toast="打开帮助（原型演示）">
                  <span class="as-b-row-label">帮助</span>
                  <span class="as-b-row-right">${chevron()}</span>
                </button>
                <button type="button" class="as-b-row is-link" data-action="toast" data-toast="打开关于 80CC（原型演示）">
                  <span class="as-b-row-label">关于 80CC</span>
                  <span class="as-b-row-right"><span class="as-b-val">${ACCOUNT.version}</span>${chevron()}</span>
                </button>
              </div>
            </section>
          </div>
        </div>

        <button type="button" class="as-btn is-outline-danger as-b-mobile-logout as-mobile-only" data-action="toast" data-toast="确认退出登录（原型演示）">
          ${icon('log-out')}<span>退出登录</span>
        </button>
      </div>
    </div>`;
  }

  /* ============================================================
     C · 侧栏导航（GitHub / Vercel settings）
     ============================================================ */

  function cNavItem(tab, iconName, full, short) {
    return `<button type="button" class="as-c-nav-item${tab === 'security' ? ' is-active' : ''}" data-action="scheme-c-tab" data-c-tab="${tab}">
      ${icon(iconName)}
      <span class="as-c-nav-full">${esc(full)}</span>
      <span class="as-c-nav-short">${esc(short)}</span>
    </button>`;
  }

  function cRow(iconName, tone, label, value, action) {
    return `<div class="as-c-row">
      <span class="as-c-ico tone-${tone}">${icon(iconName)}</span>
      <span class="as-c-row-main">
        <span class="as-c-row-title">${esc(label)}</span>
      </span>
      ${value || ''}
      ${action || ''}
    </div>`;
  }

  function cLinkRow(iconName, tone, title, sub, toast) {
    return `<button type="button" class="as-c-row is-link" data-action="toast" data-toast="${esc(toast)}">
      <span class="as-c-ico tone-${tone}">${icon(iconName)}</span>
      <span class="as-c-row-main">
        <span class="as-c-row-title">${esc(title)}</span>
        <span class="as-c-row-sub">${esc(sub)}</span>
      </span>
      ${chevron()}
    </button>`;
  }

  function themeTile(theme, label, iconName) {
    const dark = themeDark();
    const active = (theme === 'dark') === dark;
    return `<button type="button" class="as-theme-tile${active ? ' is-active' : ''}" data-action="appearance-set" data-theme="${theme}" data-theme-tile="${theme}" aria-pressed="${active}">
      <span class="as-theme-preview is-${theme}" aria-hidden="true">
        <span class="as-theme-preview-band"></span>
        <span class="as-theme-preview-card"><i></i><i></i><i></i></span>
        <span class="as-theme-preview-row"></span>
      </span>
      <span class="as-theme-foot">
        <span class="as-theme-label">${icon(iconName)}${esc(label)}</span>
        <span class="as-theme-check">${icon('check')}</span>
      </span>
    </button>`;
  }

  function renderC(platform) {
    return `<div class="as-page as-c is-${platform}">
      <div class="as-c-wrap">
        <header class="as-c-head">
          <h1>账号与设置</h1>
        </header>

        <div class="as-c-layout">
          <aside class="as-c-nav-card">
            <div class="as-c-id as-desktop-only">
              ${avatar('sm')}
              <div>
                <strong>${ACCOUNT.nickname}</strong>
                <span>${ACCOUNT.id}</span>
              </div>
            </div>
            <nav class="as-c-nav" aria-label="设置分类">
              ${cNavItem('security', 'user-round', '账号与安全', '账号')}
              ${cNavItem('wechat', 'messages-square', '微信助手', '微信')}
              ${cNavItem('appearance', 'palette', '外观', '外观')}
              ${cNavItem('records', 'file-text', '记录', '记录')}
              ${cNavItem('about', 'circle-help', '关于', '关于')}
            </nav>
            <button type="button" class="as-c-logout as-desktop-only" data-action="toast" data-toast="确认退出登录（原型演示）">
              ${icon('log-out')}<span>退出登录</span>
            </button>
          </aside>

          <div class="as-c-content">
            <section class="as-c-panel is-active" data-c-panel="security">
              <div class="as-c-panel-head">
                <h2>账号与安全</h2>
                <p>登录方式、密码与第三方绑定</p>
              </div>
              <div class="as-c-card">
                <div class="as-c-mobile-profile as-mobile-only">
                  ${avatar('sm')}
                  <div>
                    <strong>${ACCOUNT.nickname}</strong>
                    <span>${ACCOUNT.bio} · ${ACCOUNT.id}</span>
                  </div>
                </div>
                ${cRow('phone', 'brand', '手机号', `<span class="as-c-val">${ACCOUNT.phone}</span>`)}
                ${cRow('key-round', 'highlight', '登录密码', `<span class="as-c-val">已设置</span>`, btn('修改', 'is-outline is-sm', '打开修改登录密码弹窗（原型演示）'))}
                ${cRow('link-2', 'info', '微信登录', checkedValue('已绑定'))}
                ${cRow('link-2', 'info', 'QQ 登录', `<span class="as-c-val">未绑定</span>`, btn('绑定 QQ', 'is-outline is-sm', '跳转 QQ 绑定（原型演示）'))}
              </div>
            </section>

            <section class="as-c-panel" data-c-panel="wechat">
              <div class="as-c-panel-head">
                <h2>微信助手</h2>
                <p>在微信私聊里看帖、逛市场、查评分、发失物或投稿</p>
              </div>
              <div class="as-c-card">
                <div class="as-c-wechat">
                  <div class="as-c-wechat-head">
                    <span class="as-c-ico tone-brand">${icon('messages-square')}</span>
                    <div class="as-c-wechat-text">
                      <strong>${ACCOUNT.wechatId}</strong>
                      <span>连接于 ${ACCOUNT.wechatConnectedAt}</span>
                    </div>
                    ${badge('已连接', 'is-success')}
                  </div>
                  <div class="as-c-wechat-actions">
                    ${btn('重新连接', 'is-outline', '打开微信连接二维码（原型演示）')}
                    ${btn('断开', 'is-outline-danger', '确认断开微信连接（原型演示）')}
                  </div>
                </div>
                <div class="as-c-note">
                  <p>在微信私聊里看帖、逛市场、查评分、发失物或投稿；审核结果、评论回复等关键通知可在微信收到。</p>
                  <p>一个微信只能连接一个 80CC 账号，暂不支持群聊。</p>
                </div>
              </div>
            </section>

            <section class="as-c-panel" data-c-panel="appearance">
              <div class="as-c-panel-head">
                <h2>外观</h2>
                <p>选择界面明暗偏好</p>
              </div>
              <div class="as-c-card as-c-theme-card">
                <div class="as-theme-grid">
                  ${themeTile('light', '浅色', 'sun')}
                  ${themeTile('dark', '深色', 'moon')}
                </div>
              </div>
            </section>

            <section class="as-c-panel" data-c-panel="records">
              <div class="as-c-panel-head">
                <h2>记录</h2>
                <p>查看举报、申诉与处罚记录</p>
              </div>
              <div class="as-c-card">
                ${cLinkRow('file-text', 'info', '举报与申诉', '查看举报、申诉的处理进度', '打开举报与申诉记录（原型演示）')}
                ${cLinkRow('shield-alert', 'warn', '处罚记录', '查看账号处罚记录与申诉入口', '打开处罚记录（原型演示）')}
              </div>
            </section>

            <section class="as-c-panel" data-c-panel="about">
              <div class="as-c-panel-head">
                <h2>关于</h2>
                <p>帮助与版本信息</p>
              </div>
              <div class="as-c-card">
                ${cLinkRow('circle-help', 'muted', '帮助', '常见问题与使用说明', '打开帮助（原型演示）')}
                <button type="button" class="as-c-row is-link" data-action="toast" data-toast="打开关于 80CC（原型演示）">
                  <span class="as-c-ico tone-muted">${icon('info')}</span>
                  <span class="as-c-row-main">
                    <span class="as-c-row-title">关于 80CC</span>
                    <span class="as-c-row-sub">校园社区</span>
                  </span>
                  <span class="as-c-val">${ACCOUNT.version}</span>
                  ${chevron()}
                </button>
              </div>
            </section>

            <button type="button" class="as-btn is-outline-danger as-c-mobile-logout as-mobile-only" data-action="toast" data-toast="确认退出登录（原型演示）">
              ${icon('log-out')}<span>退出登录</span>
            </button>
          </div>
        </div>
      </div>
    </div>`;
  }

  /* ============================================================
     D · 卡片面板（Notion / 小红书）
     ============================================================ */

  function renderD(platform) {
    const shortcut = (iconName, tone, title, sub, toast) => `
      <button type="button" class="as-d-shortcut" data-action="toast" data-toast="${esc(toast)}">
        <span class="as-d-shortcut-ico tone-${tone}">${icon(iconName)}</span>
        <span class="as-d-shortcut-text">
          <span class="as-d-shortcut-title">${esc(title)}</span>
          <span class="as-d-shortcut-sub">${esc(sub)}</span>
        </span>
      </button>`;

    return `<div class="as-page as-d is-${platform}">
      <div class="as-d-wrap">
        <header class="as-d-head">
          <h1>账号与设置</h1>
        </header>

        <section class="as-d-hero">
          <div class="as-d-hero-main">
            ${avatar('lg')}
            <div class="as-d-hero-text">
              <h2>${ACCOUNT.nickname}</h2>
              <p>${ACCOUNT.bio}</p>
              <div class="as-d-hero-meta">
                <span>ID ${ACCOUNT.id}</span>
              </div>
            </div>
          </div>
          <button type="button" class="as-btn is-outline-danger as-d-hero-logout as-desktop-only" data-action="toast" data-toast="确认退出登录（原型演示）">
            ${icon('log-out')}<span>退出登录</span>
          </button>
        </section>

        <div class="as-d-grid">
          <section class="as-d-card">
            <div class="as-d-card-head">
              <span class="as-d-card-ico tone-brand">${icon('shield-alert')}</span>
              <h2>账号与安全</h2>
            </div>
            <div class="as-d-rows">
              <div class="as-d-row">
                <span class="as-d-row-label">手机号</span>
                <span class="as-d-row-val">${ACCOUNT.phone}</span>
              </div>
              <div class="as-d-row">
                <span class="as-d-row-label">登录密码</span>
                <span class="as-d-row-right"><span class="as-d-row-val">已设置</span>${btn('修改', 'is-outline is-sm', '打开修改登录密码弹窗（原型演示）')}</span>
              </div>
              <div class="as-d-row">
                <span class="as-d-row-label">微信登录</span>
                ${checkedValue('已绑定')}
              </div>
              <div class="as-d-row">
                <span class="as-d-row-label">QQ 登录</span>
                <span class="as-d-row-right"><span class="as-d-row-val">未绑定</span>${btn('绑定', 'is-outline is-sm', '跳转 QQ 绑定（原型演示）')}</span>
              </div>
            </div>
          </section>

          <section class="as-d-card">
            <div class="as-d-card-head">
              <span class="as-d-card-ico tone-brand">${icon('messages-square')}</span>
              <h2>微信助手</h2>
              <span class="as-d-head-badge">${badge('已连接', 'is-success')}</span>
            </div>
            <div class="as-d-wechat">
              <p class="as-d-wechat-id">${ACCOUNT.wechatId}</p>
              <p class="as-d-wechat-meta">连接于 ${ACCOUNT.wechatConnectedAt}</p>
              <p class="as-d-wechat-desc">在微信私聊里看帖、逛市场、查评分、发失物或投稿。</p>
              <div class="as-d-card-actions">
                ${btn('重新连接', 'is-outline is-sm', '打开微信连接二维码（原型演示）')}
                ${btn('断开', 'is-outline-danger is-sm', '确认断开微信连接（原型演示）')}
              </div>
            </div>
          </section>

          <section class="as-d-card">
            <div class="as-d-card-head">
              <span class="as-d-card-ico tone-highlight">${icon('palette')}</span>
              <h2>外观</h2>
            </div>
            <div class="as-d-theme-row">
              <span class="as-d-theme-icon">${icon(themeDark() ? 'moon' : 'sun')}</span>
              <div class="as-d-theme-text">
                <strong>深色模式</strong>
                <span>切换全站明暗外观</span>
              </div>
              ${themeSwitch()}
            </div>
          </section>

          <section class="as-d-card">
            <div class="as-d-card-head">
              <span class="as-d-card-ico tone-info">${icon('file-text')}</span>
              <h2>记录与帮助</h2>
            </div>
            <div class="as-d-shortcuts">
              ${shortcut('file-text', 'info', '举报与申诉', '查看进度', '打开举报与申诉记录（原型演示）')}
              ${shortcut('shield-alert', 'warn', '处罚记录', '查看记录', '打开处罚记录（原型演示）')}
              ${shortcut('circle-help', 'muted', '帮助', '常见问题', '打开帮助（原型演示）')}
              ${shortcut('info', 'muted', '关于 80CC', ACCOUNT.version, '打开关于 80CC（原型演示）')}
            </div>
          </section>
        </div>

        <button type="button" class="as-btn is-outline-danger as-d-mobile-logout as-mobile-only" data-action="toast" data-toast="确认退出登录（原型演示）">
          ${icon('log-out')}<span>退出登录</span>
        </button>
      </div>
    </div>`;
  }

  const RENDERERS = {
    'settings-a': renderA,
    'settings-b': renderB,
    'settings-c': renderC,
    'settings-d': renderD,
  };

  const SCHEMES = [
    {
      key: 'settings-a',
      code: 'A',
      name: '分组清单',
      ref: 'iOS 设置 / 微信设置',
      desc: '系统设置式分组列表，段标题移到卡片外，图标、操作按钮与发丝线对齐；安静熟悉，手机上最顺手。',
    },
    {
      key: 'settings-b',
      code: 'B',
      name: '账户中心',
      ref: 'Apple ID / Linear',
      desc: '桌面左侧账户概览卡、右侧设置卡片；移动端收成横向资料头。先把头像、昵称和账号 ID 立起来。',
    },
    {
      key: 'settings-c',
      code: 'C',
      name: '侧栏导航',
      ref: 'GitHub / Vercel',
      desc: '桌面左侧二级导航、右侧单组内容切换；移动端变成横向标签。每组设置单独聚焦，页面最轻。',
    },
    {
      key: 'settings-d',
      code: 'D',
      name: '卡片面板',
      ref: 'Notion / 小红书',
      desc: '顶部账号横幅 + 双列功能卡片，微信助手和外观各自成卡，记录与帮助做成快捷入口；一眼扫完。',
    },
  ];

  function render(schemeKey, platform) {
    const fn = RENDERERS[schemeKey] || renderA;
    return fn(platform === 'mobile' ? 'mobile' : 'desktop');
  }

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

  function syncThemeUI() {
    const dark = themeDark();
    document.querySelectorAll('[data-action="appearance-toggle"]').forEach((el) => {
      el.setAttribute('aria-checked', dark ? 'true' : 'false');
    });
    document.querySelectorAll('[data-theme-tile]').forEach((el) => {
      const active = (el.dataset.theme === 'dark') === dark;
      el.classList.toggle('is-active', active);
      el.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    document.querySelectorAll('.as-b-row-icon, .as-d-theme-icon').forEach((el) => {
      el.innerHTML = icon(dark ? 'moon' : 'sun');
    });
  }

  document.addEventListener('80cc-settings-theme-change', syncThemeUI);

  document.addEventListener('click', (event) => {
    const target = event.target.closest('[data-action]');
    if (!target) return;
    const action = target.dataset.action;

    if (action === 'toast') {
      showToast(target.dataset.toast || '原型演示');
      return;
    }

    if (action === 'appearance-toggle' || action === 'appearance-set') {
      const dark = action === 'appearance-set'
        ? target.dataset.theme === 'dark'
        : !themeDark();
      if (window.SettingsTheme && typeof window.SettingsTheme.apply === 'function') {
        window.SettingsTheme.apply(dark);
      } else {
        document.documentElement.classList.toggle('dark', dark);
        syncThemeUI();
      }
      showToast(dark ? '已切换到深色模式（原型演示）' : '已切换到浅色模式（原型演示）');
      return;
    }

    if (action === 'scheme-c-tab') {
      const page = target.closest('.as-page');
      if (!page) return;
      const tab = target.dataset.cTab;
      page.querySelectorAll('[data-c-tab]').forEach((button) => {
        const active = button.dataset.cTab === tab;
        button.classList.toggle('is-active', active);
        if (active) {
          button.setAttribute('aria-current', 'page');
        } else {
          button.removeAttribute('aria-current');
        }
      });
      page.querySelectorAll('[data-c-panel]').forEach((panel) => {
        panel.classList.toggle('is-active', panel.dataset.cPanel === tab);
      });
    }
  });

  window.SettingsPrototype = { SCHEMES, render, icon, showToast, syncThemeUI, THEME_KEY: '80cc-settings-redesign-theme' };
})();
