---
name: ozzy-craft-experiments
description: >-
  ozzy (@ozzyxs1a) 的 ozzyx.xyz/craft：17 个「把日常控件换成一个真实物件」的设计工程实验，
  每个都有可交互页和面向 AI 的完整源码提示词。本文是按件取用指南：逐件机制、可复用的拟物动效原则、
  依赖轮子、许可与商标边界。用于 playful / consumer / 作品集表面的微交互选型；dense B2B 后台默认不用。
---

# ozzy craft：17 个拟物微交互实验（ozzyx.xyz/craft）

**入口：** [X @ozzyxs1a 2026-12-20 02:27（UTC+8）](https://x.com/ozzyxs1a/status/2134354831590769081) → [ozzyx.xyz/craft](https://ozzyx.xyz/craft)
**作者：** ozzy，design engineer，GitHub [`ddoemonn`](https://github.com/ddoemonn)（GitHub 资料的 blog 指向 ozzyx.xyz、X 账号为 ozzyxs1a），维护 MIT 组件库 [interior.dev](https://interior.dev/) / [ddoemonn/interior](https://github.com/ddoemonn/interior)（1,302★，2026-12-20 查）。
**抓取：** 2026-12-20 19:30（UTC+8）。X 官方读取接口当时不可用，帖子、作者与回复改由公开镜像 fxtwitter 读取。

## 结论

- **归属 design-templates 成立。** 这是一组可交互、可取源码的 UI 微交互实验，和本仓 `ui-patterns/` 里的 Amicro、liquid-gooey、hand-drawn controls 同类。全仓检索 `ozzy` / `interior.dev` 无既有记录；niche-tasks 只在一份时间线原始数据里偶然出现 "hoZZy" 字样，与本项无关。
- **价值不在某一个炫技效果，而在一套可复用的做法：** 先挑一个真实物件，让物件本身的物理规律（衰减、落袋、装配、咬合、走片）去承担一个 UI 状态（倒计时、确认、加载、通知聚合、切换），再用代码把材质画出来，不用贴图。每件都附带写给 AI 的完整源码提示词，可以直接交给编码 agent 按项目改写。
- **许可未声明。** 帖子写 "take them to your codebase"，站点提供 "Copy for AI"，但 `/craft` 页面、17 份源码提示词里都没有许可证，也没有 GitHub 仓库。作者本人的 interior 库是 MIT，但这一点不能自动套到 craft 上。**默认当作「作者允许拿去用、但未给出再分发许可」：学习机制、按项目重写；不要把源码原文整包镜像进公开仓库或再发布。** 因此本目录只存链接、关键帧和拆解，不存 17 份源码原文。

## 1. 原帖与关联信息

| 项 | 内容 |
|---|---|
| 原文 | "every design experiment i've made / play with them, take them to your codebase / https://ozzyx.xyz/craft" |
| 媒体 | 1 条 38 秒录屏（2926×2034），内容是作者在 `/craft` 画廊里逐件切换演示 |
| 数据（2026-12-20 19:30 UTC+8，fxtwitter） | 约 9.8K 浏览 · 421 赞 · 354 收藏 · 15 转发 · 11–12 回复 · 1 引用 |
| 引用的原帖 | 无（不是引用帖，也不是回复） |
| 引用它的帖 | 计数为 1；fxtwitter 搜索接口返回 503，**未能取到该引用帖内容** |
| 回复 | 取到 12 条（含作者回复）。基本是 "nice" / "so creative" 一类称赞；有信息量的两条：@belebololaal "so satisfying, I love this skewmorphic (real esque) feeling"（点出受众感知到的是拟物质感）；@adityagautam18 "So cool, definitely adding them to my App"（说明传播点正是「能直接拿走用」） |

原始回执：[`assets/x-post-fxtwitter.json`](./assets/x-post-fxtwitter.json)、[`assets/x-replies-fxtwitter.json`](./assets/x-replies-fxtwitter.json)。

作者此前单独发过其中两件的演示："galaxy brain effort slider"（2026-10-06，1,106 赞 / 496 收藏）和 "hold to confirm, but pool"（2026-11-19，336 赞）。可见这类「控件 + but + 物件」的单件演示本身就有传播力，合集帖是把它们打包成可取用的资产。

### 画廊本身的展示方式（录屏关键帧）

![X 录屏关键帧](./assets/x-post-video-keyframes.webp)

- 浅灰纸面带细颗粒噪点；左上角小字 `ozzy craft`。
- 中间只放当前一件的实时演示（不是视频），下方一行操作提示（如 "tap to build · the small brick reseats itself"）。
- 右侧是竖排目录 `01 / 17`，当前项加粗，越远越淡并向一侧倾斜，像一个可以滚动的转盘。
- 左下角是当前件的标题 + 一句 "why"；右下是 `Open`、`Copy for AI` 和上下切换、计数。
- 站点描述："Try every piece live, then copy its source for your AI."
- 每件有独立可玩页 `/craft/try/<slug>`，源码提示词在 `/craft/<slug>.txt`（前端 `Copy for AI` 按钮 fetch 的就是它）。

## 2. 17 件逐件拆解

关键帧均取自站点自带的每件演示视频 `/videos/<slug>.mp4`，每件 6 帧拼图；mp4 未入库。
「why」一列是站点原文。技术栈一列来自各 `.txt` 开头的 Packages 声明。

| # | slug | 标题 / why（原文） | 画面与机制（目视关键帧 + 源码注释） | 依赖 |
|---|---|---|---|---|
| 01 | playstation | navbar, but playstation — categories across, items down. the xmb had it right. | 全屏 PS3 XMB 式菜单：横向切换分类，纵向列出子项。**焦点不动、内容动**：液态玻璃高亮胶囊固定在选择位，项目从它下面流过，热路径上不做布局测量。背景是随月份变色的流动波纹。 | `motion`、`@paper-design/shaders-react`（MeshGradient）；XMB 图标来自 RetroArch XMB 单色集（CC-BY-4.0）；月色取自 psdevwiki |
| 02 | lego | dynamic island, but lego — notifications as bricks you can snap together. | 通知做成俯视略带透视的乐高积木：顶面、圆柱凸点、亮面前壁、底座带。多条通知像积木一样扣在一起；凸点固定在网格槽位上，宽度变化时旧凸点不滑动。附带一块小积木「先被拔下、最后压回」。 | `motion` |
| 03 | toasts | pixel-dying toasts — the toast burns out pixel by pixel. decay is the timer. | 深色 toast，底部两排小方格从左到右逐格熄灭，**衰减本身就是倒计时**，不再另放进度条。类型用颜色区分（成功绿、失败红、事件蓝）。 | `motion`、`lucide-react` |
| 04 | nostalgia | nostalgia, as a component — a slide tray for memories. it rotates, it doesn't scroll. | 双镜头反光相机视角：中间毛玻璃一次显示一张回忆，两侧其余底片沿弧线排开，下方掉落一张。点击即「卷片」：先蓄力、再快速拉过片门（带斜切和运动模糊）、轻微过冲后停稳。 | `motion`、`geist`；含照片素材 |
| 05 | nowplaying | now playing, but you can feel it — chunky buttons with real travel. music you can press. | 专辑封面沿一条波浪横向流动，中央是一台小播放器，屏幕就是浪尖那张封面；拖动时封面滑上浪尖并融进设备。进度是卡片上沿探出的一排刻度，播放头是唯一的暖色点；控制键在卡片下沿抽出的薄片上。 | `motion`；含大量专辑封面素材 |
| 06 | cursor | a cursor for waiting — if you must wait, your cursor should be a toy. | 加载时，光标旁边跟着一个小魔方，随光标移动被「拧」动：转动进度直接由光标位移驱动，停下就停住。进度卡显示阶段文案与百分比。 | 仅 React / Next |
| 07 | countries | country search — just a country picker. | 普通国家搜索下拉；演示视频里选中后，面板轮廓**变形为该国地图轮廓**（美国 → 印度）。用 flubber 做路径插值，多环按面积与质心配对，逐帧直接写 `d` 属性，不经过 React state。 | `flubber`、`motion` |
| 08 | cmdk | ⌘k, but beautiful — the command palette is the front door, not a debug tool. | 克制的命令面板：人物、项目、操作分组，行尾保留各自快捷键，底部有键盘提示。入场 220ms、带一点模糊，起始缩放 0.97；滚动时离屏项平滑滑入，容器留 scroll-padding 避开边缘渐隐。 | `motion` |
| 09 | upload | file uploads shouldn't be boring — waiting is interface: every file lights up as it lands. | 深色上传区，背景散布大量文件类型小图标（边缘大而稀、中心小而密，固定随机种子避免水合不一致）。放入某类文件后，场中同类图标亮起对应颜色；底部进度是一条沿线绘制的螺旋线圈，按真实路径长度推进。含 `app/api/upload` 示例路由。 | `motion`、`lucide-react` |
| 10 | flatpack | loading screens but ikea — the skeleton is an assembly manual, allen key included. | 骨架屏画成宜家式装配说明书：白纸、黑色线稿、大号步骤数字、箭头、放大圈。零件逐个装好后，线稿按装配顺序填充成真实资料卡；最后「总有一颗螺丝剩下」。注释写明 "no assets anywhere — the whole manual is code"。 | `motion` |
| 11 | vinyl | vinyl toggle — the switch is a record. drag it, it spins. | 开关的滑块是一张黑胶唱片：关闭时在左侧，打开后滑到右侧、轨道变蓝，唱片持续旋转。CSS 按真实唱片由外向内分层：亮边、纹槽、曲间亮环、导入区、标签、轴孔。语义为 `role="switch"`。 | `motion` |
| 12 | thock | what if iphone keys were real — typing should weigh something, even on glass. | iPhone 信息界面，只有键盘换成机械键帽：上表面、前壁、侧壁、接触阴影；按下下沉约 3px，阴影收紧。音效用 Web Audio 合成「thock」（低频正弦 + 滤波噪声），首次真实点击后才出声。 | `motion` |
| 13 | receipt | paper receipt — purchases feel real on paper, so the confirmation is one. | 支付确认变成一张热敏纸小票，从出票口打印出来，带锯齿边、条码、二维码和 "THANK YOU"。纯 Tailwind，无样式表。 | `motion` |
| 14 | tornado | a paragraph, delivered by tornado — the letters spin in and land exactly where they belong. | 字母先在 canvas 里随龙卷风旋转下落，接近落点时交回 DOM 精确归位；每个字形只栅格化一次并缓存，避免每帧重绘文字。单词内部字母是不可拆的原子盒，段落排版不跳动。 | `motion` |
| 15 | thwip | buttons you can thwip — hover a button and your hand shoots a web at it. | 自定义光标是一只手，悬停按钮时向按钮射出蛛丝并拉住，移开后丝线垂落。借用蜘蛛侠意象。 | 仅 React / Next |
| 16 | effort | effort, all the way to galaxy — the harder it thinks, the more the bar lights up. | AI「思考强度」滑杆：Faster ↔ Smarter，从 Medium、High、Max 到 Galaxy，填充由紫色渐变为像素星点与星系，滑块变成像素小怪物。主题独立在 `themes/galaxy.ts`，像素 sprite 用字符画定义。 | 仅 React / Next |
| 17 | billiards | hold to confirm, but billiards — hold long enough and the ball drops into the pocket. | 三条台球桌式长按钮（confirm 绿 / send 蓝 / delete 红）。母球在左、球洞在右，按住时目标球沿球桌滚向洞口，**球落袋即确认**；提前松手则退回。确认后洞口显示对勾。支持 `navigator.vibrate`。 | 仅 React / Next |

关键帧：

| | | |
|---|---|---|
| ![playstation](./assets/craft-playstation.webp) | ![lego](./assets/craft-lego.webp) | ![toasts](./assets/craft-toasts.webp) |
| ![nostalgia](./assets/craft-nostalgia.webp) | ![nowplaying](./assets/craft-nowplaying.webp) | ![cursor](./assets/craft-cursor.webp) |
| ![countries](./assets/craft-countries.webp) | ![cmdk](./assets/craft-cmdk.webp) | ![upload](./assets/craft-upload.webp) |
| ![flatpack](./assets/craft-flatpack.webp) | ![vinyl](./assets/craft-vinyl.webp) | ![thock](./assets/craft-thock.webp) |
| ![receipt](./assets/craft-receipt.webp) | ![tornado](./assets/craft-tornado.webp) | ![thwip](./assets/craft-thwip.webp) |
| ![effort](./assets/craft-effort.webp) | ![billiards](./assets/craft-billiards.webp) | |

## 3. 可复用的设计原则

1. **物件的物理规律 = 状态反馈。** toasts 的像素熄灭就是剩余时间，billiards 的落袋就是确认完成，flatpack 的装配完成就是加载完成，upload 的同类图标点亮就是「收到了这类文件」。动效不是贴在状态外面的装饰，而是状态本身的表达。挑选隐喻时先问：这个物件里有没有一个天然的「过程 → 完成」动作，能和这个控件的状态一一对应？
2. **只换材质，不换结构。** thock 保留 iOS 键盘原有布局、联想栏和按键角色，「唯一改变的是每个键变成机械键帽」；cmdk、countries 保留标准交互，只提升手感。这样拟物不会破坏用户已学会的操作。
3. **材质用代码分层画，不贴图。** lego 拆成顶面 / 凸点 / 前壁 / 底座带，vinyl 按真实唱片由外向内分层，thock 用下沉加阴影收紧表现行程。好处是可换色、可缩放、体积小（flatpack 注释明确「没有任何素材」）。例外是 nostalgia、nowplaying、playstation 依赖照片或图标素材。
4. **固定参照物，移动内容。** playstation 的焦点胶囊永远不动，lego 的凸点固定在槽位上。减少布局测量，快速连续操作时也不会堆积退出动画。
5. **动效参数成组命名，并区分「形变」与「按压」。** lego 里 `MORPH` 是平稳弹簧，`PRESS_EASE` 是加速的硬压下，`EXIT` 比入场更快；cmdk 起始缩放 0.97 而不是从 0 开始。这些是可以直接搬进项目 motion token 的经验值。
6. **canvas 与 DOM 分工。** tornado 在空中用 canvas 画，落位交回 DOM；effort、billiards 用 canvas 画像素与球体。只在需要大量粒子或逐像素着色时上 canvas。
7. **面向 AI 的交付格式。** 每份 `.txt` 是一段固定结构的提示词：一句目标 + 一句 why → "Rebuild this in my project" → 要求保留 motion、timing、尺寸与颜色 → 依赖及安装命令 → 放置路径与样式隔离说明（把 `html/body` 规则限定到路由根类）→ 逐文件完整源码。这是「组件可被 agent 直接搬走」的一个现成模板，我们自己沉淀组件时可以照这个结构写。

## 4. 按件取用建议

| 档 | 件 | 适用 |
|---|---|---|
| 可优先考虑（状态语义清楚、结构标准） | 03 toasts、17 billiards、10 flatpack、09 upload、13 receipt、08 cmdk、07 countries | 通知倒计时、危险操作长按确认、骨架屏、上传、支付成功页、命令面板、国家选择 |
| 品牌 / 作品集 / 消费级场景再用 | 02 lego、11 vinyl、12 thock、05 nowplaying、04 nostalgia、16 effort、01 playstation | 需要性格的 landing、音乐或创作类产品、AI 强度选择 |
| 默认只作参考 | 06 cursor、15 thwip、14 tornado | 替换系统光标或大段文字入场动画，容易干扰操作或拖慢阅读；与 [Amicro 取用指南](../amicro-motion-registry-intake.md) 拒绝 cursor tricks 的判断一致 |

同一产品里最多保留一到两处这类拟物重音，否则会互相抢注意力。

## 5. 轮子与依赖

- [`motion`](https://motion.dev/)（`motion/react`，源码锁定 12.42.2，MIT）：17 件里 13 件使用。
- [`flubber`](https://github.com/veltman/flubber)（0.4.2）：countries 的轮廓变形。
- [`@paper-design/shaders-react`](https://github.com/paper-design/shaders)（0.0.77）：playstation 背景波纹；本仓已有 [`paper-shaders/`](../../paper-shaders/SKILL.md)。
- `lucide-react`（ISC）：toasts、upload 的图标。本仓图标标准是 Iconoir，接入时替换。
- 作者自己的 MIT 库 [ddoemonn/interior](https://github.com/ddoemonn/interior)：其中 [`hold-to-confirm`](https://interior.dev/docs/hold-to-confirm) 提供通用的长按确认 hook（`idle / holding / releasing / committed`，可配时长、松手回退速度、位移容差、触觉）。如果只需要可靠的长按确认逻辑，优先用这个 MIT 版本；billiards 只在需要台球皮肤时参考。

## 6. 边界与坑

- **许可：** 见结论。未声明许可证；作者 2026-09-02 曾公开抱怨 interior.dev 被克隆改名发布。引用时注明来源与链接，不整包再分发。
- **商标与第三方素材：** PlayStation / XMB、LEGO、IKEA、蜘蛛侠、iPhone 都是他人商标或形象，标题里直接使用；playstation 用了 RetroArch XMB 图标（CC-BY-4.0，需署名）；nowplaying、nostalgia 含专辑封面与照片。产品里使用时改名为中性描述，替换素材。
- **无障碍：** 17 份源码里，`cursor`、`thock`、`thwip`、`vinyl` 没有检测到 `useReducedMotion` 或 `prefers-reduced-motion`；thwip、cursor 替换或附加光标效果，键盘用户得不到等价反馈。接入时补 reduced-motion 静态态，并保证状态有文字可读。
- **声音与震动：** thock 的音效、billiards 的震动只能作为补充，必须可以关闭。
- **性能：** 粒子、canvas、shader（tornado、effort、playstation）在低端设备上要测；playstation 源码注释提到 shader 降分辨率渲染。
- **未核实：** 那 1 条引用帖的内容；craft 是否计划开源或补许可证；每件在真实产品中的可用性（只看了演示视频与源码，未在浏览器里逐件手动操作）。
