# 同赛道 OSINT：AI 创意演示 / Agent Skill 轮子

收录：2026-12-06。锚定：与 Meng To「Four creators」**同需求同赛道**——用 AI/agent 做出可演示的浏览器创意产物，并尽量落到 **可安装、有许可的开源**。证据：GitHub API、README（Exa）、X 源帖、第三方试玩索引。

帖：[mengto-four-creators-thread-2026-12-06.md](./mengto-four-creators-thread-2026-12-06.md)。Meng To 本人：[mengto-oss-inventory-2026-12-06.md](./mengto-oss-inventory-2026-12-06.md)。

像素专册（不要在此重复选型）：[`../pixel-animation-wheels/same-track-osint-2026-12-06.md`](../pixel-animation-wheels/same-track-osint-2026-12-06.md)。

## 精华提炼（先读）

**Verdict：** 四格是四条赛道。可复用开源浓度：**界面/反 slop skills 与 SFX**（emil skills、Taste Skill、earshot）和 **像素 skill**（pixelcore）最高；**可玩 3D demo**（Evensong）演示强但源码许可弱；**单次程序化城片**证明上限，不是库。

**主要矛盾：** 「看起来都是 AI 神作」≠「都能 `npx skills add`」。先分清要 **手感规则**、**前端页面质量**、**像素场景**、还是 **3D 可玩样板**——再选仓。

## 四人交付物对照（2026-12-06）

| 人 | 入口亮点 | 可装/可 clone 开源 | 许可 | 运行时 | 缺口 |
|---|---|---|---|---|---|
| @xikhar | Emberwick 一天像素 Metroidvania | [pixelcore](https://github.com/xikhar/pixelcore)；[emberwick-demo](https://github.com/xikhar/emberwick-demo)；[papercraft](https://github.com/xikhar/papercraft) | pixelcore/papercraft **MIT**；emberwick-demo **API 无 license** | WebGL2 程序化像素 | demo 许可；引擎 early |
| @LexnLin | Taste Skill、earshot；古希腊城样片 | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)；[Leonxlnx/earshot](https://github.com/Leonxlnx/earshot) | **MIT** | Node/Chrome 校验前端；SFX CPU 渲染 | 古希腊城是 **演示片**，不是 taste-skill 的默认输出物 |
| @emilkowalski | Decoding interfaces；设计工程 skills；动画课 | [emilkowalski/skills](https://github.com/emilkowalski/skills)；[sonner](https://github.com/emilkowalski/sonner)；[vaul](https://github.com/emilkowalski/vaul) | **MIT** | React 组件 + agent skills | 课/站点内容 ≠ skills 仓；不解决像素场景 |
| @kevin_t_ngo | Evensong 浏览器 boss | 试玩 URL 第三方列出：`evensong-phi.vercel.app` | **公开源码仓未核到** | 第三方称 Three.js/WebGL；≈43MB 资产叙述 | 本轮 URL **503**；不能当 MIT 轮子 |

星标快照（GitHub API）：taste-skill ≈126186；emil skills ≈63112；earshot ≈6545；pixelcore ≈551；emberwick-demo ≈18。

## 分支：你会实际选什么

### 1. 要 pixel + 活动画（Liz 刚需）

→ **主选 pixelcore**（MIT skill）。Emberwick 源帖是社会证明；emberwick-demo 可玩参考但缺 LICENSE。细表见 pixel-animation-wheels OSINT。**不要**用 Evensong / 古希腊城替代。

### 2. 要「页面别 AI slop」+ 真实图/校验

→ **Taste Skill**（`npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"`，以 README 为准）。带浏览器 checker / finish gate。星极高，维护活跃（push 2026-12-04）。

### 3. 要界面动画手感 / 组件决策

→ **emilkowalski/skills**（`npx skills@latest add emilkowalski/skills`）。配套 sonner/vaul 是成熟 React 轮子。Meng To 帖里的「web animation course」是课程产品，和 skills 仓分开。

### 4. 要 Agent 听得见的 SFX

→ **earshot**（MIT；渲染物归属渲染者）。Meng To 称蒙太奇里能听到——作营销主张；功能以 earshot README 为准。

### 5. 要 Three.js 落地页/hero 组件

→ **ThreeUI Community**（Meng To）或自有 three 栈。与 Evensong「整局游戏」不是同一物。

### 6. 要「Fable 一天出可玩 3D」样板

→ Evensong **只能当存在性证明**。第三方整理建设路径（≈10 prompts、Tripo3D、不可失败等）来自创作者回复转述——有用，但 **没有**可依赖的开源 LICENSE 仓可 vendor。awesome-claude-fable-games 等列表可发现更多同类 demo，同样要逐个查许可。

## 策展者本人技能仓（同赛道工具层）

[MengTo/Skills](https://github.com/MengTo/Skills) MIT：把录屏/整页捕获变成 super prompt、反 slop、程序化电影 skills 等。它和四格 **并行**：教 agent 怎么干活，而不是替代 pixelcore/taste-skill。

## daily / 聚合

- **daily.dev**：主像素 OSINT 已用其像素资源帖；本赛道更常见的是 skills 目录站（skills.sh、aiforui.dev/skills）与 vibegamer.io 类试玩索引。  
- **awesome-claude-fable-games**：Fable 浏览器游戏策展（MIT 列表文本；游戏版权归作者）。当发现渠道，不当引擎。

## 差距（诚实）

| 缺口 | 说明 |
|---|---|
| 可 vendor 的开源 souls-like / 3D boss 模板 | Evensong 未开源到可引用 LICENSE |
| 程序化「古希腊级」可配置城池库 | 样片 ≠ 库；未见与样片同构的 MIT 引擎被本帖绑定 |
| 统一「四格一键安装」 | 不存在；硬揉会装错赛道 |
| Evensong 试玩此刻可用性 | 2026-12-06 探测 503 |

## 一句话选型

- 像素活光 → **pixelcore**  
- 前端品味 + 检查器 → **taste-skill**  
- UI 动画工程 → **emil skills**（+ sonner/vaul）  
- SFX → **earshot**  
- Three hero 组件 → **ThreeUI Community**  
- 只想看 AI 能做什么 → 保留 Meng To 帖当雷达，别当依赖
