# 同赛道 OSINT：pixel + 动画开源轮子

收录：2026-12-06。需求锚定：与 pixelcore **同需求同赛道**——像素外观、动画效果、最好可在浏览器跑、开源可复用。证据来自 GitHub API、Exa 抓取的 README、X 簇、以及 **daily.dev** 上相关帖（见文末「daily」释义）。不凑泛名单。

帖子簇：[thread](./xikhar-pixelcore-peaceful-scenes-thread-2026-12-06.md)。作者仓：[oss](./xikhar-oss-inventory-2026-12-06.md)。

## 精华提炼（先读）

**Verdict：** 真同构竞品很少。pixelcore 的独特组合是 **「算光的像素引擎 + Agent Skill 方法 + 无精灵表」**。同赛道可拆成四支：

1. **算光 / 程序化像素场景（最近似）** — pixelcore、noxe-pixel-engine、pixel-arpg-starter、部分手搓 shader 小品。
2. **代码特效零件（VFX 轮子）** — **pixelfx**（星数量级远高于 pixelcore）：要的是爆炸/天气/UI juice，不是整场景 lit diorama。
3. **通用 2D 引擎 + 精灵表** — PixiJS、Phaser、LittleJS、BeetPx、Theatre.js：能动，但默认假设你有（或能导出）精灵；不管「Rain World 式每帧算表面」。
4. **编辑器 / 管线** — Aseprite（专有软件）、aseprite-ai-artist（agent 画进 Aseprite）、Piskel、Lospec 等：解的是「画好像素资产」，不是「浏览器里活光场景」。

**主要矛盾：** 业务若要 **可改光、可改布局、可无缝循环、agent 一句话出片**，支 1（尤其 pixelcore）对口；若要 **往已有 Phaser/Godot 项目里塞特效**，支 2（pixelfx）更对口；若团队已有像素画师与精灵管线，支 3+4 更稳。用图像模型「生成一张像素图」**不**解决动画时光照一致性——这是 X 上 @s21walker 等人的核心论点，也与 pixelcore README 对立面一致。

## 「对 daily」怎么理解（不猜死）

Liz 原话含「对daily也是看些哪些与之相关的」。本轮核到：

