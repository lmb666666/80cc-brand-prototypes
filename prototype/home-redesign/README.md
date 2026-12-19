# 80CC · 首页重构原型（评审中）

> **已选定 D2「小红书频道头」并落地真实前端（2026-12-19）**：`/` 为「校园广场」综合混合流（D2 头部、频道 Tab + 数量、无「模块单页」入口），发帖墙单页移至 `/wall`；其余方案保留作历史参考。

针对「首页只展示帖子、移动端看其他模块要经『首页 → 模块 → 目标页』」做的双端首页提案。所有方案都满足：首页综合展示帖子、交易市场、失物招领、评分榜；四个模块单页原样保留；移动端从首页到对应单页压缩为一步。

静态原型、模拟数据、不接后端，不参与构建；确定方向后再按 `docs/` 更新方案与真实实现，**不要照搬原型代码**。

## 当前重点：A 方案头部 · 10 套成熟产品参考（D1–D10）

总览：[designs.html](designs.html)（<http://127.0.0.1:8090/prototype/home-redesign/designs.html>）

| 编号 | 参考产品 | 页面 | 核心做法 |
| --- | --- | --- | --- |
| D1 | Reddit 社区页 | [d1.html](d1.html) | 深绿图案横幅 + 重叠圆形社区头像 + 标题/统计 + 置顶公告条 + 深色胶囊 Tab |
| D2 | 小红书 / Bilibili 频道栏 | [d2.html](d2.html) | 极简标题行 + 今日热议条 + 大号频道文字 Tab（发帖墙/交易市场/失物招领/评分榜） |
| D3 | Bilibili 首页 | [d3.html](d3.html) | 焦点轮播（公告/评分焦点可切）+ 四频道入口卡（桌面 2×2）+ 下划线 Tab |
| D4 | 微信公众号 / 视频号主页 | [d4.html](d4.html) | 全幅插画封面 + 圆形 Logo 头像 + 账号名/简介 + 发布按钮 + 置顶公告 |
| D5 | Spotify 首页 | [d5.html](d5.html) | 「下午好，林小满」+ 公告胶囊 + 2×2/4 列模块快捷卡 + 胶囊 Tab |
| D6 | Notion 页面 | [d6.html](d6.html) | 面包屑 + 页面图标 + 大标题 + 说明 + 属性 chips（日期/公告/今日）+ 数据库式 Tab |
| D7 | 闲鱼 / 淘宝首页 | [d7.html](d7.html) | 公告广播条 + 四枚圆形频道图标 + 分段胶囊 Tab |
| D8 | Apple News / 报纸刊头 | [d8.html](d8.html) | 居中刊名 + 双线 + 日期/80CC/今日顶栏 + 导读模块链接 + 公告行 + 居中 Tab |
| D9 | Discord / Linear | [d9.html](d9.html) | 深色社区卡 + 折角便签图标 + 标题/徽章/统计 + 公告条 + 深色胶囊 Tab |
| D10 | Discuz / 百度贴吧 Web | [d10.html](d10.html) | 论坛标题 + 今日统计 + 公告条 + 带分隔线的工具栏 Tab |

十套共用同一份内容流与作者卡片；头部横跨内容区全宽，下面接混合流 + 右栏。筛选、模块单页入口、公告、轮播圆点、深浅色均可交互。

## 查看

在仓库根目录启动静态服务：

```bash
python3 -m http.server 8090 --bind 127.0.0.1
```

打开总览与对比页：<http://127.0.0.1:8090/prototype/home-redesign/index.html>

混合流深化（贴吧式，E–H）：<http://127.0.0.1:8090/prototype/home-redesign/feed.html>

| 方案 | 页面 | 首页结构 | 移动端到单页 |
| --- | --- | --- | --- |
| A 全站混合流 | [scheme-a.html](scheme-a.html) | 编辑式 masthead（日期 / 标题 / 四模块速览条 / 公告条）+ 单列混合时间流 + 类型筛选 + 桌面右栏速览；卡片展示作者头像与昵称 | 筛选条右侧或顶部模块速览直达单页 |
| B 今日分区看板 | [scheme-b.html](scheme-b.html) | 四格速览磁贴 + 模块分区面板 | 点磁贴 / 面板标题一步进单页 |
| C 发现瀑布流 | [scheme-c.html](scheme-c.html) | 2 / 3 列视觉卡片瀑布流（评分用分数卡） | 筛选条右侧直达或模块目录 |
| D 实时磁贴门户 | [scheme-d.html](scheme-d.html) | 四块磁贴速览 + 紧凑“全站最新”列表 | 点磁贴 / 查看全部一步进单页 |

