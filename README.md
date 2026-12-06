# Design Templates

一组可复用的设计资产：已落地页面的 `DESIGN.md`、产品与 Agent 界面原语、微模式、纸张质感配方、公开产品只读拆解，以及可执行的 craft / IA 清单。它不是灵感图库；先按任务选一条路由，再只取需要的机制。

在线版本：[lizliz.xyz/templates](https://lizliz.xyz/templates)；仓库：[lizliz404/design-templates](https://github.com/lizliz404/design-templates)。

```mermaid
graph TD
    ENTRY["README.md / SKILL.md"] --> ROUTER["templates/README.md<br/>唯一主路由 + CRUD 约定 + lint"]
    ROUTER -->|"产品任务"| PRODUCT["design/ 页面系统研究<br/>ui-patterns/ 微模式"]
    ROUTER -->|"Agent / motion chrome"| CHROME["beautiful-ui · orb · paper-shaders<br/>threeui · vgpu · hand-drawn"]
    ROUTER -->|"Decks / diagrams"| DECKS["decks/ · visual-economy 先行"]
    ROUTER -->|"Craft / tokens"| CRAFT["checklist · typography · i18n<br/>IA · on-brand 生成合同"]
    ROUTER -->|"拆解 / 参照"| TEAR["cases/ 只读拆解 · telegram-web-chat<br/>brand-identity · reading-notes/"]
    ROUTER -->|"找灵感"| INSPIRE["inspiration-sources.md 书签<br/>查完回路由，不 mirror"]
```

## What’s Inside

`templates/README.md` 是唯一的 pack 主路由：资产归属、增删改规则、选择记录和验证要求都以它为准。这里和 `SKILL.md` 只链接到它，避免维护多份清单。

### 如何使用这个 pack

从 [pack 主路由](templates/README.md) 开始：先写 Selection record，再读取一个最小匹配资产，并用真实界面截图验证。

### 如何添加、修改、删除

维护约定和唯一主路由行都在 [pack 主路由](templates/README.md)；不要为同一批资产再建第二份索引。

### 产品任务

B2B 管理台、Agent UI、onboarding、营销 landing、个人站、服务承接页、产品搜索和图标系统都从 [pack 主路由](templates/README.md) 按任务进入。

### Agent / motion chrome

Beautiful UI 的 Agent 原语、thinking orb、Paper Shaders、ThreeUI hero 和 UI SFX 在 [pack 主路由](templates/README.md) 相邻展示：它们服务同一类 AI surface chrome，但保留各自的文件夹、来源和复用边界。

### Decks / diagrams

演示 deck、结构图和说明图先走 visual-economy，再按需进入 [pack 主路由](templates/README.md) 中的 deck / shader 路由。

### Craft / tokens

高杠杆检查、字体、颜色与表面、i18n、IA / user journey 的入口在 [pack 主路由](templates/README.md)。

### 拆解与参照

`cases/` 的公开产品只读拆解（grok.com 三栏工作台等）、`telegram-web-chat/` 固定版本研究、`brand-identity/` 标识合同与 `reading-notes/` 序读收编同样从 [pack 主路由](templates/README.md) 进入：它们提供对照证据与工作方法，不作为模板直接套用。

### 灵感书签

[inspiration-sources.md](templates/inspiration-sources.md) 只做任务化书签；查完回到 [pack 主路由](templates/README.md) 选资产，不镜像外站。

### 已知缺口

完整的 B2B 后台模板、可直接安装的表格组件，以及跨静态站 / React landing 的统一规则仍是明确缺口，详见 [pack 主路由](templates/README.md)。

## 获取与使用

```bash
git clone https://github.com/lizliz404/design-templates.git
cd design-templates
```

```text
Open design-templates/templates/README.md — I need an agent approval card and a dense B2B table grammar.
```

```text
用 design-templates/templates/README.md 先选任务路由，再打开一个对应资产；不要从空白页面开始拼风格。
```

## 结构

```text
design-templates/
  README.md                 ← 对外入口；链接到唯一主路由
  SKILL.md                  ← Agent 入口；链接到唯一主路由
  templates/
    README.md               ← 唯一 pack 主路由与 CRUD 约定
    design/                 ← 页面 / 系统研究（DESIGN.md + tokens + 证据）
    ui-patterns/            ← 微模式与 agent chrome 合同（orb、工作台滚动等）
    paper-shaders/          ← 氛围配方（still-to-webgl-theater 同源）
    decks/                  ← visual-economy 与上游 deck
    telegram-web-chat/      ← 固定版本 Telegram Web 拆解 + 离线原型
    brand-identity/         ← logo / favicon / OG 合同与参照捕获
    cases/                  ← 公开产品只读拆解
    reading-notes/          ← 长文序读收编
    niche-tasks/            ← Niche Tasks 权宜存放（独立仓未见时）；首个任务 cfe-3d
    pixel-animation-wheels/ ← 像素+动画 OSS 轮子观测（pixelcore + Emberwick 原委接手 + cfenghub）
    creative-ai-demo-wheels/← AI 创意浏览器演示 / Agent Skill 策展（Meng To Four creators）
    kinetic-bloom-reels/    ← 程序化无缝竖屏花循环 / Teknosis 风 Reel
    code-cinema-shorts/     ← 纯代码电影短片（Wingspan / Blender+Python）
    visual-remake-lab/      ← 四帖视觉复刻实验室（研究+复刻同夹）
    lab/ · isometric-figures/ · visual-footer-gallery/ · archive/
    *.md                    ← 顶层契约：stack 选型、IA、字体、留白、i18n、checklist
```

## 原则

1. 先选任务，再取机制；不要用无关模板硬套视觉。
2. IA 先于 chrome；可复用机制先于单页皮肤。
3. 构建通过不等于视觉验收；必须看关键状态和真实截图。
4. 外部站点只作书签，不把互联网复制进 pack。
5. 说明优先级是 prose → ASCII → Mermaid → deck / heavy frontend。

## License

MIT — Use it, modify it, share it.
