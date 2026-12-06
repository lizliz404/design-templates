# @xikhar / GitHub xikhar · 开源好东西清单

收录：2026-12-06。星标、推送时间等以当日 GitHub API 快照为准。许可以各仓 `LICENSE` / API `license.spdx_id` 为准。帖子簇见 [thread 文](./xikhar-pixelcore-peaceful-scenes-thread-2026-12-06.md)。

## 人是谁（已核）

| 项 | 值 | 源 |
|---|---|---|
| X | Shikhar（@xikhar），id `986205304269484033`，bio「creative engineer @fal」 | X `get_posts_by_ids` / user fields |
| 站 | 简介展开 `http://xikhar.com` | X entities；本轮对该 URL HTTP 探测 **500**，页内容**未核** |
| GitHub | [xikhar](https://github.com/xikhar)：bio「I make stuff @fal-ai」，`twitter_username: xikhar`，公开仓 27，followers ≈421 | GitHub users API |
| 关联 | fal / fal-ai（雇主侧）；MCP / Fable 工作流在 Metroidvania 帖中自述 | X 原文 |

## 总评（朴素）

**Verdict：** 若目标是「pixel 风 + 真动画 + 浏览器可跑 + agent 能装」，**先拿 [xikhar/pixelcore](https://github.com/xikhar/pixelcore)（MIT）**。同作者 [papercraft](https://github.com/xikhar/papercraft) 星更多，但是 **纸模/three.js 风**，解的是相邻但不同的审美题。[emberwick-demo](https://github.com/xikhar/emberwick-demo) 是 pixel 引擎玩法样机，**无 SPDX 许可字段**，当 demo 看，别当可再分发轮子。[spiderbench](https://github.com/xikhar/spiderbench) **不是 MIT**，是 Source-Available View-Only，**不能**当商用轮子搬进产品。

**主要矛盾：** skill 把「画风 + 引擎 + 录制闭环」打包得对 agent 友好，但作者与 CHANGELOG 都承认 early；lone-px / 灯池 / 检查覆盖等已知洞要人工或二次 look round 补。别指望一行命令出完播级短片还不改。

## 1. pixelcore（主轮子）

| 字段 | 快照 |
|---|---|
| 仓 | https://github.com/xikhar/pixelcore |
| 描述 | An Agent Skill for making pixel art games and animations |
| 许可 | **MIT**（`LICENSE` Copyright (c) 2026 Shikhar） |
| 星 / fork | ≈463 / 44（API 2026-12-06） |
| 创建 | 2026-12-04T00:52:37Z；push 快照约 2026-12-05 |
| 安装 | `npx skills add xikhar/pixelcore`（亦可 `-g`、`-a claude-code`） |
| 版本 | `SKILL.md` metadata：**0.2.0**（CHANGELOG）；0.1.0 为首发 |

### 它到底是什么（观察，对照 README）

不是精灵表库。README 主张：

- 每帧由 **depth planes + surface(shape/form/material) + light operators + motion operators** 组成；
- 捆绑 **零依赖 WebGL2 + Web Audio** 引擎（约 **146** 个 plain ES modules）；
- 光照计算后 **palette snap**，光不画进 albedo；
- 交付物类型：still / loop / film / game / character / UI；
- Node 脚本：`refkit`（从参考图/brief 出计划）、`round`（look round + handover）、`shot`、`record`（MP4/GIF）、`selftest` 等；
- 需求：浏览 WebGL2；脚本要 **Node ≥22** + Chrome/Chromium；ffmpeg 可选。

本轮在本地 shallow clone 中核对了 `README.md`、`LICENSE`、`CHANGELOG.md`、`skills/pixelcore/SKILL.md` 存在；引擎目录下 JS/MJS 模块数与 README「146」量级一致（以仓内文件为准）。

### 能不能解决「pixel + 动画」

| 维度 | 判断 | 依据 |
|---|---|---|
| pixel 外观 | **能** | 样片、gallery、第三方实测片 |
| 动画 | **能（活光 + motion operators）** | 作者「animations happen per frame… similar to rain world」；skill 含 loop/film/game |
| 开源可商用 | **MIT，能** | LICENSE |
| agent 友好 | **强** | `npx skills add`、SKILL.md、预算钟、look round |
| 开箱即精品 | **不保证** | 作者「Still work to do」；CHANGELOG Known limits；Sulat 多模型冒烟：无 skill 的强模型静帧有时更快 |
| 与精灵工作流互通 | **弱** | 明确反精灵表；要 Aseprite 管线请看 OSINT 文另一支 |

### Known limits（摘自 CHANGELOG 0.2.0，未改字意）

仓内写明的限制包括（完整列表见 CHANGELOG「Known limits」）：

- **Lone px：** look round 的 lone-px 项在 >1% 时保持 open；技能自带 gallery 里多帧实测 1.4–2.0%，可能「看起来像官方样张却过不了检查」。
- **Lamp pools / soft lights：** 部分灯池条带化问题无检查命名；`createLamp` 默认仍偏点光。
- **Shadows / figures / motion / seam：** 多条度量盲区；无 camera 时 mover 可能 `UNVERIFIED`。
- **测试面：** CHANGELOG 写明主要在一台 macOS + Node 26 + Chrome 158 上测；**Node 22（README 下限）未试**。
- **未试：** 把真实 0.1.0 项目的 `engine/` 整夹替换为 0.2.0。

### 第三方验证（有，但样本小）

- [@s21walker 15s 灯塔片](https://x.com/s21walker/status/2128876287607636374)：亲手安装，强调开灯前后光照一致性。
- [@gavinpurcell one-shot](https://x.com/gavinpurcell/status/2128697574857339029)：Claude agent 出片。
- [Sulat：Manila briefs × 五模型](https://news.sulat.com/2026/12/05/pixelcore-skill/)（2026-12-05）：结论大意——skill 优势在 **活光与动画/可玩**，单静帧不一定赢无 skill 强模型；软件 WebGL（SwiftShader）上跑过。属第三方评测，方法是冒烟不是正式基准。

### 怎么用（对人 / 对 agent）

1. `npx skills add xikhar/pixelcore`，再跑 `node skills/pixelcore/scripts/selftest.mjs`。
2. 准备参考图（作者在入口会话明确要求 image references）。
3. 提示里写清交付物种类、尺寸、时长、**预算分钟**（不写则 README 默认静帧 ~45min、loop/game ~90min）。
4. 要成片带 `record` + ffmpeg；要单文件 HTML 用 `build-single`。
5. 看 gallery 时分清 **Engine render / Made with the engine / Generated**——第三段是图像模型风格迁移，**不算引擎算光**（@nagi_aiwatch 与 README 一致）。

## 2. papercraft（相邻爆款，审美不同）

| 字段 | 快照 |
|---|---|
| 仓 | https://github.com/xikhar/papercraft |
| 描述 | Agent skill：手作弹起纸模风游戏/场景/页/动画 |
| 许可 | MIT |
| 星 | ≈3172 |
| 栈 | three.js 纸片/铰链/tilt-shift；`npx skills add xikhar/papercraft` |

**相关性：** 同一「风格打成 skill + 可录 MP4」产品形态，但是 **纸模 3D**，不是 pixel。若需求字面是 pixel，它是兄弟轮子不是替代品。@s21walker 另有 [Paper Odyssey 评述帖](https://x.com/s21walker/status/2129357974380675469)（2026-12-06）。

## 3. emberwick-demo（pixel 玩法样机）

| 字段 | 快照 |
|---|---|
| 仓 | https://github.com/xikhar/emberwick-demo |
| 描述 | Emberwick — playable WebGL2 procedural pixel metroidvania demo |
| 许可 API | **None**（无 SPDX）；本轮 clone 见 `index.html`，未见标准 MIT 文件 |
| 星 | ≈18 |

**判断：** 对应 11-30 演示帖的可玩切片。**观察：** 有代码可跑。**未核验：** 再分发/商用条款——缺清晰开源许可时，**不要**当依赖引进产品；当技术参考即可。

## 4. 其它 xikhar 仓（相关性分级）

| 仓 | 星 | 许可 | 与「pixel+动画」 | 备注 |
|---|---|---|---|---|
| [persona](https://github.com/xikhar/persona) | ≈981 | MIT | 低 | 实时语音；技术强但赛道不同 |
| [spiderbench](https://github.com/xikhar/spiderbench) | ≈562 | **Source-Available View-Only**（非 MIT） | 低–中（游戏 demo） | LICENSE 明文禁止商用与再分发（fork 平台例外）；含第三方 IP 声明；**不可当轮子搬** |
| [papertrails](https://github.com/xikhar/papertrails) | ≈339 | MIT | 低 | 无尽纸世界；papercraft 生态 |
| [cybercity](https://github.com/xikhar/cybercity) | ≈63 | None | 低 | Three.js/WebGPU 霓虹城；非 pixel |
| [beyond-fable](https://github.com/xikhar/beyond-fable) | ≈41 | MIT | 低 | |
| [verdant](https://github.com/xikhar/verdant) / [Walden](https://github.com/xikhar/Walden) / [sisyphus](https://github.com/xikhar/sisyphus) | ≤15 | 多为 None | 低 | painterly three.js 小品 |
| [splat-shader-demo](https://github.com/xikhar/splat-shader-demo) | ≈2 | None | 中（含 Pixel Art NPR 滤镜） | 3DGS + NPR，含 pixel art 着色器选项；demo 向 |
| [ascii-art](https://github.com/xikhar/ascii-art) | ≈1 | MIT | 旁支 | 点阵→循环；不是彩色 pixel 场景引擎 |
| [atlas](https://github.com/xikhar/atlas) | ≈11 | MIT | 旁支 | 「skills for asset creation」 |
| [imagex](https://github.com/xikhar/imagex) | ≈14 | MIT | 低 | 节点式 AI 图像编辑 |
| [skills](https://github.com/xikhar/skills) | 0 | None | 基建 | 「The open agent skills tool - npx skills」——安装通道本身 |

星标为 2026-12-06 API；「None」= API 无 license 对象，**不等于**公有领域。

## 5. 未核验 / 缺口

- xikhar.com 首页 500，个人站作品列表未读。
- emberwick / 若干小仓缺 SPDX：使用前需作者书面或补 LICENSE。
- 入口 40s 片与 `record.mjs` 输出未做哈希对照。
- 未在本机完整跑通 `selftest` + 一次 `round`（时间盒内优先文档与 OSINT；技能可装性以 README/第三方为准）。
- Fable 5.2、fal MCP 为作者工作流依赖，**不是** pixelcore 运行时依赖（README：零 npm 依赖）。

## 可执行选取

| 你要… | 选 |
|---|---|
| 浏览器里 lit pixel 循环/小游戏，给 agent 用 | **pixelcore** |
| 纸模弹起风落地页/短片 | papercraft |
| 研究 Metroidvania 像素玩法 | emberwick-demo（只读/本地评） |
| 商用再分发任意「蜘蛛侠」类 demo | **不要** spiderbench |
