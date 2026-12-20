/* 80CC · 登录 / 注册页视觉方案原型
   4 套方案共享内容与交互逻辑，只改变布局、组件密度和主路径顺序。
   window.LoginPrototype = { SCHEMES, render, bind } */
(function () {
  'use strict';

  const SCHEMES = [
    {
      key: 'e',
      code: 'E',
      name: '融合方案',
      ref: 'B 品牌分栏 × D 舒适面板 × 当前登录页',
      desc: '浅苔品牌画布与便签卡片保留校园温度，右侧奶白面板延续现版的密码 / 验证码双标签；验证码同屏内嵌获取按钮，桌面品牌分栏、移动底部上浮面板。',
      points: ['B 的品牌分栏', 'D 的浅苔舒适', '现版双标签流程'],
    },
    {
      key: 'a',
      code: 'A',
      name: '极简居中',
      ref: '参考 GitHub / Vercel / Notion',
      desc: '去掉贴纸、倾斜卡片和重复 Logo。只保留一张居中窄卡片：验证码登录 / 注册为默认主路径，密码与第三方登录分区明确。',
      points: ['单列居中卡片', '默认验证码注册', '第三方入口置底'],
    },
    {
      key: 'b',
      code: 'B',
      name: '品牌分栏',
      ref: '参考 Linear / Stripe',
      desc: '左侧深青绿品牌墙加入纸页折角与弧线层次，主张文字加暖橙强调；右侧奶白面表单精修 +86 手机号、输入图标、微信 / QQ 图标底与主按钮投影，移动端品牌页头 + 上浮面板。',
      points: ['深青绿品牌墙', '纸页折角装饰', '输入与按钮精修'],
    },
    {
      key: 'c',
      code: 'C',
      name: '单流程渐进',
      ref: '参考 知乎 / 支付宝 / Linear',
      desc: '没有登录 / 注册切换：先只填手机号，验证后自动完成登录或注册。密码登录与第三方登录收为次要入口，一次只做一件事。',
      points: ['一步只做一件事', '登录注册合一', '无顶部标签'],
    },
    {
      key: 'd',
      code: 'D',
      name: '底部面板',
      ref: '参考 小红书 / 微信 / 飞书',
      desc: '手机端是浅苔品牌页头 + 底部圆角面板，桌面端是右侧通高面板。手机号与验证码同屏，按钮内嵌在输入框里。',
      points: ['移动端底部抽屉', '桌面右侧面板', '同屏手机号验证码'],
    },
  ];

  const WECHAT_PATH =
    'M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.27-.027-.407-.03zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z';
  const QQ_PATH =
    'M21.395 15.035a40 40 0 0 0-.803-2.264l-1.079-2.695c.001-.032.014-.562.014-.836C19.526 4.632 17.351 0 12 0S4.474 4.632 4.474 9.241c0 .274.013.804.014.836l-1.08 2.695a39 39 0 0 0-.802 2.264c-1.021 3.283-.69 4.643-.438 4.673.54.065 2.103-2.472 2.103-2.472 0 1.469.756 3.387 2.394 4.771-.612.188-1.363.479-1.845.835-.434.32-.379.646-.301.778.343.578 5.883.369 7.482.189 1.6.18 7.14.389 7.483-.189.078-.132.132-.458-.301-.778-.483-.356-1.233-.646-1.846-.836 1.637-1.384 2.393-3.302 2.393-4.771 0 0 1.563 2.537 2.103 2.472.251-.03.581-1.39-.438-4.673';

  function brandMark(inverse = false) {
    const bg = inverse ? '#fffcf5' : 'var(--logo-bg)';
    const fg = inverse ? '#1f5a45' : 'var(--logo-fg)';
    return `<svg class="lp-mark" viewBox="0 0 48 48" aria-hidden="true">
      <path d="M14.4 0H33.6A14.4 14.4 0 0 1 48 14.4V44.16A3.84 3.84 0 0 1 44.16 48H14.4A14.4 14.4 0 0 1 0 33.6V14.4A14.4 14.4 0 0 1 14.4 0Z" fill="${bg}"/>
      <path d="M35.52 48L48 35.52V48Z" fill="var(--logo-fold)"/>
      <text x="24" y="31" text-anchor="middle" font-family="system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI','PingFang SC','Hiragino Sans GB','Microsoft YaHei',Arial,sans-serif" font-size="22.1" font-weight="900" letter-spacing="-1.4" fill="${fg}">80</text>
    </svg>`;
  }

  function brandRow(inverse = false, cls = '') {
    return `<div class="lp-brand ${cls}">${brandMark(inverse)}<span class="lp-brand-word">80CC</span></div>`;
  }

  function icon(name, size = 18) {
    const common = `width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;
    if (name === 'wechat') {
      return `<svg class="lp-icon lp-icon-wechat" width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${WECHAT_PATH}"/></svg>`;
    }
    if (name === 'qq') {
      return `<svg class="lp-icon lp-icon-qq" width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${QQ_PATH}"/></svg>`;
    }
    if (name === 'eye') {
      return `<svg ${common}><path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.7"/></svg>`;
    }
    if (name === 'eye-off') {
      return `<svg ${common}><path d="m3 3 18 18"/><path d="M10.6 5.7A10.6 10.6 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17.7 17.7 0 0 1-3.2 4.1"/><path d="M6.2 7.7A17.5 17.5 0 0 0 2.5 12s3.5 6.5 9.5 6.5c1.2 0 2.3-.3 3.3-.7"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>`;
    }
    if (name === 'arrow') {
      return `<svg ${common}><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>`;
    }
    if (name === 'chevron') {
      return `<svg ${common}><path d="m9 6 6 6-6 6"/></svg>`;
    }
    if (name === 'shield') {
      return `<svg ${common}><path d="M12 3 5 6v5c0 4.4 2.8 7.6 7 10 4.2-2.4 7-5.6 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/></svg>`;
    }
    if (name === 'lock') {
      return `<svg ${common}><rect x="4.5" y="10.5" width="15" height="10.5" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><path d="M12 14.5v2.5"/></svg>`;
    }
    return '';
  }

  function field({ id, label, type = 'text', placeholder, autocomplete = '', inputmode = '', maxlength = '', extra = '', wrapClass = '', trailing = '', leading = '', prefix = '' }) {
    const wrap = `lp-input-wrap${leading ? ' has-leading' : ''}${prefix ? ' has-prefix' : ''}`;
    return `<div class="lp-field ${wrapClass}">
      <div class="lp-field-head">
        <label for="${id}">${label}</label>
        ${extra}
      </div>
      <div class="${wrap}">
        ${prefix ? `<span class="lp-prefix">${prefix}</span>` : ''}
        ${leading ? `<span class="lp-leading">${leading}</span>` : ''}
        <input id="${id}" type="${type}" placeholder="${placeholder}" ${autocomplete ? `autocomplete="${autocomplete}"` : ''} ${inputmode ? `inputmode="${inputmode}"` : ''} ${maxlength ? `maxlength="${maxlength}"` : ''} />
        ${trailing}
      </div>
    </div>`;
  }

  function agreement() {
    return `<p class="lp-agreement">登录即表示同意
      <button type="button" class="lp-link" data-lp-demo="打开《用户协议》">《用户协议》</button>
      和
      <button type="button" class="lp-link" data-lp-demo="打开《隐私政策》">《隐私政策》</button>
    </p>`;
  }

  function socialButtons(style = 'row') {
    if (style === 'mini') {
      return `<div class="lp-mini-social">
        <button type="button" class="lp-mini-social-btn" data-lp-demo="微信登录" aria-label="微信登录">
          <span class="lp-mini-social-icon">${icon('wechat', 22)}</span>
          <span>微信</span>
        </button>
        <button type="button" class="lp-mini-social-btn" data-lp-demo="QQ 登录" aria-label="QQ 登录">
          <span class="lp-mini-social-icon">${icon('qq', 22)}</span>
          <span>QQ</span>
        </button>
      </div>`;
    }
    return `<div class="lp-social-row">
      <button type="button" class="lp-social-btn lp-social-btn--wechat" data-lp-demo="微信登录"><span class="lp-social-icon">${icon('wechat', 19)}</span><span>微信登录</span></button>
      <button type="button" class="lp-social-btn lp-social-btn--qq" data-lp-demo="QQ 登录"><span class="lp-social-icon">${icon('qq', 19)}</span><span>QQ 登录</span></button>
    </div>`;
  }

  function divider(text = '其他登录方式') {
    return `<div class="lp-divider"><span>${text}</span></div>`;
  }

  function smsForm(prefix, { enriched = false } = {}) {
    return `<div class="lp-sms-wrap">
      <div class="lp-sms-step" data-sms-step="phone">
        <form data-form="${prefix}-sms-phone" novalidate>
          ${field({ id: `${prefix}-phone`, label: '手机号', type: 'tel', placeholder: '请输入 11 位手机号', autocomplete: 'tel', inputmode: 'numeric', maxlength: '11', prefix: enriched ? '+86' : '' })}
          <button type="submit" class="lp-primary">获取验证码${icon('arrow', 16)}</button>
        </form>
      </div>
      <div class="lp-sms-step" data-sms-step="code">
        <div class="lp-sent-line">验证码已发送至 <strong data-phone-mask>138****8000</strong></div>
        <form data-form="${prefix}-sms-code" novalidate>
          ${field({ id: `${prefix}-code`, label: '验证码', type: 'text', placeholder: '请输入 6 位验证码', autocomplete: 'one-time-code', inputmode: 'numeric', maxlength: '6', wrapClass: 'is-code', leading: enriched ? icon('shield', 18) : '' })}
          <button type="submit" class="lp-primary">登录 / 注册</button>
          <div class="lp-form-links">
            <button type="button" class="lp-text-btn" data-lp-sms-back>修改手机号</button>
            <button type="button" class="lp-text-btn" data-lp-resend>重新发送</button>
          </div>
        </form>
      </div>
    </div>`;
  }

  function passwordForm(prefix, { register = true, enriched = false } = {}) {
    return `<form data-form="password" novalidate>
      ${field({ id: `${prefix}-login-phone`, label: '手机号', type: 'tel', placeholder: '请输入 11 位手机号', autocomplete: 'username', inputmode: 'numeric', maxlength: '11', prefix: enriched ? '+86' : '' })}
      ${field({
        id: `${prefix}-login-password`,
        label: '密码',
        type: 'password',
        placeholder: '请输入密码',
        autocomplete: 'current-password',
        maxlength: '32',
        leading: enriched ? icon('lock', 18) : '',
        extra: '<button type="button" class="lp-text-btn is-brand" data-lp-demo="找回密码">忘记密码？</button>',
        trailing: `<button type="button" class="lp-eye" data-lp-toggle-password aria-label="显示密码" aria-pressed="false">${icon('eye', 18)}</button>`,
      })}
      <button type="submit" class="lp-primary">登录</button>
      ${register ? `<button type="button" class="lp-register-link" data-lp-tab="sms">还没有账号？用手机号验证码注册${icon('arrow', 14)}</button>` : ''}
    </form>`;
  }

  function renderA(platform) {
    return `<div class="lp-app lp-a lp-${platform}" data-login-root data-scheme="a" data-platform="${platform}" data-tab="sms" data-sms-step="phone">
      <div class="lp-a-shell">
        <div class="lp-a-card">
          ${brandRow(false, 'lp-a-brand')}
          <div class="lp-heading">
            <h1>登录 80CC</h1>
            <p>手机号登录与注册，同一个入口。</p>
          </div>
          <div class="lp-tabs lp-tabs--segmented" role="tablist" aria-label="登录方式">
            <button type="button" role="tab" class="is-active" data-lp-tab="sms" aria-selected="true">验证码登录 / 注册</button>
            <button type="button" role="tab" data-lp-tab="password" aria-selected="false">密码登录</button>
          </div>
          <div class="lp-tab-panels">
            <div class="lp-panel" data-panel="sms">${smsForm('a')}</div>
            <div class="lp-panel" data-panel="password">${passwordForm('a')}</div>
          </div>
          ${divider()}
          ${socialButtons()}
          ${agreement()}
        </div>
        <footer class="lp-page-foot">80CC · 校园社区</footer>
      </div>
      <div class="lp-toast" role="status" aria-live="polite"></div>
    </div>`;
  }

  function renderB(platform) {
    return `<div class="lp-app lp-b lp-${platform}" data-login-root data-scheme="b" data-platform="${platform}" data-tab="password" data-sms-step="phone">
      <aside class="lp-b-brand">
        <div class="lp-b-art" aria-hidden="true">
          <svg class="lp-b-rings" viewBox="0 0 520 520" fill="none">
            <circle cx="390" cy="390" r="150" stroke="rgba(255,252,245,0.10)" stroke-width="1"/>
            <circle cx="390" cy="390" r="225" stroke="rgba(255,252,245,0.07)" stroke-width="1"/>
            <circle cx="390" cy="390" r="300" stroke="rgba(255,252,245,0.045)" stroke-width="1"/>
            <path d="M390 240a150 150 0 0 1 150 150" stroke="#e69869" stroke-opacity="0.62" stroke-width="1.6" stroke-linecap="round"/>
          </svg>
          <div class="lp-b-sheet lp-b-sheet--back"></div>
          <div class="lp-b-sheet lp-b-sheet--front">
            <div class="lp-b-sheet-head"><span class="lp-b-sheet-avatar"></span><span class="lp-b-sheet-meta"></span></div>
            <span class="lp-b-sheet-line is-long"></span>
            <span class="lp-b-sheet-line is-mid"></span>
            <span class="lp-b-sheet-line is-short"></span>
            <div class="lp-b-sheet-foot"><span></span><span></span><span></span></div>
            <span class="lp-b-sheet-fold"></span>
          </div>
        </div>
        <div class="lp-b-brand-top">${brandRow(true)}</div>
        <div class="lp-b-poster">
          <div class="lp-b-kicker"><span class="lp-b-kicker-dot"></span>校园社区 · 单校同频</div>
          <h1>在校园里，<br />遇见<em>同频</em>的人</h1>
          <p>发帖、交易、失物、评分，同一处就够。</p>
        </div>
        <div class="lp-b-brand-foot">
          <span>发帖墙</span><i></i><span>交易市场</span><i></i><span>失物招领</span><i></i><span>评分榜</span>
        </div>
      </aside>
      <section class="lp-b-panel">
        <div class="lp-b-inner">
          <div class="lp-heading">
            <h1>登录 <span class="lp-b-h1-mark">80CC</span></h1>
            <p data-lp-sub>使用手机号和密码登录。</p>
          </div>
          <div class="lp-tabs lp-tabs--underline" role="tablist" aria-label="登录方式">
            <button type="button" role="tab" class="is-active" data-lp-tab="password" aria-selected="true">密码登录</button>
            <button type="button" role="tab" data-lp-tab="sms" aria-selected="false">验证码登录 / 注册</button>
          </div>
          <div class="lp-tab-panels">
            <div class="lp-panel" data-panel="password">${passwordForm('b', { enriched: true })}</div>
            <div class="lp-panel" data-panel="sms">${smsForm('b', { enriched: true })}</div>
          </div>
          ${divider()}
          ${socialButtons()}
          ${agreement()}
        </div>
      </section>
      <div class="lp-toast" role="status" aria-live="polite"></div>
    </div>`;
  }

  function renderC(platform) {
    return `<div class="lp-app lp-c lp-${platform}" data-login-root data-scheme="c" data-platform="${platform}" data-step="phone">
      <div class="lp-c-inner">
        ${brandRow(false, 'lp-c-brand')}
        <section class="lp-c-step lp-c-step--phone">
          <div class="lp-heading">
            <h1>登录 / 注册</h1>
            <p>未注册手机号验证后将自动创建账号。</p>
          </div>
          <form data-form="c-phone" novalidate>
            ${field({ id: 'c-phone', label: '手机号', type: 'tel', placeholder: '请输入 11 位手机号', autocomplete: 'tel', inputmode: 'numeric', maxlength: '11' })}
            <button type="submit" class="lp-primary">继续${icon('arrow', 16)}</button>
          </form>
          <div class="lp-c-alt">
            <button type="button" class="lp-text-btn" data-lp-step="password">使用密码登录</button>
          </div>
          ${divider()}
          ${socialButtons('mini')}
        </section>
        <section class="lp-c-step lp-c-step--code">
          <div class="lp-heading">
            <h1>输入验证码</h1>
            <p>验证码已发送至 <strong data-phone-mask>138****8000</strong></p>
          </div>
          <form data-form="c-code" novalidate>
            ${field({ id: 'c-code', label: '验证码', type: 'text', placeholder: '请输入 6 位验证码', autocomplete: 'one-time-code', inputmode: 'numeric', maxlength: '6', wrapClass: 'is-code' })}
            <button type="submit" class="lp-primary">登录 / 注册</button>
          </form>
          <div class="lp-form-links">
            <button type="button" class="lp-text-btn" data-lp-step="phone">修改手机号</button>
            <button type="button" class="lp-text-btn" data-lp-resend>重新发送</button>
          </div>
        </section>
        <section class="lp-c-step lp-c-step--password">
          <div class="lp-heading">
            <h1>密码登录</h1>
            <p>使用手机号和密码登录。</p>
          </div>
          <form data-form="password" novalidate>
            ${field({ id: 'c-login-phone', label: '手机号', type: 'tel', placeholder: '请输入 11 位手机号', autocomplete: 'username', inputmode: 'numeric', maxlength: '11' })}
            ${field({
              id: 'c-login-password',
              label: '密码',
              type: 'password',
              placeholder: '请输入密码',
              autocomplete: 'current-password',
              maxlength: '32',
              extra: '<button type="button" class="lp-text-btn is-brand" data-lp-demo="找回密码">忘记密码？</button>',
              trailing: `<button type="button" class="lp-eye" data-lp-toggle-password aria-label="显示密码" aria-pressed="false">${icon('eye', 18)}</button>`,
            })}
            <button type="submit" class="lp-primary">登录</button>
          </form>
          <div class="lp-form-links is-single">
            <button type="button" class="lp-text-btn" data-lp-step="phone">返回验证码登录</button>
          </div>
        </section>
        ${agreement()}
      </div>
      <div class="lp-toast" role="status" aria-live="polite"></div>
    </div>`;
  }

  function renderD(platform) {
    return `<div class="lp-app lp-d lp-${platform}" data-login-root data-scheme="d" data-platform="${platform}" data-tab="sms">
      <section class="lp-d-brand">
        <div class="lp-d-brand-top">${brandRow(false)}</div>
        <div class="lp-d-poster">
          <h1>校园里的小事，<br />都值得被看见。</h1>
          <p>发帖、二手、失物、评分，一处就够。</p>
        </div>
        <div class="lp-d-brand-foot">80CC · 校园社区</div>
      </section>
      <section class="lp-d-panel">
        <div class="lp-d-form">
          <div class="lp-heading">
            <h1>登录 / 注册</h1>
            <p data-lp-sub>未注册手机号验证后自动创建账号。</p>
          </div>
          <div class="lp-tab-panels">
            <div class="lp-panel" data-panel="sms">
              <form data-form="d-sms" novalidate>
                <div class="lp-field">
                  <div class="lp-field-head"><label for="d-phone">手机号</label></div>
                  <div class="lp-input-wrap lp-inline-input">
                    <input id="d-phone" type="tel" placeholder="请输入 11 位手机号" autocomplete="tel" inputmode="numeric" maxlength="11" />
                    <button type="button" class="lp-inline-code" data-lp-send-code>获取验证码</button>
                  </div>
                </div>
                ${field({ id: 'd-code', label: '验证码', type: 'text', placeholder: '请输入 6 位验证码', autocomplete: 'one-time-code', inputmode: 'numeric', maxlength: '6', wrapClass: 'is-code' })}
                <button type="submit" class="lp-primary">登录 / 注册</button>
              </form>
              <button type="button" class="lp-register-link" data-lp-tab="password">使用密码登录${icon('chevron', 14)}</button>
            </div>
            <div class="lp-panel" data-panel="password">
              ${passwordForm('d', { register: false })}
              <button type="button" class="lp-register-link" data-lp-tab="sms">使用验证码登录 / 注册${icon('chevron', 14)}</button>
            </div>
          </div>
          ${divider()}
          ${socialButtons()}
          ${agreement()}
        </div>
      </section>
      <div class="lp-toast" role="status" aria-live="polite"></div>
    </div>`;
  }

  function renderE(platform) {
    return `<div class="lp-app lp-e lp-${platform}" data-login-root data-scheme="e" data-platform="${platform}" data-tab="password" data-sms-step="phone">
      <section class="lp-e-brand">
        <div class="lp-e-art" aria-hidden="true">
          <span class="lp-e-watermark">80</span>
        </div>
        <div class="lp-e-brand-top">${brandRow(false)}</div>
        <div class="lp-e-main">
          <h1>期待与你<em>相遇</em></h1>
          <p class="lp-e-lead">登录后，看看大家今天发了什么。</p>
          <div class="lp-e-notes" aria-hidden="true">
            <article class="lp-e-note lp-e-note--post">
              <span class="lp-e-note-tag">发帖墙</span>
              <strong>图书馆四楼今天很空</strong>
              <p>下午三点还有位置，插座也够用。</p>
              <footer><span>测试用户</span><i></i><span>2 小时前</span></footer>
              <span class="lp-e-note-emoji">📚</span>
            </article>
            <article class="lp-e-note lp-e-note--market">
              <span class="lp-e-note-tag is-market">交易市场</span>
              <div class="lp-e-market-row">
                <span class="lp-e-note-thumb"></span>
                <div class="lp-e-market-info">
                  <strong>九成新台灯</strong>
                  <span class="lp-e-price">¥8</span>
                </div>
              </div>
              <span class="lp-e-note-emoji">💡</span>
            </article>
            <article class="lp-e-note lp-e-note--rating">
              <span class="lp-e-note-tag">评分榜</span>
              <div class="lp-e-score"><strong>8.6</strong><span>/ 10</span></div>
              <b>一食堂</b>
              <p>食堂餐饮 · 28 人评分</p>
              <span class="lp-e-note-emoji">🍜</span>
            </article>
            <article class="lp-e-note lp-e-note--lost">
              <span class="lp-e-note-tag is-lost">失物招领</span>
              <strong>捡到一个黑色水杯</strong>
              <p>操场东侧 · 2 小时前</p>
              <span class="lp-e-note-fold"></span>
            </article>
            <article class="lp-e-note lp-e-note--found">
              <span class="lp-e-note-tag is-lost">失物招领</span>
              <strong>找到一张校园卡</strong>
              <p>二食堂门口 · 40 分钟前</p>
            </article>
            <article class="lp-e-note lp-e-note--talk">
              <span class="lp-e-note-tag">发帖墙</span>
              <strong>求推荐不辣的窗口</strong>
              <p>二食堂 · 8 分钟前</p>
            </article>
          </div>
        </div>
        <div class="lp-e-brand-foot">
          <span>发帖墙</span><i></i><span>交易市场</span><i></i><span>失物招领</span><i></i><span>评分榜</span>
        </div>
      </section>
      <section class="lp-e-panel">
        <div class="lp-e-form">
          <div class="lp-heading">
            <h1>登录 / 注册</h1>
            <p data-lp-sub>使用手机号和密码登录。</p>
          </div>
          <div class="lp-tabs lp-tabs--segmented lp-e-tabs" role="tablist" aria-label="登录方式">
            <button type="button" role="tab" class="is-active" data-lp-tab="password" aria-selected="true">密码登录</button>
            <button type="button" role="tab" data-lp-tab="sms" aria-selected="false">验证码登录 / 注册</button>
          </div>
          <div class="lp-tab-panels">
            <div class="lp-panel" data-panel="password">${passwordForm('e')}</div>
            <div class="lp-panel" data-panel="sms">
              <form data-form="e-sms" novalidate>
                <div class="lp-field">
                  <div class="lp-field-head"><label for="e-phone">手机号</label></div>
                  <div class="lp-input-wrap lp-inline-input">
                    <input id="e-phone" type="tel" placeholder="请输入 11 位手机号" autocomplete="tel" inputmode="numeric" maxlength="11" />
                    <button type="button" class="lp-inline-code" data-lp-send-code>获取验证码</button>
                  </div>
                </div>
                ${field({ id: 'e-code', label: '验证码', type: 'text', placeholder: '请输入 6 位验证码', autocomplete: 'one-time-code', inputmode: 'numeric', maxlength: '6', wrapClass: 'is-code' })}
                <button type="submit" class="lp-primary">登录 / 注册</button>
              </form>
            </div>
          </div>
          ${divider()}
          ${socialButtons()}
          ${agreement()}
        </div>
      </section>
      <div class="lp-toast" role="status" aria-live="polite"></div>
    </div>`;
  }

  function render(scheme, platform) {
    const renderer = { a: renderA, b: renderB, c: renderC, d: renderD, e: renderE }[scheme] || renderE;
    return renderer(platform === 'mobile' ? 'mobile' : 'desktop');
  }

  function maskPhone(value) {
    const digits = String(value || '').replace(/\D/g, '');
    if (digits.length >= 11) return `${digits.slice(0, 3)}****${digits.slice(-4)}`;
    if (digits.length >= 7) return `${digits.slice(0, 3)}****${digits.slice(-4)}`;
    return '138****8000';
  }

  function bind(root) {
    if (!root) return;
    const scheme = root.dataset.scheme;
    const toast = root.querySelector('.lp-toast');
    let toastTimer;
    let codeTimer;

    function showToast(message) {
      if (!toast) return;
      toast.textContent = message;
      toast.classList.add('is-visible');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 1800);
    }

    function updateSub(tab) {
      const sub = root.querySelector('[data-lp-sub]');
      if (!sub) return;
      if (scheme === 'b') {
        sub.textContent = tab === 'sms' ? '未注册手机号验证后将自动创建账号。' : '使用手机号和密码登录。';
      } else if (scheme === 'd') {
        sub.textContent = tab === 'sms' ? '未注册手机号验证后自动创建账号。' : '使用手机号和密码登录。';
      } else if (scheme === 'e') {
        sub.textContent = tab === 'sms' ? '未注册手机号验证后将自动创建账号。' : '使用手机号和密码登录。';
      }
    }

    function setTab(tab) {
      if (tab !== 'sms' && tab !== 'password') return;
      root.dataset.tab = tab;
      root.dataset.smsStep = 'phone';
      root.querySelectorAll('[data-lp-tab]').forEach((button) => {
        if (button.getAttribute('role') === 'tab') {
          const active = button.dataset.lpTab === tab;
          button.classList.toggle('is-active', active);
          button.setAttribute('aria-selected', String(active));
        }
      });
      updateSub(tab);
    }

    function setStep(step) {
      if (!['phone', 'code', 'password'].includes(step)) return;
      root.dataset.step = step;
    }

    root.addEventListener('click', (event) => {
      const tabBtn = event.target.closest('[data-lp-tab]');
      if (tabBtn) {
        setTab(tabBtn.dataset.lpTab);
        return;
      }
      const stepBtn = event.target.closest('[data-lp-step]');
      if (stepBtn) {
        setStep(stepBtn.dataset.lpStep);
        return;
      }
      if (event.target.closest('[data-lp-sms-back]')) {
        root.dataset.smsStep = 'phone';
        const phoneInput = root.querySelector('[data-panel="sms"] input[type="tel"]');
        if (phoneInput) phoneInput.focus();
        return;
      }
      const sendBtn = event.target.closest('[data-lp-send-code]');
      if (sendBtn) {
        clearInterval(codeTimer);
        let left = 60;
        sendBtn.disabled = true;
        sendBtn.textContent = `${left}s`;
        codeTimer = setInterval(() => {
          left -= 1;
          if (left <= 0) {
            clearInterval(codeTimer);
            sendBtn.disabled = false;
            sendBtn.textContent = '获取验证码';
          } else {
            sendBtn.textContent = `${left}s`;
          }
        }, 1000);
        showToast('原型演示：验证码已发送');
        return;
      }
      if (event.target.closest('[data-lp-resend]')) {
        showToast('原型演示：验证码已重新发送');
        return;
      }
      const toggle = event.target.closest('[data-lp-toggle-password]');
      if (toggle) {
        const input = toggle.closest('.lp-input-wrap')?.querySelector('input');
        if (!input) return;
        const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        toggle.setAttribute('aria-pressed', String(show));
        toggle.setAttribute('aria-label', show ? '隐藏密码' : '显示密码');
        toggle.innerHTML = icon(show ? 'eye-off' : 'eye', 18);
        return;
      }
      const demo = event.target.closest('[data-lp-demo]');
      if (demo) {
        const action = demo.dataset.lpDemo || '演示动作';
        showToast(`原型演示：${action}`);
      }
    });

    root.addEventListener('submit', (event) => {
      const form = event.target.closest('form[data-form]');
      if (!form) return;
      event.preventDefault();
      const kind = form.dataset.form || '';
      if (kind === 'c-phone' || kind.endsWith('-sms-phone')) {
        const phoneInput = form.querySelector('input[type="tel"]');
        const masked = maskPhone(phoneInput?.value);
        root.querySelectorAll('[data-phone-mask]').forEach((node) => { node.textContent = masked; });
        if (scheme === 'c') {
          setStep('code');
        } else {
          root.dataset.smsStep = 'code';
        }
        const codeInput = root.querySelector('[data-sms-step="code"] input, .lp-c-step--code input');
        if (codeInput) codeInput.focus();
        return;
      }
      if (kind === 'c-code' || kind.endsWith('-sms') || kind.endsWith('-sms-code')) {
        const codeInput = form.querySelector('input[inputmode="numeric"]:not([type="tel"])');
        if (codeInput && !codeInput.value.trim()) {
          showToast('原型演示：请输入 6 位验证码');
          codeInput.focus();
          return;
        }
        showToast('原型演示：验证通过，已登录 / 注册');
        return;
      }
      if (kind === 'password') {
        const passwordInput = form.querySelector('input[type="password"], input[type="text"][autocomplete="current-password"]');
        if (passwordInput && !passwordInput.value.trim()) {
          showToast('原型演示：请输入密码');
          passwordInput.focus();
          return;
        }
        showToast('原型演示：正在登录…');
        return;
      }
      showToast('原型演示：已提交');
    });
  }

  window.LoginPrototype = { SCHEMES, render, bind, brandMark, icon };
})();
