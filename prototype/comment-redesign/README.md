# 80CC · 帖子详情评论区视觉方案原型（已选型）

放在已选定的「帖子详情 A · 纸页长文」中预览评论区，4 套结构方案；只调整评论区，不改帖子正文、点赞与评论业务能力。

> 最终选型（2026-12-19）：桌面端 / 移动端均选 **C 对话气泡**；回复 / 举报改为气泡下方的胶囊按钮（回复使用品牌浅底 + Reply 图标，举报为弱化文字 + Flag 图标，悬停变警示色），并已落地真实前端。

## 预览

在仓库根目录启动静态服务：

```bash
python3 -m http.server 8091 --bind 127.0.0.1
```

- 方案浏览：<http://127.0.0.1:8091/prototype/comment-redesign/index.html>
- 方案选择器：<http://127.0.0.1:8091/prototype/comment-redesign/selector.html>

## 方案

| 编号 | 名称 | 参考 | 结构 |
| --- | --- | --- | --- |
| A | 极简清单 | 豆瓣 / 少数派 | 评论区不套大卡片，单行胶囊输入框，发丝线分隔，回复直接跟在评论下方 |
| B | 讨论串 | Reddit / Medium | 左侧竖线串联头像，回复嵌在浅色分支块中，胶囊输入框置顶 |
| C | 对话气泡 | Threads / 微信 | 评论与回复为圆角对话气泡，回复 / 举报为图标胶囊按钮，输入框置底 |
| D | 双列评论卡片 | 小红书 / 酷安 | 每条评论独立成卡，桌面双列 / 移动单列，输入框单独成卡 |

## 交互

- 顶部切换 A–D 方案、桌面 1180 / 手机 390、深浅色。
- 点赞按钮可切换；输入框按钮、回复、举报、加载更多给出原型提示。
- 选择器按桌面 / 移动两个槽位独立选择，选中内容保存在 localStorage 并生成可复制选型文本：

```text
80CC 帖子详情评论区方案选型（桌面端 / 移动端分开）
- 评论区 · 桌面端：A 极简清单
- 评论区 · 移动端：A 极简清单

选型码：comment-desktop=comment-a, comment-mobile=comment-a
```

## 文件

```text
index.html             方案浏览（帖子 A + 4 套评论区方案）
selector.html          评论区方案选择器（桌面 / 移动两槽位）
assets/comments.js     模拟数据、帖子 A 上下文与 4 套评论区渲染
assets/comments.css    4 套评论区样式
assets/shell.js        主题切换
assets/page.js         方案 / 平台切换
assets/selector.js     选择器状态、预览与选型导出
```

复用 `../home-redesign/assets/base.css`、`../detail-redesign/assets/detail.css` 的 tokens、帖子 A 与侧栏样式，以及 `../detail-redesign/assets/selector.css` 的选择器布局。

## 边界

- 仅评审评论区视觉；确定方案后再更新真实 `CommentSection.vue` 与 `docs/UI设计方案.md`，不照搬原型代码。
- 不新增评论排序、点赞评论、图片评论等产品能力。
