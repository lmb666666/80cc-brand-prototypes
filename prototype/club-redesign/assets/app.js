/* ============================================================
   80CC · 足球社专属页原型渲染与交互
   5 套方案（A 初版对照 / B 节目单 / C 主场封面 / D 球衣看板 / E 战术手帐）
   球员由管理员按球队手动录入，不绑定站内注册用户
   ============================================================ */
(function () {
  'use strict';

  const { CLUB, TEAMS, MATCHES, NOTICES, ALBUM, MESSAGES, SCHEMES } = window.CLUB_PROTO;

  const EXTRA_ICONS = {
    football:
      '<circle cx="12" cy="12" r="9"></circle>' +
      '<path d="m12 7.2 3.2 2.3-1.2 3.7h-4l-1.2-3.7Z"></path>' +
      '<path d="M12 7.2V3.4"></path>' +
      '<path d="m15.2 9.5 3.3-1.1"></path>' +
      '<path d="m14 13.2 2 3.2"></path>' +
      '<path d="m10 13.2-2 3.2"></path>' +
      '<path d="m8.8 9.5-3.3-1.1"></path>',
    jersey:
      '<path d="M8.5 4 5 6.2l1.6 4.2 2-.8V20h6.8V9.6l2 .8L19 6.2 15.5 4c-.6 1.2-1.9 2-3.5 2s-2.9-.8-3.5-2Z"></path>',
    calendar:
      '<rect x="3" y="4" width="18" height="18" rx="2"></rect>' +
      '<path d="M16 2v4M8 2v4M3 10h18"></path>',
  };

  function ico(name, cls) {
    const path = EXTRA_ICONS[name] || (window.LUCIDE_ICONS && window.LUCIDE_ICONS[name]) || '';
    return (
      '<span class="icon' +
      (cls ? ' ' + cls : '') +
      '" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      path +
      '</svg></span>'
    );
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

  function renderExtraIcons(root) {
    (root || document).querySelectorAll('[data-icon]').forEach((el) => {
      const name = el.dataset.icon;
      if (!name || !EXTRA_ICONS[name]) return;
      if (window.LUCIDE_ICONS && window.LUCIDE_ICONS[name]) return;
      const span = document.createElement('span');
      span.className = (el.className ? el.className + ' ' : '') + 'icon';
      span.setAttribute('aria-hidden', 'true');
      span.innerHTML =
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
        EXTRA_ICONS[name] +
        '</svg>';
      el.replaceWith(span);
    });
  }

  renderExtraIcons();

  /* ---------- 状态与工具 ---------- */

  const params = new URLSearchParams(location.search);
  const schemeKeys = new Set(SCHEMES.map((scheme) => scheme.key));
  const tabKeys = new Set(['home', 'schedule', 'notices', 'album', 'members', 'messages']);
  const viewKeys = new Set(['roster', 'scorers', 'assists']);

  const state = {
    scheme: schemeKeys.has(params.get('scheme')) ? params.get('scheme') : 'c',
    tab: tabKeys.has(params.get('tab')) ? params.get('tab') : 'home',
    team: params.get('team') === 'women' ? 'women' : 'men',
    memberView: viewKeys.has(params.get('mv')) ? params.get('mv') : 'roster',
    role: params.get('role') === 'manager' ? 'manager' : 'guest',
  };

  const POSITIONS = ['门将', '后卫', '中场', '前锋'];
  const TABS = [
    { key: 'home', label: '首页' },
    { key: 'schedule', label: '赛程', count: MATCHES.length },
    { key: 'notices', label: '公告', count: NOTICES.length },
    { key: 'album', label: '相册', count: ALBUM.length },
    { key: 'members', label: '成员', count: TEAMS.reduce((sum, team) => sum + team.players.length, 0) },
    { key: 'messages', label: '留言', count: MESSAGES.threads.length },
  ];

  const TONE_CLASS = { hot: 'badge--highlight', brand: 'badge--brand', neutral: 'badge--neutral' };
  const FEATURED = MATCHES.find((match) => match.featured) || MATCHES[0];

  function teamByKey(key) {
    return TEAMS.find((team) => team.key === key) || TEAMS[0];
  }

  function leaders(team, kind) {
    const field = kind === 'scorers' ? 'goals' : 'assists';
    const other = kind === 'scorers' ? 'assists' : 'goals';
    const rows = team.players
      .filter((player) => (player[field] || 0) > 0)
      .slice()
      .sort((a, b) => (b[field] || 0) - (a[field] || 0) || (b[other] || 0) - (a[other] || 0) || b.apps - a.apps || a.number - b.number);
    const max = rows.length ? rows[0][field] || 1 : 1;
    return { rows, max, field };
  }

  /* ---------- 共用小组件 ---------- */

  function crest(cls) {
    return '<span class="cl-crest' + (cls ? ' ' + cls : '') + '" aria-hidden="true">' + ico('football') + '</span>';
  }

  function chips(opts) {
    const o = opts || {};
    return (
      '<div class="cl-chips' + (o.className ? ' ' + o.className : '') + '">' +
      '<span class="cl-chip cl-chip--hot"><span class="cl-chip__dot"></span>' +
      esc(CLUB.recruiting.label) + ' · ' + esc(CLUB.recruiting.deadline) + '</span>' +
      '<span class="cl-chip">' + TEAMS.map((team) => esc(team.name)).join(' · ') + '</span>' +
      '<span class="cl-chip">' + esc(CLUB.record.season) + '</span>' +
      (o.players ? '<span class="cl-chip">' + TEAMS.reduce((sum, team) => sum + team.players.length, 0) + ' 名球员</span>' : '') +
      '</div>'
    );
  }

  function actions(cls) {
    return (
      '<div class="cl-actions' + (cls ? ' ' + cls : '') + '">' +
      '<button type="button" class="btn btn--brand btn--pill cl-btn-join" data-action="join">我要加入</button>' +
      '<button type="button" class="btn btn--outline btn--pill" data-action="contact">' + ico('message-circle') + '联系社团</button>' +
      (state.role === 'manager'
        ? '<button type="button" class="btn btn--outline btn--pill" data-action="manage">' + ico('settings') + '管理</button>'
        : '') +
      '</div>'
    );
  }

  function topbar() {
    return (
      '<div class="club-topbar">' +
      '<a class="club-topbar__link" href="#">' + ico('arrow-left') + '社团</a>' +
      '<button type="button" class="club-topbar__share" data-action="share">' + ico('link-2') + '分享</button>' +
      '</div>'
    );
  }

  function cardHead(title, opts) {
    const o = opts || {};
    return (
      '<div class="cl-card-head">' +
      '<h2 class="cl-card-title">' + (o.icon ? ico(o.icon) : '') + title + '</h2>' +
      (o.tab
        ? '<button type="button" class="cl-card-link" data-tab-link="' + o.tab + '">' + (o.action || '查看全部') + ico('chevron-right') + '</button>'
        : o.extra || '') +
      '</div>'
    );
  }

  function nextCard(extraClass, withState) {
    const f = FEATURED;
    return (
      '<section class="cl-next' + (extraClass ? ' ' + extraClass : '') + '"' + (withState ? ' data-match-state="upcoming"' : '') + ' aria-label="下一场比赛">' +
      '<div class="cl-next__top"><span class="cl-tag cl-tag--hot">下一场</span><span class="cl-next__comp">' + esc(f.comp) + '</span></div>' +
      '<div class="cl-next__board">' +
      '<div class="cl-team"><span class="cl-team__badge">' + ico('football') + '</span><span class="cl-team__name">足球社</span><span class="cl-team__sub">主场</span></div>' +
      '<div class="cl-next__center"><span class="cl-next__date">' + esc(f.month) + ' ' + parseInt(f.day, 10) + ' 日 · ' + esc(f.weekday) + '</span><span class="cl-next__time">' + esc(f.time) + '</span></div>' +
      '<div class="cl-team"><span class="cl-team__badge is-opp">' + esc(f.oppShort) + '</span><span class="cl-team__name">' + esc(f.opponent) + '</span><span class="cl-team__sub">客场</span></div>' +
      '</div>' +
      '<div class="cl-next__foot"><div class="cl-next__meta"><span>' + ico('map-pin') + esc(f.venue) + '</span><span>' + ico('users') + esc(f.format) + '</span></div><span class="cl-next__count">' + esc(f.countdown) + '</span></div>' +
      '</section>'
    );
  }

  function noticeList(limit, withExcerpt) {
    const items = NOTICES.slice(0, limit || NOTICES.length);
    return (
      '<div class="cl-notice-list">' +
      items
        .map((notice) => {
          const thumb =
            notice.photo && withExcerpt
              ? '<button type="button" class="cl-notice__thumb" data-lightbox-src="../assets/media/' + notice.photo + '.jpg" data-lightbox-caption="' + esc(notice.title) + '" data-lightbox-date="' + esc(notice.date) + ' · 战报"><img src="../assets/media/' + notice.photo + '.jpg" alt="' + esc(notice.title) + '" loading="lazy"></button>'
              : '';
          return (
            '<article class="cl-notice">' +
            '<div class="cl-notice__body">' +
            '<div class="cl-notice__meta">' +
            (notice.pinned ? '<span class="badge badge--brand">' + ico('pin') + '置顶</span>' : '') +
            '<span class="badge ' + (TONE_CLASS[notice.tone] || 'badge--neutral') + '">' + esc(notice.category) + '</span>' +
            '<span class="cl-notice__date">' + esc(notice.date) + '</span>' +
            '</div>' +
            '<h3 class="cl-notice__title">' + esc(notice.title) + '</h3>' +
            (withExcerpt ? '<p class="cl-notice__excerpt">' + esc(notice.excerpt) + '</p>' : '') +
            '</div>' +
            thumb +
            '</article>'
          );
        })
        .join('') +
      '</div>'
    );
  }

  function resultsList(limit) {
    const items = MATCHES.filter((match) => match.state === 'finished').slice(0, limit || 3);
    return (
      '<div class="cl-results">' +
      items
        .map(
          (match) =>
            '<div class="cl-result">' +
            '<div class="cl-result__date"><span>' + esc(match.month.replace(' ', '')) + '</span><strong>' + parseInt(match.day, 10) + '</strong></div>' +
            '<div class="cl-result__main"><div class="cl-result__title"><span class="cl-result__team">' + teamByKey(match.team).name + '</span> vs ' + esc(match.opponent) + '</div>' +
            '<div class="cl-result__sub">' + esc(match.comp) + ((match.scorers || []).length ? ' · ' + match.scorers.join('、') : '') + '</div></div>' +
            '<div class="cl-result__right"><span class="cl-result__score">' + esc(match.score) + '</span><span class="cl-result__tag is-' + match.resultKey + '">' + match.result + '</span></div>' +
            '</div>'
        )
        .join('') +
      '</div>'
    );
  }

  function resultsTiles(limit) {
    const items = MATCHES.filter((match) => match.state === 'finished').slice(0, limit || 3);
    return (
      '<div class="cl-result-tiles">' +
      items
        .map(
          (match) =>
            '<button type="button" class="cl-result-tile" data-tab-link="schedule">' +
            '<span class="cl-result-tile__top"><span class="cl-result-tile__team">' + teamByKey(match.team).name + '</span><span>' + esc(match.month.replace(' ', '')) + '.' + esc(match.day) + '</span></span>' +
            '<span class="cl-result-tile__opp">vs ' + esc(match.opponent) + '</span>' +
            '<span class="cl-result-tile__score">' + esc(match.score) + '</span>' +
            '<span class="cl-result-tile__foot"><span class="cl-result-tag is-' + match.resultKey + '">' + match.result + '</span><span>' + esc(match.comp.split(' · ').pop()) + '</span></span>' +
            '</button>'
        )
        .join('') +
      '</div>'
    );
  }

  function photoStrip(limit) {
    return (
      '<div class="cl-photo-strip">' +
      ALBUM.slice(0, limit || 4)
        .map(
          (photo) =>
            '<button type="button" class="cl-photo-thumb" data-lightbox-src="../assets/media/' + photo.photo + '.jpg" data-lightbox-caption="' + esc(photo.caption) + '" data-lightbox-date="' + esc(photo.date) + ' · ' + esc(photo.kind) + '">' +
            '<img src="../assets/media/' + photo.photo + '.jpg" alt="' + esc(photo.caption) + '" loading="lazy">' +
            '</button>'
        )
        .join('') +
      '</div>'
    );
  }

  function joinCard(extraClass) {
    return (
      '<section class="cl-card cl-join' + (extraClass ? ' ' + extraClass : '') + '">' +
      '<div class="cl-join__eyebrow"><span class="badge badge--highlight">' + esc(CLUB.recruiting.label) + '</span><span>2026 春季招新</span></div>' +
      '<h2 class="cl-join__title">' + esc(CLUB.recruiting.title) + '</h2>' +
      '<p class="cl-join__desc">' + esc(CLUB.recruiting.desc) + '</p>' +
      '<div class="cl-positions">' + CLUB.recruiting.positions.map((pos) => '<span>' + pos + '</span>').join('') + '</div>' +
      '<p class="cl-join__meta">' + ico('clock') + esc(CLUB.recruiting.deadline) + '</p>' +
      '<button type="button" class="btn btn--brand btn--pill btn--block cl-join__cta" data-action="join">填写报名表</button>' +
      '</section>'
    );
  }

  function contactCard(extraClass) {
    return (
      '<section class="cl-card cl-contact' + (extraClass ? ' ' + extraClass : '') + '">' +
      cardHead('联系社团', { icon: 'users' }) +
      '<div class="cl-person"><span class="cl-avatar">' + ico('user-round') + '</span><div><div class="cl-person__name">' + esc(CLUB.contact.person) + ' <span class="badge badge--brand">' + esc(CLUB.contact.role) + '</span></div><div class="cl-person__role">' + esc(CLUB.contact.note) + '</div></div></div>' +
      '<div class="cl-info-list">' +
      '<div class="cl-info-row">' + ico('message-circle') + '<div class="cl-info-row__content"><span class="cl-info-row__label">QQ 群</span><span class="cl-info-row__value">' + esc(CLUB.contact.qq) + '</span></div><button type="button" class="cl-copy-btn" data-copy="' + esc(CLUB.contact.qqRaw) + '" aria-label="复制 QQ 群号">' + ico('copy') + '</button></div>' +
      '<div class="cl-info-row">' + ico('messages-square') + '<div class="cl-info-row__content"><span class="cl-info-row__label">微信</span><span class="cl-info-row__value">' + esc(CLUB.contact.wechat) + '</span></div><button type="button" class="cl-copy-btn" data-copy="' + esc(CLUB.contact.wechat) + '" aria-label="复制微信号">' + ico('copy') + '</button></div>' +
      '<div class="cl-info-row">' + ico('map-pin') + '<div class="cl-info-row__content"><span class="cl-info-row__label">训练</span><span class="cl-info-row__value">' + esc(CLUB.contact.training) + '</span></div></div>' +
      '</div>' +
      '</section>'
    );
  }

  function boardRows(team, kind, limit) {
    const data = leaders(team, kind);
    const metric = kind === 'scorers' ? '球' : '助';
    return data.rows
      .slice(0, limit || data.rows.length)
      .map((player, index) => {
        const value = player[data.field] || 0;
        const width = Math.max(8, Math.round((value / data.max) * 100));
        return (
          '<div class="cl-board-row">' +
          '<span class="cl-rank' + (index === 0 ? ' is-top1' : index < 3 ? ' is-top' : '') + '">' + (index + 1) + '</span>' +
          '<span class="cl-jnum">' + player.number + '</span>' +
          '<div class="cl-board-main"><div class="cl-board-name"><span>' + esc(player.name) + '</span><small>' + player.apps + ' 场</small></div><div class="cl-board-bar"><i style="--bar:' + width + '%"></i></div></div>' +
          '<span class="cl-board-val">' + value + ' ' + metric + '</span>' +
          '</div>'
        );
      })
      .join('');
  }

  function boardCard(team, kind, limit, extraClass) {
    const title = kind === 'scorers' ? '射手榜' : '助攻榜';
    return (
      '<section class="cl-card cl-board-card' + (extraClass ? ' ' + extraClass : '') + '">' +
      '<div class="cl-card-head"><h3 class="cl-card-title">' + ico('trophy') + title + '</h3><span class="badge badge--neutral">' + esc(team.season) + ' · ' + esc(team.name) + '</span></div>' +
      '<div class="cl-board">' + boardRows(team, kind, limit) + '</div>' +
      '<p class="cl-board-note">数据来自本赛季比赛记录，负责人录入后自动汇总。</p>' +
      '</section>'
    );
  }

  function miniBoardCard(teamKey, title) {
    const team = teamByKey(teamKey);
    return (
      '<section class="cl-card cl-mini-board">' +
      cardHead(title || '射手榜', { icon: 'trophy', tab: 'members', action: '查看榜单' }) +
      '<div class="cl-board cl-board--mini">' + boardRows(team, 'scorers', 3) + '</div>' +
      '<p class="cl-mini-board__note">' + esc(team.name) + ' · ' + esc(team.season) + '</p>' +
      '</section>'
    );
  }

  function topScorerCard(teamKey) {
    const team = teamByKey(teamKey);
    const list = leaders(team, 'scorers').rows;
    const top = list[0];
    if (!top) return '';
    const rest = list.slice(1, 3);
    return (
      '<section class="cl-card cl-top-scorer">' +
      cardHead('射手王', { icon: 'trophy', tab: 'members', action: '查看榜单' }) +
      '<div class="cl-top-scorer__hero">' +
      '<span class="cl-jersey cl-jersey--lg" aria-hidden="true"><svg viewBox="0 0 64 64" class="cl-jersey__svg"><path d="M21 8 12 13l4.5 11 5-2v28h21V22l5 2L52 13l-9-5c-1.6 3-4.8 4.8-8 4.8S24.6 11 23 8Z" fill="currentColor"/></svg><span class="cl-jersey__num">' + top.number + '</span></span>' +
      '<div class="cl-top-scorer__copy"><span class="cl-top-scorer__eyebrow">' + esc(team.name) + ' · ' + esc(team.season) + '</span><strong>' + esc(top.name) + '</strong><span>' + top.goals + ' 球 · ' + top.apps + ' 场</span></div>' +
      '</div>' +
      (rest.length
        ? '<div class="cl-top-scorer__rest">' +
          rest.map((player, i) => '<div class="cl-top-scorer__row"><span class="cl-rank is-top">' + (i + 2) + '</span><span class="cl-jnum">' + player.number + '</span><span class="cl-top-scorer__name">' + esc(player.name) + '</span><span class="cl-top-scorer__val">' + player.goals + ' 球</span></div>').join('') +
          '</div>'
        : '') +
      '</section>'
    );
  }

  /* ---------- 页签 / 各面板 ---------- */

  function tabsMarkup(scheme) {
    if (scheme === 'd') {
      return (
        '<div class="cl-tabs-wrap"><div class="tabs tabs--scroll cl-d-tabs" role="tablist" aria-label="社团页面导航">' +
        TABS.map((tab) => '<button type="button" class="tabs__trigger" role="tab" data-club-tab="' + tab.key + '" aria-selected="false">' + tab.label + (tab.count ? '<span class="tabs__count">' + tab.count + '</span>' : '') + '</button>').join('') +
        '</div></div>'
      );
    }
    return (
      '<div class="cl-tabs-wrap"><div class="line-tabs cl-tabs" role="tablist" aria-label="社团页面导航">' +
      TABS.map((tab) => '<button type="button" class="line-tabs__tab" role="tab" data-club-tab="' + tab.key + '" aria-selected="false"><span class="line-tabs__label">' + tab.label + '</span>' + (tab.count ? '<span class="line-tabs__count">' + tab.count + '</span>' : '') + '</button>').join('') +
      '</div></div>'
    );
  }

  function rosterRows(team) {
    return (
      '<section class="cl-card cl-roster-card">' +
      POSITIONS.map((position) => {
        const players = team.players.filter((player) => player.position === position);
        if (!players.length) return '';
        return (
          '<div class="cl-roster-group"><div class="cl-roster-head"><h3>' + position + '</h3><span>' + players.length + ' 人</span></div>' +
          '<div class="cl-roster-grid">' +
          players
            .map(
              (player) =>
                '<div class="cl-player-row"><span class="cl-jnum">' + player.number + '</span>' +
                '<span class="cl-player-name">' + esc(player.name) + (player.captain ? '<span class="cl-captain">队长</span>' : '') + '</span>' +
                '<span class="cl-player-meta">' + player.apps + ' 场</span>' +
                '<span class="cl-player-goals">' + (player.goals ? player.goals + ' 球' : '') + '</span></div>'
            )
            .join('') +
          '</div></div>'
        );
      }).join('') +
      '</section>'
    );
  }

  function jerseyTile(number) {
    return (
      '<span class="cl-jersey" aria-hidden="true"><svg viewBox="0 0 64 64" class="cl-jersey__svg"><path d="M21 8 12 13l4.5 11 5-2v28h21V22l5 2L52 13l-9-5c-1.6 3-4.8 4.8-8 4.8S24.6 11 23 8Z" fill="currentColor"/></svg><span class="cl-jersey__num">' + number + '</span></span>'
    );
  }

  function rosterCards(team, withJersey) {
    return (
      '<div class="cl-player-groups">' +
      POSITIONS.map((position) => {
        const players = team.players.filter((player) => player.position === position);
        if (!players.length) return '';
        return (
          '<div class="cl-player-group"><div class="cl-roster-head"><h3>' + position + '</h3><span>' + players.length + ' 人</span></div>' +
          '<div class="cl-player-grid">' +
          players
            .map(
              (player) =>
                '<article class="cl-player-card' + (withJersey ? ' is-jersey' : '') + '">' +
                (withJersey ? jerseyTile(player.number) : '<span class="cl-player-card__num">' + player.number + '</span>') +
                '<div class="cl-player-card__info"><div class="cl-player-card__name">' + esc(player.name) + (player.captain ? '<span class="cl-captain">队长</span>' : '') + '</div>' +
                '<div class="cl-player-card__meta">' + position + ' · ' + player.apps + ' 场' + (player.goals ? ' · ' + player.goals + ' 球' : '') + '</div></div>' +
                '</article>'
            )
            .join('') +
          '</div></div>'
        );
      }).join('') +
      '</div>'
    );
  }

  function membersPanel() {
    const team = teamByKey(state.team);
    const view = state.memberView;
    const cardsMode = state.scheme === 'c' || state.scheme === 'd';
    let body;
    if (view === 'roster') {
      body = cardsMode ? rosterCards(team, state.scheme === 'd') : rosterRows(team);
    } else {
      body = boardCard(team, view, null, '');
    }
    return (
      '<section class="cl-panel" data-panel="members" role="tabpanel" aria-label="成员与榜单">' +
      '<div class="cl-panel-head"><div><h2 class="cl-panel-title">成员与榜单</h2><p class="cl-panel-desc">' + esc(CLUB.note) + '</p></div></div>' +
      '<div class="cl-member-controls">' +
      '<div class="tabs cl-team-tabs" role="tablist" aria-label="球队切换">' +
      TEAMS.map((item) => '<button type="button" class="tabs__trigger' + (item.key === state.team ? ' is-active' : '') + '" role="tab" aria-selected="' + (item.key === state.team) + '" data-team-tab="' + item.key + '">' + item.name + '<span class="tabs__count">' + item.players.length + '</span></button>').join('') +
      '</div>' +
      '<div class="tabs cl-subtabs" role="tablist" aria-label="成员与榜单切换">' +
      [['roster', '成员名单'], ['scorers', '射手榜'], ['assists', '助攻榜']]
        .map(([key, label]) => '<button type="button" class="tabs__trigger' + (key === view ? ' is-active' : '') + '" role="tab" aria-selected="' + (key === view) + '" data-member-tab="' + key + '">' + label + '</button>')
        .join('') +
      '</div>' +
      '</div>' +
      '<div class="cl-member-body">' + body + '</div>' +
      '</section>'
    );
  }

  function matchRow(match) {
    const finished = match.state === 'finished';
    return (
      '<div class="cl-match-row" data-match-state="' + match.state + '">' +
      '<div class="cl-match-date"><span class="cl-match-date__m">' + esc(match.month) + '</span><span class="cl-match-date__d">' + parseInt(match.day, 10) + '</span><span class="cl-match-date__w">' + esc(match.weekday) + '</span></div>' +
      '<div class="cl-match-main"><div class="cl-match-comp"><span class="cl-match-team">' + teamByKey(match.team).name + '</span> · ' + esc(match.comp) + '</div>' +
      '<div class="cl-match-opp">vs ' + esc(match.opponent) + '</div>' +
      '<div class="cl-match-meta"><span>' + ico('map-pin') + esc(match.venue) + '</span>' + ((match.scorers || []).length ? '<span>进球：' + match.scorers.join('、') + '</span>' : '') + '</div></div>' +
      '<div class="cl-match-right">' +
      (finished
        ? '<span class="cl-score">' + esc(match.score) + '</span><span class="cl-result-tag is-' + match.resultKey + '">' + match.result + '</span>'
        : '<span class="cl-match-time">' + esc(match.time) + '</span><span class="cl-tag cl-tag--soft">未开始</span>') +
      '</div></div>'
    );
  }

  function schedulePanel() {
    const rest = MATCHES.filter((match) => match.id !== FEATURED.id);
    return (
      '<section class="cl-panel" data-panel="schedule" role="tabpanel" aria-label="赛程与比分">' +
      '<div class="cl-panel-head"><div><h2 class="cl-panel-title">赛程与比分</h2><p class="cl-panel-desc">2026 秋季联赛 · 固定训练：周三、周五 18:00</p></div>' +
      '<div class="tabs cl-filter-tabs" role="tablist" aria-label="赛程筛选">' +
      [['all', '全部'], ['upcoming', '即将开始'], ['finished', '已结束']]
        .map(([key, label], i) => '<button type="button" class="tabs__trigger' + (i === 0 ? ' is-active' : '') + '" role="tab" aria-selected="' + (i === 0) + '" data-schedule-filter="' + key + '">' + label + '</button>')
        .join('') +
      '</div></div>' +
      '<div class="cl-schedule-list">' +
      nextCard('cl-next--schedule', true) +
      '<section class="cl-card cl-match-card">' + rest.map(matchRow).join('') + '</section>' +
      '</div>' +
      '<div class="cl-training-note">' + ico('info') + '<span>固定训练：每周三、周五 18:00 · 东操场北半场；雨天改到体育馆一层。</span></div>' +
      '</section>'
    );
  }

  function noticesPanel() {
    return (
      '<section class="cl-panel" data-panel="notices" role="tabpanel" aria-label="公告与战报">' +
      '<div class="cl-panel-head"><div><h2 class="cl-panel-title">公告与战报</h2><p class="cl-panel-desc">训练通知、比赛战报和社团公告</p></div></div>' +
      '<section class="cl-card cl-notices-card">' + noticeList(undefined, true) + '</section>' +
      '</section>'
    );
  }

  function albumPanel() {
    return (
      '<section class="cl-panel" data-panel="album" role="tabpanel" aria-label="相册">' +
      '<div class="cl-panel-head"><div><h2 class="cl-panel-title">相册</h2><p class="cl-panel-desc">比赛和训练的日常记录</p></div>' +
      '<div class="tabs cl-filter-tabs" role="tablist" aria-label="相册分类">' +
      [['all', '全部'], ['match', '比赛'], ['training', '训练']]
        .map(([key, label], i) => '<button type="button" class="tabs__trigger' + (i === 0 ? ' is-active' : '') + '" role="tab" aria-selected="' + (i === 0) + '" data-album-filter="' + key + '">' + label + '</button>')
        .join('') +
      '</div></div>' +
      '<div class="cl-photo-grid">' +
      ALBUM.map(
        (photo) =>
          '<button type="button" class="cl-photo' + (photo.featured ? ' is-featured' : '') + '" data-group="' + photo.group + '" data-lightbox-src="../assets/media/' + photo.photo + '.jpg" data-lightbox-caption="' + esc(photo.caption) + '" data-lightbox-date="' + esc(photo.date) + ' · ' + esc(photo.kind) + '">' +
          '<img src="../assets/media/' + photo.photo + '.jpg" alt="' + esc(photo.caption) + '">' +
          '<span class="cl-photo__cap">' + esc(photo.caption) + '<small>' + esc(photo.date) + ' · ' + esc(photo.kind) + '</small></span>' +
          '</button>'
      ).join('') +
      '</div>' +
      '</section>'
    );
  }

  function pendingThreadHTML(body, time) {
    return (
      '<article class="cl-thread cl-thread--pending">' +
      '<div class="cl-thread__head"><span class="cl-avatar">' + ico('user-round') + '</span><span class="cl-thread__author">我</span><span class="badge badge--neutral">' + ico('clock') + '审核中 · 仅自己可见</span><span class="cl-thread__time">' + (time || '刚刚') + '</span></div>' +
      '<p class="cl-thread__body">' + esc(body) + '</p>' +
      '</article>'
    );
  }

  function threadsHTML() {
    return (
      pendingThreadHTML(MESSAGES.pending.body, MESSAGES.pending.time) +
      MESSAGES.threads
        .map(
          (thread) =>
            '<article class="cl-thread">' +
            '<div class="cl-thread__head"><span class="cl-avatar">' + ico('user-round') + '</span><span class="cl-thread__author">' + esc(thread.author) + '</span><span class="cl-thread__time">' + esc(thread.time) + '</span></div>' +
            '<p class="cl-thread__body">' + esc(thread.body) + '</p>' +
            '<div class="cl-thread__actions"><button type="button" class="cl-thread__reply" data-reply="' + esc(thread.author) + '">' + ico('message-circle') + '回复</button></div>' +
            (thread.replies.length
              ? '<div class="cl-replies">' +
                thread.replies
                  .map(
                    (reply) =>
                      '<div class="cl-reply"><span class="cl-avatar">' + ico('user-round') + '</span><div class="cl-reply__content"><div class="cl-reply__head"><span class="cl-reply__name">' + esc(reply.author) + '</span>' + (reply.role ? '<span class="badge badge--brand">' + esc(reply.role) + '</span>' : '') + '<span class="cl-reply__to">回复 ' + esc(reply.to) + '</span><span class="cl-reply__time">' + esc(reply.time) + '</span></div><p class="cl-reply__body">' + esc(reply.body) + '</p></div></div>'
                  )
                  .join('') +
                '</div>'
              : '') +
            '</article>'
        )
        .join('')
    );
  }

  function messagesPanel() {
    return (
      '<section class="cl-panel" data-panel="messages" role="tabpanel" aria-label="留言">' +
      '<div class="cl-panel-head"><div><h2 class="cl-panel-title">留言</h2><p class="cl-panel-desc">聊聊训练、比赛和约球</p></div></div>' +
      '<section class="cl-card cl-composer"><div class="cl-composer__row"><span class="cl-avatar">' + ico('user-round') + '</span>' +
      '<div class="cl-composer__wrap"><div class="cl-composer__line">' +
      '<input id="club-message-input" class="input cl-composer__input" type="text" maxlength="500" placeholder="说点什么…" aria-label="写留言">' +
      '<button type="button" class="btn btn--brand cl-composer__send" data-action="send-message">' + ico('send') + '发送</button>' +
      '</div><p class="cl-composer__hint">' + ico('shield-check') + '留言审核通过后公开显示，未通过仅自己可见</p></div></div></section>' +
      '<section class="cl-card cl-threads"><div id="cl-threads-list">' + threadsHTML() + '</div></section>' +
      '</section>'
    );
  }

  /* ---------- 各方案 Hero ---------- */

  function heroA() {
    return (
      '<header class="cl-hero a-hero">' +
      '<svg class="a-hero__pitch" viewBox="0 0 600 280" fill="none" aria-hidden="true"><rect x="58" y="30" width="484" height="220" rx="8" stroke="currentColor" stroke-width="2"/><path d="M300 30V250" stroke="currentColor" stroke-width="2"/><circle cx="300" cy="140" r="38" stroke="currentColor" stroke-width="2"/><circle cx="300" cy="140" r="3" fill="currentColor"/><path d="M58 76h86v128H58M144 106h40v68h-40M542 76h-86v128h86M456 106h-40v68h40" stroke="currentColor" stroke-width="2"/><path d="M144 106a34 34 0 0 1 0 68M456 106a34 34 0 0 0 0 68" stroke="currentColor" stroke-width="2"/></svg>' +
      '<div class="a-hero__main">' + crest() + '<div class="a-hero__copy"><div class="cl-kicker">' + esc(CLUB.kicker) + '</div><h1 class="cl-name">' + esc(CLUB.name) + '</h1><p class="cl-slogan">' + esc(CLUB.slogan) + '</p>' + chips({ players: true }) + '</div></div>' +
      actions() +
      '</header>'
    );
  }

  function heroB() {
    const f = FEATURED;
    return (
      '<header class="b-hero">' +
      '<section class="b-cover">' +
      '<div class="b-cover__top"><span class="cl-kicker">' + esc(CLUB.kicker) + '</span><span class="b-season">' + esc(CLUB.record.season) + ' · 第 5 轮</span></div>' +
      '<div class="b-cover__title">' + crest('b-crest') + '<div><h1 class="b-name">' + esc(CLUB.name) + '</h1><p class="b-slogan">' + esc(CLUB.slogan) + '</p></div></div>' +
      '<div class="b-cover__meta"><span class="cl-chip cl-chip--hot"><span class="cl-chip__dot"></span>' + esc(CLUB.recruiting.label) + ' · ' + esc(CLUB.recruiting.deadline) + '</span>' +
      '<span class="b-form"><span><b>' + CLUB.record.wins + '</b>胜</span><span><b>' + CLUB.record.draws + '</b>平</span><span><b>' + CLUB.record.losses + '</b>负</span></span>' +
      '<span class="b-teams">' + TEAMS.map((team) => team.name).join(' · ') + '</span></div>' +
      actions() +
      '</section>' +
      '<section class="b-ticket" aria-label="下一场比赛">' +
      '<div class="b-ticket__main">' +
      '<div class="b-ticket__top"><span class="cl-tag cl-tag--hot">下一场</span><span>' + esc(f.comp) + '</span></div>' +
      '<div class="b-ticket__board"><div class="cl-team"><span class="cl-team__badge">' + ico('football') + '</span><span class="cl-team__name">足球社</span><span class="cl-team__sub">主场</span></div>' +
      '<div class="cl-next__center"><span class="cl-next__date">' + esc(f.month) + ' ' + parseInt(f.day, 10) + ' 日 · ' + esc(f.weekday) + '</span><span class="cl-next__time">' + esc(f.time) + '</span></div>' +
      '<div class="cl-team"><span class="cl-team__badge is-opp">' + esc(f.oppShort) + '</span><span class="cl-team__name">' + esc(f.opponent) + '</span><span class="cl-team__sub">客场</span></div></div>' +
      '<div class="b-ticket__meta"><span>' + ico('map-pin') + esc(f.venue) + '</span><span>' + ico('users') + esc(f.format) + '</span><span>' + esc(f.countdown) + '</span></div>' +
      '</div>' +
      '<div class="b-ticket__stub"><span>开球</span><strong>' + esc(f.time) + '</strong><span>' + esc(f.month) + '</span><span>' + esc(f.day) + '</span><span>' + esc(f.venue) + '</span></div>' +
      '</section>' +
      '</header>'
    );
  }

  function heroC() {
    return (
      '<header class="c-hero">' +
      '<div class="c-cover"><img src="../assets/media/cover-stadium.jpg" alt="阳光下的校园足球门与球网">' +
      '<span class="c-cover__shade" aria-hidden="true"></span>' +
      '<div class="c-cover__top"><span class="cl-kicker">' + esc(CLUB.kicker) + '</span><span class="cl-chip cl-chip--hot cl-chip--cover"><span class="cl-chip__dot"></span>' + esc(CLUB.recruiting.label) + ' · ' + esc(CLUB.recruiting.deadline) + '</span></div>' +
      '<div class="c-cover__copy"><h1>' + esc(CLUB.name) + '</h1><p>' + esc(CLUB.slogan) + '</p></div>' +
      '</div>' +
      '<div class="c-id">' + crest('c-crest') +
      '<div class="c-id__chips">' + chips({ players: true }) + '</div>' +
      actions('c-actions') +
      '</div>' +
      '</header>'
    );
  }

  function heroD() {
    const f = FEATURED;
    return (
      '<header class="d-hero">' +
      '<section class="d-id"><span class="d-id__num" aria-hidden="true">80</span>' +
      '<div class="d-id__top">' + crest('d-crest') + '<div><div class="cl-kicker">' + esc(CLUB.kicker) + '</div><h1 class="d-name">' + esc(CLUB.name) + '</h1></div></div>' +
      '<p class="d-slogan">' + esc(CLUB.slogan) + '</p>' + chips({ players: true }) + actions() +
      '</section>' +
      '<section class="d-board" aria-label="下一场比赛"><svg class="d-board__pitch" viewBox="0 0 360 220" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true"><rect x="24" y="20" width="312" height="180" rx="4" stroke="currentColor" stroke-width="1.6"/><path d="M180 20v180" stroke="currentColor" stroke-width="1.6"/><circle cx="180" cy="110" r="30" stroke="currentColor" stroke-width="1.6"/><path d="M24 62h52v96H24M336 62h-52v96h52" stroke="currentColor" stroke-width="1.6"/></svg>' +
      '<div class="d-board__top"><span class="cl-tag cl-tag--hot">下一场</span><span>' + esc(f.comp) + '</span></div>' +
      '<div class="d-board__board"><div class="d-team"><span class="d-team__badge">' + ico('football') + '</span><span class="d-team__name">足球社</span><span class="d-team__sub">主场</span></div>' +
      '<div class="d-board__center"><span class="d-board__date">' + esc(f.month) + ' ' + parseInt(f.day, 10) + ' 日 · ' + esc(f.weekday) + '</span><span class="d-board__time">' + esc(f.time) + '</span></div>' +
      '<div class="d-team"><span class="d-team__badge is-opp">' + esc(f.oppShort) + '</span><span class="d-team__name">' + esc(f.opponent) + '</span><span class="d-team__sub">客场</span></div></div>' +
      '<div class="d-board__foot"><span>' + ico('map-pin') + esc(f.venue) + '</span><span>' + ico('users') + esc(f.format) + '</span><span>' + esc(f.countdown) + '</span></div>' +
      '</section>' +
      '</header>'
    );
  }

  function tacticsSvg() {
    const dots = [
      [38, 95, 1, false],
      [86, 38, 3, true],
      [86, 76, 4, false],
      [86, 114, 5, false],
      [86, 152, 15, false],
      [148, 52, 6, false],
      [148, 95, 8, false],
      [148, 138, 10, false],
      [214, 46, 7, false],
      [214, 95, 9, false],
      [214, 144, 11, false],
    ];
    return (
      '<svg viewBox="0 0 300 190" class="e-tactics__svg" role="img" aria-label="4-3-3 阵型战术板">' +
      '<rect x="14" y="14" width="272" height="162" rx="6" fill="none" stroke="currentColor" stroke-width="1.6"/>' +
      '<path d="M150 14v162" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4 5"/>' +
      '<circle cx="150" cy="95" r="28" fill="none" stroke="currentColor" stroke-width="1.4"/>' +
      '<path d="M14 48h44v94H14M286 48h-44v94h44" fill="none" stroke="currentColor" stroke-width="1.4"/>' +
      '<path d="M58 72h12v46H58M242 72h-12v46h12" fill="none" stroke="currentColor" stroke-width="1.4"/>' +
      '<path d="M104 50c50 18 78 28 130 0M104 140c50-18 78-28 130 0M122 95h56" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 5" opacity=".6"/>' +
      dots
        .map(
          ([cx, cy, num, captain]) =>
            '<g><circle cx="' + cx + '" cy="' + cy + '" r="12" fill="' + (captain ? 'var(--highlight)' : 'var(--brand)') + '"/><text x="' + cx + '" y="' + (cy + 3.8) + '" text-anchor="middle" font-size="10.5" font-weight="800" fill="' + (captain ? '#fffcf5' : 'var(--brand-foreground)') + '">' + num + '</text></g>'
        )
        .join('') +
      '</svg>'
    );
  }

  function heroE() {
    return (
      '<header class="e-hero">' +
      '<div class="e-hero__main"><div class="e-kicker"><span>' + esc(CLUB.kicker) + '</span><i>战术手帐</i></div>' +
      '<div class="e-title">' + crest('e-crest') + '<div><h1 class="e-name">' + esc(CLUB.name) + '</h1><p class="e-slogan">' + esc(CLUB.slogan) + '</p></div></div>' +
      chips({ players: true }) + actions() +
      '</div>' +
      '<aside class="e-board"><div class="e-board__head"><span>常用阵型</span><strong>4-3-3</strong></div>' +
      '<div class="e-tactics">' + tacticsSvg() + '</div>' +
      '<div class="e-board__foot">上轮首发 · 对经管联队</div></aside>' +
      '</header>'
    );
  }

  const HEROES = { a: heroA, b: heroB, c: heroC, d: heroD, e: heroE };

  /* ---------- 首页 ---------- */

  function homePanel(scheme) {
    let body = '';
    if (scheme === 'b') {
      body =
        '<div class="cl-home cl-home--split">' +
        '<div class="cl-home__main">' +
        '<section class="cl-card cl-card--notices">' + cardHead('公告与战报', { icon: 'megaphone', tab: 'notices', action: '全部公告' }) + noticeList(3, true) + '</section>' +
        '<section class="cl-card cl-card--results">' + cardHead('最近赛果', { icon: 'trophy', tab: 'schedule', action: '全部赛程' }) + resultsList(3) + '</section>' +
        '<section class="cl-card cl-card--photos">' + cardHead('精彩瞬间', { icon: 'image-plus', tab: 'album', action: '全部相册' }) + photoStrip(4) + '</section>' +
        '</div>' +
        '<aside class="cl-home__rail">' + joinCard() + miniBoardCard('men', '队内射手') + contactCard() + '</aside>' +
        '</div>';
    } else if (scheme === 'c') {
      body =
        '<div class="cl-home cl-home--bento">' +
        '<div class="cl-bento c-span-8 c-order-1">' + nextCard() + '</div>' +
        '<div class="cl-bento c-span-4 c-order-2">' + joinCard('cl-join--bento') + '</div>' +
        '<section class="cl-card cl-card--notices cl-bento c-span-7 c-order-3">' + cardHead('最新公告', { icon: 'megaphone', tab: 'notices', action: '全部公告' }) + noticeList(3, false) + '</section>' +
        '<div class="cl-bento c-span-5 c-order-4">' + miniBoardCard('men', '射手榜 · 男足') + '</div>' +
        '<section class="cl-card cl-card--photos cl-bento c-span-8 c-order-5">' + cardHead('精彩瞬间', { icon: 'image-plus', tab: 'album', action: '全部相册' }) + photoStrip(4) + '</section>' +
        '<div class="cl-bento c-span-4 c-order-6">' + contactCard() + '</div>' +
        '</div>';
    } else if (scheme === 'd') {
      body =
        '<div class="cl-home cl-home--d">' +
        '<div class="cl-form-strip">' + resultsTiles(3) + '</div>' +
        '<div class="cl-home__split">' +
        '<div class="cl-home__main">' +
        '<section class="cl-card cl-card--notices">' + cardHead('最新公告', { icon: 'megaphone', tab: 'notices', action: '全部公告' }) + noticeList(4, true) + '</section>' +
        '<section class="cl-card cl-card--photos">' + cardHead('精彩瞬间', { icon: 'image-plus', tab: 'album', action: '全部相册' }) + photoStrip(4) + '</section>' +
        '</div>' +
        '<aside class="cl-home__rail">' + joinCard() + topScorerCard('men') + contactCard() + '</aside>' +
        '</div></div>';
    } else if (scheme === 'e') {
      body =
        '<div class="cl-home cl-home--split">' +
        '<div class="cl-home__main">' +
        nextCard('cl-next--note') +
        '<section class="cl-card cl-card--notices">' + cardHead('公告与战报', { icon: 'megaphone', tab: 'notices', action: '全部公告' }) + noticeList(3, false) + '</section>' +
        '<section class="cl-card cl-card--results">' + cardHead('最近赛果', { icon: 'trophy', tab: 'schedule', action: '全部赛程' }) + resultsList(3) + '</section>' +
        '<section class="cl-card cl-card--photos">' + cardHead('精彩瞬间', { icon: 'image-plus', tab: 'album', action: '全部相册' }) + photoStrip(4) + '</section>' +
        '</div>' +
        '<aside class="cl-home__rail">' + joinCard('cl-join--note') + miniBoardCard('men', '射手榜') + contactCard() + '</aside>' +
        '</div>';
    } else {
      body =
        '<div class="cl-home cl-home--split">' +
        '<div class="cl-home__main">' +
        nextCard() +
        '<section class="cl-card cl-card--notices">' + cardHead('最新公告', { icon: 'megaphone', tab: 'notices', action: '全部公告' }) + noticeList(3, false) + '</section>' +
        '<section class="cl-card cl-card--results">' + cardHead('最近赛果', { icon: 'trophy', tab: 'schedule', action: '全部赛程' }) + resultsList(3) + '</section>' +
        '<section class="cl-card cl-card--photos">' + cardHead('精彩瞬间', { icon: 'image-plus', tab: 'album', action: '全部相册' }) + photoStrip(4) + '</section>' +
        '</div>' +
        '<aside class="cl-home__rail">' + joinCard() + contactCard() + '</aside>' +
        '</div>';
    }
    return '<section class="cl-panel" data-panel="home" role="tabpanel" aria-label="社团首页">' + body + '</section>';
  }

  /* ---------- 根渲染 ---------- */

  const root = document.getElementById('club-root');

  function render() {
    if (!root) return;
    root.className = 'club-page scheme-' + state.scheme;
    root.innerHTML =
      topbar() +
      HEROES[state.scheme]() +
      tabsMarkup(state.scheme) +
      homePanel(state.scheme) +
      schedulePanel() +
      noticesPanel() +
      albumPanel() +
      membersPanel() +
      messagesPanel();
    applyTabState();
  }

  function applyTabState() {
    root.querySelectorAll('[data-club-tab]').forEach((button) => {
      const active = button.dataset.clubTab === state.tab;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-selected', String(active));
    });
    root.querySelectorAll('[data-panel]').forEach((panel) => {
      panel.classList.toggle('is-active', panel.dataset.panel === state.tab);
    });
  }

  function setTab(tab, opts) {
    if (!tabKeys.has(tab)) return;
    state.tab = tab;
    applyTabState();
    if (!opts || opts.updateUrl !== false) {
      const url = new URL(location.href);
      if (tab === 'home') url.searchParams.delete('tab');
      else url.searchParams.set('tab', tab);
      history.replaceState(null, '', url.toString());
    }
    if (opts && opts.scroll) {
      const tabs = root.querySelector('.cl-tabs-wrap');
      if (tabs) {
        const offset = window.matchMedia('(min-width: 960px)').matches ? 72 : 56;
        const rect = tabs.getBoundingClientRect();
        if (rect.top < offset || rect.top > window.innerHeight * 0.7) {
          window.scrollTo({ top: Math.max(0, window.scrollY + rect.top - offset - 8), behavior: 'smooth' });
        }
      }
    }
  }

  function rerenderMembers() {
    const current = root.querySelector('[data-panel="members"]');
    if (!current) return;
    const wrapper = document.createElement('div');
    wrapper.innerHTML = membersPanel();
    const next = wrapper.firstElementChild;
    next.classList.toggle('is-active', state.tab === 'members');
    current.replaceWith(next);
  }

  /* ---------- 交互 ---------- */

  const toastEl = document.getElementById('club-toast');
  let toastTimer = null;

  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2000);
  }

  async function copyText(value) {
    const done = () => toast('已复制');
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
        done();
      } else {
        const area = document.createElement('textarea');
        area.value = value;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        area.remove();
        done();
      }
    } catch (_) {
      toast('复制失败，请手动复制');
    }
  }

  function openDialog(id) {
    const dialog = document.getElementById(id);
    if (!dialog || dialog.open) return;
    dialog.showModal();
  }

  document.addEventListener('click', (event) => {
    const target = event.target;

    const themeToggle = target.closest('[data-theme-toggle]');
    if (themeToggle) {
      document.documentElement.classList.toggle('dark');
      return;
    }

    const copyButton = target.closest('[data-copy]');
    if (copyButton) {
      copyText(copyButton.dataset.copy || '');
      return;
    }

    const emptyLink = target.closest('a[href="#"]');
    if (emptyLink) {
      event.preventDefault();
    }

    const tabButton = target.closest('[data-club-tab]');
    if (tabButton && root.contains(tabButton)) {
      setTab(tabButton.dataset.clubTab);
      return;
    }

    const tabLink = target.closest('[data-tab-link]');
    if (tabLink) {
      setTab(tabLink.dataset.tabLink, { scroll: true });
      return;
    }

    const scheduleButton = target.closest('[data-schedule-filter]');
    if (scheduleButton) {
      const filter = scheduleButton.dataset.scheduleFilter;
      const panel = root.querySelector('[data-panel="schedule"]');
      if (!panel) return;
      panel.querySelectorAll('[data-schedule-filter]').forEach((button) => {
        const active = button === scheduleButton;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-selected', String(active));
      });
      panel.querySelectorAll('[data-match-state]').forEach((block) => {
        block.hidden = filter !== 'all' && block.dataset.matchState !== filter;
      });
      return;
    }

    const albumButton = target.closest('[data-album-filter]');
    if (albumButton) {
      const filter = albumButton.dataset.albumFilter;
      const panel = root.querySelector('[data-panel="album"]');
      if (!panel) return;
      panel.querySelectorAll('[data-album-filter]').forEach((button) => {
        const active = button === albumButton;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-selected', String(active));
      });
      panel.querySelectorAll('.cl-photo').forEach((photo) => {
        photo.hidden = filter !== 'all' && photo.dataset.group !== filter;
      });
      return;
    }

    const teamTab = target.closest('[data-team-tab]');
    if (teamTab && root.contains(teamTab)) {
      state.team = teamTab.dataset.teamTab === 'women' ? 'women' : 'men';
      const url = new URL(location.href);
      url.searchParams.set('team', state.team);
      history.replaceState(null, '', url.toString());
      rerenderMembers();
      return;
    }

    const memberTab = target.closest('[data-member-tab]');
    if (memberTab && root.contains(memberTab)) {
      state.memberView = viewKeys.has(memberTab.dataset.memberTab) ? memberTab.dataset.memberTab : 'roster';
      const url = new URL(location.href);
      if (state.memberView === 'roster') url.searchParams.delete('mv');
      else url.searchParams.set('mv', state.memberView);
      history.replaceState(null, '', url.toString());
      rerenderMembers();
      return;
    }

    const actionButton = target.closest('[data-action]');
    if (actionButton && root.contains(actionButton)) {
      const action = actionButton.dataset.action;
      if (action === 'join') {
        openDialog('join-dialog');
        return;
      }
      if (action === 'contact') {
        openDialog('contact-dialog');
        return;
      }
      if (action === 'share') {
        copyText(location.href);
        return;
      }
      if (action === 'manage') {
        toast('进入社团管理工作台（原型未展开）');
        return;
      }
      if (action === 'send-message') {
        sendMessage();
        return;
      }
    }

    const replyButton = target.closest('[data-reply]');
    if (replyButton) {
      const input = document.getElementById('club-message-input');
      if (!input) return;
      input.value = '@' + replyButton.dataset.reply + ' ';
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
      return;
    }

    const lightboxTrigger = target.closest('[data-lightbox-src]');
    if (lightboxTrigger) {
      const dialog = document.getElementById('lightbox-dialog');
      const img = document.getElementById('lightbox-img');
      const cap = document.getElementById('lightbox-cap');
      if (!dialog || !img || !cap) return;
      const caption = lightboxTrigger.dataset.lightboxCaption || '';
      img.src = lightboxTrigger.dataset.lightboxSrc;
      img.alt = caption;
      cap.innerHTML = '';
      const title = document.createElement('span');
      title.textContent = caption;
      const small = document.createElement('small');
      small.textContent = lightboxTrigger.dataset.lightboxDate || '';
      cap.append(title, small);
      if (!dialog.open) dialog.showModal();
      return;
    }

    const closeButton = target.closest('[data-close-dialog]');
    if (closeButton) {
      const dialog = closeButton.closest('dialog');
      if (dialog) dialog.close();
    }
  });

  document.querySelectorAll('dialog.club-dialog').forEach((dialog) => {
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
  });

  /* ---------- 留言发送 ---------- */

  function sendMessage() {
    const input = document.getElementById('club-message-input');
    const list = document.getElementById('cl-threads-list');
    if (!input || !list) return;
    const text = input.value.trim();
    if (!text) {
      input.focus();
      toast('先写点内容');
      return;
    }
    const wrapper = document.createElement('div');
    wrapper.innerHTML = pendingThreadHTML(text, '刚刚');
    list.prepend(wrapper.firstElementChild);
    input.value = '';
    toast('已提交，审核通过后公开显示');
  }

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' || event.isComposing) return;
    const input = event.target;
    if (input && input.id === 'club-message-input') {
      event.preventDefault();
      sendMessage();
    }
  });

  /* ---------- 报名弹窗 ---------- */

  const joinDialog = document.getElementById('join-dialog');
  const joinFormView = document.getElementById('join-form-view');
  const joinSuccessView = document.getElementById('join-success-view');
  const joinForm = document.getElementById('join-form');
  const joinContact = document.getElementById('join-contact');
  const joinContactError = document.getElementById('join-contact-error');

  document.querySelectorAll('[data-position]').forEach((button) => {
    button.addEventListener('click', () => {
      const active = !button.classList.contains('is-active');
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  });

  function resetJoinDialog() {
    if (!joinForm) return;
    joinForm.reset();
    document.querySelectorAll('[data-position]').forEach((button) => {
      button.classList.remove('is-active');
      button.setAttribute('aria-pressed', 'false');
    });
    if (joinContact) joinContact.removeAttribute('aria-invalid');
    if (joinContactError) joinContactError.hidden = true;
    if (joinFormView) joinFormView.hidden = false;
    if (joinSuccessView) joinSuccessView.hidden = true;
  }

  if (joinContact) {
    joinContact.addEventListener('input', () => {
      if (joinContact.value.trim()) {
        joinContact.removeAttribute('aria-invalid');
        if (joinContactError) joinContactError.hidden = true;
      }
    });
  }

  if (joinForm) {
    joinForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const contact = joinContact ? joinContact.value.trim() : '';
      if (!contact) {
        if (joinContact) {
          joinContact.setAttribute('aria-invalid', 'true');
          joinContact.focus();
        }
        if (joinContactError) joinContactError.hidden = false;
        return;
      }
      if (joinFormView) joinFormView.hidden = true;
      if (joinSuccessView) joinSuccessView.hidden = false;
    });
  }

  if (joinDialog) {
    joinDialog.addEventListener('close', () => {
      setTimeout(resetJoinDialog, 180);
    });
  }

  window.addEventListener('DOMContentLoaded', () => {
    renderExtraIcons();
  });

  render();
})();
