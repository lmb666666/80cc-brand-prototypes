/* ============================================================
   80CC · 帖子详情评论区视觉方案原型
   在已选「帖子详情 A · 纸页长文」上下文中展示 4 套评论区方案
   ============================================================ */
(function () {
  'use strict';

  const IMG = '../home-redesign/assets/img/';

  const ICONS = {
    'user-round': '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
    'message-circle': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="m21 16-5-5-8 8"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    reply: '<path d="m9 14-7-7 7-7"/><path d="M3 7h11a7 7 0 0 1 7 7v5"/>',
    flag: '<path d="M5 21V4M5 4h11l-1.5 3.5L16 11H5"/>',
    ellipsis: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    lightbulb: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2v.3h6v-.3c0-.8.3-1.5 1-2A7 7 0 0 0 12 2Z"/>',
    'arrow-right': '<path d="M5 12h14M13 6l6 6-6 6"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
  };

  function icon(name, cls) {
    return `<svg class="dt-ico ${cls || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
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
    return `<span class="dt-avatar ${cls || ''}">${icon('user-round')}</span>`;
  }

  function moreButton(label) {
    return `<button type="button" class="dt-icon-btn" aria-label="${esc(label)}" data-action="toast" data-toast="更多操作（原型演示）">${icon('ellipsis')}</button>`;
  }

  const POST = {
    author: '林小满',
    time: '2 小时前',
    title: '图书馆四楼靠窗位置实测：插座、安静程度和最佳时段',
    paragraphs: [
      '这几天在四楼靠窗那排自习，顺手记录了一下实际情况，给期末周要占座的同学参考。',
      '靠窗一排几乎每个座位下面都有插座，下午两点前基本都有空位；三点以后阳光会晒进来，怕晒可以选中间那排。四楼整体比三楼安静，走动的人少，适合背书和写题。',
    ],
    images: ['library.svg', 'books.svg', 'notes.svg'],
    likes: 42,
    commentTotal: 10,
  };

  const COMMENTS = [
    {
      author: '周周',
      time: '1 小时前',
      text: '靠窗那排下午两点前基本都有位置，插座就在桌沿下面，很方便。',
      canDelete: false,
      replyCount: 5,
      replies: [
        { author: '林小满', isAuthor: true, time: '50 分钟前', text: '对，靠窗第二排最靠里的位置插座最顺手。', canDelete: true },
        { author: '陈屿', time: '45 分钟前', replyTo: '林小满', text: '第二排靠里今天下午有人占了，换到第一排也还行。', canDelete: false },
      ],
    },
    {
      author: '汤圆',
      time: '25 分钟前',
      text: '三楼新开的自习区人少一些，不过插座没四楼多，适合只看书不带电脑的时候去。',
      canDelete: false,
      replies: [],
    },
    {
      author: '林小满',
      isAuthor: true,
      time: '15 分钟前',
      text: '补充一句，四楼晚上九点后空调会关，怕冷的同学可以早点回去。',
      canDelete: true,
      replyCount: 1,
      replies: [
        { author: '陈屿', time: '10 分钟前', replyTo: '林小满', text: '收到，那九点前撤。', canDelete: false },
      ],
    },
    {
      author: '阿禾',
      time: '5 分钟前',
      text: '窗边插座真的好评，已经连着来了三天。',
      canDelete: false,
      replies: [],
    },
  ];

  const SCHEMES = [
    {
      key: 'comment-a',
      code: 'A',
      name: '极简清单',
      ref: '豆瓣 / 少数派',
      desc: '评论区不再套一层大卡片，发丝线分隔；输入框做成单行胶囊，回复直接紧跟在评论下方，安静克制。',
      old: true,
    },
    {
      key: 'comment-b',
      code: 'B',
      name: '讨论串',
      ref: 'Reddit / Medium',
      desc: '左侧竖线串联头像形成讨论时间线，回复嵌在浅色分支里；更像一栋楼的回帖，结构感最强。',
      old: true,
    },
    {
      key: 'comment-c',
      code: 'C',
      name: '对话气泡',
      ref: 'Threads / 微信',
      desc: '评论与回复都是圆角对话气泡，输入框固定在底部；轻快、有来有回，适合社区闲聊。',
      old: true,
    },
    {
      key: 'comment-d',
      code: 'D',
      name: '双列评论卡片',
      ref: '小红书 / 酷安',
      desc: '每条评论独立成卡，桌面双列、移动单列；输入框单独成卡，扫读多条评论时最轻松。',
      old: true,
    },
    {
      key: 'comment-e',
      code: 'E',
      name: '平面清单',
      ref: '即刻 / 微信朋友圈',
      desc: '去掉气泡与嵌套卡片，发丝线分隔；主评论和回复都是平面文字，操作弱化为文字链接，顶部单行输入。',
      points: ['最轻、最像聊天', '长列表滚动省力', '层级靠字重与缩进'],
    },
    {
      key: 'comment-f',
      code: 'F',
      name: '卡片讨论',
      ref: '小红书 / 豆瓣小组',
      desc: '每条主评论一张圆角卡片，回复收进卡内无边框列表；输入框独立成卡，边界和层级更完整。',
      points: ['卡片边界清楚', '回复区不套娃', '适合较长评论'],
    },
    {
      key: 'comment-g',
      code: 'G',
      name: '分栏讨论',
      ref: 'GitHub / 少数派',
      desc: '桌面端评论列表与右侧输入卡分栏，利用宽屏；移动端收成单列并把输入卡提到最前面。',
      points: ['桌面充分利用宽度', '输入框始终显眼', '双端结构差异最大'],
    },
    {
      key: 'comment-h',
      code: 'H',
      name: '楼中楼',
      ref: 'B站 / 知乎',
      desc: '主评论平铺，回复收进浅色分支托盘并标注回复对象；操作收拢成轻胶囊与文字按钮，输入框置底。',
      points: ['回复层级最清楚', '支持楼中楼展开', '熟悉的中文社区习惯'],
    },
  ];

  function postCard() {
    return `<article class="dt-surface dp-post-a">
      <header class="dp-a-author">
        ${avatar('lg')}
        <div class="dp-a-author-info"><strong>${POST.author}</strong><span>${POST.time}</span></div>
        ${moreButton('帖子更多操作')}
      </header>
      <h1 class="dp-a-title">${esc(POST.title)}</h1>
      <div class="dp-a-prose">${POST.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
      <div class="dp-a-media">
        <div class="dp-a-hero"><img src="${IMG}${POST.images[0]}" alt="图书馆四楼"></div>
        <div class="dp-a-grid">
          <img src="${IMG}${POST.images[1]}" alt="自习资料">
          <img src="${IMG}${POST.images[2]}" alt="笔记">
        </div>
      </div>
      <footer class="dp-a-actions">
        <button type="button" class="dt-like-btn" aria-pressed="false" data-action="like">${icon('heart')}<span data-like-count>${POST.likes}</span></button>
        <span class="dp-a-stat">${icon('message-circle')}<strong>${POST.commentTotal}</strong></span>
        <span class="dp-a-stat">${icon('image')}3 图</span>
      </footer>
    </article>`;
  }

  function aside() {
    return `<aside class="dt-aside">
      <section class="dt-widget">
        <h2 class="dt-widget-title">${icon('flame')}热门讨论</h2>
        <div class="dt-side-list">
          ${[
            ['期末周自习室怎么选？整理了一份清单', '18 赞 · 6 评论'],
            ['食堂三楼新出的番茄牛腩面', '9 赞 · 4 评论'],
            ['周末操场有人一起打球吗', '3 赞 · 8 评论'],
            ['求推荐靠谱的自行车维修点', '6 赞 · 12 评论'],
            ['图书馆四楼靠窗位置实测', '42 赞 · 4 评论'],
          ].map(([title, meta], index) => `<button type="button" class="dt-side-item" data-action="toast" data-toast="打开帖子（原型演示）">
            <span class="dt-side-rank${index < 3 ? ' is-top' : ''}">${index + 1}</span>
            <span class="dt-side-main"><span class="dt-side-title">${esc(title)}</span><span class="dt-side-meta">${esc(meta)}</span></span>
          </button>`).join('')}
        </div>
      </section>
      <section class="dt-widget">
        <h2 class="dt-widget-title">${icon('lightbulb')}发帖提示</h2>
        <ul class="dt-widget-tips">
          <li>发帖前先搜一下，避免重复</li>
          <li>证件、手机号等信息请打码</li>
          <li>友善讨论，不发布广告与攻击内容</li>
        </ul>
        <button type="button" class="dt-widget-link" data-action="toast" data-toast="发布帖子（原型演示）">发布帖子${icon('arrow-right')}</button>
      </section>
    </aside>`;
  }

  function replyList(variant, replies, rootAuthor) {
    return replies.map((reply) => {
      if (variant === 'b') {
        return `<div class="cm-b-reply">
          ${avatar('xs')}
          <div class="cm-b-reply-main">
            <div class="cm-b-meta"><strong>${esc(reply.author)}</strong><span>${esc(reply.time)}</span></div>
            <p>${esc(reply.text)}</p>
          </div>
        </div>`;
      }
      if (variant === 'c') {
        return `<div class="cm-c-reply">
          <div class="cm-c-meta"><strong>${esc(reply.author)}</strong><span>${esc(reply.time)}</span></div>
          <p>${esc(reply.text)}</p>
        </div>`;
      }
      if (variant === 'd') {
        return `<div class="cm-d-reply">
          <strong>${esc(reply.author)}</strong>：${esc(reply.text)}
        </div>`;
      }
      return `<p class="cm-a-reply"><strong>${esc(reply.author)}</strong> 回复 <b>${esc(reply.replyTo || rootAuthor)}</b>：${esc(reply.text)}</p>`;
    }).join('');
  }

  function commentA() {
    return `<section class="cm cm-a">
      <div class="cm-a-head">
        <h2>评论</h2><span>${POST.commentTotal}</span>
      </div>
      <form class="cm-a-composer" onsubmit="return false">
        ${avatar('sm')}
        <input type="text" placeholder="写下你的评论…" aria-label="写评论">
        <button type="button" aria-label="发布评论" data-action="toast" data-toast="评论已发布（原型演示）">${icon('send')}</button>
      </form>
      <div class="cm-a-list">
        ${COMMENTS.map((comment) => `<article class="cm-a-item">
          ${avatar('sm')}
          <div class="cm-a-main">
            <div class="cm-a-meta"><strong>${esc(comment.author)}</strong><span>${esc(comment.time)}</span></div>
            <p>${esc(comment.text)}</p>
            ${comment.replies ? `<div class="cm-a-replies">${replyList('a', comment.replies, comment.author)}</div>` : ''}
            <div class="cm-a-actions">
              <button type="button" data-action="toast" data-toast="回复评论（原型演示）">回复</button>
              <button type="button" data-action="toast" data-toast="举报评论（原型演示）">举报</button>
            </div>
          </div>
        </article>`).join('')}
      </div>
      <div class="cm-more"><button type="button" class="dt-btn outline" data-action="toast" data-toast="加载更多评论（原型演示）">加载更多</button></div>
    </section>`;
  }

  function commentB() {
    return `<section class="dt-surface cm cm-b">
      <div class="cm-b-head">
        <h2>评论</h2><span>${POST.commentTotal} 条讨论</span>
      </div>
      <form class="cm-b-composer" onsubmit="return false">
        ${avatar('sm')}
        <input type="text" placeholder="参与讨论…" aria-label="写评论">
        <button type="button" aria-label="发布评论" data-action="toast" data-toast="评论已发布（原型演示）">${icon('send')}</button>
      </form>
      <div class="cm-b-thread">
        ${COMMENTS.map((comment) => `<article class="cm-b-item">
          ${avatar('sm')}
          <div class="cm-b-main">
            <div class="cm-b-meta">
              <strong>${esc(comment.author)}</strong><span>${esc(comment.time)}</span>
              <button type="button" data-action="toast" data-toast="回复评论（原型演示）">回复</button>
            </div>
            <p>${esc(comment.text)}</p>
            ${comment.replies ? `<div class="cm-b-replies">${replyList('b', comment.replies, comment.author)}</div>` : ''}
          </div>
        </article>`).join('')}
      </div>
      <div class="cm-more"><button type="button" class="dt-btn outline" data-action="toast" data-toast="加载更多评论（原型演示）">加载更多</button></div>
    </section>`;
  }

  function commentC() {
    return `<section class="dt-surface cm cm-c">
      <div class="cm-c-head">
        <h2>评论</h2><span>${POST.commentTotal}</span>
      </div>
      <div class="cm-c-list">
        ${COMMENTS.map((comment) => `<article class="cm-c-item">
          ${avatar('sm')}
          <div class="cm-c-col">
            <div class="cm-c-bubble">
              <div class="cm-c-meta"><strong>${esc(comment.author)}</strong><span>${esc(comment.time)}</span></div>
              <p>${esc(comment.text)}</p>
              ${comment.replies ? replyList('c', comment.replies, comment.author) : ''}
            </div>
            <div class="cm-c-actions">
              <button type="button" class="cm-c-reply-btn" data-action="toast" data-toast="回复评论（原型演示）">${icon('reply')}回复</button>
              <button type="button" class="cm-c-report-btn" data-action="toast" data-toast="举报评论（原型演示）">${icon('flag')}举报</button>
            </div>
          </div>
        </article>`).join('')}
      </div>
      <form class="cm-c-composer" onsubmit="return false">
        ${avatar('sm')}
        <input type="text" placeholder="说点什么…" aria-label="写评论">
        <button type="button" aria-label="发布评论" data-action="toast" data-toast="评论已发布（原型演示）">${icon('send')}</button>
      </form>
    </section>`;
  }

  function commentD() {
    return `<section class="cm cm-d">
      <div class="cm-d-head"><h2>评论</h2><span>${POST.commentTotal}</span></div>
      <form class="dt-surface cm-d-composer" onsubmit="return false">
        ${avatar('sm')}
        <input type="text" placeholder="写下你的评论…" aria-label="写评论">
        <button type="button" aria-label="发布评论" data-action="toast" data-toast="评论已发布（原型演示）">${icon('send')}</button>
      </form>
      <div class="cm-d-grid">
        ${COMMENTS.map((comment) => `<article class="dt-surface cm-d-card">
          <header class="cm-d-card-head">
            ${avatar('sm')}
            <div><strong>${esc(comment.author)}</strong><span>${esc(comment.time)}</span></div>
          </header>
          <p>${esc(comment.text)}</p>
          ${comment.replies ? `<div class="cm-d-replies">${replyList('d', comment.replies, comment.author)}</div>` : ''}
          <footer class="cm-d-card-foot">
            <button type="button" data-action="toast" data-toast="回复评论（原型演示）">回复</button>
            <button type="button" data-action="toast" data-toast="举报评论（原型演示）">举报</button>
          </footer>
        </article>`).join('')}
      </div>
      <div class="cm-more"><button type="button" class="dt-btn outline" data-action="toast" data-toast="加载更多评论（原型演示）">加载更多</button></div>
    </section>`;
  }

  function authorBadge(item) {
    return item.isAuthor ? '<span class="cm-author-badge">作者</span>' : '';
  }

  function rootMeta(comment) {
    return `<strong>${esc(comment.author)}</strong>${authorBadge(comment)}<span class="cm-time">${esc(comment.time)}</span>`;
  }

  function replyMeta(reply) {
    return `<strong>${esc(reply.author)}</strong>${authorBadge(reply)}${reply.replyTo ? ` <span class="cm-reply-label">回复</span> <b>${esc(reply.replyTo)}</b>` : ''} <span class="cm-time">${esc(reply.time)}</span>`;
  }

  function secondaryActions(item, kind) {
    if (item.canDelete) {
      return `<button type="button" class="is-danger" data-action="toast" data-toast="删除${kind}（原型演示）">删除</button>`;
    }
    return `<button type="button" data-action="toast" data-toast="举报${kind}（原型演示）">举报</button>`;
  }

  function moreReplies(comment, cls) {
    const loaded = (comment.replies || []).length;
    if (!(comment.replyCount > loaded)) return '';
    return `<button type="button" class="${cls}" data-action="toast" data-toast="加载全部 ${comment.replyCount} 条回复（原型演示）">查看全部 ${comment.replyCount} 条回复${icon('chevron-down')}</button>`;
  }

  /* ---------- E 平面清单 ---------- */

  function commentE() {
    const items = COMMENTS.map((comment) => {
      const replies = comment.replies || [];
      const repliesHtml = replies.length || comment.replyCount > replies.length
        ? `<div class="cm-e-replies">
            ${replies.map((reply) => `<div class="cm-e-reply">
              <div class="cm-e-reply-meta">${replyMeta(reply)}</div>
              <p class="cm-e-reply-text">${esc(reply.text)}</p>
              <div class="cm-e-reply-actions">
                <button type="button" data-action="toast" data-toast="回复评论（原型演示）">回复</button>
                ${secondaryActions(reply, '回复')}
              </div>
            </div>`).join('')}
            ${moreReplies(comment, 'cm-e-more-replies')}
          </div>`
        : '';
      return `<article class="cm-e-item">
        ${avatar('md')}
        <div class="cm-e-main">
          <div class="cm-e-meta">${rootMeta(comment)}</div>
          <p class="cm-e-text">${esc(comment.text)}</p>
          <div class="cm-e-actions">
            <button type="button" data-action="toast" data-toast="回复评论（原型演示）">回复</button>
            ${secondaryActions(comment, '评论')}
          </div>
          ${repliesHtml}
        </div>
      </article>`;
    }).join('');
    return `<section class="cm-e">
      <header class="cm-e-head"><h2>评论</h2><span>${POST.commentTotal}</span></header>
      <form class="cm-e-composer" onsubmit="return false">
        ${avatar('md')}
        <div class="cm-e-composer-box">
          <input type="text" placeholder="写下你的评论…" aria-label="写评论">
          <button type="submit" data-action="toast" data-toast="评论已发布（原型演示）">发布</button>
        </div>
      </form>
      <div class="cm-e-list">${items}</div>
      <div class="cm-e-more"><button type="button" class="cm-e-loadmore" data-action="toast" data-toast="加载更多评论（原型演示）">加载更多评论</button></div>
    </section>`;
  }

  /* ---------- F 卡片讨论 ---------- */

  function commentF() {
    const cards = COMMENTS.map((comment) => {
      const replies = comment.replies || [];
      const repliesHtml = replies.length || comment.replyCount > replies.length
        ? `<div class="cm-f-replies">
            ${replies.map((reply) => `<div class="cm-f-reply">
              <div class="cm-f-reply-meta">${replyMeta(reply)}</div>
              <p>${esc(reply.text)}</p>
              <div class="cm-f-reply-actions">
                <button type="button" data-action="toast" data-toast="回复评论（原型演示）">回复</button>
                ${secondaryActions(reply, '回复')}
              </div>
            </div>`).join('')}
            ${moreReplies(comment, 'cm-f-more-replies')}
          </div>`
        : '';
      return `<article class="cm-f-card">
        <header class="cm-f-card-head">
          ${avatar('md')}
          <div class="cm-f-who"><div class="cm-f-name">${rootMeta(comment)}</div></div>
        </header>
        <p class="cm-f-text">${esc(comment.text)}</p>
        ${repliesHtml}
        <footer class="cm-f-card-foot">
          <button type="button" class="cm-f-reply-btn" data-action="toast" data-toast="回复评论（原型演示）">${icon('reply')}回复</button>
          <div class="cm-f-secondary">${secondaryActions(comment, '评论')}</div>
        </footer>
      </article>`;
    }).join('');
    return `<section class="cm-f">
      <header class="cm-f-head-row"><h2>评论</h2><span>${POST.commentTotal}</span></header>
      <form class="cm-f-composer" onsubmit="return false">
        ${avatar('md')}
        <div class="cm-f-composer-main">
          <textarea rows="2" placeholder="写下你的评论…" aria-label="写评论"></textarea>
          <div class="cm-f-composer-foot">
            <button type="submit" data-action="toast" data-toast="评论已发布（原型演示）">发布</button>
          </div>
        </div>
      </form>
      <div class="cm-f-list">${cards}</div>
      <div class="cm-f-more"><button type="button" class="cm-f-loadmore" data-action="toast" data-toast="加载更多评论（原型演示）">加载更多评论</button></div>
    </section>`;
  }

  /* ---------- G 分栏讨论 ---------- */

  function commentG() {
    const items = COMMENTS.map((comment) => {
      const replies = comment.replies || [];
      const repliesHtml = replies.length || comment.replyCount > replies.length
        ? `<div class="cm-g-replies">
            ${replies.map((reply) => `<div class="cm-g-reply">
              ${avatar('xs')}
              <div class="cm-g-reply-main">
                <div class="cm-g-reply-meta">${replyMeta(reply)}</div>
                <p>${esc(reply.text)}</p>
                <div class="cm-g-reply-actions">
                  <button type="button" data-action="toast" data-toast="回复评论（原型演示）">回复</button>
                  ${secondaryActions(reply, '回复')}
                </div>
              </div>
            </div>`).join('')}
            ${moreReplies(comment, 'cm-g-more-replies')}
          </div>`
        : '';
      return `<article class="cm-g-item">
        ${avatar('md')}
        <div class="cm-g-main">
          <div class="cm-g-meta">${rootMeta(comment)}</div>
          <p class="cm-g-text">${esc(comment.text)}</p>
          <div class="cm-g-actions">
            <button type="button" data-action="toast" data-toast="回复评论（原型演示）">回复</button>
            ${secondaryActions(comment, '评论')}
          </div>
          ${repliesHtml}
        </div>
      </article>`;
    }).join('');
    return `<section class="cm-g">
      <header class="cm-g-head"><h2>评论</h2><span>${POST.commentTotal}</span></header>
      <div class="cm-g-layout">
        <div class="cm-g-list-wrap">
          <div class="cm-g-list">${items}</div>
          <div class="cm-g-more"><button type="button" class="cm-g-loadmore" data-action="toast" data-toast="加载更多评论（原型演示）">加载更多评论</button></div>
        </div>
        <aside class="cm-g-composer-card">
          <h3>写评论</h3>
          <textarea rows="4" placeholder="写下你的评论…" aria-label="写评论"></textarea>
          <button type="button" data-action="toast" data-toast="评论已发布（原型演示）">发布评论</button>
        </aside>
      </div>
    </section>`;
  }

  /* ---------- H 楼中楼 ---------- */

  function commentH() {
    const items = COMMENTS.map((comment) => {
      const replies = comment.replies || [];
      const repliesHtml = replies.length || comment.replyCount > replies.length
        ? `<div class="cm-h-replies">
            ${replies.map((reply) => `<div class="cm-h-reply">
              ${avatar('xs')}
              <div class="cm-h-reply-main">
                <div class="cm-h-reply-meta">${replyMeta(reply)}</div>
                <p>${esc(reply.text)}</p>
                <div class="cm-h-reply-actions">
                  <button type="button" data-action="toast" data-toast="回复评论（原型演示）">回复</button>
                  ${secondaryActions(reply, '回复')}
                </div>
              </div>
            </div>`).join('')}
            ${moreReplies(comment, 'cm-h-more-replies')}
          </div>`
        : '';
      return `<article class="cm-h-item">
        ${avatar('md')}
        <div class="cm-h-main">
          <div class="cm-h-meta">${rootMeta(comment)}</div>
          <p class="cm-h-text">${esc(comment.text)}</p>
          ${repliesHtml}
          <div class="cm-h-actions">
            <button type="button" class="cm-h-reply-btn" data-action="toast" data-toast="回复评论（原型演示）">${icon('reply')}回复</button>
            <div class="cm-h-secondary">${secondaryActions(comment, '评论')}</div>
          </div>
        </div>
      </article>`;
    }).join('');
    return `<section class="cm-h dt-surface">
      <header class="cm-h-head"><h2>评论</h2><span>${POST.commentTotal}</span></header>
      <div class="cm-h-list">${items}</div>
      <div class="cm-h-more"><button type="button" class="cm-h-loadmore" data-action="toast" data-toast="加载更多评论（原型演示）">加载更多评论</button></div>
      <form class="cm-h-composer" onsubmit="return false">
        ${avatar('md')}
        <div class="cm-h-composer-box">
          <textarea rows="2" placeholder="写下你的评论…" aria-label="写评论"></textarea>
          <div class="cm-h-composer-foot">
            <button type="submit" data-action="toast" data-toast="评论已发布（原型演示）">发布</button>
          </div>
        </div>
      </form>
    </section>`;
  }

  const RENDERERS = {
    'comment-a': commentA,
    'comment-b': commentB,
    'comment-c': commentC,
    'comment-d': commentD,
    'comment-e': commentE,
    'comment-f': commentF,
    'comment-g': commentG,
    'comment-h': commentH,
  };

  function render(schemeKey) {
    const fn = RENDERERS[schemeKey] || commentA;
    return `<div class="dt-page">
      <div class="dt-layout">
        <div class="dt-main">
          ${postCard()}
          ${fn()}
        </div>
        ${aside()}
      </div>
    </div>`;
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

  document.addEventListener('click', (event) => {
    const target = event.target.closest('[data-action]');
    if (!target) return;
    const action = target.dataset.action;
    if (action === 'toast') {
      showToast(target.dataset.toast || '原型演示');
    } else if (action === 'like') {
      const pressed = target.getAttribute('aria-pressed') === 'true';
      target.setAttribute('aria-pressed', pressed ? 'false' : 'true');
      const count = target.querySelector('[data-like-count]');
      if (count) {
        const value = Number(count.textContent || 0);
        count.textContent = String(pressed ? value - 1 : value + 1);
      }
    }
  });

  window.CommentPrototype = { SCHEMES, render, icon, showToast };
})();
