# 微信 Bot 图片卡片改版原型

80CC 微信 Bot 图片卡片的视觉重设计，静态 HTML 原型，不接后端。沿用网站青苔配色与卡片语言，固定输出 1440px 浅色 JPEG，手机与桌面共用同一张图。

> 已选型 **A 青苔卡片**，并已按原型落地真实 Go 渲染器（`server/internal/wechatbot/card*.go`）；其余方案保留作对照。

## 打开方式

```bash
cd /home/liang/Projects/80cc/prototype
python3 -m http.server 8787 --bind 127.0.0.1
```

- 总览：`http://127.0.0.1:8787/wechat-card-redesign/index.html`
- 选择器：`http://127.0.0.1:8787/wechat-card-redesign/selector.html`
- 1440 原图：`http://127.0.0.1:8787/wechat-card-redesign/card.html?scheme=a&type=post`
  可选 `scheme=a|b|c|d`，`type=post|post-video|post-text|product|lost|board|digest|menu`。

## 四套方案

- **A 青苔卡片**：暖纸底 + 奶白圆角卡，和站内卡片最接近；分区完整稳定。
- **B 档案清单**：无外壳，左标签右内容；商品、失物、评分榜扫读最快。
- **C 校园刊物**：居中标题、横向数据带、引文式评论；阅读节奏从容。
- **D 便签气泡**：暖纸直排，信息拆成便签卡，评论用站内同款对话气泡。

## 已保留的产品边界

- 帖子 / 商品 / 失物不显示品牌标识；评分榜 / 评分动态 / 菜单保留 80CC 品牌。
- 评分用 10 格变色刻度条，分数段高绿 / 中橙 / 低红。
- 默认头像统一使用 Lucide `UserRound` 图标，不用昵称首字。
- 评论数 = 公开可见评论总数；评论最多展示 50 条；图片最多 3 张。

## 文件

- `index.html`：方案总览 + 对比表
- `selector.html`：方案 / 类型 / 手机·桌面·原图预览，选型记录复制
- `card.html`：独立 1440px 原图页
- `assets/tokens.css`：网站青苔 token
- `assets/cards.js` / `cards.css`：样例数据、8 类卡片与 4 套方案样式
- `assets/viewer.js`：1440px 等比缩放挂载
- `assets/pages.css` / `index.js` / `selector.js`：评审外壳与交互
- `assets/images/`：样例图片素材
