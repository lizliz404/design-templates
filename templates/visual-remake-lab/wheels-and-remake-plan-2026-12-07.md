---
name: wheels-and-remake-plan-2026-12-07
description: >-
  四帖复刻的开源轮子 OSINT（SELECT/REJECT）与全局最优首刀计划。Use when
  开始 visual-remake-lab 的 Quack 热带复刻、或要核对为何不先做 Civort/RPG。
---

# 轮子 OSINT 与复刻计划（2026-12-07）

**Verdict：** 首刀复刻选 **Quack 热带岛 vignette**。全局最优栈是 **Three.js 低分辨率 RT + 有序 dither/量化后处理**，主借 **[danieljan-design/noxe-pixel-engine](https://github.com/danieljan-design/noxe-pixel-engine)（MIT，GitHub API `license.spdx_id=MIT`，演示 [pixel.noxestudio.com](https://pixel.noxestudio.com/)）**；水与 dither 对照借 **[chasebuilds/dither-pond](https://github.com/chasebuilds/dither-pond)（MIT）**；极简岛探索骨架可参考 **[gavilanbe/short-hike-demo](https://github.com/gavilanbe/short-hike-demo)（MIT）**。不从零写像素化管线。本轮未写复刻代码。

**主要矛盾：** Quack 本体未开源。要的是「看起来同族」的浏览器 demo，不是逆向 waitlist。程序化几何 + MIT 渲染管线，比扒模型或改闭源桌面游戏更接近可发布 share。

## 后来的人该执行的首刀

1. 浅克隆 `noxe-pixel-engine`，跑通本地演示，读其低分辨率 → outline/glow → quantize/dither → nearest 放大链路。
2. 在 **本夹** 建 `remake/quack-tropical/`（尚未创建）：自建灯塔、码头、珊瑚板、切边瀑布；禁止导入 Quack 专有资产。
3. 验收对照 [`assets/quack-tropical/`](./assets/quack-tropical/)：斜俯、浅青绿水、洋红珊瑚团、世界边缘白沫、颗粒感。达到「可挂个人站」再拷到 `lizliz.xyz/public/share/`。
4. `prefers-reduced-motion` 时停水面与相机漂。

## SELECT / REJECT

| 轮子 | 许可 | 判决 | 理由 |
|---|---|---|---|
| [noxe-pixel-engine](https://github.com/danieljan-design/noxe-pixel-engine) | MIT | **SELECT 主引擎参考** | 浏览器 Three.js 像素箱庭；含灯塔/码头类 Cove 场景基因；无构建步骤；与 Daniil「3D+像素收尾」叙述同族 |
| [dither-pond](https://github.com/chasebuilds/dither-pond) | MIT | **SELECT 水/dither 零件** | Bayer/蓝噪声、时间滑杆、鸭子涟漪；体量小，适合抄后处理与水 |
| [short-hike-demo](https://github.com/gavilanbe/short-hike-demo) | MIT | **SELECT 轻量岛骨架** | 单 HTML、NearestFilter RT；平台跳跃可剥掉，只留岛+像素 RT |
| [niccolofanton/dithering-shader](https://github.com/niccolofanton/dithering-shader) | MIT | SELECT 备选后处理 | R3F+Bayer；若主栈走 React 再用；纯静态 vignette 不必上 CRA |
| [WoodNeck/three-pixelate-showcase](https://github.com/WoodNeck/three-pixelate-showcase) | MIT | 备选 | 像素化+描边思路老；维护弱于 noxe |
| [lferreira457/threejs-psx-shader](https://github.com/lferreira457/threejs-psx-shader) | MIT | REJECT 主路径 | PS1 仿古（顶点抖动/仿射）偏游戏 CRT，不像 Quack 的「清晰假像素农场」 |
| [educlopez/diorama](https://github.com/educlopez/diorama) / dioramas.dev | 见仓 | 备选 skill 路线 | Dither/Pixel skill 适合小 vignette；若 agent 流水线优先可试；首刀仍建议直接 Three 场景 |
| Quack / playquack.xyz 源码 | 未见公开 | REJECT | 无线索可合法依赖 |
| Civort PSD/AE | 未公开 | REJECT 当依赖 | 只能学流程；资产版权在作者 |
| Godot/Unity 全游戏模板「仿 Princess Bakery」 | 各异 | REJECT 首刀 | 错表面（难挂 share）、错范围 |
| 纯 CSS 多层视差仿 Civort | — | REJECT 首刀 | 无手绘层则假；有层则仍缺作者画 |
| pixelcore（已有 pack） | MIT | REJECT 本首刀 | 解的是「运行时算光的像素引擎」，不是 Quack 式 3D 假像素箱庭；需要时回 [`../pixel-animation-wheels/`](../pixel-animation-wheels/) |

## 为何 Quack 是全局最优首刀（相对显而易见的替代）

| 替代 | 问题 |
|---|---|
| 先仿 Civort | 缺层文件；画质 9 分要画家时间，不适合 agent 短周期出 share |
| 先仿 goosd | 要战斗系统才「像」；vignette 拍静帧不像入口视频精髓 |
| 先仿 boiledlemon | 作者确认在研游戏；全盘模仿是产品级 |
| 从零写 WebGL 像素岛 | 重复 noxe/dither-pond 已解决的 RT+dither |
| 用视频模型「长得像」 | 不可交互、难维护、与 Liz「拆好复刻好」相反 |

**诚实缺口：** 未在浏览器里实测 noxe 与 dither-pond 的帧时与移动端；未取得 Daniil 任何授权使用其商标名「Quack」——share 页应用中性标题（如 Tropical island pixel diorama），文案写 inspired by public footage，不冒充官方。Coral 造型与灯塔比例需对照帧迭代，第一刀达不到作者成品密度。

## 首刀切片定义（完成标准 = 可挂 lizliz.xyz/share）

必须同时满足：

1. 浏览器打开即见热带岸 + 浅湾珊瑚 + 至少一栋灯塔或码头。
2. 像素化/dither 后处理开启；开关可关以便对比。
3. 世界边缘有切边或瀑布暗示（不必物理正确）。
4. 缓相机或自动慢旋；尊重 reduced motion。
5. 无 Quack 商标素材；README 写清 MIT 轮子来源与「非官方」。
6. 源码路径：`templates/visual-remake-lab/remake/quack-tropical/`（约定）。

## 扩源清单（本轮已碰）

X 接口四帖+会话；Civort Process 与 No AI/CSP 帖；Steam app 5508250；playquack.xyz；Cara；Exa 检索 Three.js pixel/dither 岛；GitHub API 核 noxe MIT；GitHub user 搜索未闭合到 Quack 源码作者号。

