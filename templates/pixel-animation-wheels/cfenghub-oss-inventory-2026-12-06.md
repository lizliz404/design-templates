# @cfenghub（CF长风）与开源好东西

收录：2026-12-06。目的：弄清这个人 **自己** 有什么可复用开源，以及入口帖里指向的东西是谁的。

帖子簇：[cfenghub-pixelcore-zh-promo-thread-2026-12-06.md](./cfenghub-pixelcore-zh-promo-thread-2026-12-06.md)。

## 精华提炼

**Verdict：** @cfenghub 在本入口上是 **中文策展 / 安利账号**，不是 pixelcore 作者。入口仓库跟帖指向的是 [xikhar/pixelcore](https://github.com/xikhar/pixelcore)（MIT，上游）。

**主要矛盾：** 若把「这个人的开源」理解成「跟帖里的 GitHub」，会误以为他拥有引擎；实际可装的轮子是 xikhar 的。他自己的可复用 OSS **本轮未核到** GitHub 用户 `cfenghub`（`api.github.com/users/cfenghub` → 404）。

## 账号与身份（观察）

| 项 | 值 | 来源 |
|---|---|---|
| X | [@cfenghub](https://x.com/cfenghub) / CF长风 | X `get_users_by_username` |
| 简介 | AI agent 应用落地与变现｜独立开发者；6 年创业 · 兼职奶爸 | 同上 |
| 粉丝 | ≈5473（2026-12-06） | 同上 |
| 个人站 URL | 空 | 同上 |
| 账号创建 | 2026-10-07 | 同上 |
| GitHub `cfenghub` | **不存在（404）** | GitHub Users API 2026-12-06 |

## 入口帖实际指向的开源（上游）

| 物 | 许可 | 相关性 | 说明 |
|---|---|---|---|
| [xikhar/pixelcore](https://github.com/xikhar/pixelcore) | MIT | **直接** | 入口跟帖展开链；星≈551、最近 push 2026-12-05（GitHub API 本轮） |
| 深度拆解 | — | — | 见已有 [xikhar-oss-inventory-2026-12-06.md](./xikhar-oss-inventory-2026-12-06.md)，本文不重复 |

**如何用：** `npx skills add xikhar/pixelcore`（以仓 README 为准）。cfenghub 文案强调参考图喂 Agent + 多 pass 视图——与上游作者在原帖会话的说法同向。

## 他常安利的相邻开源（策展，非自有）

以下来自第三方聚合页摘录的他历史帖（Exa 抓取 [x.latent.space/cfenghub](https://x.latent.space/cfenghub) 等）。**不是**本入口会话原文；链接以 GitHub 为准复查。用途：看他的策展口味是否与「纯代码 / agent skill / 浏览器出片」同轨。

| 他帖中出现的仓（复查） | 许可/状态 | 是否 pixel+动画 |
|---|---|---|
| [JamesDimachkie/make-the-film](https://github.com/JamesDimachkie/make-the-film) | 需读 LICENSE | 纯代码短片导演 skill；**非像素引擎** |
| [StarKnightt/golden-line](https://github.com/StarKnightt/golden-line) | 需读 LICENSE | 程序化火车场景（WebGPU/Three 叙事）；气氛动画，非像素 |
| [xikhar/papercraft](https://github.com/xikhar/papercraft) | MIT | 纸雕风；同作者另一 skill（已在 xikhar OSS 文） |
| [awesomeguy2323/wingspan](https://github.com/awesomeguy2323/wingspan) | 需读 LICENSE | Blender/Python 短片；非浏览器像素轮子 |

**判断：** 策展主轴是「agent + 纯代码出片 / 出场景」，pixelcore 只是其中一条中文爆款入口。对 Liz「要 pixel 动画轮子」：**只把 pixelcore（及同赛道 OSINT 表）当选型**；其余当相邻灵感。

## 自称自有作品（未核到源码仓）

第三方时间线显示他发过「老家院子」高斯点云、西湖 SpriteStack 等「我」口吻演示。本轮：

- 未找到对应 `github.com/cfenghub/...`
- 未在入口会话出现这些仓
- **标为未核验**：可能是私有 gist、未公开仓、或仅演示未开源

在未有 LICENSE + clone 地址前，**不要**写进可复用轮子清单。

## 你会怎么用这个人

1. **当中文雷达：** 他高频转发海外 skill / 纯代码 demo；适合扫「刚出现什么」。
2. **不当上游：** 安装与 issue 去 xikhar / 原作者仓。
3. **信任边界：** 安利帖里的模型名、耗时、「容易出片」是营销话术；以自己跑通与上游 Known limits 为准。
