# @cfenghub pixelcore 中文安利帖（帖子本身与信息簇）

收录：2026-12-06。经 X 接口读取原文，未改字。时间一律换算为 Asia/Shanghai（括号内为原文 UTC）。指标快照取自 2026-12-06 读取。

入口帖是中文圈对 **同一条** [@xikhar peaceful pixelcore 样片](./xikhar-pixelcore-peaceful-scenes-thread-2026-12-06.md) 的安利转发——附件 `media_key` 与媒体源推文 id 都指向 xikhar 原片（`13_2129447632968077312` / `2129450532016435412`），**不是**新片。本分册单独写，不并入 xikhar 原文合订。

同人盘点：[cfenghub-oss-inventory-2026-12-06.md](./cfenghub-oss-inventory-2026-12-06.md)。中文传播 OSINT：[cfenghub-zh-distribution-osint-2026-12-06.md](./cfenghub-zh-distribution-osint-2026-12-06.md)。主赛道轮子对比仍以 [same-track-osint-2026-12-06.md](./same-track-osint-2026-12-06.md) 为准。

配帧：**不重复入库**。视觉分析直接指向已有 webp：[`./assets/xikhar-pixelcore-peaceful-2026-12-06/`](./assets/xikhar-pixelcore-peaceful-2026-12-06/)。

## 精华提炼