## 混合流深化（贴吧式）

主方向确定为混合流后新增，与初版一样均为静态可交互原型：

| 方案 | 页面 | 首页结构 | 特点 |
| --- | --- | --- | --- |
| E 经典贴吧列表 | [feed-e.html](feed-e.html) | 单栏高密度列表 + 置顶公告行 + 文字下划线 Tab + 右栏热议 | 最贴吧：模块吧标签、回复数前置、右缩略图/三图宫格 |
| F 吧广场 + 卡片流 | [feed-f.html](feed-f.html) | 四个模块吧小卡 + 圆角图文卡片流 + 右栏 | 模块单页最显眼，图文卡片兼顾 |
| G 焦点热帖 + 混合流 | [feed-g.html](feed-g.html) | 今日聚焦热帖卡 + 扁平混合列表 | 有运营焦点位，热帖领读 |
| H 双列速览流 | [feed-h.html](feed-h.html) | 双列文字主题卡 + 右栏 | 一屏条数最多，无封面图 |

总览对比页：[feed.html](feed.html)。四套都建议新增统一 `/home/feed` 接口做跨类型时间混排；排序、回复数口径与模块称谓见总览页「需要你拍板」。

## A 方案头部 · 简洁版（当前默认）

按反馈去掉卡片、插画、统计条、模块磁贴、印章与多余图标，只留日期、标题、说明与一行公告；筛选条改为轻盈的下划线文字 Tab。

| 版本 | 页面 | 结构 |
| --- | --- | --- |
| S1 简洁报头（当前 `scheme-a.html`） | [head-s1.html](head-s1.html) | 短绿线 + 日期 → 大标题 → 一句说明 → 细分隔线 → 一行纯文字公告 → 下划线类型 Tab |
| S2 一行报头 | [head-s2.html](head-s2.html) | 标题与日期同一行 → 一行纯文字公告 → 下划线类型 Tab（无说明 / 无线 / 无 kicker） |

## A 方案头部变体（第二轮 X1–X4）

第一轮被否后更换思路：不再在头部堆模块数据条，改用插画、大字排版、双拼海报与折角便签。

总览对比页：[heads2.html](heads2.html)（<http://127.0.0.1:8090/prototype/home-redesign/heads2.html>）

| 变体 | 页面 | 核心手法 | 气质 |
| --- | --- | --- | --- |
| X1 晨报插画封面 | [head-x1.html](head-x1.html) | 浅苔封面卡 + 原创校园晨光插画（`hero-campus.svg`） | 温暖、生活气、校园刊物感 |
| X2 大字报头 | [head-x2.html](head-x2.html) | 44/56/68px 超大标题 + 橙色方点 + 细线；模块行内文字链接 | 现代、杂志封面、最有设计感 |
| X3 青苔海报 | [head-x3.html](head-x3.html) | 深青苔绿文字区 + 浅苔插画面板双拼；米白字 + 橙色数量 | 品牌海报感、撞色最强 |
| X4 折角便签 | [head-x4.html](head-x4.html) | 浅苔纸卡 + 真实折角 + 虚线公告 + 桌面日期印章 | 最贴折角便签 Logo、纸品手帐感 |

## A 方案头部变体（第一轮 V1–V5）

第一轮把头部分成了「标题 + 数据条 + 公告」，保留作历史参考：

总览对比页：[heads.html](heads.html)（<http://127.0.0.1:8090/prototype/home-redesign/heads.html>）

| 变体 | 页面 | 结构 | 气质 |
| --- | --- | --- | --- |
| V1 编辑报头 | [head-v1.html](head-v1.html) | 日期行 + 标题 + 四格模块速览条 + 独立公告条 | 克制、编辑感（当前 scheme-a） |
| V2 日历报头 | [head-v2.html](head-v2.html) | 撕历日期牌 + 标题 + 2×2 模块文字链接 | 校园日报感、日期记忆点 |
| V3 青苔横幅 | [head-v3.html](head-v3.html) | 深青苔绿横幅 + 米白文字 + 半透明模块磁贴 | 品牌感最强、门户 banner |
| V4 便签索引 | [head-v4.html](head-v4.html) | 浅苔便签卡 + 左侧装订线 + 目录式模块索引（点线） | 折角便签品牌叙事、手帐感 |
| V5 极简紧凑条 | [head-v5.html](head-v5.html) | 一行标题日期 + 一行四个模块文字链接 + 细公告 | 最矮、内容露出最快、效率优先 |

