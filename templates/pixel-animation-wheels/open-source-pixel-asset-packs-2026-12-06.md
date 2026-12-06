# 开源像素精灵、头像与场景 Tileset 轮子目录（实测视觉审计）

收录：2026-12-06。针对 `c038aaa` 只覆盖程序化算光引擎（`pixelcore` / `pixelfx`）的盲区，经 Exa 广度检索 + GitHub / OpenGameArt / Kenney 实下样本 + 整数倍近邻放大肉眼逐张审图后补全。

## 推翻旧预设（先读这个）

**旧假设（已证伪）：**「Coding Agent 可以全靠代码（`ctx.fillRect` 或纯着色器）从零画完像素游戏里的角色、头像、怪物、道具与室内场景，不需要精灵表库。」

**反证（真实项目实测）：**

1. **代码硬画角色/场景会稳定退化成积木：** 在校园解谜像素游戏实测中，580+ 行手写 `fillRect` 精灵图集产出了方块头积木人、无法辨认的圆柱块对话头像、带噪点圆点的灰白地板、以及辨识度极低的家具轮廓；同期 LittleJS 的 WebGL2 扇形光锥与漂浮微尘粒子却表现自然。
2. **肉眼验收缺失会漏出假图标：** 直接复制图标库字符串而不渲染核验时，`pixelarticons` 的 `spotlight.svg`（实际是一个方框卡片）被误当成手电筒（`flashlight`），而含双 `<path>` 的 `redo.svg`（`turn`）和 `notebook.svg` 被只取了第一段路径，导致箭头与装订环残缺。

**第一性原理分工：**

| 责任面 | 该用什么轮子 | 为什么 | 禁用做法 |
|---|---|---|---|
| **角色动画、对话头像、怪物、建筑与室内道具** | **CC0 / MIT / CC-BY / OGA-BY 开源手绘精灵表与 Tileset** + 近邻调色板适配 | 真像素画师的剪影、明暗体积、四向走路循环和表情头像不是 `fillRect` 或 SVG 能逼近的 | 禁止手写几百行 `fillRect` 画主角/头像/桌椅 |
| **手电光锥、动态阴影、微尘粒子、水波纹、雨丝、Shader 氛围** | **LittleJS 光照 / `pixelfx` / `pixelcore` 等程序化层** | 需要实时响应玩家朝向、开关状态、电池衰减与环境互动，静态图烤死光照会穿帮 | 不要用静帧贴图伪造动态光影 |
| **UI 像素小图标** | `pixelarticons`（MIT）/ `tstamborski/pixelart-icons`（CC0）+ 必跑光栅化目检 | 24×24 / 16×16 栅格稳定可染色 | 禁止只靠文件名盲抄 `<path>`，必须保留全部 `<path>` 并出图目检 |

---

## 开源仓储许可红线（防踩坑）

许多热门 itch.io「Free」像素包**禁止把原始 PNG 再分发到公开仓库**。如果目标项目源码公开（GitHub MIT/Apache）或需要多 Agent 共享可再分发素材包，必须区分：

| 许可分类 | 能否进公开 GitHub 仓 / 商用游戏 | 代表库 |
|---|---|---|
| **CC0 1.0 / MIT** | **完全安全**（商用 + 公开仓再分发 + 修改） | `NinjaAdventure`、Kenney 全系列、`Cool School`、`Tiny RPG CC0`、`Buch`、`Tiny Creatures`、`0x72 DungeonTileset II`、`pixelarticons` (MIT)、`tstamborski/pixelart-icons` |
| **CC-BY 3.0/4.0 / OGA-BY 3.0** | **安全**，须随包带 `CREDITS.md` 署名与来源链接 | `ElizaWy/LPC`、LimeZu `Serene Village - revamped`、`marceles` Laboratory 16px |
| **CC-BY-SA 3.0/4.0** | 可商用可进仓，但**衍生美术须同协议开源**（传染性） | Universal LPC 部分条目（如使用，务必按 `CREDITS.csv` 核对单件许可） |
| **Free-to-use / No-Redistribution** | **仅限编译进闭源游戏包；严禁 raw PNG 提交公开 GitHub 仓** | LimeZu *Modern Interiors*（Free/Paid）、Cup Nooble *Sprout Lands*、Kenmi *Cute Fantasy*、Mameya *School Lite*、Kauzz *Modern+ Study Time*、Pipoya *RPG Tileset* |

