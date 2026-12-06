# Pixel animation & asset wheels（像素动画与开源精灵资产轮子）

观测与实战目录包。独立仓未见时先放在 design-templates。涵盖两类互补开源轮子：**① 算光 / 特效程序化轮子**（`pixelcore` / `pixelfx` / LittleJS 实时光照）与 **② 实测视觉验证过的 CC0/MIT/CC-BY 像素精灵表、对话头像与室内/校园 Tileset 库**。

入口帖是 [@xikhar](https://x.com/xikhar) 的 peaceful pixelcore 演示（2026-12-06）。同作者更早的 Metroidvania / Emberwick 演示（含 demo 链接帖）的**原委与接手**见 `emberwick-origin-handoff`；旧帖簇摘抄可留证，新工作以接手文为准。同赛道程序化库与开源像素美术包目录分文档写，不要揉成一篇。

## 文档

| 文档 | 写什么 |
|---|---|
| [开源像素精灵、头像与 Tileset 目录](./open-source-pixel-asset-packs-2026-12-06.md) | **先看这篇（资产选型）**：推翻纯代码绘制预设；经实测目检的 CC0/MIT/CC-BY 角色+Faceset、怪物、现代校园/实验室/温室 Tileset 与 UI 图标排行、许可红线、调色板统一法 |
| [Emberwick 原委与接手](./emberwick-origin-handoff-2026-12-06.md) | **研究/交接（非摘抄）**：Metroidvania 演示→demo→pixelcore 链路；单文件引擎拆解；16h 纠偏；后来 agent 装什么 |
| [帖子本身与信息簇](./xikhar-pixelcore-peaceful-scenes-thread-2026-12-06.md) | 入口帖、作者跟帖、引用与实质回复、同簇技能发布帖；配帧视觉分析；收搜普查 |
| [这个人与开源好东西](./xikhar-oss-inventory-2026-12-06.md) | @xikhar / GitHub `xikhar` 的相关 OSS：pixelcore 深挖、papercraft、emberwick、相邻仓；许可与是否真解「像素+动画」 |
| [同赛道结构化 OSINT](./same-track-osint-2026-12-06.md) | 同需求同赛道程序化/引擎轮子对比（含 daily.dev 相关项）；能用什么、差距在哪 |
| [cfenghub 中文安利帖](./cfenghub-pixelcore-zh-promo-thread-2026-12-06.md) | 同片中文分发；仓库跟帖；模型依赖回复；普查（**不**并入 xikhar 原文合订） |
| [cfenghub 与开源](./cfenghub-oss-inventory-2026-12-06.md) | 策展号盘点：无自有 GH 用户页；入口指向上游 pixelcore |
| [中文分发 OSINT](./cfenghub-zh-distribution-osint-2026-12-06.md) | 相对主 OSINT 的新增点；不重抄轮子表 |

配图（入口 40s 片抽帧，不入库 mp4）：[`assets/xikhar-pixelcore-peaceful-2026-12-06/`](./assets/xikhar-pixelcore-peaceful-2026-12-06/)。
Emberwick 演示抽帧与键位图：[`assets/emberwick-demo-2026-11-30/`](./assets/emberwick-demo-2026-11-30/)。

## 一句话结论（先读这个）

**主要矛盾分成两半：**
- **角色、头像、建筑、家具、道具：** 永远优先用实测目检过的 **CC0/MIT 开源手绘精灵表与 Tileset**（如 `NinjaAdventure`、`Kenney`、`Cool School`），配合近邻调色板适配与 contact sheet 审图——严禁手写 `ctx.fillRect` 硬造积木人或只复制未渲染的 SVG 图标名。
- **光影、粒子与动效：** 才交给 `pixelcore`（MIT 零依赖 WebGL2 算光，仍属早期版本）、`pixelfx`（244+ 代码特效零件箱）或 LittleJS / Pixi 光照层，负责扇形手电光、影子、微尘与波纹。两者按职责正交组合，不要拿算光引擎硬顶角色美术，也不要拿静帧贴图假装实时光。

相邻但不并入：Meng To「Four creators」策展（含 Emberwick 但赛道更宽）→ [`../creative-ai-demo-wheels/`](../creative-ai-demo-wheels/)。
