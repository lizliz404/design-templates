# @xikhar peaceful pixelcore 场景帖（帖子本身与信息簇）

收录：2026-12-06。经 X 接口读取原文，未改字。时间一律换算为 Asia/Shanghai（括号内为原文 UTC）。指标快照取自 2026-12-06 读取。

入口帖只是入口，不是边界。本簇一并纳入：入口 40s 片、作者自回复、会话内实质问答、两条引用帖、以及同作者先于入口的技能发布帖与 Metroidvania 前传（否则「pixelcore」从哪来会断）。空赞、纯表情、无方法复述的 RT 进普查但不逐条原文。

配帧：[`./assets/xikhar-pixelcore-peaceful-2026-12-06/`](./assets/xikhar-pixelcore-peaceful-2026-12-06/)（webp；**不**入库 mp4）。

同人 OSS 见 [`xikhar-oss-inventory-2026-12-06.md`](./xikhar-oss-inventory-2026-12-06.md)；同赛道 OSINT 见 [`same-track-osint-2026-12-06.md`](./same-track-osint-2026-12-06.md)。

## 精华提炼

入口帖演示的是 skill `xikhar/pixelcore` 做出的几段「安静」像素场景：雨夜拉面摊、荒废车站浇水机器人、屋顶小提琴、水面上下渔人与鲸。作者明确写 **drawn entirely by code in the browser**，安装一行：`npx skills add xikhar/pixelcore`。自回复补了一句：同一套 layered 2D 风格可做游戏与动画，**Still work to do on improving it**，并挂 GitHub。

这不是从零发明像素风。同作者在 2026-11-30 发过无精灵表、WebGL2 实时 procedural 渲染的像素 Metroidvania；12-04 把那套画风打成 Agent Skill（发布帖互动量远高于今日入口帖）；12-05 还说在做 **native 3D pixel art engine**（不用 three.js）。今日帖是「安静场景」样片，不是技能首发。

视觉上（见下方抽帧）：暖光 vs 冷环境、湿地面反射、体积光/神光、蒸汽与雨丝、分平面景深——这和 README 里「光由引擎算、不画进 albedo」的说法一致（README 是文档主张；本帖视频是否 100% 引擎实时录制，作者未在入口帖逐帧声明录制路径，标为**未在帖内核验**）。

对「要 pixel + 动画开源轮子」的人：入口帖证明输出好看；真正可复用的是 skill 仓（方法 + 引擎 + Node 录制脚本），不是这段 mp4。

## 入口帖原文

### Shikhar（@xikhar）