| 候选 | 证据 | 处理 |
|---|---|---|
| **daily.dev** | 站内确有像素/程序化像素相关帖，例如 [Four Resources… Pixel Art](https://daily.dev/posts/four-resources-for-turning-image-references-into-usable-pixel-art-nbv6ecgvk)（Lospec / Uwarp / Piskel / Aseprite）；另有 procedural pixel、spritefusion-pixel-snapper 等 | **纳入 OSINT 源**；下列「支 4」部分条目来自该喂养 |
| **@aiflowdaily（AI Flow Daily）** | 发过 pixelcore 与 papercraft 摘要帖（[pixelcore](https://x.com/aiflowdaily/status/2128914206883774922)、[papercraft](https://x.com/aiflowdaily/status/2128762862172577898)） | 当作 Daily **向聚合账号**；摘要正确性以 GitHub 为准 |
| 其它名为 Daily 的产品 | 未在入口帖/pixelcore README 出现硬链接 | **不臆造** |

下文把 daily.dev 上同主题资源并入对比，不当成 pixelcore 的官方渠道。

## 对比表（2026-12-06 快照）

| 轮子 | 星≈ | 许可 | 运行时 | 动画模型 | agent 向 | 与需求贴合 |
|---|---|---|---|---|---|---|
| [xikhar/pixelcore](https://github.com/xikhar/pixelcore) | 463 | MIT | WebGL2 零依赖 + Node 工具 | 平面/材质/算光/motion ops；无精灵表 | **Skill 一等公民** | **主选（场景+循环+小游戏）** |
| [patch-gg/pixelfx](https://github.com/patch-gg/pixelfx) | 11429 | MIT（字体另计 NOTICE） | 小 JS 模块；可导出精灵表 | **244+ 代码特效**；color+light buffer | 自带 Claude skill | **主选（特效/juice）**；不是 diorama 引擎 |
| [danieljan-design/noxe-pixel-engine](https://github.com/danieljan-design/noxe-pixel-engine) | 73 | MIT | three.js → 低分辨率 toon/量化吹成像素；可导 60fps MP4 | 日夜/天气/反射；场景按钮 | 弱（无 skill 包装） | 同「程序化像素场景」；3D diorama→像素，路径不同 |
| [draphael89/pixel-arpg-starter](https://github.com/draphael89/pixel-arpg-starter) | 0 | API 无 license | WebGL2；代码绘制 + normal 灯 + 调色板 | 顶视角 ARPG；agent 对照参考图迭代 | 多 skill / WORKFLOW | **同构思路**；星与许可需谨慎；README 自称 art 仍 placeholder |
| [KilledByAPixel/LittleJS](https://github.com/KilledByAPixel/LittleJS) | 4438 | MIT | WebGL2+Canvas 混合；零依赖引擎 | 粒子、光、着色器、精灵动画 | 文档好，非 skill | 通用小引擎；**默认精灵世界** |
| [pixijs/pixi.js](https://github.com/pixijs/pixi.js) | 49000+ | MIT | WebGL/WebGPU | 工业级 2D；滤镜/精灵 | 生态大 | 底座不是「pixel 风格 skill」 |
| [phaserjs/phaser](https://github.com/phaserjs/phaser) | 41000+ | MIT | Canvas/WebGL | 完整游戏框架 | 教程多 | 同上；像素游戏常用但管线是资产 |
| [beetrootpaul/beetpx](https://github.com/beetrootpaul/beetpx) | 25 | MIT | TS 像素游戏框架 | 调色板、像素绘制 API | 脚手架 `npm init @beetpx/...` | 小而专；要自己画逻辑 |
| [theatrejs/theatrejs](https://github.com/theatrejs/theatrejs) | 5 | MIT | WebGL2 像素向 2D 引擎 | Aseprite 插件 | 弱 | 年轻；精灵导入向 |
| [mriiiron/wesa](https://github.com/mriiiron/wesa) | 28 | MIT | 轻量 WebGL 精灵动画 | 精灵表 JSON | 弱 | 2017 起；教学向 |
| [with-pebbly/aseprite-ai-artist](https://github.com/with-pebbly/aseprite-ai-artist) | 804 | MIT | **控制已开 Aseprite** | 画师工作区 + agent | MCP/skill 向 | 解「画像素」；要本机 Aseprite |
| [0xfe/jungle](https://github.com/0xfe/jungle) | 9 | API 无 | TS WebGL 等距像素丛林 | 无尽滚动气氛动画 | 弱 | 单场景艺术品；可学不可当通用库 |
| [Mairon31/ppae-engine](https://github.com/Mairon31/ppae-engine) | 2 | Apache-2.0 | TS 程序化生成工具包 | 角色/地形/动画导出 | 声明面向 AI 辅助开发者 | alpha；生成资产而非 lit 场景引擎 |
| grout-render（npm） | — | MIT（registry） | Canvas/WebGL/WebGPU | JSON「食谱」程序化像素 | 自称 LLM 友好 | Exa/registry 描述；未本轮深度 clone 审计 |
| AASpriteStacker | 12 | MIT | WebGL2 精灵堆叠 2.5D | 多帧 stack 动画 | 可选 MCP | 体素/堆叠赛道，偏 2.5D |

星标：GitHub API 2026-12-06，除非另注。

## 分支出详判

### A. 最近似 pixelcore（程序化 / 算光像素）

**pixelcore** — 见 OSS 文。唯一同时具备：MIT、零依赖 WebGL2、明确反精灵表、Agent Skill、look round/录制脚本、公开样片社交验证。

**noxe-pixel-engine** — README：three.js 场景低分辨率渲染 + 描边/雾/量化/抖动再 nearest 放大；日夜与天气；导出带声 MP4。**同需求：** 浏览器里「活着」的像素气氛场景。**差异：** 依赖 three.js 路径；无 agent skill 包装；星少。适合已有 three 场景要「像素相机」时。

**pixel-arpg-starter** — Sulat 文与 README 都把它和 pixelcore 并列成「代码绘制 + WebGL2 灯 + 调色板」。**风险：** 星≈0、API 无 license、作者承认参考图与成品艺术仍 placeholder。当方法论对照，不当生产依赖。

**手搓小品**（jungle、heart-of-the-light 类单仓游戏）：证明「着色器搅动一张像素底图」可行，但不是可配置轮子。

### B. 特效零件箱（常被忽略的「动画」刚需）

**pixelfx**（≈11k⭐ MIT）：每个特效一个小模块，画到 color + light buffer；可 live 播也可 `--sheet` 导出给 Godot/Unity/Phaser。自带 skill。  
**何时选它而不是 pixelcore：** 你已经有角色精灵与关卡，只缺开火/冰霜/天气/UI 闪；或要把特效烘焙进现有引擎。  
**何时不选：** 你要的是整幅 lit 街景循环、算光 diorama——pixelfx 不做场景构图引擎。

### C. 通用引擎（能动，但问题换了）

LittleJS / Pixi / Phaser：成熟、文档、性能故事清楚。**代价：** 像素观感与动画质量取决于你的资产与着色器；不会教 agent「一个平面一个材质一个灯」。把它们当「显示底座」，把 pixelcore/pixelfx 当「风格/特效层」，比互相替代清醒。

### D. 精灵编辑与 daily.dev 可见管线

来自 [daily.dev 帖 · Four Resources…](https://daily.dev/posts/four-resources-for-turning-image-references-into-usable-pixel-art-nbv6ecgvk) 的四件套（该帖论点：照片大色块≠可读精灵）：

| 工具 | 角色 | 开源? |
|---|---|---|
| [Lospec Palette List](https://lospec.com/palette-list) | 先定色板约束 | 站点资源 |
| Uwarp Image→Pixel（基于 Pixel It） | 照片初转换 | 算法侧 MIT 血统（帖内声明） |
| [Piskel](https://www.piskelapp.com/) | 浏览器里重绘与帧动画 | 有开源谱系；当编辑器 |
| **Aseprite** | 专业精灵工作区 | **专有软件**（买/试用）；不是 OSS 轮子 |

再加上：

- **aseprite-ai-artist**（≈804⭐ MIT）：agent 在你已打开的 Aseprite 里画——和 pixelcore **互补**（一个产可编辑精灵，一个产算光实时帧）。
- **spritefusion-pixel-snapper**（daily.dev/HN 转述）：把 AI 乱七八糟的「假像素」吸到真网格；修生成图，不生成活光场景。

## 和「图像生成像素」的对立面（证据）

| 说法 | 源 |
|---|---|
| 生成图光照烤死，角色一动光就假 | @s21walker [长文](https://x.com/s21walker/status/2128837225509199957) |
| 开灯前后一致性是代码算光的卖点 | @s21walker [实测](https://x.com/s21walker/status/2128876287607636374) |
| README Generated 段不算引擎光 | @nagi_aiwatch + pixelcore README |
| 无 skill 强模型静帧可很快；skill 赢在光与运动 | [Sulat Manila 评测](https://news.sulat.com/2026/12/05/pixelcore-skill/) |

**推断（标清）：** 若产品只需静帧海报，程序化引擎不是唯一解；若需要 **时间轴上光照一致的动画/可玩**，程序化或精灵+独立灯光管线才是正题。

## 你会实际怎么挑（给人 / 给 agent）

1. **要安静 lit 循环、像素 UI 屏、小平台关卡草稿，且用 coding agent：** 装 pixelcore；准备参考图；写预算。
2. **要往现有游戏里塞 VFX：** pixelfx；需要跨引擎就导出 sheet。
3. **已有 three.js 世界，想像素相机+天气：** 评估 noxe-pixel-engine。
4. **画师主导、要进 Aseprite：** aseprite-ai-artist 或人肉 Aseprite；再用 LittleJS/Phaser 播片。
5. **只要学习通用 2D：** LittleJS（小）或 Pixi/Phaser（大）；别假装它们等于 pixelcore。

## 差距与风险（诚实）

- **同构竞品稀缺：** 星高的多数不是「算光无精灵场景 skill」。
- **pixelcore early：** Known limits；Node 22 官方下限缺少作者自测记录。
- **许可陷阱：** spiderbench 等演示仓看起来像游戏开源，实则 view-only；emberwick 无 SPDX。
- **daily.dev 内容滞后/偏编辑器：** 有用，但不会自动冒出 pixelcore；仍要 GitHub + X 主源。
- **未深度审计：** grout-render、PPAE、pixel-rig 等只到 README/注册表层；列入「待二次 clone」而非推荐装进生产。

## 源列表（本轮用过）

- GitHub：`xikhar/*`、`patch-gg/pixelfx`、`KilledByAPixel/LittleJS`、`pixijs/pixi.js`、`phaserjs/phaser`、`danieljan-design/noxe-pixel-engine`、`draphael89/pixel-arpg-starter`、`with-pebbly/aseprite-ai-artist`、`beetrootpaul/beetpx`、`theatrejs/theatrejs`、`mriiiron/wesa`、`0xfe/jungle`、`Mairon31/ppae-engine` 等 API/README
- X：入口与技能簇、@s21walker / @gavinpurcell / @nagi_aiwatch / @tetumemo / @aiflowdaily
- Web：pixelcore README、[thereelstack 实验室笔记](https://thereelstack.com/lab/pixelcore-agent-skill-lit-pixel-art-animations-games-webgl2)、[Sulat](https://news.sulat.com/2026/12/05/pixelcore-skill/)、[daily.dev 像素资源帖](https://daily.dev/posts/four-resources-for-turning-image-references-into-usable-pixel-art-nbv6ecgvk)、[skills.sh pixelcore](https://www.skills.sh/xikhar/pixelcore/pixelcore)

## 本轮新增指针（2026-12-06 续）

- **中文分发：** [@cfenghub 安利帖](./cfenghub-pixelcore-zh-promo-thread-2026-12-06.md) 复用 xikhar 原片 + 三步中文流程；轮子仍是 pixelcore。详见 [中文分发 OSINT](./cfenghub-zh-distribution-osint-2026-12-06.md)（**新**；不改上表竞品行）。
- **跨赛道策展：** Meng To 四格帖把 Emberwick 与 3D/UI/SFX 捆在一起 → 另册 [`../creative-ai-demo-wheels/`](../creative-ai-demo-wheels/)。其中 pixel 选型仍以本文为准。
