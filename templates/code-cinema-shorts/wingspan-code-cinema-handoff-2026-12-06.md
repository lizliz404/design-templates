---
name: wingspan-code-cinema-handoff-2026-12-06
description: >-
  Wingspan 纯代码电影短片原委与接手：Blender/画笔引擎管线、提示词合同、
  Sonnet Next 未核实边界、同赛道对比。Use when 评估 agent 写出的 Blender
  短片仓、复用 painted-light 工作流，或把「纯代码成片」与视频模型成片分开。
---

# Wingspan / 纯代码电影短片：原委与接手（2026-12-06）

**Verdict：** [awesomeguy2323/wingspan](https://github.com/awesomeguy2323/wingspan)（MIT）是一条可审计的 **22s 电影短片生产线**：NumPy/Numba 鬃毛笔刷绘纹理 → 代码建模与绑定 → Blender EEVEE「painted light」着色 → 时间线函数驱动全片 → 合成与合成音 → FFmpeg。入口 X 帖由 [@chetaslua](https://x.com/chetaslua) 发出并贴「Sonnet Next」标签；**提示词与源码归属帖内写明的 tuskedfriend / 该 GitHub 仓**，不是 chetaslua 本人实现。

**主要矛盾：** 帖在辩论「像不像 slop」和「Sonnet Next 有多强」。对手接工作有用的是 **可重建的管线与提示词合同**。模型名在 Anthropic 公开列表中**未核到**；渲染占墙钟大部分时间，不能把 3.15 小时当成「模型推理 3 小时」。

## 后来的人 / agent 该做什么

1. **读合同，不要先追模型名：** clone wingspan；读 `README.md`、`docs/STYLE_GUIDE.md`、`docs/REFERENCES.md`、`src/anim/timeline.py`。
2. **要可重复出片：** 机器需 Blender 5.1、FFmpeg、FluidSynth；`pip install -r requirements.txt`；按 README 先下载 soundfont，再 `paint.*` → `sound.*` → `scripts/final.sh` → `scripts/encode.sh`。成片在 [Releases](https://github.com/awesomeguy2323/wingspan/releases/latest)，大纹理/渲染缓存不进 git。
3. **要可复用工作流（推荐产品路径）：** 装 [manfye/blender-film-making](https://github.com/manfye/blender-film-making)（MIT，文档写明基于 @chetaslua 提示词传统）。比从零抄 Wingspan 更像 skill。
4. **同作者参照：** [awesomeguy2323/keep-warm](https://github.com/awesomeguy2323/keep-warm)（企鹅/星，Cycles；API 星约 233）。开新片前先对比两仓的 `src/` 分工。Keep Warm 的 SPDX：本轮 API 返回 `license: null`，以仓内 LICENSE 文件为准再定商用。
5. **不要：** 把入口帖当 Anthropic 产品说明；假设「pure code」等于「无 Blender」——Wingspan **明确依赖 Blender**；把渲染小时数算进模型能力分。
6. **本轮未做：** 完整重渲；未耳听混音（上游 README 也写未实时审片、声音主要靠计量）。

## 原委

| 何时 | 什么 | 源 |
|---|---|---|
| 2026-12-06 15:52 Asia/Shanghai | chetaslua 发 22s 片：「Sonnet Next made this in pure code」；自称 one shot 3.15h（2h 渲染 + 1.5h 工作） | [2129484154987553032](https://x.com/chetaslua/status/2129484154987553032) |
| 同秒级跟帖 | 贴出完整 Wingspan 提示词，署名 **prompt and source code by tuskedfriend** | [2129484160343622065](https://x.com/chetaslua/status/2129484160343622065) |
| 紧随 | `source code : github.com/awesomeguy2323/wingspan` | [2129484165603295639](https://x.com/chetaslua/status/2129484165603295639) |
| 仓 | `created_at` 2026-12-06T07:15:54Z；MIT；528 帧 @24fps，2048×858（2.39:1） | GitHub API + README |
| 更早脉络 | chetaslua 长期发「纯代码成片」测试帖；社区有「Sonnet Next」路由传闻；第三方报道称 Anthropic 未宣布该名、Models API 无对应 ID | Sulat 2026-11-30 等（见下「未核实」） |
| 工具化 | manfye 把同类 brief 收成 Claude Code skills，示例片与 render log 公开 | blender-film-making README |

**角色拆分（观察）：** chetaslua = 高曝光测试/转发与提示词策展；tuskedfriend / awesomeguy2323 = 实现与开源仓。回复区有人问 Blender：跟帖指向 thread；仓 README 已写明 Blender 路径。

## 管线（读仓，非转述）

| 阶段 | 目录 | 做什么 |
|---|---|---|
| Paint | `src/paint/` | 鬃毛笔刷引擎铺所有纹理、背景、眼图 |
| Model | `src/geo/` | 蛾、蝠、林、树桩；绑定与翅变形 |
| Scene | `src/blend/` | Blender 组装；EEVEE 自定义 painted-light（月光 + 双眼光通道，画板染色） |
| Animate | `src/anim/timeline.py` | **整部电影是时间的函数**；镜头表 10 段（alone→…→eyes→fold→small） |
| Shutter | `src/anim/shutter.py` | 按翅在屏上位移选快门与时间细分（修 ghosting） |
| Comp | `src/comp/` | 画天空、雾、神光、手绘特效、bloom、调色、dither，16-bit |
| Sound | `src/sound/` | MIDI→采样乐器；SFX 合成；母带约 −16 LUFS |
| Deliver | `scripts/` | final / encode / `qc.py` 接触印与时序指标 |

上游自检修了五类问题（翅拍 ghost、眼斑拖影、逃蝠布状、猎人出画、叫声切画）并重渲部分帧。声明测量：22.000s、528 帧、−16.15 LUFS、真峰 −1.77 dBTP。渲染墙钟约 79 分钟（24 GB Mac），与帖「约 2 小时渲染」同量级。

提示词合同要点（帖内全文，摘要）：禁止下载成品模型/贴图/动画/音效；允许工具与采样乐器；强制先研究 Ghost Stride / Arcane / Spider-Verse / Mielgo 等；故事节拍固定（蛾独处→蝠猎→展翅巨眼→蝠逃→折翅复原）；风格名 **painted light**。

## 视觉研究

抽帧与上游静帧：[`assets/wingspan-2026-12-06/`](./assets/wingspan-2026-12-06/)。

| 资产 | 看见什么 | 对方法的含义 |
|---|---|---|
| f01 | 仰视夜林、月晕、冷色几乎单色 | STYLE_GUIDE「第一幕禁止暖色」写进画面 |
| f03 | 蝠扑镜、速度线、冷月光 | 猎段对比升、色相仍冷；2D 速度线贴在 3D 上 |
| f05 | 双巨眼暖爆发、水中倒影、前景小蛾 | 「光是主角」；冷底被暖高光撕裂，是整片记忆点 |
| colour_script.jpg | 分幕色键 | 可执行的美术合同，不是事后滤镜 |
| final_check.jpg | 修前修后对照 | 把 QC 当成管线一步，不是发帖装饰 |

**Craft：** 这不是实时 WebGL hero。它是离线电影短片。和 pixelcore / kinetic-bloom 比，墙钟、依赖（Blender）与失败模式都不同。

## 「Sonnet Next」与其它未核实项

| 主张 | 状态 | 依据 |
|---|---|---|
| 成片由名为 Sonnet Next 的模型写出 | **未核实** | 帖自称；Sulat（2026-11-30）查 Anthropic 公开列表止于 Sonnet 5.5，猜测 ID 404；无官方模型卡 |
| one shot、1.5h 工作 + 2h 渲染 | **作者/README 自述** | 可对照仓内渲染表；非第三方计时 |
| 视觉与音频皆纯代码 | **仓内可审计** | 无下载成品资产；soundfont 单独下载且许可分离 |
| 使用 Blender | **已核实** | README / `src/blend/`；不是「零 DCC」 |
| chetaslua 为唯一作者 | **不成立** | 帖写 tuskedfriend；仓在 awesomeguy2323 下 |

## 同赛道

| 候选 | 许可 | 星* | 判定 | 取用 |
|---|---|---|---|---|
| **wingspan** | MIT | ≈6 | ✅ 本帖对应成品 + 完整提示词 | 学 painted-light 与时间线函数 |
| keep-warm | 仓内查 LICENSE；API 曾 null | ≈233 | ✅ 同作者另一短片（Cycles/毛发） | 对比工具包成熟度 |
| [manfye/blender-film-making](https://github.com/manfye/blender-film-making) | MIT（片 CC BY 4.0） | ≈23 | **SELECT 若要 skill 化** | `/start-blender-film` 入口 |
| [Leonxlnx/escapement](https://github.com/Leonxlnx/escapement) | MIT | ≈245 | ✅ Opus 5.5 驱动 Blender 36s 片 | 多 act 并行 + GPU 锁经验 |
| paper-plane 等 | MIT 不等 | 低 | 参照 | 风格变体 |
| 视频模型成片 | 各家 ToS | — | 另一赛道 | 要无缝几何/可重建帧级控制时不要混用 |

\*2026-12-06 GitHub API 快照。

与 [`../kinetic-bloom-reels/`](../kinetic-bloom-reels/) 的边界：那边是 **无叙事 SDF 循环 + 壁纸**；这里是 **有节拍的电影短片**。与 [`../pixel-animation-wheels/`](../pixel-animation-wheels/) 的边界：像素实时引擎 ≠ Blender 离线片。

## 附录 · 入口原文（经 X 接口，未改字）

### @chetaslua · 2026-12-06 15:52:41 Asia/Shanghai（2026-12-06T07:52:41.000Z）

- https://x.com/chetaslua/status/2129484154987553032
- 指标快照（2026-12-06）：impression ≈22k · like ≈622 · reply 59 · repost 27 · quote 3 · bookmark ≈217

> Sonnet Next made this in pure code
>
> visuals , audio all is pure code , now tell me this look like slop ??
>
> one shot took 3.15 hours ( 2 hours rendering +1.5 hour works)

### 源码跟帖 · 同会话

- https://x.com/chetaslua/status/2129484165603295639 → `https://github.com/awesomeguy2323/wingspan`
- 提示词全文见 https://x.com/chetaslua/status/2129484160343622065（`note_tweet`，过长不整页粘贴进路由；接手直接打开该帖或仓 README）

### 收搜普查

| 范围 | 结果 |
|---|---|
| `conversation_id:2129484154987553032` | 多页回复；计入：要源码、问 Blender、讨论 slop 定义、模型价格猜测；作者回复「code is there」「check thread」「Sonnet Next 需账号被路由」 |
| quotes | 3 条，低信息为主 |
| 丢弃 | 纯惊叹、无方法表情 |
| 句柄 | author 展开已核 |

