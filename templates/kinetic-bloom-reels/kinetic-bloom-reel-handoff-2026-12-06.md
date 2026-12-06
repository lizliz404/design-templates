---
name: kinetic-bloom-reel-handoff-2026-12-06
description: >-
  Teknosis 式 3D 渐变花循环的程序化复刻：原委、SDF 引擎机制、安装与验收、
  同赛道对比。Use when 要本地生成无缝 IG/Reel 竖屏循环与手机壁纸、评估
  kinetic-bloom-reel-skill，或区分 C4D 原作与开源复刻。
---

# Kinetic bloom reel：原委与接手（2026-12-06）

**Verdict：** [10291124jcjc-dotcom/kinetic-bloom-reel-skill](https://github.com/10291124jcjc-dotcom/kinetic-bloom-reel-skill) 是可用的 **MIT** Agent Skill：用纯 NumPy SDF 光线行进在本地生成 1080×1920 无缝竖屏循环、柏林氛围合成音轨和配套壁纸。它复刻的是 Instagram 账号 Teknosis（`@teknosis_sis`）用 Cinema 4D 做出的爆款视觉语法，**不是** Teknosis 官方开源，也不是视频大模型成片。

**主要矛盾：** 缺的不是「再找一个能发花视频的模型」，而是「首尾像素差为 0、可换几何/色板批量出片、零 C4D / 零视频 API」的本地管线。本 Skill 对准这条；画质与 C4D/Redshift 原作仍有软硬差，见视觉节。

## 后来的人 / agent 该做什么

```bash
git clone https://github.com/10291124jcjc-dotcom/kinetic-bloom-reel-skill
cd kinetic-bloom-reel-skill
# 需 Python 3.10+、ffmpeg/ffprobe 在 PATH
pip install -r requirements.txt
python .agents/skills/kinetic-bloom-reel/scripts/render_bloom.py \
  --config examples/bloom_flower/config.json \
  --output out/bloom_flower.mp4 \
  --contact-sheet out/bloom_sheet.jpg \
  --wallpaper out/bloom_wallpaper.png \
  --wallpaper-size 1290x2796
python .agents/skills/kinetic-bloom-reel/scripts/qa_verify.py out/bloom_flower.mp4
```

1. 先读 `.agents/skills/kinetic-bloom-reel/SKILL.md` 与 `references/geometry_and_palettes.md`。
2. 三种几何：`bloom_flower` / `neon_stack` / `velvet_ribbon`；改 `examples/*/config.json` 的 `palette`、`petals`、`audio_mood`。
3. 验收：`qa_verify.py` 查分辨率、h264/aac、响度窗；再用 contact sheet 看接缝与锯齿。
4. **不要**：把 Teknosis 原片当可再分发素材；不要假设本 Skill 能一键复现任意 C4D 作品；本轮**未在本机跑通渲染**（只读源码与 docs 样片），你接手后应用上面命令实测一次。
5. Agent 安装：把仓放进工作区 `.agents/skills/kinetic-bloom-reel`，或按 README Option A 提示词让 coding agent clone。

## 原委

1. **商业原作：** 柏林工作室号 Teknosis（站 [teknosis.studio](https://teknosis.studio)，邮 hello@teknosis.studio）在 IG 发抽象 3D 循环；入口帖称单朵翻滚变色花约 **205 万播放 / 14.1 万赞**，账号约 30 帖 / 3.3 万粉。画面只有花与轻晃花茎；**观察：** 典型无字无旁白、靠无缝循环与配乐拉停留。多家设计站把类似片标为 Cinema 4D 运动设计（Coolest Design / Memorables 等二次收录，非工作室一手声明）。
2. **变现面（帖内主张）：** 主页挂邮箱与官网；用视觉接动态/声音设计；官网邮件订阅；IG 精选预告壁纸。**未独立审计**接单流水。
3. **复刻动机（Skill README）：** 视频模型做严格无缝几何易闪烁/接缝穿帮；本地 SDF 可保证 `frame0` 与 `frameN` 最大像素差为 0，并导出锐利 4K 壁纸。
4. **开源动作：** 2026-12-05 建仓（GitHub `created_at`）；2026-12-06 00:00 Asia/Shanghai [@DDJCXX](https://x.com/DDJCXX)（硅基废话）发中文解说帖并链到该仓。DDJCXX 同组织号下还有 `satisfying-physics`、`pick-a-planet`、`ai-anime-series` 等「方法论 → Skill」仓；本包只深挖 bloom 这一条。

**营销 vs 已核：** 「Cinema 4D 级」是自我描述；已核是 MIT 许可、三套预设、CPU raymarch 脚本与 docs 内 demo mp4/gif/wallpaper。播放量数字来自 DDJCXX 帖，**未**用 IG API 复核。

## 机制（读源码，非转述帖）

本地 clone 行数快照：`bloom_engine.py` 621 · `ambient_audio.py` 279 · `render_bloom.py` 237 · `qa_verify.py` 118。

| 部件 | 文件 | 做什么 |
|---|---|---|
| SDF 引擎 | `bloom_engine.py` | 粗到细深度（1/8 粗通 → active ray → 约 56 步）；轮廓 4× SSAA；解析 AO；软包络棚拍光；丝绒 Fresnel；循环调色板余弦插值 |
| 音频 | `ambient_audio.py` | 与 7s 视觉周期对齐的 4 和弦 detune pad；`berlin_dream` / `obsidian_pulse` / `glass_gallery`；目标约 −16 dBFS RMS |
| 批渲 | `render_bloom.py` | 只渲一圈唯一帧（如 7s@30fps → 210 帧），多核，再 tile 成 N 次；可选 GIF / contact sheet / wallpaper |
| QA | `qa_verify.py` | 1080×1920、h264/yuv420p、aac 44.1k 立体声、响度与峰值窗 |

配置合同（`examples/bloom_flower/config.json` 形态）：`mode`、`palette`、`petals`、`bloom_cycles`、`color_cycles`、`loop_seconds`、`loop_repeats`、`audio_mood`。默认叙事是 **7s 无缝 × 4 = 28s** 成片，与入口帖「7 秒循环重复、叠约 42 秒渐进电子乐」同构；帖写 42s 乐、Skill 默认 28s 片，**以你导出的 audio 长度为准**。

依赖：`requirements.txt`（NumPy / SciPy / Pillow 等）+ 系统 `ffmpeg`。无 GPU 硬要求；代价是 CPU 分钟级出片（README 称约一分钟量级，**本轮未测**）。

## 视觉研究

宣传片是 **三栏对照竖屏解说**，不是单纯花循环。抽帧：[`assets/ddjcxx-teknosis-2026-12-06/`](./assets/ddjcxx-teknosis-2026-12-06/)。

| 帧 | 看见什么 | 分析 |
|---|---|---|
| f01–f03 | 左「原视频 / 205万播放 · Cinema 4D」；中 Teknosis IG 主页截图；右「纯代码复刻 / 本地生成 · 开源 Skill」 | 作者在卖 **方法差**：同一构图语法下，右栏更饱和、脊更硬、数字感更强；左栏更软、更像棚拍着色 |
| f04–f05 | 同结构换姿态/色相 | 证明循环在变色与翻涌，不是静帧幻灯 |

**对接手的含义：** 若验收标准是「骗过眼晴等同 C4D 片」，本 Skill 可能不够；若标准是「无缝 + 可批量换预设 + 可商用许可」，它对准。壁纸导出与 Reel 同 SDF 场景，这是视频模型管线通常做不到的附带收益。

## 同赛道（从本起点往外）

| 候选 | 许可 | 星* | 判定 | 取用 |
|---|---|---|---|---|
| **kinetic-bloom-reel-skill** | MIT | ≈2（新仓） | **SELECT** 竖屏花/丝带无缝 + 音 + 壁纸 | 本包主轮子 |
| [Leonxlnx/lumenshaders](https://github.com/Leonxlnx/lumenshaders) LUMEN | MIT | ≈372 | ✅ 浏览器 WebGL2 实时调参、完美环、导出 | 要交互预览/分享码时优先 |
| [nabeel-oz/glsl-to-mp4](https://github.com/nabeel-oz/glsl-to-mp4) | 框架 MIT；**generators CC BY-NC-SA 4.0** | ≈2 | 批渲 Shadertoy 风；**商用看着色器段** | 非花主题的无缝 shader 夹 |
| [gokayfem/shader-skills](https://github.com/gokayfem/shader-skills) | MIT | ≈758 | Agent 写 GLSL/raymarch 的技能包 | 要自写着色器时，不是成品花预设 |
| EZ2DEMOSCENE | GPL-3.0 | — | 无代码做 demoscene 环；许可传染 | 只当产品形态参照 |
| sdfshow | PolyForm Noncommercial | 0 | Markdown→SDF 秀 | 非商用沙盒 |
| Teknosis 原作 | 工作室版权 | — | **只记链接** | 审美参考，不进依赖 |

\*星仅快照，不作唯一标准。核验：GitHub API / Exa，2026-12-06。

**怎么挑：** 出片合同像 Teknosis 竖屏花 → kinetic-bloom。要在网页里拧参数 → LUMEN。要任意 shader 种子批渲 → glsl-to-mp4（注意 NC）。要电影级叙事短片 → 另一包 [`../code-cinema-shorts/`](../code-cinema-shorts/)，赛道不同。

## 边界

- 灵感来源标注 `@teknosis_sis`；输出是数学复刻风格，不是官方 SDK。
- 未验证 IG 播放量与接单转化。
- 本轮未执行 `render_bloom.py`；docs 内 `demo_bloom_flower.mp4` 存在于上游仓，**未**拷进本 pack（避免大媒体）。

## 附录 · 入口原文（经 X 接口，未改字）

### @DDJCXX · 2026-12-06 08:00:02 Asia/Shanghai（2026-12-06T00:00:02.000Z）

- https://x.com/DDJCXX/status/2129365212037828656
- 指标快照（2026-12-06）：impression ≈2349 · like 21 · reply 2 · repost 5 · bookmark 24
- `note_tweet` 全文：

> 一朵不断由内向外翻滚变色的 3D 花，在 IG 播了 205 万次，拿了 14.1 万赞。
>
> 柏林工作室号 Teknosis 发了 30 条，攒了 3.3 万粉。画面里只有一朵花和一根轻轻摇晃的花茎，其实是 7 秒的无缝循环动画重复放了 6 遍，再配一条 42 秒渐进式的空灵电子乐，让人顺着音乐不自觉多看几圈。全程无字无旁白，换个几何形状和配色，三层叠花、扭转彩带又能出一期。
>
> 主页挂了工作室邮箱和官网，主要靠这批视觉作品接品牌的动态设计和声音设计商单。官网现在先用邮件订阅攒名单，IG 精选里也已经预告了同款手机壁纸。
>
> 我把这套做法做成了Skill，完全免费开源：选好几何形态和色板，剩下的立体翻涌动画、氛围电子配乐和配套手机壁纸全用代码本地生成，不烧视频模型钱，也不用装大型三维软件。
>
> 开源 Skill：https://github.com/10291124jcjc-dotcom/kinetic-bloom-reel-skill

### 收搜普查

| 范围 | 结果 |
|---|---|
| `conversation_id:2129365212037828656` | 入口 + 2 条实质/礼节回复（接缝评论、感谢）；已读完短会话 |
| quote | 0 |
| 仓 | clone + LICENSE MIT 实读 |
| 丢弃 | 无方法表情帖 |

句柄经 author 展开核验。
