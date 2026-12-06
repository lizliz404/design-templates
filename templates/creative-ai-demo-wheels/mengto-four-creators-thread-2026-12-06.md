# @MengTo「Four creators」策展帖（帖子本身与信息簇）

收录：2026-12-06。经 X 接口读取原文，未改字。时间一律换算为 Asia/Shanghai（括号内为原文 UTC）。指标快照取自 2026-12-06 读取。

入口帖只是入口。本簇纳入：11s 四格蒙太奇、被点名的四条源帖、作者跟帖、被点名者致谢、全部 quote（翻完）、以及高信息密度回复。空赞美进普查。

同人 OSS：[mengto-oss-inventory-2026-12-06.md](./mengto-oss-inventory-2026-12-06.md)。同赛道 OSINT：[same-track-osint-2026-12-06.md](./same-track-osint-2026-12-06.md)。像素专册另见 [`../pixel-animation-wheels/`](../pixel-animation-wheels/)。

配帧：[`./assets/mengto-four-creators-2026-12-06/`](./assets/mengto-four-creators-2026-12-06/)（webp；**不**入库 mp4）。

## 精华提炼

**Verdict：** Meng To 用一条策展帖把四条已爆的 AI 创意演示捆在一起：@xikhar Emberwick（程序化像素 Metroidvania）、@LexnLin 古希腊程序化城 + Taste Skill / earshot、@emilkowalski「Decoding interfaces」+ 设计工程 skills、@kevin_t_ngo Evensong（浏览器 dark fantasy boss）。附 11s 四宫格循环片。

**主要矛盾：** 观众容易当成「一个推荐列表 → 一个装法」。实际上四格分属 **像素引擎演示 / 3D 程序化世界 / UI 设计工程 / 3D 可玩 demo**，可复用面差一个数量级（见 OSINT）。对「只要 pixel 动画轮子」的人：本帖是 **发现雷达**，落地仍回 pixelcore / emberwick 线。

观察：入口正式 quote 的只有 Emberwick 源帖；另外三条以 note 内链接挂上。蒙太奇四格均打了作品名 + handle。

## 入口帖原文

### Meng To（@MengTo）

