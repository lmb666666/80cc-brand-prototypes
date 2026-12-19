# 80CC · 账号与设置页视觉方案原型（已选型）

> 最终选型（2026-12-19）：桌面端 / 移动端均选 **A 分组清单**，并已落地真实前端 `MeSettingsPage.vue`。

只重设计「账号与设置」一页（`/me/settings`），保留现有全部设置项与能力：账号信息、登录密码、第三方绑定、微信助手连接 / 断开、深色模式、举报与申诉、处罚记录、帮助、关于 80CC、退出登录。4 套方案结构不同，桌面端与移动端可分开选择。

## 预览

在仓库根目录启动静态服务：

```bash
python3 -m http.server 8091 --bind 127.0.0.1
```

- 方案浏览：<http://127.0.0.1:8091/prototype/account-settings-redesign/index.html>
- 方案选择器：<http://127.0.0.1:8091/prototype/account-settings-redesign/selector.html>

## 方案

| 编号 | 名称 | 参考 | 结构 |
| --- | --- | --- | --- |
| A | 分组清单 | iOS 设置 / 微信设置 | 系统设置式分组列表，段标题移到卡片外，图标、操作按钮与发丝线对齐；安静熟悉，手机上最顺手 |
| B | 账户中心 | Apple ID / Linear | 桌面左侧账户概览卡（头像、昵称、简介、账号 ID）+ 右侧设置卡片；移动端收成横向资料头 |
| C | 侧栏导航 | GitHub / Vercel | 桌面左侧二级导航、右侧单组内容切换；移动端变为横向标签；每组设置单独聚焦 |
| D | 卡片面板 | Notion / 小红书 | 顶部账号横幅 + 双列功能卡片，微信助手与外观各自成卡，记录与帮助做成快捷入口 |

## 交互

- 顶部切换 A–D 方案、桌面 1180 / 手机 390、深浅色。
- 方案 C 可点击左侧导航 / 移动端标签切换「账号与安全 / 微信助手 / 外观 / 记录 / 关于」分组。
- 深色模式开关与方案 C 的浅色 / 深色主题卡片可真实切换原型主题；其余操作按钮给出原型提示。
- 选择器按桌面 / 移动两个槽位独立选择，选中内容保存在 localStorage 并生成可复制选型文本：

```text
80CC 账号与设置页方案选型（桌面端 / 移动端分开）
- 账号与设置 · 桌面端：A 分组清单
- 账号与设置 · 移动端：A 分组清单

选型码：settings-desktop=settings-a, settings-mobile=settings-a
```

## 文件

```text
index.html             方案浏览（4 套方案 + 桌面 / 移动切换）
selector.html          账号与设置方案选择器（桌面 / 移动两槽位）
assets/settings.js     模拟数据、图标与 4 套方案渲染
assets/settings.css    4 套方案样式与深浅色适配
assets/shell.js        主题切换与同步
assets/page.js         方案 / 平台切换
assets/selector.js     选择器状态、预览与选型导出
```

复用 `../home-redesign/assets/base.css`、`../detail-redesign/assets/detail.css` 的 tokens 与画框，以及 `../detail-redesign/assets/selector.css` 的选择器布局。

## 边界

- 仅评审视觉；确定方案后再更新真实 `MeSettingsPage.vue` 与 `docs/UI设计方案.md`，不照搬原型代码。
- 不新增或删减设置项与业务能力；原型中的已绑定微信、微信助手已连接状态仅作界面展示。
