# 80CC · 发布中心与二级发布页视觉方案原型（已选型）

> 最终选型（2026-12-19）：桌面端 / 移动端全部页面均选 **A 纸页手帐**，并已落地真实前端发布中心与四个发布表单。

成套重设计「发布中心」（`/publish`）与 4 个二级发布页：发帖、出售/求购、失物招领、申请评分对象。字段、图片/视频限制、提交后审核流程保持现有产品不变；4 套方案均覆盖 5 个页面与桌面 / 移动端。

## 预览

在仓库根目录启动静态服务：

```bash
python3 -m http.server 8091 --bind 127.0.0.1
```

- 方案浏览：<http://127.0.0.1:8091/prototype/publish-redesign/index.html>
- 方案选择器：<http://127.0.0.1:8091/prototype/publish-redesign/selector.html>

## 方案

| 编号 | 名称 | 参考 | 结构 |
| --- | --- | --- | --- |
| A | 纸页手帐 | Notion / 小红书 | 发布中心 2×2 纸卡；编辑器是一张纸页式表单（下划线输入 + 柔和正文区）+ 右侧发布检查 |
| B | 侧栏工作台 | Linear / Vercel | 发布中心左侧说明 + 右侧类型清单；编辑器左侧工作台放检查进度与提示，右侧分区卡片编辑 |
| C | 分步向导 | Stripe / Apple | 发布中心用浅色路径卡；编辑器拆成 3 步（内容 / 细节媒体 / 确认），带步骤条与确认摘要 |
| D | 便签面板 | 酷安 / 闲鱼 | 发布中心四列便签入口；编辑器顶部汇总检查，双列面板紧凑排布字段 |

## 覆盖页面

| 页面 | 保留内容 |
| --- | --- |
| 发布中心 | 发帖 / 出售求购 / 失物招领 / 申请评分对象 4 个入口 + 审核提示 |
| 发帖 | 标题、正文、图片（最多 9 张）/ 视频二选一、取消 / 发布 |
| 出售 / 求购 | 交易类型、标题、描述、价格（可空、可议）、图片（必填）、联系方式、提示 |
| 失物招领 | 寻物 / 招领、物品名称、时间、地点、描述、处置方式与存放地点、图片、联系方式、隐私提示 |
| 申请评分对象 | 分类、名称、外号条件项、简介、申请理由、取消 / 提交申请 |

## 交互

- 顶部切换桌面 1180 / 手机 390、5 个页面、A–D 方案与深浅色。
- 方案 C 可点击步骤条或「上一步 / 下一步」切换，第 3 步展示确认摘要。
- 交易类型、媒体类型、处置方式、评分分类可切换选中态；输入框与文本域可直接编辑；其余操作给出原型提示。
- 选择器 5 个页面 × 桌面 / 移动共 10 个槽位独立选择，选中内容保存在 localStorage 并生成可复制选型文本：

```text
80CC 发布中心与二级发布页方案选型（桌面端 / 移动端分开）
- 发布中心 · 桌面端：A 纸页手帐
- 发布中心 · 移动端：A 纸页手帐
- 发帖 · 桌面端：A 纸页手帐
- 发帖 · 移动端：A 纸页手帐
- 出售/求购 · 桌面端：A 纸页手帐
- 出售/求购 · 移动端：A 纸页手帐
- 失物招领 · 桌面端：A 纸页手帐
- 失物招领 · 移动端：A 纸页手帐
- 申请评分对象 · 桌面端：A 纸页手帐
- 申请评分对象 · 移动端：A 纸页手帐

选型码：publish-center-desktop=publish-a, publish-center-mobile=publish-a, publish-post-desktop=publish-a, publish-post-mobile=publish-a, publish-product-desktop=publish-a, publish-product-mobile=publish-a, publish-lost-desktop=publish-a, publish-lost-mobile=publish-a, publish-rating-desktop=publish-a, publish-rating-mobile=publish-a
```

## 文件

```text
index.html             方案浏览（5 个页面 × 4 套方案 × 桌面 / 手机）
selector.html          发布页方案选择器（10 个槽位）
assets/publish.js      模拟数据、图标、字段片段与 4 套方案渲染
assets/publish.css     4 套方案样式与深浅色 / 移动端适配
assets/shell.js        主题切换
assets/page.js         页面 / 方案 / 平台切换
assets/selector.js     选择器状态、预览与选型导出
```

复用 `../home-redesign/assets/base.css`、`../detail-redesign/assets/detail.css` 的 tokens 与画框，以及 `../detail-redesign/assets/selector.css` 的选择器布局。

## 边界

- 仅评审视觉；确定方案后再更新真实 `PublishPage.vue`、四个表单组件与 `docs/UI设计方案.md`，不照搬原型代码。
- 不新增草稿箱、定时发布等当前不存在的功能；样例文案、图片与编辑态仅作界面展示。
- `publish-v2/`、`publish-v3/` 为上一轮评审原型，保留作历史参考。