---

## 一、角色精灵表 + 配套对话头像（Characters & Facesets）

| 排名 | 包名与来源 | 许可 | 规格 | 实测视觉判断与适用场景 | 已知坑 |
|---|---|---|---|---|---|
| **1** | **[pixel-boy/NinjaAdventure](https://github.com/pixel-boy/NinjaAdventure)** / [itch.io](https://pixel-boy.itch.io/ninja-adventure-asset-pack) | **CC0 1.0**（标明 No AI） | `16×16` 四向精灵（`64×112`：`4列×7行`）+ **`38×38` 配套 `Faceset.png`**（50+ 角色） | **唯一开箱即「地图精灵 + 对话大头照」严格一一对应的 CC0 顶配包**。`Villager3`、`Boy`、`Cavegirl2`、`EggBoy`、`Inspector` 眼睛有神、剪影清晰，改 6–9 个色槽即可变身现代校服学生 | GitHub 主仓仅含 Godot 4 示例子集（4 个角色）；完整 50+ 角色包在 itch.io 官方发布或 CC0 镜像仓 `series-ai/jam-ready-assets/ninja-adventure` |
| **2** | **[ElizaWy/LPC](https://github.com/ElizaWy/LPC)** + [Universal LPC Generator](https://github.com/liberatedpixelcup/Universal-LPC-Spritesheet-Character-Generator) | CC-BY 3.0 / OGA-BY 3.0（ULPC 含 CC-BY-SA 3.0） | `32px` 风格（`64×64` 帧格），Chrono Trigger / 塞尔达质感 | 身材修长、现代服饰与眼镜/发型齐全，适合中大尺寸 32px 游戏 | 必须随包带 `credit.txt` / `CREDITS.csv`；与 16×16 建筑混用会有像素密度差（mixels） |
| **3** | **[Tiny RPG CC0 Characters & Portraits](https://opengameart.org/content/tiny-rpg-cc0-characters-and-portraits)**（tiopalada） | **CC0 1.0** | `64×64` 精致半身像 + 4 向走路精灵（`288×192`） | 头像光影与笔触极细腻，但示例角色偏奇幻（法师/狼人/豹人） | 免费样本仅 3 角色；现代校园题材需改色或自补服饰 |
| **4** | **[RPG portraits](https://opengameart.org/content/rpg-portraits)**（Buch） | **CC0 1.0** | `32×32` 头像（9 角色 × 3 配色） | 浓郁 16-bit 复古 RPG 风，无颈大头构图读感极强 | 偏奇幻骑士/法师，无配套行走精灵 |
| **5** | **[Puny Characters](https://opengameart.org/content/puny-characters)**（Shade） | **CC0 1.0** | `16×16` 角色置中于 `32×32` 帧格，8 方向动作 | 体积小巧、动作全（走/攻/伤/倒），但无配套对话头像 | 需自配头像或仅作无头像 NPC |

> 候选待核：**[Loregret Pixel-Art Portrait Pack](https://loregret.itch.io/pixel-art-portrait-pack)**（CC0，100 头像 + `.ase` 源文件，本轮未解包目检，使用前须按规程放大审图）。

---

## 二、怪物 / 精怪 / 灵体（Monsters & Spirits）

| 排名 | 包名与来源 | 许可 | 规格 | 实测视觉判断 | 已知坑 |
|---|---|---|---|---|---|
| **1** | **[NinjaAdventure `Actor/Monster`](https://pixel-boy.itch.io/ninja-adventure-asset-pack)** | **CC0 1.0** | `16×16` 四向 × 4 帧（`64×64` 整表），30+ 种 | **动画最完整且与主角像素密度完全一致**。`Butterfly`（蛾/灯灵）、`Flam`（火精）、`Beast2`（石/橡皮怪）、`Larva2`（发光电虫）、`LanternGreen/Red`、`Spirit`、`Slime` 均仅 4–5 色，调色板映射极干净 | 部分怪物表以 `<Name>.png` 命名而非 `SpriteSheet.png`，目录内同时有 `38×38` `Faceset.png`，脚本批量扫图时务必过滤文件名 |
| **2** | **[Tiny Creatures](https://opengameart.org/content/tiny-creatures)**（Clint Bellanger + Kenney） | **CC0 1.0** | `16×16`，180 个静态精灵 | 含元素灵、鬼火、石/铁魔像、猫头鹰、蜜蜂、史莱姆，风格与 Kenney 系列 100% 统一 | 无多帧走路动画，需配合缩放/弹跳补间或二帧微调 |
| **3** | **[0x72 DungeonTileset II](https://0x72.itch.io/dungeontileset-ii)** / **[GrafxKid Various Creatures](https://opengameart.org/content/various-creatures)** | **CC0 1.0** | `16×16`（多帧跑/待机） | 轮廓与动势顶尖，地牢/像素灵体极生动 | 偏地牢怪与平台风，现代校园需选鬼火/史莱姆/元素类调色 |

---

## 三、现代校园 / 实验室 / 室内 / 温室 Tileset

| 排名 | 包名与来源 | 许可 | 网格 | 实测视觉判断 | 已知坑 |
|---|---|---|---|---|---|
| **1** | **[Kenney RPG Urban Pack](https://kenney.nl/assets/rpg-urban-pack)** + **[Roguelike Indoor](https://kenney.nl/assets/roguelike-indoors)** + **[Tiny Dungeon](https://kenney.nl/assets/tiny-dungeon)** | **CC0 1.0** | `16×16` | **组合覆盖度最高、全部原生 16px 无虚边**：RPG Urban 提供干净教室/走廊地砖、多格校窗、开关门、电箱与玻璃幕墙；Roguelike Indoor 提供课桌、木椅、圆凳、绿黑板、墙镜、书架、盆栽与实验瓶；Tiny Dungeon 提供带轮铁推车（镜面车底座）、金属轨道、踏板与喷泉水流 | `roguelikeIndoor_transparent.png` 每格之间有 **1px 透明间隙**（`step = 17`，`27×18` 格），而 `RPG Urban` 和 `Tiny Dungeon` 的 `tilemap_packed.png` 为零间隙；切图前必须先核对尺寸 |
| **2** | **[NinjaAdventure Tilesets](https://pixel-boy.itch.io/ninja-adventure-asset-pack)**（`TilesetNature` / `TilesetElement` / `TilesetInteriorFloor` / `Pipes`） | **CC0 1.0** | `16×16` | 温室大树（`48×48` 3×3 整树带露根）、蕨类嫩芽、野花、苔藓水管、高柜/储物柜、台灯、水盆品质极佳 | `TilesetInterior.png` 是日式道场/神殿石墙，不能直接当现代教室墙体 |
| **3** | **[Cool School tileset](https://opengameart.org/content/cool-school-tileset)**（NettySvit） | **CC0 1.0** | `48×48` | 最正宗的现代教室/计算机室/实验室专包（课桌、转椅、实验圆凳、黑板、储物柜、成摞课本） | **原生 48×48 画布而非 3× 放大像素**（实测 3×3 块一致率仅 59.9%），直接硬缩到 16×16 会发糊，仅推荐用于 32–48px 项目或参考构型重绘 |
| **4** | **[Plant Tileset](https://opengameart.org/content/plant-tileset)**（ARoachIFoundOnMyPillow） | **CC0 1.0** | `16×16`（DB32 色板） | 温室藤蔓、叶片、茎秆与花朵细节丰富 | 部分侧叶为 `16×32` 跨格 |
| **5** | **[anime-collection (`ahkiabara.zip`)](https://opengameart.org/content/anime-collection)**（getjared） | **CC0 1.0** | 非统一大尺寸（32–160px） | 手绘日本校园黑板、课桌、铁皮储物柜、大树 | 单件尺寸不统一且部分为 RGB 无透明通道，直接进 16px 引擎前需裁切缩放 |
| **6** | **[semtex99 Office Appliances](https://github.com/series-ai/jam-ready-assets/tree/main/semtex99-office-appliances)** / **[Warped Tech Lab](https://opengameart.org/content/warped-top-down-tech-lab)** | **CC0 1.0** | `16×16` | 办公桌椅、盆栽、电脑、公告板；暗绿科幻实验室墙地 | Warped Lab 偏重工业科幻，校园老实验室需调暖色调 |
| **7** | **[Serene Village - revamped](https://limezu.itch.io/serenevillagerevamped)**（LimeZu） | **CC-BY 4.0** | `16×16` | LimeZu 少有的 **CC-BY 4.0** 可再分发室外自然包（草木、花丛、岩石） | 注意与同作者不可再分发的 *Modern Interiors* 区分许可 |

---

## 四、高纯度 GitHub 镜像枢纽与像素 UI 图标

- **[series-ai/jam-ready-assets](https://github.com/series-ai/jam-ready-assets)**：汇总 425 套包，其中 **352 套 CC0 + 4 套 MIT**，每套目录自带核验过的 `License.txt`。推荐用稀疏检出只拉需要的包：
  ```bash
  git clone --depth 1 --filter=blob:none --sparse https://github.com/series-ai/jam-ready-assets.git
  cd jam-ready-assets
  git sparse-checkout set ninja-adventure kenney-roguelike-interior-pack kenney-rpg-urban-pack kenney-tiny-dungeon
  ```
- **[halfmage/pixelarticons](https://github.com/halfmage/pixelarticons)**（**MIT**，1036 个 `24×24` SVG 图标）：适合 HUD / 按钮。**必查坑**：不少 SVG 含 2–3 条 `<path>`，只摘第一条会丢箭头或装订环（如 `redo.svg`、`notebook.svg`）；且 `spotlight.svg` 图形是方框卡片，不是手电筒，不要按文件名盲配。
- **[tstamborski/pixelart-icons](https://github.com/tstamborski/pixelart-icons)**（**CC0 1.0**，~250 个手绘 `16×16`/`32×32` PNG 图标）：适合补足工具/物品小图标。

---

## 五、近邻调色板统一与视觉门禁（Adaptation Recipe）

把不同作者的 CC0 精灵与图块拼进同一款游戏，直接叠放一定违和（轮廓黑度不同、色调温冷打架、像素格大小不一致）。按以下四步收敛：

1. **锁死单一像素密度（零 Mixels）：** 确定基准格（如 `16×16`）后，主角、怪物、地板、桌椅、窗门全部落在 `16px` 整数倍格内；多格大物件（如 `48×48` 大树、`32×16` 黑板）仍使用 1:1 相同的 texel 粗细，绝不把 `48px` 高清图硬缩塞进 `16px` 格。
2. **小色板精灵做精确色槽重映射：** 如 `NinjaAdventure` 主角/怪物每个仅 4–9 种颜色，直接建 `hex -> hex` 映射表把发色、肤色、校服蓝绿、围巾琥珀黄和亮光翼面映射到游戏主色板，**100% 保留原作者逐像素阴影和轮廓层次**。
3. **建筑与地板做明度分层（Value Separation）：**
   - 统一所有深轮廓（低饱和且亮度 `< 0.16`）到同一墨线色（如 `#111827`）。
   - 地板压平噪点并收低对比度（避免大颗粒花砖抢戏），墙体压暗、玻璃窗加月光冷青偏色、可交互道具与角色保持高对比暖木/黄铜/青绿点亮。
4. **必须生成带编号的 Contact Sheet 并用 `read` 肉眼审图：**
   - 切开源图前先画带 `(col, row)` 编号网格的 2×/3× 近邻预览图，核对 `step`（是否有 1px gap）与文件命名（如 `emote22` vs `emote14`）。
   - 合成成品后拼出「精灵表 + 头像 + Tileset + Props + 拼接房间模拟帧 + SVG 图标光栅化」的 `preview-contact-sheet.png`（深底 `-alpha remove` 防止透明底误判），逐格目检确认无透明墙缝、无错位图标、无穿帮色块后方可交付。
