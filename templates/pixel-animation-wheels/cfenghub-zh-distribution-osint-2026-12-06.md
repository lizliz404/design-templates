# 中文分发层 OSINT（cfenghub 入口延伸）

收录：2026-12-06。锚定：中文安利帖出现后，**同需求**（像素外观 + 活动画 + 可复用开源）还要盯什么；不重复写完整轮子表。

完整同赛道对比：[same-track-osint-2026-12-06.md](./same-track-osint-2026-12-06.md)。帖：[cfenghub-pixelcore-zh-promo-thread-2026-12-06.md](./cfenghub-pixelcore-zh-promo-thread-2026-12-06.md)。

## 精华提炼

**Verdict：** 中文帖 **没有** 发明第二套引擎。它改变的是 **发现路径与话术**：把 pixelcore 包装成「参考图出视频 / 动态壁纸 / 过场」三步，并在回复里承认模型方差。

**主要矛盾：** 中文需求侧常把「宣传素材出片」和「可玩像素游戏引擎」混谈（会话里 @ktkid_lab 提游戏宣传素材，@tootwos 提故事性）。轮子选型仍要拆：场景循环 → pixelcore；特效零件 → pixelfx；故事与关卡设计 → 不是 skill 能一键解决的。

## 相对主 OSINT 文：新增 vs 已覆盖

| 项 | 状态 |
|---|---|
| pixelcore / pixelfx / LittleJS / Phaser / Aseprite 线 | **已覆盖**（主 OSINT 文）——本文不重抄对比表 |
| 中文安利作为分发节点 | **新增** |
| 会话内「模型有很大关系」实证 | **新增**（pengcai16 → cfenghub） |
| 中文侧第二像素引擎 | **本轮未发现**可验证的独立 MIT 竞品因本帖而出现 |

## 分发结构（观察）

```
xikhar 原片/skill
        ↓ 媒体复用 + 中文三步清单
   cfenghub 安利帖
        ↓ 仓库跟帖
   读者装 xikhar/pixelcore
```

同类节点（非本会话，但同轨）：主 OSINT 已记 [@aiflowdaily](https://x.com/aiflowdaily) 英文摘要帖。中文节点补上 cfenghub。

## 选型提醒（给「要轮子」的人）

1. **装上游，不装安利号。**  
2. **预算含模型：** 中文试用反馈已写明模型影响大；弱模型会表现为「skill 不行」。  
3. **宣传素材 ≠ 完整游戏：** 出气氛循环片，pixelcore 对口；要 Metroidvania 关卡与叙事，看 emberwick-demo 作演示参考，并接受早期/许可缺口（见 xikhar OSS 文）。  
4. **同赛道表以主 OSINT 为准；** 本文只补分发与中文语境。

## 未核验

- cfenghub 是否会兑现「晚点多做几个视频」的自复现片。  
- 是否存在未公开的中文 fork 改包（本轮 GitHub 用户 404，无法列）。  
- Evensong / 其它 Fable 浏览器 demo 与中文安利的交叉热度（属相邻赛道，见 `creative-ai-demo-wheels`）。