- 链接：[https://x.com/MengTo/status/2129251251632435594](https://x.com/MengTo/status/2129251251632435594)
- 发布：2026-12-06 00:27:12 Asia/Shanghai（2026-12-05T16:27:12.000Z）
- 指标快照（2026-12-06）：impression ≈18933 · like 287 · reply 18 · repost 18 · quote 3 · bookmark 360
- 附件：11.0s 视频，1920×1080（media_key `7_2129251209748070401`）
- 作者简介（接口）：Founder at @designcodeio；Aura（aura.build）；three.js templates（threeui.com）；Singapore；粉丝约 19.4 万

原文（`note_tweet`）：

> Four creators doing seriously impressive work with AI.
>
> @xikhar built Emberwick, a pixel Metroidvania, in a day with Fable 5.2 and fal MCP. He’s always sharing great 3D demos.
> https://t.co/lTWMVNpXp8
>
> @LexnLin made Taste Skill and earshot. You can hear earshot in this video. I love his 3D demos, like this ancient Greek city.
> https://t.co/8Z5S2iVqEP
>
> @emilkowalski shares the best design engineering skills I’ve seen. His web animation course is incredible if you’re into interface design.
> https://t.co/7cthCqIoSY
>
> @kevin_t_ngo made Evensong with Fable 5.2. It’s a dark fantasy boss fight in a flooded cathedral, all running in the browser.
> https://t.co/B8VcqLAGgL

展开链（接口 entities）：

| 位 | 展开 |
|---|---|
| xikhar | https://x.com/xikhar/status/2127443467651747840 |
| LexnLin | https://x.com/LexnLin/status/2111582260818239777 |
| emilkowalski | https://x.com/emilkowalski/status/2124903277036745191 |
| kevin_t_ngo | https://x.com/kevin_t_ngo/status/2120238844754923874 |

**分析：** 「in a day」「Fable 5.2」「fal MCP」「all running in the browser」是可核对的作者侧说法（源帖原文支持 Emberwick / Evensong 的浏览器与 Fable 叙事）。Taste Skill / earshot / 设计工程 skills 是可装的开源（见 OSINT）。「best … I’ve seen」「course is incredible」是品味判断，不作事实。

## 四条源帖（同簇必收）

### 1. Emberwick — @xikhar

- [https://x.com/xikhar/status/2127443467651747840](https://x.com/xikhar/status/2127443467651747840)
- 2026-11-30 00:43:43 Asia/Shanghai（2026-11-30T16:43:43.000Z）
- 快照：impression ≈836k · like ≈6032 · bookmark ≈5375

> I made a pixel metroidvania using Fable 5.2 and fal MCP in a day.
>
> Runs in the browser. No game engine. No libraries. No sprites.
>
> Everything is procedural and rendered natively as pixels in real time using WebGL2.
>
> This is the best time to be an indie dev.

演示仓：[xikhar/emberwick-demo](https://github.com/xikhar/emberwick-demo)（本轮 API **无 license 字段**）。画风 skill 后沉淀为 [xikhar/pixelcore](https://github.com/xikhar/pixelcore)（MIT）——详见 pixel-animation-wheels。

### 2. Ancient Greek world — @LexnLin

- [https://x.com/LexnLin/status/2111582260818239777](https://x.com/LexnLin/status/2111582260818239777)
- 2026-10-18 06:16:56 Asia/Shanghai（2026-10-17T22:16:56.000Z）
- 快照：impression ≈254k · like ≈3447 · bookmark ≈1454

> I asked Opus 5.5 to build an ancient Greek world as detailed as possible
>
> no assets were used! everything you see here is made with code

**观察：** 54s 级演示片（接口 duration）。这是 **单次程序化城演示**，不是 Taste Skill 安装页本身。Meng To 文案把「Taste Skill / earshot」与「like this ancient Greek city」并提——产品与样片要分开记。

### 3. Decoding interfaces — @emilkowalski

- [https://x.com/emilkowalski/status/2124903277036745191](https://x.com/emilkowalski/status/2124903277036745191)
- 2026-11-24 00:29:54 Asia/Shanghai（2026-11-23T16:29:54.000Z）
- 快照：impression ≈33.6k · like ≈1111 · bookmark 464

> Decoding interfaces

**观察：** 短片（≈10s）。蒙太奇左下格在「代码墙 / 扫描」与「Terminal MK-II 电商 UI + 3D 桌面终端」之间切换（见抽帧）。可复用面主要在 [emilkowalski/skills](https://github.com/emilkowalski/skills)（MIT）与组件库 sonner/vaul，不是这段片本身。

### 4. Evensong — @kevin_t_ngo

- [https://x.com/kevin_t_ngo/status/2120238844754923874](https://x.com/kevin_t_ngo/status/2120238844754923874)
- 2026-11-11 03:35:07 Asia/Shanghai（2026-11-10T19:35:07.000Z）
- 快照：impression ≈524k · like 1826 · bookmark 1027

> Claude Fable 5.2 made this game demo, playable in the browser
>
> It's a dark fantasy souls-like boss fight

第三方列表给出试玩 URL `https://evensong-phi.vercel.app/`（[awesome-claude-fable-games](https://github.com/ummydev/awesome-claude-fable-games)、browsergaming.com）。本轮对该 URL 的 HTTP 探测返回 **503**——**存活未在此时核过**。公开 GitHub 源码仓 **未核到**。

## 作者与被点名者跟帖

| 谁 | 链接 | 原文 |
|---|---|---|
| @xikhar | [2129253080021848290](https://x.com/xikhar/status/2129253080021848290) | `@MengTo @LexnLin Wow, thanks for that!` |
| @MengTo | [2129253807859323155](https://x.com/MengTo/status/2129253807859323155) | `@xikhar @LexnLin keep on keeping on` |
| @kevin_t_ngo | [2129253622504665218](https://x.com/kevin_t_ngo/status/2129253622504665218) | `@MengTo @xikhar @LexnLin thank you!` |
| @LexnLin | [2129514746474795155](https://x.com/LexnLin/status/2129514746474795155) | `@MengTo @xikhar thank you :)` |

## 引用帖（quote API，翻完）

| 作者 | 链接 | 原文要点 |
|---|---|---|
| @gorkem | [2129381827207127170](https://x.com/gorkem/status/2129381827207127170) | `center of the creative ai -> @fal` |
| @tinasang | [2129377912457773170](https://x.com/tinasang/status/2129377912457773170) | `fal representtt`（其后有 RT） |
| @GJZ1182601 | [2129269334002532443](https://x.com/GJZ1182601/status/2129269334002532443) | `国外的网页设计和国内的水平简直差的十万八千里` |

**分析：** fal 员工/生态把帖读成「creative AI 中心在 fal」（xikhar 与 kevin_t_ngo 简介均为 creative engineer @fal）。中文 quote 把四格读成「网页设计水平差」——与四格实际内容（游戏/3D/UI 工程）不完全同构，属观众投射。

## 高信息密度回复（抽样）

| 作者 | 链接 | 要点 |
|---|---|---|
| @giacomomasseron | [2129255090020319241](https://x.com/giacomomasseron/status/2129255090020319241) | 想读「procedural pixels … zero engine」源码 |
| @varosity_ai | [2129258433530692012](https://x.com/varosity_ai/status/2129258433530692012) | 抄 Emberwick 工作流先给媒体 API **日消费上限** |
| @lukasgame88 | [2129308776696094922](https://x.com/lukasgame88/status/2129308776696094922) | 一天 Metroidvania 证不了地图设计；迭代才是本事 |
| @HL_Pinxer | [2129280548023738394](https://x.com/HL_Pinxer/status/2129280548023738394) | Emberwick 氛围 vs Evensong 水面烛光；2D 像素与 3D 同场 |
| @pzayap | [2129441442527588398](https://x.com/pzayap/status/2129441442527588398) | Emil 的帖当作 design engineering 作业 |
| @ktkid_lab | [2129421389354684421](https://x.com/ktkid_lab/status/2129421389354684421) | Emberwick 路线够野（中文） |
| @ziying_qi | [2129274320417673556](https://x.com/ziying_qi/status/2129274320417673556) | Evensong 浏览器跑；好奇 Fable 输出要手调多少性能 |

## 入口 11s 片 · 抽帧视觉分析

片长 11.0s（ffprobe）。约 1fps 抽帧后去重入库 5 张 webp。

| 文件 | 约时 | 可见内容（观察） |
|---|---|---|
| `01-opening-quad.webp` | ~0–1s | 四宫格：Emberwick 洞穴像素平台；古希腊神庙城；「Decoding interfaces」代码墙；Evensong 浸水教堂烛海 |
| `03-emberwick-greece-terminal-evensong.webp` | ~3s | Emberwick 藤蔓平台 + HUD；希腊城鸟瞰水道；Terminal MK-II 电商 UI；Evensong 白袍角色与剑 |
| `05-mid-quad-code-glow.webp` | ~5s | 左下切换为琥珀/扫描代码墙；右下玫瑰窗与管风琴构图 |
| `09-terminal-mkii-product-ui.webp` | ~9s | 左下清晰产品卡：$1,280、Add to cart、12in CRT / 84 keys / 11.4 kg |
| `11-closing-quad-armor.webp` | ~11s | Evensong 格切到盔甲背影对门；其余三格仍在 |

**判断：**

- **观察：** 固定四宫格标签（作品名 + @handle）；Emberwick 始终带血条 HUD；emil 格在抽象代码与产品 UI 间切；Evensong 强调烛光、水面反射、管风琴/玫瑰窗。
- **推断：** 蒙太奇是「作品名片」而非可交互录屏；earshot「能在这支视频里听到」属音频主张，本轮未做声纹核验。
- **未核验：** 四格素材是否均来自对应源帖同一导出；有无后期调色。

## 收搜普查（census）

| 搜索 | 结果 | 处理 |
|---|---|---|
| `conversation_id:2129251251632435594` | 第 1 页 20 条（含入口）；再翻 → 0 | 会话翻完 |
| `get_posts_quoted_posts` | **3** 条实质 quote + 1 条 RT-of-quote | 3 条写入；RT 不单列正文 |
| 四条源帖 `get_posts_by_ids` | 4/4 可读，作者 expand 正确 | 全收 |
| 致谢链 | xikhar / kevin / LexnLin / MengTo 跟帖 | 全收 |
| 自荐回复（orlandopedro「check mine」、SwordofTruthDev 自链） | 有 | **丢弃**出正文（非四格分析） |

### 明确丢弃

- 「these look fire」「all legends」「wanna go build something」类。
- 自荐作品回复（普查记有，不当成 Meng To 策展对象）。
- quote 流里的纯 RT（`RT @tinasang: fal representtt`）。

## 对「要轮子」的直接含义

1. 本帖是 **策展索引**，不是安装说明。  
2. 四格点进四个不同交付形态；先读 OSINT 再决定 clone 哪个。  
3. 只要像素活光：优先 pixel-animation-wheels，不要在本帖停住。
