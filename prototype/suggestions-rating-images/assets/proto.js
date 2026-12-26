/* ============================================================
   80CC · 建议与评分图集功能原型脚本
   图标、壳、主题、Toast、轮播、灯箱、表单与后台演示交互
   ============================================================ */
(function () {
  'use strict'

  const ICONS = {
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    bell: '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
    user: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    messages: '<path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2Z"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/>',
    store: '<path d="M3 9.5 5.5 4h13L21 9.5"/><path d="M4 9.5V20h16V9.5"/><path d="M9 20v-5h6v5"/><path d="M3 9.5h18"/>',
    star: '<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
    package: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
    more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    'image-plus': '<path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7"/><path d="M16 5h6M19 2v6"/><circle cx="9" cy="10" r="2"/><path d="m21 15-4.5-4.5L6 21"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/><path d="M10 11v5M14 11v5"/>',
    'arrow-up': '<path d="m18 15-6-6-6 6"/>',
    'arrow-down': '<path d="m6 9 6 6 6-6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    flag: '<path d="M4 22V4M4 4h13l-2 4 2 4H4"/>',
    inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11Z"/>',
    megaphone: '<path d="m3 11 16-6v14L3 13Z"/><path d="M7 12.5V18a2 2 0 0 0 2 2h1l1.5-5"/>',
    'file-text': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 8.6 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.1-.4H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 8.6a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.1V3a2 2 0 1 1 4 0v.09A1.7 1.7 0 0 0 15.4 4.6a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9c.14.36.4.68.75.9.3.18.66.27 1.02.25H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51.85Z"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    'map-pin': '<path d="M12 21s7-5 7-11a7 7 0 1 0-14 0c0 6 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
  }

  function icon(name, cls) {
    return `<svg class="${cls || 'p-icon'}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`
  }

  const logoMark = `
    <svg class="brand-mark" viewBox="0 0 48 48" aria-hidden="true">
      <path d="M14.4 0H33.6A14.4 14.4 0 0 1 48 14.4V44.16A3.84 3.84 0 0 1 44.16 48H14.4A14.4 14.4 0 0 1 0 33.6V14.4A14.4 14.4 0 0 1 14.4 0Z" fill="var(--logo-bg)"/>
      <path d="M35.52 48L48 35.52V48Z" fill="var(--logo-fold)"/>
      <text x="24" y="31" text-anchor="middle" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', Arial, sans-serif" font-size="22.1" font-weight="900" letter-spacing="-1.4" fill="var(--logo-fg)">80</text>
    </svg>`

  const logoBadge = `
    <svg class="brand-badge" viewBox="0 0 96 48" aria-hidden="true">
      <path d="M14.4 0H81.6A14.4 14.4 0 0 1 96 14.4V44.16A3.84 3.84 0 0 1 92.16 48H14.4A14.4 14.4 0 0 1 0 33.6V14.4A14.4 14.4 0 0 1 14.4 0Z" fill="var(--logo-bg)"/>
      <path d="M83.52 48L96 35.52V48Z" fill="var(--logo-fold)"/>
      <text x="48" y="31" text-anchor="middle" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', Arial, sans-serif" font-size="20" font-weight="900" letter-spacing="-1.2" fill="var(--logo-fg)">80CC</text>
    </svg>`

  /* ---------- theme ---------- */
  const THEME_KEY = '80cc-feature-proto-theme'

  function applyTheme(dark) {
    document.documentElement.classList.toggle('dark', dark)
    try { localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light') } catch (_) {}
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.innerHTML = icon(dark ? 'sun' : 'moon', btn.dataset.themeToggle === 'p' ? 'p-icon' : 'icon')
      btn.setAttribute('aria-label', dark ? '切换到浅色' : '切换到深色')
    })
  }

  function initTheme() {
    const forced = new URLSearchParams(location.search).get('theme')
    let saved = null
    try { saved = localStorage.getItem(THEME_KEY) } catch (_) {}
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    const dark = forced ? forced === 'dark' : saved ? saved === 'dark' : prefersDark && document.body.dataset.themeDefault !== 'light'
    applyTheme(dark)
  }

  /* ---------- toast ---------- */
  let toastTimer = null
  function toast(message) {
    let el = document.getElementById('p-toast')
    if (!el) {
      el = document.createElement('div')
      el.id = 'p-toast'
      el.className = 'p-toast'
      el.setAttribute('role', 'status')
      el.setAttribute('aria-live', 'polite')
      document.body.appendChild(el)
    }
    el.textContent = message
    el.classList.add('show')
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => el.classList.remove('show'), 2100)
  }

  /* ---------- 前台壳 ---------- */
  function mountShell(active) {
    const dHeader = document.getElementById('proto-d-header')
    if (dHeader) {
      dHeader.innerHTML = `
        <div class="d-header-inner">
          <a class="d-brand" href="index.html" aria-label="返回原型总览">
            ${logoMark}
            <span class="brand-wordmark">80CC</span>
          </a>
          <div class="d-search-wrap">
            <form class="d-search" role="search" data-search-form>
              ${icon('search', 'icon')}
              <input type="search" name="q" maxlength="50" placeholder="搜索帖子、商品、失物、评分对象" aria-label="搜索">
            </form>
          </div>
          <div class="d-actions">
            <a class="fp-header-link" href="index.html">原型总览</a>
            <button class="icon-btn" type="button" data-theme-toggle aria-label="切换主题"></button>
          </div>
        </div>`
    }

    const mHeader = document.getElementById('proto-m-header')
    if (mHeader) {
      mHeader.innerHTML = `
        <div class="m-header-inner">
          <a class="m-brand" href="index.html" aria-label="返回原型总览">${logoBadge}</a>
          <button class="m-search" type="button" data-toast="搜索原型未展开">
            ${icon('search', 'icon')}
            <span>搜索帖子、商品、失物、评分</span>
          </button>
          <button class="icon-btn m-theme" type="button" data-theme-toggle aria-label="切换主题"></button>
        </div>`
    }

    const sidebar = document.getElementById('proto-d-sidebar')
    if (sidebar) {
      sidebar.innerHTML = `
        <nav class="side-nav" aria-label="主导航">
          <a class="side-item ${active === 'home' ? 'active' : ''}" href="index.html">${icon('home', 'icon')}<span>首页</span></a>
          <div class="side-divider"></div>
          <a class="side-item" href="#" data-toast="发帖墙原型未展开">${icon('messages', 'icon')}<span>发帖墙</span></a>
          <a class="side-item" href="#" data-toast="交易市场原型未展开">${icon('store', 'icon')}<span>交易市场</span></a>
          <a class="side-item ${active === 'ratings' ? 'active' : ''}" href="ratings.html">${icon('star', 'icon')}<span>评分榜</span></a>
          <a class="side-item" href="#" data-toast="失物招领原型未展开">${icon('package', 'icon')}<span>失物招领</span></a>
        </nav>
        <div class="side-divider"></div>
        <a class="side-publish" href="#" data-toast="发布中心原型未展开">${icon('plus', 'icon')}<span>发布</span></a>
        <div class="side-divider"></div>
        <a class="side-item" href="#" data-toast="消息页原型未展开">${icon('bell', 'icon')}<span>消息</span><span class="side-badge">3</span></a>
        <a class="side-item side-me ${active === 'suggestions' ? 'active' : ''}" href="suggestions.html"><span class="avatar sm">${icon('user', 'icon')}</span><span>林小满</span></a>
        <div class="side-bottom">
          <a class="side-item" href="admin.html">${icon('shield', 'icon')}<span>管理后台原型</span></a>
        </div>`
    }

    const mNav = document.getElementById('proto-m-nav')
    if (mNav) {
      mNav.innerHTML = `
        <nav aria-label="底部导航">
          <div class="m-nav-inner">
            <a class="m-nav-item ${active === 'home' ? 'active' : ''}" href="index.html">${icon('home', 'icon')}<span>首页</span></a>
            <a class="m-nav-item ${active === 'suggestions' ? 'active' : ''}" href="suggestions.html">${icon('grid', 'icon')}<span>模块</span></a>
            <a class="m-nav-publish" href="#" data-toast="发布中心原型未展开">${icon('plus', 'icon')}<span>发布</span></a>
            <a class="m-nav-item" href="#" data-toast="消息页原型未展开">${icon('bell', 'icon')}<span>消息</span><span class="m-dot" aria-hidden="true"></span></a>
            <a class="m-nav-item ${active === 'ratings' ? 'active' : ''}" href="ratings.html">${icon('star', 'icon')}<span>评分</span></a>
          </div>
        </nav>`
    }
  }

  /* ---------- 图标占位与全局点击 ---------- */
  function hydrateIcons(scope) {
    (scope || document).querySelectorAll('[data-icon]').forEach((el) => {
      el.innerHTML = icon(el.dataset.icon, el.dataset.iconClass || 'p-icon')
    })
  }

  function initGlobal() {
    hydrateIcons()
    document.addEventListener('click', (event) => {
      const themeBtn = event.target.closest('[data-theme-toggle]')
      if (themeBtn) {
        event.preventDefault()
        applyTheme(!document.documentElement.classList.contains('dark'))
        return
      }
      const target = event.target.closest('[data-toast]')
      if (target) {
        event.preventDefault()
        toast(target.dataset.toast)
      }
    })
    document.addEventListener('submit', (event) => {
      const form = event.target.closest('[data-search-form]')
      if (form) {
        event.preventDefault()
        const q = form.querySelector('input')?.value?.trim()
        toast(q ? `搜索「${q}」（原型未展开）` : '搜索原型未展开')
      }
    })
  }

  /* ---------- 评分卡轮播 ---------- */
  function initCarousels(scope) {
    ;(scope || document).querySelectorAll('[data-carousel]').forEach((root) => {
      const slides = Array.from(root.querySelectorAll('[data-slide]'))
      if (!slides.length) return
      const dots = Array.from(root.querySelectorAll('[data-dot]'))
      let index = Number(root.dataset.index || 0)
      function show(next) {
        index = (next + slides.length) % slides.length
        slides.forEach((slide, i) => slide.classList.toggle('active', i === index))
        dots.forEach((dot, i) => dot.classList.toggle('active', i === index))
        const counter = root.querySelector('[data-counter]')
        if (counter) counter.textContent = `${index + 1} / ${slides.length}`
      }
      root.querySelectorAll('[data-prev]').forEach((btn) => btn.addEventListener('click', (event) => {
        event.stopPropagation(); show(index - 1)
      }))
      root.querySelectorAll('[data-next]').forEach((btn) => btn.addEventListener('click', (event) => {
        event.stopPropagation(); show(index + 1)
      }))
      dots.forEach((dot, i) => dot.addEventListener('click', (event) => {
        event.stopPropagation(); show(i)
      }))
      let startX = null
      root.addEventListener('touchstart', (event) => { startX = event.touches[0].clientX }, { passive: true })
      root.addEventListener('touchend', (event) => {
        if (startX === null) return
        const dx = event.changedTouches[0].clientX - startX
        startX = null
        if (Math.abs(dx) < 32) return
        show(index + (dx < 0 ? 1 : -1))
      }, { passive: true })
      show(index)
    })
  }

  /* ---------- 建议提交页 ---------- */
  function initSuggestions() {
    const form = document.getElementById('suggest-form')
    if (!form) return
    const content = document.getElementById('suggest-content')
    const counter = document.getElementById('suggest-count')
    const error = document.getElementById('suggest-error')
    const submit = document.getElementById('suggest-submit')
    const success = document.getElementById('suggest-success')
    const typeButtons = Array.from(document.querySelectorAll('[data-suggest-type]'))
    let type = '功能建议'

    typeButtons.forEach((btn) => btn.addEventListener('click', () => {
      type = btn.dataset.suggestType
      typeButtons.forEach((item) => item.classList.toggle('active', item === btn))
      error.textContent = ''
    }))
    content.addEventListener('input', () => {
      const length = [...content.value].length
      counter.textContent = `${length} / 1000`
      counter.classList.toggle('over', length > 1000)
      error.textContent = ''
    })
    form.addEventListener('submit', (event) => {
      event.preventDefault()
      const text = content.value.trim()
      const length = [...text].length
      if (length < 10) {
        error.textContent = '再多写一点吧，至少 10 个字'
        return
      }
      if (length > 1000) {
        error.textContent = '内容最多 1000 个字'
        return
      }
      submit.disabled = true
      setTimeout(() => {
        form.hidden = true
        success.hidden = false
        const summary = document.getElementById('suggest-success-meta')
        if (summary) summary.textContent = `${type} · ${length} 字 · 已提交给管理员`
        submit.disabled = false
      }, 220)
    })
    document.getElementById('suggest-again')?.addEventListener('click', () => {
      content.value = ''
      counter.textContent = '0 / 1000'
      counter.classList.remove('over')
      error.textContent = ''
      success.hidden = true
      form.hidden = false
      type = '功能建议'
      typeButtons.forEach((item) => item.classList.toggle('active', item.dataset.suggestType === type))
    })
  }

  /* ---------- 评分榜筛选与打开详情 ---------- */
  function initRatings() {
    const cards = Array.from(document.querySelectorAll('[data-rating-card]'))
    cards.forEach((card) => card.addEventListener('click', () => { location.href = 'rating-detail.html' }))

    const catButtons = Array.from(document.querySelectorAll('[data-filter-cat]'))
    catButtons.forEach((btn) => btn.addEventListener('click', () => {
      catButtons.forEach((item) => item.classList.toggle('active', item === btn))
      const cat = btn.dataset.filterCat
      cards.forEach((card) => {
        card.hidden = Boolean(cat) && card.dataset.category !== cat
      })
      const empty = document.getElementById('ratings-empty')
      if (empty) empty.hidden = cards.some((card) => !card.hidden)
    }))
    const boardButtons = Array.from(document.querySelectorAll('[data-board-type]'))
    boardButtons.forEach((btn) => btn.addEventListener('click', () => {
      boardButtons.forEach((item) => item.classList.toggle('active', item === btn))
      toast(`榜单「${btn.textContent.trim()}」原型展示当前排序`)
    }))
    document.querySelectorAll('[data-open-rating]').forEach((row) => row.addEventListener('click', () => {
      location.href = 'rating-detail.html'
    }))
  }

  /* ---------- 评分详情：图集、灯箱、贡献弹层 ---------- */
  function initDetail() {
    const gallery = document.querySelector('[data-gallery]')
    if (!gallery) return
    const slides = Array.from(gallery.querySelectorAll('[data-gslide]'))
    const thumbs = Array.from(gallery.querySelectorAll('[data-gthumb]'))
    let current = 0
    function show(index) {
      current = (index + slides.length) % slides.length
      slides.forEach((slide, i) => slide.classList.toggle('active', i === current))
      thumbs.forEach((thumb, i) => thumb.classList.toggle('active', i === current))
    }
    slides.forEach((slide, i) => slide.addEventListener('click', () => openLightbox(i)))
    thumbs.forEach((thumb, i) => thumb.addEventListener('click', () => show(i)))

    let lightbox = null
    let lbIndex = 0
    function openLightbox(index) {
      lbIndex = (index + slides.length) % slides.length
      lightbox = document.createElement('div')
      lightbox.className = 'lightbox'
      lightbox.setAttribute('role', 'dialog')
      lightbox.setAttribute('aria-label', '查看图片')
      lightbox.innerHTML = `
        <img alt="评分对象图集图片" src="">
        <button class="lightbox-close" type="button" aria-label="关闭">${icon('x', 'p-icon')}</button>
        <button class="lightbox-nav prev" type="button" aria-label="上一张">${icon('chevron-left', 'p-icon')}</button>
        <button class="lightbox-nav next" type="button" aria-label="下一张">${icon('chevron-right', 'p-icon')}</button>
        <span class="lightbox-count"></span>`
      document.body.appendChild(lightbox)
      updateLightbox()
      lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox)
      lightbox.querySelector('.lightbox-nav.prev').addEventListener('click', (event) => { event.stopPropagation(); stepLightbox(-1) })
      lightbox.querySelector('.lightbox-nav.next').addEventListener('click', (event) => { event.stopPropagation(); stepLightbox(1) })
      lightbox.addEventListener('click', (event) => { if (event.target === lightbox) closeLightbox() })
      document.addEventListener('keydown', onLightboxKey)
    }
    function updateLightbox() {
      if (!lightbox) return
      const img = slides[lbIndex].querySelector('img')
      lightbox.querySelector('img').src = img.getAttribute('src')
      lightbox.querySelector('img').alt = img.getAttribute('alt') || '评分对象图集图片'
      lightbox.querySelector('.lightbox-count').textContent = `${lbIndex + 1} / ${slides.length}`
    }
    function stepLightbox(delta) {
      lbIndex = (lbIndex + delta + slides.length) % slides.length
      updateLightbox()
    }
    function onLightboxKey(event) {
      if (!lightbox) return
      if (event.key === 'Escape') closeLightbox()
      if (event.key === 'ArrowLeft') stepLightbox(-1)
      if (event.key === 'ArrowRight') stepLightbox(1)
    }
    function closeLightbox() {
      if (!lightbox) return
      lightbox.remove()
      lightbox = null
      document.removeEventListener('keydown', onLightboxKey)
    }

    // 贡献图片
    const modal = document.getElementById('contribute-modal')
    const addBtn = document.getElementById('contribute-add')
    const grid = document.getElementById('contribute-grid')
    const submitBtn = document.getElementById('contribute-submit')
    const pendingList = document.getElementById('my-contrib-list')
    const pendingEmpty = document.getElementById('my-contrib-empty')
    const pool = ['assets/img/stirfry.svg', 'assets/img/canteen.svg', 'assets/img/menu.svg', 'assets/img/noodles.svg', 'assets/img/library.svg']
    let poolIndex = 0
    let selected = []

    function renderSelected() {
      if (!grid) return
      grid.querySelectorAll('[data-selected]').forEach((node) => node.remove())
      selected.forEach((src, index) => {
        const tile = document.createElement('div')
        tile.className = 'upload-tile'
        tile.dataset.selected = '1'
        tile.innerHTML = `<img src="${src}" alt="待贡献图片 ${index + 1}"><button class="remove" type="button" aria-label="移除图片">${icon('x', 'p-icon xs')}</button>`
        tile.querySelector('.remove').addEventListener('click', () => {
          selected.splice(index, 1)
          renderSelected()
        })
        grid.insertBefore(tile, addBtn)
      })
      if (addBtn) addBtn.disabled = selected.length >= 9
    }
    function openModal() {
      if (!modal) return
      modal.hidden = false
      document.body.style.overflow = 'hidden'
      renderSelected()
    }
    function closeModal() {
      if (!modal) return
      modal.hidden = true
      document.body.style.overflow = ''
    }
    document.querySelectorAll('[data-open-contribute]').forEach((btn) => btn.addEventListener('click', openModal))
    document.querySelectorAll('[data-close-contribute]').forEach((btn) => btn.addEventListener('click', closeModal))
    if (modal) modal.addEventListener('click', (event) => { if (event.target === modal) closeModal() })
    addBtn?.addEventListener('click', () => {
      if (selected.length >= 9) return
      selected.push(pool[poolIndex % pool.length])
      poolIndex += 1
      renderSelected()
    })
    submitBtn?.addEventListener('click', () => {
      if (!selected.length) {
        toast('先选择要贡献的图片')
        return
      }
      const count = selected.length
      if (pendingList) {
        selected.forEach((src) => {
          const item = document.createElement('div')
          item.className = 'my-contrib-item'
          item.innerHTML = `<img src="${src}" alt="我的贡献图片"><span>审核中</span>`
          pendingList.appendChild(item)
        })
        if (pendingEmpty) pendingEmpty.hidden = true
      }
      selected = []
      poolIndex = 0
      renderSelected()
      closeModal()
      toast(`已提交 ${count} 张图片，等待管理员审核`)
    })
    document.querySelectorAll('[data-toast-modal]').forEach((btn) => btn.addEventListener('click', (event) => {
      event.preventDefault()
      closeModal()
      toast('已取消评分')
    }))
  }

  /* ---------- 管理后台原型 ---------- */
  function initAdmin() {
    const body = document.querySelector('[data-admin-page]')
    if (!body) return
    const params = new URLSearchParams(location.search)
    const initialView = ['suggestions', 'rating-images', 'gallery'].includes(params.get('view')) ? params.get('view') : 'suggestions'
    const panels = Array.from(document.querySelectorAll('[data-admin-panel]'))
    const navLinks = Array.from(document.querySelectorAll('[data-admin-view]'))
    function showView(view, push) {
      panels.forEach((panel) => { panel.hidden = panel.dataset.adminPanel !== view })
      navLinks.forEach((link) => link.classList.toggle('active', link.dataset.adminView === view))
      if (push) {
        const next = new URL(location.href)
        next.searchParams.set('view', view)
        history.replaceState(null, '', next)
      }
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    navLinks.forEach((link) => link.addEventListener('click', (event) => {
      event.preventDefault()
      showView(link.dataset.adminView, true)
    }))
    document.querySelectorAll('[data-to-admin-view]').forEach((link) => link.addEventListener('click', (event) => {
      event.preventDefault()
      showView(link.dataset.toAdminView, true)
    }))

    // ----- 建议反馈 -----
    const suggestItems = Array.from(document.querySelectorAll('[data-suggest-item]'))
    const suggestFilters = Array.from(document.querySelectorAll('[data-sg-filter]'))
    const suggestSearch = document.getElementById('suggest-admin-search')
    let sgCategory = ''
    let sgStatus = ''
    function applySuggestFilters() {
      const q = (suggestSearch?.value || '').trim().toLowerCase()
      let visible = 0
      suggestItems.forEach((item) => {
        const matchCat = !sgCategory || item.dataset.category === sgCategory
        const matchStatus = !sgStatus || item.dataset.status === sgStatus
        const matchQ = !q || item.textContent.toLowerCase().includes(q)
        item.hidden = !(matchCat && matchStatus && matchQ)
        if (!item.hidden) visible += 1
      })
      const empty = document.getElementById('suggest-admin-empty')
      if (empty) empty.hidden = visible > 0
    }
    suggestFilters.forEach((btn) => btn.addEventListener('click', () => {
      const kind = btn.dataset.sgFilter
      if (kind === 'category') sgCategory = btn.dataset.value
      if (kind === 'status') sgStatus = btn.dataset.value
      const group = suggestFilters.filter((item) => item.dataset.sgFilter === kind)
      group.forEach((item) => item.classList.toggle('active', item === btn))
      applySuggestFilters()
    }))
    suggestSearch?.addEventListener('input', applySuggestFilters)

    const suggestModal = document.getElementById('suggest-detail-modal')
    let activeSuggestId = null
    function openSuggestDetail(item) {
      if (!suggestModal) return
      activeSuggestId = item.dataset.id
      suggestModal.querySelector('[data-detail-category]').textContent = item.dataset.category
      suggestModal.querySelector('[data-detail-user]').textContent = item.dataset.user
      suggestModal.querySelector('[data-detail-time]').textContent = item.dataset.time
      suggestModal.querySelector('[data-detail-page]').textContent = item.dataset.page || '—'
      suggestModal.querySelector('[data-detail-version]').textContent = item.dataset.version || '—'
      suggestModal.querySelector('[data-detail-content]').textContent = item.dataset.content
      const handled = item.dataset.status === 'handled'
      suggestModal.querySelector('[data-detail-status]').textContent = handled ? '已处理' : '待处理'
      suggestModal.querySelector('[data-detail-status]').className = relatedClass(handled)
      const action = suggestModal.querySelector('[data-detail-toggle]')
      action.textContent = handled ? '恢复待处理' : '标记已处理'
      suggestModal.hidden = false
      document.body.style.overflow = 'hidden'
    }
    function relatedClass(handled) {
      return handled ? 'p-badge success' : 'p-badge warning'
    }
    function closeSuggestDetail() {
      if (!suggestModal) return
      suggestModal.hidden = true
      document.body.style.overflow = ''
    }
    suggestItems.forEach((item) => item.addEventListener('click', (event) => {
      if (event.target.closest('button')) return
      openSuggestDetail(item)
    }))
    suggestItems.forEach((item) => {
      item.querySelector('[data-toggle-handled]')?.addEventListener('click', (event) => {
        event.stopPropagation()
        toggleSuggest(item)
      })
    })
    function toggleSuggest(item) {
      const next = item.dataset.status === 'handled' ? 'pending' : 'handled'
      item.dataset.status = next
      item.classList.toggle('handled', next === 'handled')
      const badge = item.querySelector('[data-suggest-badge]')
      if (badge) {
        badge.textContent = next === 'handled' ? '已处理' : '待处理'
        badge.className = next === 'handled' ? 'p-badge success' : 'p-badge warning'
      }
      const btn = item.querySelector('[data-toggle-handled]')
      if (btn) btn.textContent = next === 'handled' ? '恢复待处理' : '标记已处理'
      if (activeSuggestId === item.dataset.id) openSuggestDetail(item)
      toast(next === 'handled' ? '已标记为已处理' : '已恢复为待处理')
    }
    if (suggestModal) {
      suggestModal.addEventListener('click', (event) => { if (event.target === suggestModal) closeSuggestDetail() })
      suggestModal.querySelectorAll('[data-close-suggest]').forEach((btn) => btn.addEventListener('click', closeSuggestDetail))
      suggestModal.querySelector('[data-detail-toggle]')?.addEventListener('click', () => {
        const item = suggestItems.find((node) => node.dataset.id === activeSuggestId)
        if (item) toggleSuggest(item)
      })
    }

    // ----- 评分图片审核队列 -----
    const queueCount = document.querySelector('[data-rating-image-count]')
    const queueTabsNew = document.querySelector('[data-queue-rating-tab] b')
    let queueItems = [
      { id: 'ri1', object: '一食堂麻辣香锅', category: '餐饮', image: 'assets/img/stirfry.svg', uploader: '用户 1024', time: '10 分钟前', meta: '1160×870 · 286 KB' },
      { id: 'ri2', object: '图书馆四楼自习区', category: '设施', image: 'assets/img/library.svg', uploader: '用户 2048', time: '32 分钟前', meta: '1200×800 · 342 KB' },
      { id: 'ri3', object: '三食堂麻辣烫', category: '餐饮', image: 'assets/img/noodles.svg', uploader: '用户 3072', time: '1 小时前', meta: '800×600 · 164 KB' },
      { id: 'ri4', object: '东区篮球场', category: '设施', image: 'assets/img/basketball.svg', uploader: '用户 4096', time: '2 小时前', meta: '800×600 · 198 KB' },
    ]
    let selectedQueueId = queueItems[0]?.id || null
    function syncQueueCounts() {
      const n = queueItems.length
      if (queueCount) queueCount.textContent = String(n)
      if (queueTabsNew) queueTabsNew.textContent = String(n)
    }
    function renderQueue() {
      syncQueueCounts()
      const list = document.getElementById('queue-list')
      const detail = document.getElementById('queue-detail')
      if (!list || !detail) return
      if (!queueItems.length) {
        list.innerHTML = ''
        detail.innerHTML = ''
        const empty = document.getElementById('queue-empty')
        if (empty) empty.hidden = false
        return
      }
      const empty = document.getElementById('queue-empty')
      if (empty) empty.hidden = true
      if (!queueItems.some((item) => item.id === selectedQueueId)) selectedQueueId = queueItems[0].id
      list.innerHTML = queueItems.map((item) => `
        <button class="queue-item ${item.id === selectedQueueId ? 'active' : ''}" type="button" data-queue-id="${item.id}">
          <span class="queue-thumb"><img src="${item.image}" alt="${item.object}"></span>
          <span class="queue-item-main">
            <strong>${item.object}</strong>
            <span>${item.category} · ${item.uploader} · ${item.time}</span>
          </span>
          <span class="p-badge warning">待审核</span>
        </button>`).join('')
      list.querySelectorAll('[data-queue-id]').forEach((btn) => btn.addEventListener('click', () => {
        selectedQueueId = btn.dataset.queueId
        renderQueue()
      }))
      const active = queueItems.find((item) => item.id === selectedQueueId)
      detail.innerHTML = `
        <div class="queue-detail-head">
          <h2>图片详情</h2>
          <span class="p-badge warning">待审核</span>
        </div>
        <div class="queue-preview"><img src="${active.image}" alt="${active.object}"></div>
        <div class="queue-meta">
          <div><span>评分对象</span><strong>${active.object}</strong></div>
          <div><span>分类</span><strong>${active.category}</strong></div>
          <div><span>上传账号（仅后台可见）</span><strong>${active.uploader}</strong></div>
          <div><span>上传时间</span><strong>${active.time}</strong></div>
          <div><span>图片尺寸 / 大小</span><strong>${active.meta}</strong></div>
          <div><span>状态</span><strong>待人工审核</strong></div>
        </div>
        <div class="queue-actions">
          <input class="queue-reason" data-reject-reason placeholder="驳回原因（选填，仅内部与本人可见）" aria-label="驳回原因">
          <button class="p-btn primary" type="button" data-queue-approve>${icon('check', 'p-icon sm')}通过</button>
          <button class="p-btn" type="button" data-queue-reject>驳回</button>
          <button class="p-btn danger" type="button" data-queue-delete>${icon('trash', 'p-icon sm')}删除</button>
        </div>`
      detail.querySelector('[data-queue-approve]').addEventListener('click', () => resolveQueue('approve'))
      detail.querySelector('[data-queue-reject]').addEventListener('click', () => resolveQueue('reject'))
      detail.querySelector('[data-queue-delete]').addEventListener('click', () => resolveQueue('delete'))
    }
    function resolveQueue(action) {
      const index = queueItems.findIndex((item) => item.id === selectedQueueId)
      if (index < 0) return
      const [item] = queueItems.splice(index, 1)
      selectedQueueId = queueItems[Math.min(index, queueItems.length - 1)]?.id || null
      if (action === 'approve') toast(`已通过：${item.object} 的图片进入图集`)
      if (action === 'reject') toast(`已驳回：${item.object} 的图片`)
      if (action === 'delete') toast(`已删除：${item.object} 的图片`)
      renderQueue()
    }
    document.querySelectorAll('[data-queue-other]').forEach((btn) => btn.addEventListener('click', () => {
      toast(`「${btn.dataset.queueOther}」在原型的其他分类，本原型聚焦评分图片`)
    }))
    document.querySelector('[data-queue-all-done]')?.addEventListener('click', () => {
      if (!queueItems.length) return
      queueItems = []
      selectedQueueId = null
      renderQueue()
      toast('已全部处理完成')
    })
    renderQueue()

    // ----- 评分对象图库管理 -----
    const objectButtons = Array.from(document.querySelectorAll('[data-admin-object]'))
    const galleryGrid = document.getElementById('admin-gallery-grid')
    const galleryTitle = document.getElementById('admin-gallery-title')
    const gallerySub = document.getElementById('admin-gallery-sub')
    const galleryEmpty = document.getElementById('admin-gallery-empty')
    const galleries = {
      o1: [
        { id: 'g1', source: 'official', src: 'assets/img/stirfry.svg' },
        { id: 'g2', source: 'official', src: 'assets/img/noodles.svg' },
        { id: 'g3', source: 'official', src: 'assets/img/canteen.svg' },
        { id: 'g4', source: 'user', src: 'assets/img/menu.svg' },
      ],
      o2: [
        { id: 'g5', source: 'official', src: 'assets/img/library.svg' },
        { id: 'g6', source: 'user', src: 'assets/img/books.svg' },
        { id: 'g7', source: 'user', src: 'assets/img/notes.svg' },
      ],
      o3: [
        { id: 'g8', source: 'official', src: 'assets/img/basketball.svg' },
        { id: 'g9', source: 'official', src: 'assets/img/hero-campus.svg' },
      ],
    }
    const galleryPool = ['assets/img/menu.svg', 'assets/img/library.svg', 'assets/img/books.svg', 'assets/img/stirfry.svg', 'assets/img/canteen.svg']
    let galleryIndex = 0
    let activeObjectId = 'o1'
    function renderGallery() {
      const list = galleries[activeObjectId] || []
      const button = objectButtons.find((btn) => btn.dataset.adminObject === activeObjectId)
      if (galleryTitle) galleryTitle.textContent = button?.dataset.objectName || ''
      if (gallerySub) gallerySub.textContent = `${list.length} 张图片 · 官方图自动通过 · 用户图需审核`
      const countEl = button?.querySelector('[data-object-count]')
      if (countEl) countEl.textContent = `${list.length} 张`
      if (galleryEmpty) galleryEmpty.hidden = list.length > 0
      if (!galleryGrid) return
      galleryGrid.innerHTML = list.map((image, index) => `
        <div class="admin-gallery-tile ${image.source === 'official' ? 'official' : ''}">
          <img src="${image.src}" alt="${image.source === 'official' ? '官方图片' : '用户贡献图片'}">
          <span class="tag">${image.source === 'official' ? '官方' : '用户贡献'}</span>
          <span class="ops">
            <button type="button" data-move-up="${index}" aria-label="上移" ${index === 0 ? 'disabled' : ''}>${icon('arrow-up', 'p-icon xs')}</button>
            <button type="button" data-move-down="${index}" aria-label="下移" ${index === list.length - 1 ? 'disabled' : ''}>${icon('arrow-down', 'p-icon xs')}</button>
            <button type="button" data-gallery-delete="${index}" aria-label="删除">${icon('trash', 'p-icon xs')}</button>
          </span>
        </div>`).join('')
      galleryGrid.querySelectorAll('[data-move-up]').forEach((btn) => btn.addEventListener('click', () => {
        const i = Number(btn.dataset.moveUp)
        if (i <= 0) return
        ;[list[i - 1], list[i]] = [list[i], list[i - 1]]
        renderGallery()
        toast('已调整图集顺序')
      }))
      galleryGrid.querySelectorAll('[data-move-down]').forEach((btn) => btn.addEventListener('click', () => {
        const i = Number(btn.dataset.moveDown)
        if (i >= list.length - 1) return
        ;[list[i + 1], list[i]] = [list[i], list[i + 1]]
        renderGallery()
        toast('已调整图集顺序')
      }))
      galleryGrid.querySelectorAll('[data-gallery-delete]').forEach((btn) => btn.addEventListener('click', () => {
        const i = Number(btn.dataset.galleryDelete)
        list.splice(i, 1)
        renderGallery()
        toast('已删除图片并释放图床对象')
      }))
    }
    objectButtons.forEach((btn) => btn.addEventListener('click', () => {
      activeObjectId = btn.dataset.adminObject
      objectButtons.forEach((item) => item.classList.toggle('active', item === btn))
      renderGallery()
    }))
    document.getElementById('admin-gallery-upload')?.addEventListener('click', () => {
      const list = galleries[activeObjectId]
      if (!list) return
      if (list.length >= 50) {
        toast('每个对象最多展示 50 张图片')
        return
      }
      list.push({ id: `new-${Date.now()}`, source: 'official', src: galleryPool[galleryIndex % galleryPool.length] })
      galleryIndex += 1
      renderGallery()
      toast('已上传官方图片，自动通过审核')
    })
    renderGallery()
    showView(initialView, false)
  }

  /* ---------- 启动 ---------- */
  function init() {
    const page = document.body.dataset.page || 'index'
    if (document.getElementById('proto-d-header') || document.getElementById('proto-m-header')) {
      mountShell(document.body.dataset.shell || '')
    }
    initTheme()
    initGlobal()
    initCarousels()
    if (page === 'suggestions') initSuggestions()
    if (page === 'ratings') initRatings()
    if (page === 'detail') initDetail()
    if (page === 'admin') initAdmin()
  }

  window.Proto = { icon, toast, applyTheme, initCarousels, hydrateIcons }
  init()
})()
