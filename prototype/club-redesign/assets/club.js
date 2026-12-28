/* ============================================================
   80CC · 足球社专属页原型交互
   仅作原型演示：Tab 切换、筛选、报名/联系弹窗、相册灯箱、
   复制、留言待审、负责人视角与主题切换
   ============================================================ */
(function () {
  'use strict';

  const EXTRA_ICONS = {
    football:
      '<circle cx="12" cy="12" r="9"></circle>' +
      '<path d="m12 7.2 3.2 2.3-1.2 3.7h-4l-1.2-3.7Z"></path>' +
      '<path d="M12 7.2V3.4"></path>' +
      '<path d="m15.2 9.5 3.3-1.1"></path>' +
      '<path d="m14 13.2 2 3.2"></path>' +
      '<path d="m10 13.2-2 3.2"></path>' +
      '<path d="m8.8 9.5-3.3-1.1"></path>',
  };

  function renderCustomIcons(root) {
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

  function refreshIcons(scope) {
    if (typeof window.renderLucideIcons === 'function') {
      window.renderLucideIcons();
    }
    renderCustomIcons(scope);
  }

  renderCustomIcons();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => refreshIcons());
  } else {
    refreshIcons();
  }

  /* ---------- Toast ---------- */

  const toastEl = document.getElementById('club-toast');
  let toastTimer = null;

  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2000);
  }

  /* ---------- 复制 ---------- */

  async function copyText(value) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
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
      }
      toast('已复制');
    } catch (_) {
      toast('复制失败，请手动复制');
    }
  }

  document.addEventListener('click', (event) => {
    const copyButton = event.target.closest('[data-copy]');
    if (copyButton) {
      copyText(copyButton.dataset.copy || '');
      return;
    }

    const emptyLink = event.target.closest('a[href="#"]');
    if (emptyLink) {
      event.preventDefault();
    }
  });

  /* ---------- 主题切换 ---------- */

  document.addEventListener('click', (event) => {
    const toggle = event.target.closest('[data-theme-toggle]');
    if (!toggle) return;
    document.documentElement.classList.toggle('dark');
  });

  /* ---------- 页内 Tab ---------- */

  const tabButtons = Array.from(document.querySelectorAll('[data-club-tab]'));
  const panels = Array.from(document.querySelectorAll('[data-panel]'));
  const validTabs = new Set(tabButtons.map((button) => button.dataset.clubTab));

  function setTab(name, options) {
    if (!validTabs.has(name)) return;
    tabButtons.forEach((button) => {
      const active = button.dataset.clubTab === name;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-selected', String(active));
    });
    panels.forEach((panel) => {
      panel.classList.toggle('is-active', panel.dataset.panel === name);
    });
    if (!options || options.updateUrl !== false) {
      const url = new URL(location.href);
      if (name === 'home') url.searchParams.delete('tab');
      else url.searchParams.set('tab', name);
      history.replaceState(null, '', url.toString());
    }
    if (options && options.scroll) {
      const tabs = document.querySelector('.club-tabs-wrap');
      if (tabs) {
        const rect = tabs.getBoundingClientRect();
        const offset = window.matchMedia('(min-width: 960px)').matches ? 72 : 56;
        if (rect.top < offset || rect.top > window.innerHeight * 0.7) {
          window.scrollTo({
            top: window.scrollY + rect.top - offset - 12,
            behavior: 'smooth',
          });
        }
      }
    }
  }

  tabButtons.forEach((button) => {
    button.addEventListener('click', () => setTab(button.dataset.clubTab, { scroll: false }));
  });

  document.querySelectorAll('[data-tab-link]').forEach((button) => {
    button.addEventListener('click', () => {
      setTab(button.dataset.tabLink, { updateUrl: true });
      const tabs = document.querySelector('.club-tabs-wrap');
      if (tabs) {
        const offset = window.matchMedia('(min-width: 960px)').matches ? 72 : 56;
        window.scrollTo({
          top: Math.max(0, window.scrollY + tabs.getBoundingClientRect().top - offset - 8),
          behavior: 'smooth',
        });
      }
    });
  });

  const initialUrl = new URL(location.href);
  const initialTab = initialUrl.searchParams.get('tab');
  if (initialTab && validTabs.has(initialTab)) {
    setTab(initialTab, { updateUrl: false });
  }

  /* ---------- 赛程筛选 ---------- */

  const scheduleButtons = Array.from(document.querySelectorAll('[data-schedule-filter]'));
  const matchBlocks = Array.from(document.querySelectorAll('[data-match-state]'));

  scheduleButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.scheduleFilter;
      scheduleButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-selected', String(active));
      });
      matchBlocks.forEach((block) => {
        const state = block.dataset.matchState;
        block.hidden = filter !== 'all' && state !== filter;
      });
    });
  });

  /* ---------- 相册筛选 ---------- */

  const albumButtons = Array.from(document.querySelectorAll('[data-album-filter]'));
  const albumPhotos = Array.from(document.querySelectorAll('.club-photo'));

  albumButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.albumFilter;
      albumButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-selected', String(active));
      });
      albumPhotos.forEach((photo) => {
        photo.hidden = filter !== 'all' && photo.dataset.group !== filter;
      });
    });
  });

  /* ---------- 成员与榜单子 Tab ---------- */

  const memberButtons = Array.from(document.querySelectorAll('[data-member-tab]'));
  const memberViews = Array.from(document.querySelectorAll('[data-member-view]'));

  memberButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const target = button.dataset.memberTab;
      memberButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-selected', String(active));
      });
      memberViews.forEach((view) => {
        view.classList.toggle('is-active', view.dataset.memberView === target);
      });
    });
  });

  /* ---------- 弹层公共 ---------- */

  function openDialog(id) {
    const dialog = document.getElementById(id);
    if (!dialog || dialog.open) return;
    dialog.showModal();
  }

  document.addEventListener('click', (event) => {
    const close = event.target.closest('[data-close-dialog]');
    if (!close) return;
    const dialog = close.closest('dialog');
    if (dialog) dialog.close();
  });

  document.querySelectorAll('dialog.club-dialog').forEach((dialog) => {
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
  });

  /* ---------- 联系 / 分享 / 管理 ---------- */

  document.querySelectorAll('[data-action="contact"]').forEach((button) => {
    button.addEventListener('click', () => openDialog('contact-dialog'));
  });

  document.querySelectorAll('[data-action="share"]').forEach((button) => {
    button.addEventListener('click', () => copyText(location.href));
  });

  document.querySelectorAll('[data-action="manage"]').forEach((button) => {
    button.addEventListener('click', () => toast('进入社团管理工作台（原型未展开）'));
  });

  /* ---------- 负责人视角 ---------- */

  const role = new URLSearchParams(location.search).get('role');
  if (role === 'manager') {
    const manageButton = document.querySelector('.club-manage-btn');
    if (manageButton) manageButton.hidden = false;
  }

  /* ---------- 报名弹窗 ---------- */

  const joinDialog = document.getElementById('join-dialog');
  const joinFormView = document.getElementById('join-form-view');
  const joinSuccessView = document.getElementById('join-success-view');
  const joinForm = document.getElementById('join-form');
  const joinContact = document.getElementById('join-contact');
  const joinContactError = document.getElementById('join-contact-error');

  document.querySelectorAll('[data-action="join"]').forEach((button) => {
    button.addEventListener('click', () => openDialog('join-dialog'));
  });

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

  /* ---------- 相册灯箱 ---------- */

  const lightboxDialog = document.getElementById('lightbox-dialog');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCap = document.getElementById('lightbox-cap');

  document.querySelectorAll('[data-lightbox-src]').forEach((button) => {
    button.addEventListener('click', () => {
      if (!lightboxDialog || !lightboxImg || !lightboxCap) return;
      const caption = button.dataset.lightboxCaption || '';
      const date = button.dataset.lightboxDate || '';
      lightboxImg.src = button.dataset.lightboxSrc;
      lightboxImg.alt = caption;
      lightboxCap.innerHTML = '';
      const title = document.createElement('span');
      title.textContent = caption;
      const small = document.createElement('small');
      small.textContent = date;
      lightboxCap.append(title, small);
      lightboxDialog.showModal();
    });
  });

  /* ---------- 留言 ---------- */

  const messageInput = document.getElementById('club-message-input');
  const threadsList = document.getElementById('club-threads-list');

  document.querySelectorAll('[data-reply]').forEach((button) => {
    button.addEventListener('click', () => {
      if (!messageInput) return;
      messageInput.value = '@' + button.dataset.reply + ' ';
      messageInput.focus();
      messageInput.setSelectionRange(messageInput.value.length, messageInput.value.length);
    });
  });

  function sendMessage() {
    if (!messageInput || !threadsList) return;
    const text = messageInput.value.trim();
    if (!text) {
      messageInput.focus();
      toast('先写点内容');
      return;
    }
    const article = document.createElement('article');
    article.className = 'club-thread club-thread--pending';
    article.innerHTML =
      '<div class="club-thread__head">' +
      '<span class="club-avatar"><span data-icon="user-round"></span></span>' +
      '<span class="club-thread__author">我</span>' +
      '<span class="badge badge--neutral"><span data-icon="clock"></span>审核中 · 仅自己可见</span>' +
      '<span class="club-thread__time">刚刚</span>' +
      '</div>' +
      '<p class="club-thread__body"></p>';
    article.querySelector('.club-thread__body').textContent = text;
    threadsList.prepend(article);
    refreshIcons(article);
    messageInput.value = '';
    toast('已提交，审核通过后公开显示');
  }

  document.querySelectorAll('[data-action="send-message"]').forEach((button) => {
    button.addEventListener('click', sendMessage);
  });

  if (messageInput) {
    messageInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' && !event.isComposing) {
        event.preventDefault();
        sendMessage();
      }
    });
  }
})();
