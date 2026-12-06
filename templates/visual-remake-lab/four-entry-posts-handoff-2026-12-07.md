---
name: four-entry-posts-handoff-2026-12-07
description: >-
  四条 X 入口帖的原委、原视频、关键帧视觉研究与复刻难度排序。Use when 接手
  visual-remake-lab、决定先复刻哪一条、或核对 Civort / boiledlemon / goosd / Quack
  的源链路与媒体普查。
---

# 四帖原委与接手（2026-12-07）

**Verdict：** 四条入口帖各自带原视频，**都不是**引用别人帖的 RT。适合「全盘模仿 → 挂 lizliz.xyz/share」的首刀是 **[@daniildesigns](https://x.com/daniildesigns) 的 Quack 热带岛 vignette**。其余三条价值在拆方法与对比，不适合作为第一刀可发布 demo。

**主要矛盾：** Liz 要的是可复刻的视觉精髓 + 可借轮子，不是搬运原文。四条精髓分别是：分层手绘循环（Civort）、手绘风动作 RPG 实机 juice（boiledlemon）、像素肉鸽战斗可读性（goosd）、**Three.js 假像素 3D 岛 + 珊瑚浅滩切边**（Quack）。只有第四条同时满足：作者自述浏览器栈、画面是单一 vignette、MIT 同赛道轮子已存在。

## 后来的人 / agent 该做什么

1. 先读本文四节 + [`wheels-and-remake-plan-2026-12-07.md`](./wheels-and-remake-plan-2026-12-07.md)。
2. **首刀复刻：** Quack 热带岛。栈与切片见轮子文。源码与成品放本夹；够上 share 后再拷到 `lizliz.xyz/public/share/`。
3. **对照帧：** 只看 [`assets/`](./assets/) 里的 webp。盒上完整 mp4 在 `/workspace/media-backup/four-posts-2026-12-07/`（**不要**提交进本仓）。
4. **不要：** 把 Civort 成片当可再分发素材；把 boiledlemon 实机当可装引擎；把 goosd 整局当「简单」；把第三方喊的游戏名在未核证前写成作者自称；把本轮未开工的复刻写成已完成。
5. 旧 pack（pixel-animation-wheels 等）**不要**把这四条拆过去。本夹是唯一落点。

## 复刻难度排序（可发布 web demo）

| 排名 | 条目 | 为何 |
|---|---|---|
| 1 最简 | Quack 热带 | 作者公开栈为 JS + Three.js + 像素化收尾；画面是固定机位岛+礁；MIT 轮子（noxe-pixel-engine / dither-pond / short-hike）可直接借渲染管线 |
| 2 | Civort Jungle Remembers | 精髓是多层 PNG 视差循环；无原 PSD/AE 工程；要自绘或重拆层，画质门槛高 |
| 3 | goosd newgod | 单房战斗可读，但要角色/敌人/弹幕/手感系统；公开源码未见 |
| 4 最难 | boiledlemon 实机 | 完整 top-down 动作 RPG 切片（换装、掉落、多场景）；作者只承认「开发中」 |

---

## 1. Civort — The Jungle Remembers

### 原委

| 时间（Asia/Shanghai） | 事件 | 源 |
|---|---|---|
| 2026-03-15 18:51 | 较早成片帖「The Jungle Remembers [2026]」，15s，4K 变体存在 | [2033133943940100103](https://x.com/CivortArt/status/2033133943940100103) |
| 2026-10-01 17:06 | 「My illustration - The Jungle Remembers」再发 | [2105585051207430155](https://x.com/CivortArt/status/2105585051207430155) |
| 2026-10-01 | Cara 作品页同名 | [cara.app/post/…](https://cara.app/post/b3bb256a-a09d-40ea-9c56-27af514021d9) |
| 2026-11-04 23:47 | **高互动成片**（776 like / 81 repost，本轮接口数）+ 同秒 **Process** 回帖（69.6s） | [2118007196072174054](https://x.com/CivortArt/status/2118007196072174054)、[2118007199054119357](https://x.com/CivortArt/status/2118007199054119357) |
| 2026-11-16、2026-12-06 等 | 同片多次再发；**本次入口**是 2026-12-06 再发，媒体 1280×720 / 15.04s | [2129558270159274127](https://x.com/CivortArt/status/2129558270159274127) |

入口不是「发现新作」，是作者把同一动画循环再挂一次。原视频作者就是 [@CivortArt](https://x.com/CivortArt)（Civort）。链接树：[lnkfi.re/civort](https://lnkfi.re/civort)、Cara `@civort`。

**方法（作者自述 + Process 帧）：** 多帖写明 **Clip Studio Paint 手绘 + After Effects 动画**，并有「No AI」「No 3D」「separate every layer in PNGs and move them in After Effects」类说明（例：[2116577717227511984](https://x.com/CivortArt/status/2116577717227511984)、[2013979527395893452](https://x.com/CivortArt/status/2013979527395893452)、[2074060876898856994](https://x.com/CivortArt/status/2074060876898856994)）。Process 视频可见：灰度构图对照成片；AE 时间轴上大量编号 PNG；Fractal Noise（西语界面「Ruido fractal」）做水/雨类层；Screen/Add/Hard Light 叠光与粒子 mp4。**观察：** Process 蒙太奇里也出现名为 `KNIGHT` 的其它工程层名，说明这条 Process 是「流水线展览」，不保证 69s 每一帧都属于 Jungle Remembers；与本品直接对得上的是成片循环 + 灰度价值稿对照。

### 精髓（对照帧）

目录：[`assets/civort-jungle-remembers/`](./assets/civort-jungle-remembers/)、[`assets/civort-process/`](./assets/civort-process/)。

| 帧 | 看见什么 | 对方法的含义 |
|---|---|---|
| t0_5 / t6 / t12 | 巨颅骨占右三分之一；眼窝青光强弱变化；前景溪流与粉白小花；远树溶进青雾；右下签名 | 卖点是**固定构图下的层间微动 + 眼窝发光 + 水光**，不是运镜；大气透视写进色，不靠 3D 雾体积 |
| process t10 | 上：成片；下：灰度块面 | 先锁明暗叙事，再上色 |
| process t30 / t50 | AE：编号 PNG 堆栈、混合模式、噪声/粒子层 | 复刻若走 web，应对齐「多层位图 + 独立循环」，不是单张图加 CSS 模糊 |

**成片循环本质：** 多平面视差 + 局部发光/水纹循环。无公开 PSD/AE 工程，无开源仓。

### 可复刻边界

- **学：** 分层、价值稿、AE→Web 的层速度表。
- **不要装成：** 作者资产可再分发；「AI 一键同款」。

---

## 2. boiledlemon — 自研动作 RPG 实机

### 原委

| 时间（Asia/Shanghai） | 事件 | 源 |
|---|---|---|
| 2026-12-06 00:09 | 入口帖：无文案，只挂 67.39s / 1280×720 视频 | [2129246799408075092](https://x.com/boiledlemon/status/2129246799408075092) |
| 同日 02:26 | 有人问「What game is this?」 | [2129281281963991183](https://x.com/KadenzJade/status/2129281281963991183) |
| 同日 15:56 | 作者回：**Game in development** | [2129485184613695699](https://x.com/boiledlemon/status/2129485184613695699) |
| 同日 19:01 | 第三方 [@hellllama](https://x.com/hellllama) 答「Princess Bakery」 | [2129531575759224869](https://x.com/hellllama/status/2129531575759224869) |

作者是 [@boiledlemon](https://x.com/boiledlemon)（삶은레몬）。简介链 Instagram / Naver blog。作者**没有**在本会话自称游戏商品名。

Steam 上有即将推出的 [*Princess Bakery*](https://store.steampowered.com/app/5508250/Princess_Bakery/)（开发商/发行商 **IDIOCRACY, INC**，站 [idiocracygames.com](https://idiocracygames.com)，英/韩界面，bakery + roguelite action 文案）。**未核证** boiledlemon 账号与 IDIOCRACY 的雇佣/股权关系；第三方命名与品类吻合，**标题归属仍标未核证**。

### 精髓（对照帧）

目录：[`assets/boiledlemon-gameplay/`](./assets/boiledlemon-gameplay/)。

| 帧 | 看见什么 | 对方法的含义 |
|---|---|---|
| t01 | 黄昏林间小路、灯笼、萤火、角色带盾位移烟尘 | 光影与粒子是「手绘精灵 + 动态光」合成，不是纯像素 discrete |
| t16 | 近战 slash、伤害数字、蘑菇怪、韩文掉落「밀가루」 | 战斗可读性靠 VFX 弧线 + UI 锚点；掉落文案证实韩文本地化 |
| t32 | 石质圆形机关/井盖上翻滚残影 | 场景道具可交互；残影是手感层 |
| t48 | 暗林、三只紫怪、掉落「커피콩」、Xbox 键位提示 | 多区域色板切换；完整手柄 HUD |

回复里有人写「cult of the lamb vibes」「타격감」（打击感）。精髓是 **cozy 画风下的打击反馈与掉落循环**，不是单张立绘。

### 可复刻边界

全盘模仿 = 半个动作 RPG。公开引擎/源码本轮**未见**。首刀复刻**不要**选它。

---

## 3. officiallygoosd — newgod 平衡试玩

### 原委

入口即原帖：[2129478831295664319](https://x.com/officiallygoosd/status/2129478831295664319)（2026-12-06 15:31 Asia/Shanghai）。文案：「Torturing myself for balancing purposes」+ `#indiegame #gamedev`。作者 [@officiallygoosd](https://x.com/officiallygoosd)（显示名 officiallygoosed）。简介：正在做 **newgod**，arcade 风 roguelite。视频 27.3s / 1280×720。无引用链。公开 Steam/itch/GitHub 源码本轮**未核到**（注意：ModDB 上另有同名历史项目，**不要**自动等同）。引擎未由作者在入口帖声明。

### 精髓（对照帧）

目录：[`assets/goosd-newgod/`](./assets/goosd-newgod/)。

| 帧 | 看见什么 | 对方法的含义 |
|---|---|---|
| t01 | 十字房、青角色冲刺烟、鬼形敌人、80/80 血条 | 小房间 + 高对比 UI；血量满格开场 |
| t10 | 大弧 slash、硬币弹出、GREEDY 竖条半满 | 「juicy」反馈：拖尾、掉落、资源条同时说话 |
| t20 | 血量 15/80、多敌弹幕/泡、双角色贴身 | 平衡帖语义：故意把自己打残；可读性靠色块分离 |

精髓是 **小场地里的伤害可读与反馈密度**，不是场景美术。

### 可复刻边界

可做「一房双敌 + slash juice」教学切片，但仍要精灵表、状态机、碰撞。难于 Quack vignette；易于 boiledlemon 全游戏。

---

## 4. daniildesigns — Quack going tropical

### 原委

| 时间（Asia/Shanghai） | 事件 | 源 |
|---|---|---|
| 持续 2026-11 起 | 作者公开 Quack：macOS 桌面慢农场；LinkedIn 写明 **JavaScript + Three.js**，外观像像素、底层是带 PBR 的 live 3D | [LinkedIn 帖摘要](https://www.linkedin.com/posts/daniil-c-a05005118_my-little-farm-game-blew-up-on-twitter-activity-7523677993878183936-QXzJ)；站 [playquack.xyz](https://playquack.xyz/) |
| 周报帖 | 建筑在 **Blender** 重做；水、风、季节、动物 | 站内聚合的周报原文（playquack.xyz 拉取） |
| 2026-12-06 23:01 | **入口帖**「Quack is going tropical」18.4s，媒体约 2254×2160 | [2129591991868535078](https://x.com/daniildesigns/status/2129591991868535078) |
| 同日 23:05 | 作者自回 waitlist 链 | [2129592954855756261](https://x.com/daniildesigns/status/2129592954855756261) |
| 同会话 | 有人问是否 AI；作者称 passion project（未在已拉取回复里直接答「否」，但公开工程叙述是自研 Three.js） | 会话回复普查 |

作者 [@daniildesigns](https://x.com/daniildesigns)（Daniil Ch.，Pearson 产品设计）。个人站 daniilch.design。GitHub 上**未核到**与 Quack 对应的公开源码仓（检索未闭合到可验证账号）。

### 精髓（对照帧）

目录：[`assets/quack-tropical/`](./assets/quack-tropical/)。

| 帧 | 看见什么 | 对方法的含义 |
|---|---|---|
| t0_5 / t6 / t9 / t15 | 斜俯岛：田垄、灯塔、风车屋、码头小船；浅湾大红珊瑚；右下世界边缘瀑布切边；沙/水有 **dither/颗粒**；偶见手型光标 | 精髓是 **假像素的 3D 箱庭 + 水下可读细节 + 地图切边戏剧性**，不是 2D 精灵。机位几乎不动，适合做成可 orbit 的 share demo |

### 可复刻边界

- **不要**声称复刻整个 Quack 经济/桌面宠物。
- **要**复刻：热带岸线 vignette（灯塔+码头+珊瑚浅滩+切边瀑布+像素化后处理+缓动）。
- 作者资产未开源；用 MIT 程序化/自建低模，禁止扒 waitlist 页模型。

---

## 媒体普查

| 条目 | 入库 webp | 盒上 mp4 备份 | 未入库原因 |
|---|---|---|---|
| Civort 成片 | 4（t0_5,t6,t9,t12） | `…/civort/source-720p.mp4` | 政策：帧+分析足够；mp4 不进 git |
| Civort Process | 3（t10,t30,t50） | `…/civort-process/source.mp4` | 同上 |
| boiledlemon | 4 | `…/boiledlemon/source-720p.mp4` | 同上 |
| goosd | 4 | `…/goosd/source-720p.mp4` | 同上 |
| Quack | 4 | `…/quack/source-1080p.mp4` | 同上 |

场景检测：Civort/boiledlemon/Quack 在阈值下几乎无硬切（连续场景）；goosd 约 21.3s 起有场景变化峰。抽帧以时间均匀 + 语义差异为准，不是 scene-detect 独断。

## 附录 A — 入口帖原文（经 X 接口读取，未改字）

时区换算：接口 `created_at` 为 UTC；下表另给 Asia/Shanghai。

| 入口 | UTC | Asia/Shanghai | 原文 |
|---|---|---|---|
| Civort | 2026-12-06T12:47:11.000Z | 2026-12-06 20:47 | My artwork - The Jungle Remembers 🍃 |
| boiledlemon | 2026-12-05T16:09:31.000Z | 2026-12-06 00:09 | （仅媒体 URL，无其它文案） |
| goosd | 2026-12-06T07:31:31.000Z | 2026-12-06 15:31 | Torturing myself for balancing purposes ⚖️ / #indiegame #gamedev |
| Quack | 2026-12-06T15:01:11.000Z | 2026-12-06 23:01 | Quack is going tropical 🍍 |

指标（本轮拉取，会漂移）：Civort 入口 ≈34 like / 678 imp；boiledlemon ≈209 like / 8.7k imp / 80 bookmark；goosd ≈84 like / 2.5k imp；Quack ≈55 like / 0.9k imp。

## 附录 B — 关键回复原文（未改字）

- boiledlemon ← KadenzJade: `What game is this?`
- boiledlemon → KadenzJade: `Game in development`
- hellllama → KadenzJade @boiledlemon: `Princess Bakery`
- Civort Process 自回: `Process`
- Quack 自回: `Quack waitlist 🦆` + playquack.xyz

