# Visual remake lab（四帖视觉复刻观测与接手）

> **Living home moved (2026-12-07):** all continuing work, remake, keyframes, and original videos now live in [`lizliz404/niche-tasks`](https://github.com/lizliz404/niche-tasks) → [`002-visual-remake-lab/`](https://github.com/lizliz404/niche-tasks/tree/master/002-visual-remake-lab). This `design-templates` copy is a frozen snapshot (research tip `6b3cd6c`, remake tip `ea5e608`); do not treat it as SOT.


观测包。入口是 Liz 2026-12-07 丢的四条 X 帖。四条**不是**同一赛道，但按她的要求：**研究拆解、关键帧、后续复刻源码，全部落在本夹**，不拆到 pixel / kinetic / cinema 等旧 pack。复刻做到能上 [lizliz.xyz/share](https://lizliz.xyz/) 时，成品也先放本夹，再拷贝到个人站。

## 文档

| 文档 | 写什么 |
|---|---|
| [四帖原委与接手](./four-entry-posts-handoff-2026-12-07.md) | 每条：原作者/原视频、原委、关键帧视觉研究、可复刻边界；复刻难度排序 |
| [轮子 OSINT 与复刻计划](./wheels-and-remake-plan-2026-12-07.md) | Exa 扩源后的 SELECT/REJECT、全局最优解、首刀切片、未核项 |

配图（只入库 webp，不入库 mp4）：[`assets/`](./assets/)。盒上备份 mp4：`/workspace/media-backup/four-posts-2026-12-07/`（不进 git）。

## 一句话结论

**主要矛盾：** 四条里真正适合「先做全盘模仿、再挂 share」的，不是画得最满的那条，而是 **栈已是浏览器 Three.js 像素岛、且 MIT 同赛道轮子最多** 的 Quack 热带 vignette。Civort 是 CSP+AE 分层手绘；boiledlemon 是自研动作 RPG 实机；goosd 是像素肉鸽平衡试玩。三条都能学，但首刀复刻应打 Quack。

## 复刻

首刀源码：[`remake/quack-tropical/`](./remake/quack-tropical/)（Tropical island pixel diorama）。

```bash
cd templates/visual-remake-lab/remake/quack-tropical
python3 -m http.server 8877 --bind 127.0.0.1
# http://127.0.0.1:8877/   ·  ?still=1 关水面与相机漂
```

对照关键帧：[`assets/quack-tropical/`](./assets/quack-tropical/)。达到可挂个人站的 9/10 后再拷到 `lizliz.xyz/public/share/`。