A 方案内容流脚本已抽到 `assets/scheme-a.js`，五个变体共用，仅头部 HTML/CSS 不同。

## 原型可试交互

- 类型筛选（全部 / 帖子 / 市场 / 失物 / 评分）与「加载更多」。
- 右上角主题按钮切换浅色 / 深色（跟随 `localStorage`，刷新保留）。
- 点击卡片、磁贴、面板链接有 Toast 提示目标页面。
- 响应式断点：375（手机）、768（平板）、1024（小桌面，出现侧栏）、1440（桌面三栏）。
- 建议直接打开单个方案页，在浏览器里切换宽度与主题；总览页内嵌预览可点击，但高度有限。

## 文件

```text
designs.html          A 方案头部 10 套成熟产品参考总览
d1.html…d10.html      D1–D10 头部设计完整原型
index.html            初版 A–D 总览、横向对比、建议与落地说明
feed.html             混合流深化 E–H 总览与横向对比
heads.html            A 方案头部变体第一轮 V1–V5 总览
heads2.html           A 方案头部变体第二轮 X1–X4 总览
scheme-a.html         A · 全站混合流（当前 S1 简洁报头）
head-s1.html          简洁版 S1 · 简洁报头
head-s2.html          简洁版 S2 · 一行报头
head-v1.html…v5.html  第一轮头部变体
head-x1.html          X1 · 晨报插画封面
head-x2.html          X2 · 大字报头
head-x3.html          X3 · 青苔海报
head-x4.html          X4 · 折角便签
scheme-b.html         B · 今日校园分区看板
scheme-c.html         C · 发现瀑布流
scheme-d.html         D · 实时磁贴门户
feed-e.html           E · 贴吧经典列表
feed-f.html           F · 模块吧广场 + 卡片流
feed-g.html           G · 焦点热帖 + 混合流
feed-h.html           H · 双列速览流
assets/designs.css    D1–D10 头部与通用 Tab 栏样式
assets/gallery.css    designs.html 画廊总览样式
assets/base.css       青苔 MOSS tokens、共享壳（桌面顶栏/侧栏、移动顶栏/底栏）
assets/schemes.css    A–D 布局与卡片样式
assets/scheme-a.js    A 方案共用内容流、作者卡片、筛选与右栏脚本
assets/heads.css      A 方案头部变体第一轮 V2–V5 样式
assets/heads2.css     A 方案头部变体第二轮 X1–X4 样式
assets/simple.css     简洁版头部 S1/S2 与下划线类型 Tab 样式
assets/feed.css       E–H 贴吧式列表、卡片、双列栅格样式
assets/feed.js        E–H 公共：模块吧标签、帖子行、热议/评分/失物/市场右栏
assets/index.css      总览评审页样式（index / feed / heads 共用）
assets/proto.js       图标、模拟数据、壳渲染、主题、Toast、共享格式化
assets/img/*.svg      校园主题线性插画封面与头部插画（离线可用，含 hero-campus.svg）
```

## 共同前提

- 新首页占 `/`，原发帖墙单页移到 `/wall`（侧栏增加「首页」）；也可保留发帖墙在 `/`、新首页另开路径，需评审后定。
- 移动底栏保持「首页 / 模块 / 发布 / 消息 / 我的」；「模块」目录保留，作为单页索引与校园服务入口，不再是看其他内容的必经步骤。
- B / D 直接并行复用现有模块首屏接口（帖子流、商品列表、失物列表、评分榜单）；A / C / E–H 的跨类型时间混排需要统一 feed 接口或客户端合并首屏（建议统一 `/home/feed`）。
- 视觉沿用 `docs/UI设计方案.md` 的青苔 MOSS tokens；模块类型色只用于小面积图标与徽标，可按评审收敛为中性色。
- 模拟数据与 `docs/产品策划案.md` 的字段和状态口径一致（出售/求购、寻物/招领、6 类评分对象、满 5 人上榜等）；封面为离线 SVG 占位插画。
