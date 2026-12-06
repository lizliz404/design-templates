# Meng To 与开源好东西

收录：2026-12-06。证据：GitHub API、`MengTo/Skills` / `MengTo/threeui` README（Exa）、X 简介展开链。不靠记忆编造产品。

帖：[mengto-four-creators-thread-2026-12-06.md](./mengto-four-creators-thread-2026-12-06.md)。

## 精华提炼

**Verdict：** Meng To 本人最值得装进工具链的开源是 **[MengTo/Skills](https://github.com/MengTo/Skills)**（MIT，agent skills 合集）和 **[MengTo/threeui](https://github.com/MengTo/threeui)**（ThreeUI **Community**，MIT）。Design+Code / Aura / ThreeUI Pro 是商业层，不要和 Community MIT 混为一谈。

**主要矛盾：** 入口帖在夸 **别人** 的演示；若任务是「Meng To 自己有什么轮子」，答案不在四格源码里，而在他的 Skills / ThreeUI Community / 若干单文件 Three.js 小品。pack 里已有 ThreeUI 用法入口：[`../ui-patterns/threeui-hero-adapter.md`](../ui-patterns/threeui-hero-adapter.md)。

## 身份（观察）

| 项 | 值 | 来源 |
|---|---|---|
| X | [@MengTo](https://x.com/MengTo) | X API |
| 站 | [designcode.io](http://designcode.io)（简介 URL）；[mengto.com](https://mengto.com/)；[aura.build](http://aura.build)；[threeui.com](http://threeui.com) | X entities + 站 |
| GitHub | [MengTo](https://github.com/MengTo) · public_repos 29 | GitHub Users API |
| 粉丝 | ≈19.4 万（2026-12-06） | X API |

## 开源清单（本轮核过）

### A. 高相关 · 建议优先看

| 仓 | 星≈ | 许可 | 最近 push | 是什么 | 和本帖 / Liz 需求 |
|---|---|---|---|---|---|
| [MengTo/Skills](https://github.com/MengTo/Skills) | 9348 | MIT | 2026-12-05 | Agent skills：Video→Super Prompt、HTML→Interaction、Daily UI Inspiration、image-to-code、procedural filmmaking 等；README 称 217 skills / 十类 | **agent 工作流轮子**；不直接产出 pixel lit 引擎，但覆盖「参考→提示→落地页/Three」 |
| [MengTo/threeui](https://github.com/MengTo/threeui) | 7627 | MIT（Community 代码与 ThreeUI 自有图；字体 OFL；远程 thumb 不随仓分发） | 2026-11-17 | ThreeUI Community 目录 + 源码；npm `@designcodeio/threeui` | **WebGL/Three 组件与 hero**；Pro/Beta **故意不在**此仓 |
| npm `@designcodeio/threeui` | — | MIT（registry/README） | — | Community 组件包 | 安装面；Pro 走 CLI + 会员 |

**如何用（以 README 为准）：**

```bash
# Skills
# 按仓内说明把 skill 文件夹交给 Codex/Claude/Cursor 等

# ThreeUI Community
npm install @designcodeio/threeui
```

**边界（README 原文主张）：** Pro 实现不发布到 npm；`npx @designcodeio/threeui-cli add …` 需会员 OAuth。商业使用与 Pro 的关系，第三方分析指出 README 与作者回复不完全对齐——**标未决**，商用前自己读 LICENSE + 问清。

### B. 演示小品（Three.js 单文件向）

| 仓 | 星≈ | 许可 API | 说明 |
|---|---|---|---|
| [MengTo/kage](https://github.com/MengTo/kage) | 1813 | **null**（无 LICENSE 文件 404） | 京都山寺五章夜行，Three.js 实时 |
| [MengTo/complete-shelf](https://github.com/MengTo/complete-shelf) | 729 | null | 七本布面精装交互 |
| [MengTo/sketchbook](https://github.com/MengTo/sketchbook) | 714 | null | 新加坡速写本翻页 |
| [MengTo/sylva](https://github.com/MengTo/sylva) | 365 | null | 程序化苔藓世界 |
| [MengTo/towers](https://github.com/MengTo/towers) | 148 | null | 天守/塔自构建动画 |
| [MengTo/seijaku](https://github.com/MengTo/seijaku) | 51 | null | 京都住宅连续漫步 |
| [MengTo/sublevel-studio](https://github.com/MengTo/sublevel-studio) | 72 | null | 京都 lobby/arcade 概念 |
| [MengTo/a-long-expected-party](https://github.com/MengTo/a-long-expected-party) | 44 | MIT | 程序化电影短片 + 生成配乐叙事 |

**判断：** 多数小品 **API 无 SPDX license**——可学、可看；复用到产品前必须自己确认授权。与「MIT Community ThreeUI」不是同一档。

### C. 历史 / 弱相关

| 仓 | 星≈ | 许可 | 说明 |
|---|---|---|---|
| [MengTo/Spring](https://github.com/MengTo/Spring) | 14059 | MIT | iOS Swift 动画库；最后 push 2023；**不是**本帖浏览器 AI demo 赛道 |
| DesignerNewsApp / AppStoreSketch 等 | — | 多无 license | 设计教育历史资产 |

### D. 产品（非「开源轮子」）

| 产品 | 性质 | 说明 |
|---|---|---|
| Design+Code | 课程/社区 | designcode.io |
| Aura | AI 设计产品 | aura.build；模板商店有付费页 |
| ThreeUI Pro | 付费层 | MCP/skills/额外组件（以官网 pricing 为准） |
| DreamCut | mengto.com About 提及 | 本轮未深挖源码 |

## 和入口四格的关系

入口夸的是 xikhar / LexnLin / emilkowalski / kevin_t_ngo。**不是** Meng To 自有仓演示。盘点被点名者开源 → OSINT 文。本文只回答「这个人」。

## 你会怎么挑（朴素）

1. 要 **agent 设计/前端工作流** → `MengTo/Skills`。  
2. 要 **可拷的 Three.js UI/hero 组件** → ThreeUI Community（并读本 pack 已有 adapter）。  
3. 要 **pixel 活光** → 不要停在 Meng To；去 pixelcore。  
4. 京都/苔藓等小品 → 当参考实现，先解决 license 缺口再 vendor。