**Verdict：** 这是 **中文分发层**，不是新引擎。文案把 xikhar 没写进入口帖的「参考图 → Agent → 多 pass 实时视图」流程写成三步清单，并点名动态壁纸 / 过场动画场景；仓库跟帖直链 [xikhar/pixelcore](https://github.com/xikhar/pixelcore)。

**主要矛盾：** 中文读者看到的是「一张参考图出像素风视频」的承诺；真正可复用物仍是上游 MIT skill。本帖新增的价值是 **中文操作说明 + 模型依赖提示**（作者回复推荐 Claude / GPT），不是新的开源交付面。

观察：接口显示附件来自 xikhar 原帖视频（`media_source_tweet_id` / expanded_url 指向 `xikhar/status/2129450532016435412/video/1`）。推断：观看体验与 xikhar 分册的 40s 样片同片。未核验：cfenghub 是否本地再编码上传了比特级不同的副本——对选型无影响。

## 入口帖原文

### CF长风（@cfenghub）

- 链接：[https://x.com/cfenghub/status/2129487439580606470](https://x.com/cfenghub/status/2129487439580606470)
- 发布：2026-12-06 16:05:44 Asia/Shanghai（2026-12-06T08:05:44.000Z）
- 指标快照（2026-12-06）：impression ≈1289 · like 22 · reply 9 · quote 0 · repost 0 · bookmark 19
- 附件：40s 视频（同 xikhar peaceful 片，1280×720）
- 作者简介（接口）：「AI agent应用落地与变现｜独立开发者」；粉丝约 5473；账号创建 2026-10-07；个人站 URL 为空

原文（`note_tweet`）：

> 想做像素风格动画？
> 想一张参考图出像素风视频？
> 那么看看这个skill 你会有灵感
>
> 先感受一下这些画面感：
> - 深夜雨巷高架桥下、暖黄灯笼照亮的拉面摊、电车从头顶呼啸而过；
> - 晨雾弥漫的海面上、渔夫独自垂钓、水下子母座头鲸伴着丁达尔光束缓缓游过；
> - 长满藤蔓的废土车站、小机器人提着水壶给一株嫩绿小树苗浇水；
> - 夕阳余晖下的欧洲老城天台，老人拉着小提琴，脚边趴着打盹的橘猫。
>
> 这些不需要玄学抽卡！
> 使用流程：
> 1、安装 Skill，仓库在评论区，自取
> 2、把你想要的参考图喂给Agent
> 3、Skill 自带 固有色 /法线 /景深 /光照 /辉光 /成片等多种实时渲染视图
>
> 非常适合想做像素风场景、动态壁纸或过场动画的朋友，丢几张参考图让 Agent 跑代码就完事了，值得收藏！

**分析：** 四条场景 bullet 与 xikhar 样片画面一致（拉面摊 / 鲸 / 车站浇水 / 屋顶小提琴）。「不需要玄学抽卡」是对视频模型迭代的对照话术——与作者其它纯代码短片安利同调（见 OSS 文）。步骤 3 列出的 pass 名称与 pixelcore README 的 albedo/normal/depth/light/glow 叙事同向（README 主张；本帖未贴截图证明）。

## 作者同会话跟帖（有信息量）

### 1. 仓库直链

- [https://x.com/cfenghub/status/2129487622989050320](https://x.com/cfenghub/status/2129487622989050320)
- 2026-12-06 16:06:27 Asia/Shanghai（2026-12-06T08:06:27.000Z）
- 展开：https://github.com/xikhar/pixelcore（接口 card title：An Agent Skill for making pixel art games and animations）

> 仓库在此
> https://t.co/eBOhbzl5V5

### 2. 促试用 / 承诺自做视频

对 @skynet_tiantian「高架下那碗拉面…」：

- [https://x.com/cfenghub/status/2129493080890053048](https://x.com/cfenghub/status/2129493080890053048)

> @skynet_tiantian 拉skill本地尝试一下，像素风很容易出片

对 @4am_bat「求出教程」：

- [https://x.com/cfenghub/status/2129493329926914352](https://x.com/cfenghub/status/2129493329926914352)

> @4am_bat 可以拉skill看看，晚点多做几个视频放出来

**观察：** 截至本轮读取，会话内未见作者贴出自己的复现成片；「晚点多做」属承诺，**未核验交付**。

### 3. 模型依赖（会话内最有用的增量）

@pengcai16：「尝试了下，跟模型有很大关系」→ 作者：

- [https://x.com/cfenghub/status/2129530811984810103](https://x.com/cfenghub/status/2129530811984810103)

> @pengcai16 会有影响 ，推荐claude和gpt

对 @ktkid_lab：

- [https://x.com/cfenghub/status/2129530632393097692](https://x.com/cfenghub/status/2129530632393097692)

> @ktkid_lab 这个skill难度不大，可以尝试下

**分析（推断）：** 与 xikhar 侧「强模型 + 参考图」经验一致；cfenghub 把推荐模型说死到 Claude/GPT，但未给版本号。pixelcore README 对模型门槛的表述以仓内文档为准。

## 实质回复（抽样，非赞美）

| 作者 | 链接 | 要点 |
|---|---|---|
| @ktkid_lab | [2129509013058736394](https://x.com/ktkid_lab/status/2129509013058736394) | 雨夜拉面氛围对；像素风能出视频 → 游戏宣传素材 |
| @pengcai16 | [2129524233114194121](https://x.com/pengcai16/status/2129524233114194121) | 已尝试；**跟模型有很大关系** |
| @tootwos | [2129523548565778462](https://x.com/tootwos/status/2129523548565778462) | 喜欢像素风，但更需要故事性 |
| @4am_bat | [2129489625735692632](https://x.com/4am_bat/status/2129489625735692632) | 求出教程 |
| @skynet_tiantian | [2129488938679390643](https://x.com/skynet_tiantian/status/2129488938679390643) | 想看高架拉面蒸汽 |

## 抽帧

同片已分析。见 [xikhar 分册 · 入口 40s 片](./xikhar-pixelcore-peaceful-scenes-thread-2026-12-06.md#入口-40s-片--抽帧视觉分析)。本帖不另存 mp4 / 不重复 webp。

## 收搜普查（census）

| 搜索 | 结果 | 处理 |
|---|---|---|
| `conversation_id:2129487439580606470` | 第 1 页 15 条（含入口）；`next_token` 再翻 → **result_count 0** | 会话翻完 |
| `get_posts_quoted_posts` 入口 id | **0** | 无 quote |
| 作者跟帖 + 有方法回复 | 仓库链、模型推荐、促试用 | 写入正文 |
| 纯赞美（画面感好强 / 手痒 / 大佬） | 若干 | 普查计入，不逐条原文 |
| 与 xikhar 原帖关系 | 媒体源推文 id = `2129450532016435412` | 标明同片，链回 xikhar 分册 |

### 明确丢弃

- 「画面感好强啊」「这画面感 手已经开始痒了」「这个大佬确实diao」等无方法回复。
- 作者「晚点多做几个视频」的未来成片——尚未出现，不预写。

## 对「要轮子」的直接含义

1. 从本帖出发应去装 **xikhar/pixelcore**，不是找 cfenghub 私有仓（本轮未找到其 GitHub 用户页）。
2. 中文三步清单可作 onboarding 文案参考；技术边界、Known limits 仍读上游 README。
3. 回复里已有人踩到 **模型方差**——选型时把「强模型预算」算进成本，别只算 skill 安装一行。
