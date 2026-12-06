---
name: emberwick-origin-handoff-2026-12-06
description: >-
  Emberwick 原委与接手指引：从 Metroidvania 演示帖到 pixelcore 的完整链路、
  单文件 demo 引擎拆解、可玩边界与后续 agent 该装什么。Use when 接手
  xikhar 像素引擎线、判断 emberwick-demo 能否当轮子、或要从「一天做完」
  宣传回到可验证事实。
---

# Emberwick 原委与接手指引（2026-12-06）

**Verdict：** Emberwick 是可玩的 WebGL2 像素 Metroidvania **演示构建**，不是可再分发的源码轮子。真正可装的是后来抽出的 [xikhar/pixelcore](https://github.com/xikhar/pixelcore)（MIT）。入口帖 [2127470670443581742](https://x.com/xikhar/status/2127470670443581742) 只是把 demo URL 与键位表挂出来；原委要从主帖、作者自述、gist 提示词和单文件 `index.html` 一起读。

**主要矛盾：** 「一天做完、无引擎无精灵」是营销压缩。可验证的是：浏览器里确有一套自写 deferred 像素渲染与两区可玩关卡；作者后来说实际约 **16 小时**；源码仓未公开，只推了打包 demo；几天后把方法打成 pixelcore skill。

## 后来的人 / agent 该做什么

1. **要装轮子**：`npx skills add xikhar/pixelcore`。读 `skills/pixelcore/SKILL.md`、`CHANGELOG.md`、`assets/engine/`。不要指望从 emberwick-demo 拆出可维护源树。
2. **要玩样机**：打开 [xikhar.github.io/emberwick-demo](https://xikhar.github.io/emberwick-demo/)。键位见下方与 [`assets/emberwick-demo-2026-11-30/controls.jpg`](./assets/emberwick-demo-2026-11-30/controls.jpg)。作者提醒 boss 需 **pogo**（空中 Down+Attack）。
3. **要复现方法（不是复用引擎源码）**：读 gist [metroidvania-prompt](https://gist.github.com/xikhar/4ebdb9a8e5d01f2ada942dedaefcf525)。流程是：锁参考图 → fal MCP 生图/视频当概念 → builder/critic 多轮 → 状态 markdown 扛压缩。需要 fal 账户与 coding agent。
4. **不要做**：把 emberwick-demo 的 SPDX 空仓当 MIT 依赖；把「一天」当 SLA；把宣传片 mp4 当引擎能力证明而不看可玩 demo。
5. **本包其它文**：像素资产选型先看 [`open-source-pixel-asset-packs-2026-12-06.md`](./open-source-pixel-asset-packs-2026-12-06.md)；pixelcore 深挖见 [`xikhar-oss-inventory-2026-12-06.md`](./xikhar-oss-inventory-2026-12-06.md)；同赛道对比见 [`same-track-osint-2026-12-06.md`](./same-track-osint-2026-12-06.md)。旧摘抄帖簇可留作证据，**接手以本文为准**。

## 原委（从头到尾）

| 时间（Asia/Shanghai） | 事件 | 源 |
|---|---|---|
| 2026-11-30 00:43 | 主帖：Fable 5.2 + fal MCP，「一天」做出浏览器像素 Metroidvania；宣称 no engine / no libraries / no sprites；WebGL2 实时像素 | [2127443467651747840](https://x.com/xikhar/status/2127443467651747840) |
| 同日 01:54 | 作者回「it was actually 16 hours」 | [2127464007342923905](https://x.com/xikhar/status/2127464007342923905) |
| 同日 02:31 | **入口帖**：demo `https://xikhar.github.io/emberwick-demo` + 键位图 | [2127470670443581742](https://x.com/xikhar/status/2127470670443581742) |
| 同日 02:36 | 作者：动画逐帧在引擎里算，无预画精灵（类比 Rain World）；「I will make a skill soon」 | [2127471908593766737](https://x.com/xikhar/status/2127471908593766737) |
| 同日 02:49 | 推 fal MCP；说明参考图/视频在 fal 上生成 | 会话内作者跟帖（见附录普查） |
| 同日 ≈02:20 | GitHub 建 [xikhar/emberwick-demo](https://github.com/xikhar/emberwick-demo)：单文件 `index.html` ≈11.4 MB，**无 SPDX license 字段** | GitHub API 2026-12-06；本地 clone |
| 同日 10:03 | 作者对要源码者：只推了 demo build；「planning to open source the underlying core engine … as a skill in the coming days」 | [2127584414133792975](https://x.com/xikhar/status/2127584414133792975) |
| 2026-12-01 | 「How It's Made」分解视频 + 公开 gist 全量提示词 | [2127886539103609325](https://x.com/xikhar/status/2127886539103609325) 链；gist 上文 |
| 2026-12-04 | [xikhar/pixelcore](https://github.com/xikhar/pixelcore) 开源，MIT；`npx skills add xikhar/pixelcore` | 仓创建 2026-12-04；README |
| 2026-12-06 | peaceful pixelcore 场景样片（另一入口，已有帖簇文） | 本包既有文档 |

**观察到的（非推断）：** 作者在 fal 工作；概念美术与部分动画用 fal 上的图/视频模型；音频也用过 fal 生成模型；渲染侧是自写 WebGL2，不是 Unity/Godot。**推断（已标）：** demo 内联模块树与后来 pixelcore `assets/engine/` 同源演化；未做逐文件 diff，以作者「抽出核心引擎做 skill」自述为准。

## 技术：demo 里实际有什么

本地浅克隆 `emberwick-demo`：唯一交付物是 `index.html`。`<script type="importmap">` 内嵌 **168** 个 `data:text/javascript;base64,…` 模块（路径前缀 `@pc/src/…`）。本轮解码抽查：

| 层 | 路径模式 | 作用（从 import 与函数名读出） |
|---|---|---|
| 引导 | `@pc/src/main.js` | 建 renderer / input / audio / game；URL flag |
| 渲染 | `engine/gfx/renderer.js` ≈1.5k 行 | deferred：gbuffer → extract lights → composite → sun/GI/shafts/bloom → LUT → present；`DEBUG_VIEW_NAMES` 含 albedo/depth/normal/emissive/light/bloom 等 |
| 物理 | `engine/phys/{tilemap,verlet,particles,mover}` | 瓦片碰撞与粒子 |
| 音频 | `engine/audio/{audio,synth,looper,stream}` | 内置 synth / looper |
| 内容 | `game/rooms/mosswake/*`、`game/rooms/rootway/*` | 作者自述 demo 两区可玩；房间文件与之对应 |
| 材质 | `game/materials/{moss,metal,masonry,pipe,…}` | 程序化材质，不是贴图精灵表 |
| 角色 | `game/player/rig/{sculpt,pose,cloak,…}` | 运行时塑形/姿态，吻合「无预画精灵」 |

作者自述纠偏（原文）：「It's not procedurally generated, only procedurally rendered.」世界布局是设计的房间，不是噪声随机大地图；像素与光是运行时算的。

**许可：** GitHub API `license: null`。仓内未见独立 `LICENSE` 文件。**不可**当可再分发依赖。可玩、可学习、可对照 pixelcore。

**成本自述（作者）：** 参考与设计相关花费约 $30，其中约 $24 在 image-to-video 动画概念；作者注明自己在 fal 工作，外部复现成本另计。

## 视觉研究（宣传片抽帧，不入库 mp4）

片源：主帖 46s 游戏录屏。抽帧目录：[`assets/emberwick-demo-2026-11-30/`](./assets/emberwick-demo-2026-11-30/)。

| 帧 | 看见什么 | 对方法的含义 |
|---|---|---|
| f01 | 「THE WAKE / MOSSWAKE YARDS」开场；多层平台、吊藤、鹤臂与红灯机械、蒸汽；远景黄灰雾；左上红/蓝双条 HUD | 有完整 HUD 与场景标题，不是单屏 shader toy；雾与景深用色阶分层，符合 deferred + fog/haze 通路 |
| f03 | 高机位竖井；角色空中；黄灯点；水面反光 | 纵深与梯子连接是 Metroidvania 空间语法；灯是可交互叙事道具（键位表 Interact = light lamps） |
| controls.jpg | 完整键鼠/手柄表：pogo、Kindle 回血、Ember Dash、未来技能占位 | 玩法合同写死在 UI 图里；「未来技能」说明 demo ≠ 完整游戏 |

**Craft 判断：** 画面卖点是湿冷色、接触阴影与灯池，不是角色立绘精度。这与 pixelcore README「光由引擎算、不画进 albedo」一致。若产品要「像素角色好看」，仍应先走本包 CC0/MIT 精灵目录，而不是只抄 Emberwick 录屏观感。

## 与 pixelcore 的交接面

| | Emberwick demo | pixelcore skill |
|---|---|---|
| 交付 | 可玩 HTML 演示 | 方法 + 引擎模块 + Node 录制/验收脚本 |
| 许可 | 未声明 SPDX | MIT |
| 装法 | 打开 URL / clone 单文件 | `npx skills add xikhar/pixelcore` |
| 范围 | 一个主题的两区关卡 | still / loop / film / game / character / ui |
| 已知洞 | 作者称 boss 区与第二区欠打磨；源码未开 | CHANGELOG 列 early 限制（见 OSS 清单） |

**选型：** 研究「一天样机怎么吹出来的」→ 本文 + gist + 可玩 demo。要产出新像素场景/循环 → pixelcore。要角色/家具贴图 → 开源精灵目录，不要硬用程序化人物顶替。

## 开放问题

- Emberwick 游戏源码是否还会整仓开源：作者只承诺引擎/skill，**未在本轮核到**完整游戏源。
- demo 与 pixelcore 引擎的模块对应表：未做自动化 diff。
- 「Fable 5.2」与后来社区所称 Sonnet/Fable 路由的关系：属模型产品线问题，本文不展开；以作者帖字面为准。

## 附录 A · 入口与关键原文（经 X 接口，未改字）

### 主帖 · @xikhar · 2026-11-30 00:43:43 Asia/Shanghai（2026-11-30T16:43:43.000Z）

- https://x.com/xikhar/status/2127443467651747840
- 指标快照（2026-12-06）：impression ≈852k · like ≈6070 · reply 354 · repost 389 · quote 141 · bookmark ≈5418

> I made a pixel metroidvania using Fable 5.2 and fal MCP in a day.
>
> Runs in the browser. No game engine. No libraries. No sprites.
>
> Everything is procedural and rendered natively as pixels in real time using WebGL2.
>
> This is the best time to be an indie dev.

### 入口帖 · @xikhar · 2026-12-01 02:31:48 Asia/Shanghai（2026-11-30T18:31:48.000Z）

- https://x.com/xikhar/status/2127470670443581742
- 指标快照（2026-12-06）：impression ≈53k · like ≈176 · reply 10 · repost 8 · quote 3 · bookmark ≈284

> here's a link to a demo:
>
> https://xikhar.github.io/emberwick-demo
>
> Here are the current controls: （附图）

（原文含 t.co 短链；展开 URL 已核为 github.io demo 与 pic。）

### 16 小时纠偏 · @xikhar · 2026-12-01 02:05:20 Asia/Shanghai（2026-11-30T18:05:20.000Z）

- https://x.com/xikhar/status/2127464007342923905

> @afa7789 you are right. it was actually 16 hours.

## 附录 B · 收搜普查（2026-12-06）

| 范围 | 做法 | 计入正文 | 丢弃/只计普查 |
|---|---|---|---|
| 会话 `conversation_id:2127443467651747840` | `search_posts_all` 分页；另 `from:xikhar` 两页 | 作者方法自述、demo/许可、16h、fal 成本、区域数量、skill 预告 | 空赞、骂战、纯表情、无方法复述 |
| 入口帖引用 | `get_posts_quoted_posts` | 归藏中文试玩链、作者自引用 demo | 低信息 quote |
| 仓与 gist | clone + Exa/GitHub API | 模块表、许可、提示词结构 | — |
| 未跑 | 浏览器内长时间通关；与 pixelcore 自动 diff | — | 标未核 |

句柄均经 `expansions=author_id` 展开；无 `@unknown`、无把 user id 当 status id。
