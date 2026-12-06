# Pixel animation wheels（像素动画开源轮子）

观测包。独立仓未见时先放在 design-templates。需要的是：**pixel 式外观 + 能动的动画效果** 的开源轮子，尤其是可被 agent 直接装进项目的那种。

入口帖是 [@xikhar](https://x.com/xikhar) 的 peaceful pixelcore 演示（2026-12-06）。同作者更早的技能发布帖、Metroidvania 演示、以及同赛道其它库，分文档写，不要揉成一篇。

## 文档

| 文档 | 写什么 |
|---|---|
| [帖子本身与信息簇](./xikhar-pixelcore-peaceful-scenes-thread-2026-12-06.md) | 入口帖、作者跟帖、引用与实质回复、同簇技能发布帖；配帧视觉分析；收搜普查 |
| [这个人与开源好东西](./xikhar-oss-inventory-2026-12-06.md) | @xikhar / GitHub `xikhar` 的相关 OSS：pixelcore 深挖、papercraft、emberwick、相邻仓；许可与是否真解「像素+动画」 |
| [同赛道结构化 OSINT](./same-track-osint-2026-12-06.md) | 同需求同赛道轮子对比（含 daily.dev / Daily 向聚合里见到的相关项）；能用什么、差距在哪 |

配图（入口 40s 片抽帧，不入库 mp4）：[`assets/xikhar-pixelcore-peaceful-2026-12-06/`](./assets/xikhar-pixelcore-peaceful-2026-12-06/)。

## 一句话结论（先读这个）

**主要矛盾**：缺的不是「能画像素图」，而是「光和动画还活着、可复现、可改场景」的浏览器轮子。pixelcore 正好打在这一点上（MIT、零依赖 WebGL2、agent skill），但是**早期版本**，look round / lone-px 等已知限制要自己扛。同赛道里 pixelfx 更像「特效零件箱」，LittleJS/Pixi/Phaser 更像通用引擎，Aseprite 路线是精灵表编辑——解的问题不同，不要混着挑。