- 链接：[https://x.com/xikhar/status/2129450532016435412](https://x.com/xikhar/status/2129450532016435412)
- 发布：2026-12-06 13:39:04 Asia/Shanghai（2026-12-06T05:39:04.000Z）
- 指标快照（2026-12-06）：impression ≈7100 · like ≈317 · reply 19 · repost 15 · quote 2 · bookmark 220
- 附件：40s 视频，1280×720（media_key `13_2129447632968077312`）；预览图 [amplify thumb](https://pbs.twimg.com/amplify_video_thumb/2129447632968077312/img/IqQxRlTlEZ_oWOSL.jpg)
- 作者简介（接口）：creative engineer @fal；站 [xikhar.com](http://xikhar.com)（本轮对该站 HTTP 探测返回 500，站点内容未核）；粉丝约 1.98 万

原文：

> some peaceful pixelcore scenes
>
> drawn entirely by code in the browser
>
> use the skill: npx skills add xikhar/pixelcore

## 作者同会话跟帖（有信息量）

### 1. 能力边界自述 + GitHub

- 链接：[https://x.com/xikhar/status/2129451259317080254](https://x.com/xikhar/status/2129451259317080254)
- 发布：2026-12-06 13:41:58 Asia/Shanghai（2026-12-06T05:41:58.000Z）
- 快照：like 15 · bookmark 13 · impression ≈797
- 展开链：https://github.com/xikhar/pixelcore

> you can build games animations and other stuff with this layered 2d style. Still work to do on improving it.
>
> https://github.com/xikhar/pixelcore

### 2. 如何出图：图像参考，不是「交那个 prompt」

对 @aydinrisler「Please share your prompt.」：

- 链接：[https://x.com/xikhar/status/2129451494135238878](https://x.com/xikhar/status/2129451494135238878)
- 发布：2026-12-06 13:42:54 Asia/Shanghai（2026-12-06T05:42:54.000Z）

> @aydinrisler these are made using image inputs and the skill guidance. no specific prompt. just make some images of how what you want to make, and give that to the agent after installing the skill.

对 @That1AiGuy「what do i need to prompt…」：

- 链接：[https://x.com/xikhar/status/2129467866831593914](https://x.com/xikhar/status/2129467866831593914)

> @That1AiGuy learn the power of image references.

**分析（推断，基于作者原话 + README，非作者原话）：** 入口片走的是「参考图 + skill 方法」，不是一条魔法 prompt。这和仓库 `refkit` / look round 设计一致。若只抄安装命令却不给参考图，输出方差会大——第三方 Manila 评测（OSINT 文）也观察到「单静帧不一定赢过无 skill 的强模型」。

### 3. 对用户复现的实时回复

@iwhizkid__ 用 Gemini Tasks 吃 repo 链做了 Karachi Empress Market 像素 RPG 背景；作者回复看到 bottom 可点不同 passes/layers：

- 用户：[https://x.com/iwhizkid__/status/2129461072746959073](https://x.com/iwhizkid__/status/2129461072746959073)
- 作者：[https://x.com/xikhar/status/2129462531307733290](https://x.com/xikhar/status/2129462531307733290)（附图 debug 条截图）

> @iwhizkid__ that's pretty cool. also saw that you see different passes and layers by clicking at the bottom in realtime.

**观察：** 复现路径可以是「agent + repo 链接」，不一定非 Claude；debug passes 是引擎卖点之一（albedo / normal / depth / light 等，README gallery 有 render-passes-sheet）。

## 入口帖引用（2/2，翻完）

### @joshdbirdwell

- [https://x.com/joshdbirdwell/status/2129453301079167429](https://x.com/joshdbirdwell/status/2129453301079167429)
- 2026-12-06 13:50:04 Asia/Shanghai（2026-12-06T05:50:04.000Z）· like 5

> Go follow this account. Trust me. The inspiration from this weekend alone has my gears turning.

### @meiteigames（立川酩酊）

- [https://x.com/meiteigames/status/2129470721458077820](https://x.com/meiteigames/status/2129470721458077820)
- 2026-12-06 14:59:18 Asia/Shanghai（2026-12-06T06:59:18.000Z）

> 最近流行っているpixelcoreを見て改めて思うのは、自分で絵を描く場合もそうなんだけど、人間の目は光学表現が適切であれば意外と他が変でも気にならず、むしろクオリティ高く感じるんだなということ。
> やっぱキアロスクーロなんすよねぇ～

**分析：** 引用方把质量归因于光学/明暗（chiaroscuro），与「光算出来」叙事同向；属观感，不是引擎审计。

## 同簇必收：技能首发帖（2026-12-04）

入口帖文案默认读者已知 pixelcore。首发在此：

- 链接：[https://x.com/xikhar/status/2128659387103445054](https://x.com/xikhar/status/2128659387103445054)
- 发布：2026-12-04 09:15:21 Asia/Shanghai（2026-12-04T01:15:21.000Z）
- 快照（2026-12-06）：impression ≈147k · like 1901 · reply 94 · repost 137 · quote 17 · bookmark 2180
- 附件：约 30s 视频

> I turned my pixel game style into a skill
>
> Use it to build live pixel animations and games in the browser
>
> Plain WebGL2 shaders, zero dependencies
>
> npx skills add xikhar/pixelcore

**分析：** bookmark ≈ like，典型「先存着以后用」信号；@s21walker 等第三方也注意到这一点（见下）。

## 同簇前传：Metroidvania 演示与作者技术澄清

### 演示帖（2026-11-30）

- [https://x.com/xikhar/status/2127443467651747840](https://x.com/xikhar/status/2127443467651747840)
- 快照：impression ≈812k · like 5979 · bookmark 5315 · quote 135 · reply 351 · repost 381

> I made a pixel metroidvania using Fable 5.2 and fal MCP in a day.
>
> Runs in the browser. No game engine. No libraries. No sprites.
>
> Everything is procedural and rendered natively as pixels in real time using WebGL2.
>
> This is the best time to be an indie dev.

### 动画是否 procedural（作者答）

- [https://x.com/xikhar/status/2127471908593766737](https://x.com/xikhar/status/2127471908593766737)

> @RisingSunInt_ yeah animations happen per frame in the engine, without any pre-drawn sprites (similar to rain world).
>
> I am not sure about building a complete game. I just like pushing the technical frontier. I will make a skill soon, so anyone can build similar pixel game easily.

### 地图是否 procedural（作者答）

- [https://x.com/xikhar/status/2127561870278336669](https://x.com/xikhar/status/2127561870278336669)

> @javilopen oh I see. It's not procedurally generated, only procedurally rendered.
>
> but doing procedural world generation on top of this custom pixel engine is an interesting thing I should try next!

### How It's Made（2026-12-01，约 220s 片）

- [https://x.com/xikhar/status/2127886539103609325](https://x.com/xikhar/status/2127886539103609325)
- 快照：bookmark 3711 · impression ≈154k · like 2036

> How It's Made: Pixel Metroidvania
>
> I break down my prompt, and the entire technical workflow for this game.
>
> I used Fable 5.2 and fal MCP. Full prompt linked below.
>
> This entire video is made using AI too. Enjoy!

### 3D pixel 引擎预告（2026-12-05）

- [https://x.com/xikhar/status/2129275903297692105](https://x.com/xikhar/status/2129275903297692105)

> @apekshik i was going to post mine soon lol. original ideas are dead.
>
> but I am building a native engine for 3d pixel art, not using threejs or any other library.

可玩 demo 仓（见 OSS 文）：[xikhar/emberwick-demo](https://github.com/xikhar/emberwick-demo)。

## 有分析含量的第三方帖（技能发布簇，精选）

| 作者 | 链接 | 为何收录 |
|---|---|---|
| @s21walker | [2128837225509199957](https://x.com/s21walker/status/2128837225509199957) | 长文：图像生成 AI 光照「烤死」 vs 实时算光；约 145 模块、MIT、安装一行；快照 bookmark 717 / like 471 |
| @s21walker | [2128876287607636374](https://x.com/s21walker/status/2128876287607636374) | **亲手装 skill** 做了 15s 灯塔+猫短片；描述开灯前后光照重算；解释为何 bookmark>like |
| @gavinpurcell | [2128697574857339029](https://x.com/gavinpurcell/status/2128697574857339029) | 交给 Claude agent「fig」one-shot；带成片；bookmark 329 / like 339 |
| @nagi_aiwatch | [2129124979380035613](https://x.com/nagi_aiwatch/status/2129124979380035613) | 机制拆解；提醒 README **Generated** 段是图像模型、不算引擎光 |
| @tetumemo | [2129214197812854865](https://x.com/tetumemo/status/2129214197812854865) | 「把画风打成 Skill」；受益方/受损方判断 |
| @justincgg | [2129275913359483085](https://x.com/justincgg/status/2129275913359483085) | 受启发做 Cyberpunk×Katana Zero 风平台；自称 2 天、WebGL2、无库无精灵 |
| @sonic0828 | [2128684092078313980](https://x.com/sonic0828/status/2128684092078313980) | 中文转发首发，链回 Metroidvania 前传 |
| @aiflowdaily | [2128914206883774922](https://x.com/aiflowdaily/status/2128914206883774922) | Daily 向聚合账号摘要 pixelcore（见 OSINT 文对「daily」的处理） |
| @meiteigames / @joshdbirdwell | 见上 | 入口帖仅有的两条 quote |

@s21walker 亲手实测摘要（原文韩文，此处不改写原文——已在上表链；要点经接口 `note_tweet`）：灯塔关→猫拨杆→开灯后墙面/雨衣/地板实时重算光→出海光柱与海面反射→猫蜷睡。作者认为图像生成模型做不到这种开灯前后光照一致性。

## 入口 40s 片 · 抽帧视觉分析

片长 40.0s（ffprobe）。抽帧约 1fps 后按场景去重，入库 5 张 webp（近重复如同一拉面摊不同秒未全留）。

| 文件 | 约时 | 场景 | 可见动画线索（观察） |
|---|---|---|---|
| `01-ramen-rain-night.webp` | ~0s | 雨夜铁路拱下拉面摊；暖灯笼 vs 冷城；湿地面反射；自行车剪影；上方有轨列车车窗暖光 | 雨丝、蒸汽柱、水面反射波纹、灯笼/车窗闪烁潜力高 |
| `02-overgrown-station-robot.webp` | ~3s | 荒废玻璃穹顶车站；机器人浇水；锈车被藤蔓覆盖；神光 | 尘埃/神光、藤蔓微动、浇水、鸟 |
| `03-rooftop-violin-dusk.webp` | ~6s | 黄昏屋顶小提琴；茶具/晾衣/鸽；远景拱桥与穹顶 | 弓弦、晾衣、烟、远景鸟群、电车 |
| `04-fisher-whales-split.webp` | ~10s | 海面渔人 / 水下母鲸与幼鲸；灯塔光束；水下神光与遗迹拱 | 海面波、神光扫动、藻摇摆、鱼群 |
| `05-station-watering-godrays.webp` | ~22s | 车站浇水另一机位/构图（同主题） | 同 02 |

**判断（观察 vs 推断）：**

- **观察：** 多场景切换的「安静循环」样带；景深分层清楚；暖焦点 + 冷环境是重复手法；像素密度偏「高分辨率像素风」，不是粗 8-bit。
- **推断：** 与 skill 宣传的 deferred 2D light / palette snap / plane+haze 一致，但本轮未对入口 mp4 做逐帧与引擎 `record` 输出的比特级比对。
- **未核验：** 片内音频是否 Web Audio 合成；每段场景是否无缝循环；是否全部由 0.2.0 引擎录出。

## 收搜普查（census）

| 搜索 | 结果 | 处理 |
|---|---|---|
| `conversation_id:2129450532016435412` | 翻页至空：入口 + 作者跟帖 + 回复簇（约 30+ 条含 bot 拒绝视频 tag） | 有技术/复现信息的写入正文；「nice / beautiful / Looks really good」类计入下方丢弃 |
| `get_posts_quoted_posts` 入口 id | **2** 条，翻完 | 全收 |
| `get_posts_quoted_posts` 技能首发 `2128659387103445054` | 多页；含大量 RT 镜像与短转述 | 收有分析或自做 demo 的；RT 正文截断的不单列 |
| `from:xikhar (pixelcore OR pixel …)` | 命中技能首发、入口、Metroidvania、3D 预告、以及无关「Pixel 手机」旧帖 | 像素引擎相关收入簇；手机 Pixel / GrapheneOS 等**丢弃** |
| 指名 `from:s21walker\|gavinpurcell\|aiflowdaily` | 技能评测、亲手片、Daily 摘要、papercraft 另帖 | pixelcore 相关收入；papercraft 另帖指针到 OSS 文 |
| 误 id `2128691568578396186`、`2128695214017642508` | `get_posts_by_ids` → Not Found | **丢弃**，不写进附录标题 |

### 明确丢弃（为何）

- 纯赞美 / 表情 / 「不错很好用」且无方法、无产物。
- 技能首发 quote 流里的纯 RT 转发号（正文以 `RT @…` 开头且无增量分析）。
- Grok Bot `@bot`：说明带视频/GIF 的帖暂不接 tag（[2129452952746070234](https://x.com/bot/status/2129452952746070234)）——与像素轮子无关。
- 「做个 Batman trailer」类请求，无作者实质技术方案回复。
- 作者旧帖里谈 Google Pixel 手机、GrapheneOS 等（词撞车）。

### 未收录说明（不是偷懒边界）

入口会话里仍有若干「交作业」式回复未全文粘贴；技能首发的 94 条 reply / 17 条 quote **未**逐条原文。已用 quote API + 关键词检索把高信息密度帖捞全；若以后要「每条 reply 原文合订」需另开一轮分页落库。

## 对「要轮子」的直接含义

1. 入口帖 = **样片广告**；装 skill 才是交付面。
2. 作者自己说还 early / still improving；CHANGELOG 0.2.0 Known limits 与此一致（OSS 文）。
3. 问 prompt 时作者指向 **image references**——复用时优先准备参考图，而不是抠「官方提示词」。
