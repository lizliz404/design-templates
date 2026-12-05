# almonk Rex 站点 UI 进三维的产品片做法

观察文档。收进 `templates/niche-tasks/cfe-3d/`，因为 2026-12-06 在 GitHub 上尚未找到独立的 Niche Tasks 仓；这是权宜存放。对 CFE 3D 任务只作方法参照，不在本文发明实施方案。

经 X 接口读取原文，未改字。时间一律换算为 Asia/Shanghai。互动数为 2026-12-06 读取时的快照。原帖带 4 张图，补述帖带 2 张图，本文不入库，见原帖链接。本文收录：被引用的发布帖、做法主帖全文、作者补述，以及几条有实质内容的引用帖。未逐条收录全部 128 条引用与 186 条回复；转推不收录。

## 精华提炼

主帖不是“用一句 prompt 生成一条片”。@almonk（Alasdair Monk，Superlogical）在 Rex 公开发布后，说明站点上的 UI 片和 32 秒发布片是怎么做的。

做法可以分成可分开核验的几步：

1. 让 agent 通宵用 HTML/CSS 做一个 macOS 应用界面的孪生件，为的是可以任意缩放、方便在站点上讲不同故事。核验手段是持续比对原生应用与孪生件的像素差；他说输出几乎完美。这个评价是本人的尺子，第三方复现记录本文未见。
2. 要景深和透视时，不能把动态 HTML 场景直接放进 three.js。于是把每个 2D 帧做成静帧，投影进 3D 空间，再按虚拟时钟渲染全部静帧，最后拼成视频。
3. 为发布片做了一个 Blender 风格的小 3D 工作室界面，用来实时调分镜、动画和着色器，不必每改一次就重渲。他说整条片大约一小时微调就拼完了。
4. 补述：声音也全部用 Web Audio 合成，并按轨加混响等效果。不用 Blender 本体的原因之一，是这次大量用到 web 技术，全部留在同一套“平台”里更省事。音频先按模糊方向生成，再拆成分轨，方便调电平和试听别的声音。音频界面就是为这条片的 cue 做的，和画面播放头对齐。

同日 @mitchellh、@rsms、@NickADobos 等引用时，强调的是专业能力被 AI 放大，而不是“只要那条 prompt”。@tetumemo 后来把步骤整理成可测量的零件，并写了 3840×2160、24fps、216 帧、−16 LUFS 等数字，自称来自主帖和官方站点裏側页。本文未能在公开文档页核到这些数字，故只作为该引用帖的陈述，不当作已核实的官方规格。

对 CFE 3D 任务有用的，是这条路径本身：先做可测量的 UI 孪生件，再把 2D 帧投进 3D，用自制摄影界面实时导演，音画留在同一套 web 栈里。不是把产品窗口录下来再包装。

## 原文

### 1. 被引用的发布帖：Rex 对所有人开放

- 作者：almonk（@almonk）
- 时间：2026-12-04 01:22:56 Asia/Shanghai（原文 `2026-12-03T17:22:56.000Z`）
- 链接：https://x.com/almonk/status/2128540500143849507
- 快照：书签 2019，曝光 398675，赞 3914，引用 73，回复 163，转发 212
- 附 32 秒视频。帖内链接展示为 `superlogical.com/rex`，展开为 [Rex 安装文档](https://www.superlogical.com/rex/docs/installation)。产品站：https://www.superlogical.com/rex 。同日更新文：[Rex is now available to everyone](https://www.superlogical.com/updates/rex-available-to-everyone)（2026-12-03）。

> After 2 months of beta testing, today we're releasing Rex for everyone. No more waitlist. It's time.
> https://superlogical.com/rex

### 2. 做法主帖

- 作者：almonk（@almonk）
- 时间：2026-12-04 17:24:15 Asia/Shanghai（原文 `2026-12-04T09:24:15.000Z`）
- 链接：https://x.com/almonk/status/2128782424326738428
- 快照：书签 5965，曝光约 394452，赞 4857，引用 128，回复 186，转发 255
- 引用上一帖。附图 4 张（3840×2160）：
  - https://pbs.twimg.com/media/HYrzxo_WoAE9620.jpg
  - https://pbs.twimg.com/media/HYrzzRtWsAAgJSf.jpg
  - https://pbs.twimg.com/media/HYrz04PXMAAp7l9.jpg
  - https://pbs.twimg.com/media/HYrz6SuXEAAGzmT.jpg

全文（来自 `note_tweet.text`）：

> A lot of people asked about how I made this video and the various UI videos on the site...
>
> The idea of the ticking cursor has been in my head since we worked on Echo earlier this year, but I never had any use for it. The Rex launch finally presented an opportunity.
>
> For the site, I had an agent spend all night building a UI clone of our macOS app in html/css, so that it would be infinitely scalable and we could animate it easily for the site to tell various stories. It worked so well thanks to continually checking pixel difference between the native app and the twin, the output was almost perfect.
>
> Once I had the twin, I wanted to add depth of field and perspective. The obvious answer was to put the animated html scene in threejs, but you can't directly do this, so instead I take a still of every 2d frame and project it into 3d space, then take all the stills rendered against a virtual clock and render a video out from them all.
>
> For the launch video I created a little 3d studio app UI in the style of Blender so I could easily control the storyboard, animations and shaders and see the effects in realtime without needing to re-render. It worked so well, and I got the whole video together in an hour or so of tweaking.

### 3. 作者补述：声音也在 Web Audio 里合成

- 作者：almonk（@almonk）
- 时间：2026-12-05 02:15:15 Asia/Shanghai（原文 `2026-12-04T18:15:15.000Z`）
- 链接：https://x.com/almonk/status/2128916054646628354
- 快照：书签 680，曝光 32657，赞 810，引用 6，回复 20，转发 14
- 引用做法主帖。附图 2 张（3840×2160）：
  - https://pbs.twimg.com/media/HYttO5lWgAE742_.jpg
  - https://pbs.twimg.com/media/HYttaa7W0AApBbZ.jpg

全文（来自 `note_tweet.text`）：

> This really blew up. So here's a little more since there's some curiosity...
>
> The sound for the video is also entirely synthesised in Web Audio with reverb and other effects added per track. This is part of the reason I didn't use something like Blender directly: web technologies were so prevalent for this one, it was so much easier just to keep everything on one "platform".
>
> The audio was initially prompted from some vague direction. Then I had it split into stems and isolated. This allowed for some messing around with levels etc, and the ability to "audition" other sounds as needed.
>
> Since the audio interface is specifically designed for cuing this video, it ties in nicely with whats seen on screen at the playhead.

### 4. 相关引用帖

#### Mitchell Hashimoto（@mitchellh）

- 时间：2026-12-04 23:52:05 Asia/Shanghai（原文 `2026-12-04T15:52:05.000Z`）
- 链接：https://x.com/mitchellh/status/2128880025663680999
- 快照：书签 2594，曝光 225963，赞 3332，引用 21，回复 72，转发 114

> This is a prime example of a true professional augmented with AI. Well worth a read. I can’t tell you how many people asked me for “the prompt” to create our videos yesterday as if… there wasn’t much much much more skill involved.

#### Rasmus Andersson（@rsms）

- 时间：2026-12-05 01:02:12 Asia/Shanghai（原文 `2026-12-04T17:02:12.000Z`）
- 链接：https://x.com/rsms/status/2128897670689476838
- 快照：书签 239，曝光 17390，赞 334，引用 1，回复 5，转发 11

> An excellent example of how you can leverage ai tools and still operate as a deeply caring professional. There are no shortcuts to excellence but if you use the right tools for the job you might get there sooner

#### Nick Dobos（@NickADobos）

- 时间：2026-12-05 04:19:45 Asia/Shanghai（原文 `2026-12-04T20:19:45.000Z`）
- 链接：https://x.com/NickADobos/status/2128947386903048223
- 快照：书签 185，曝光 11434，赞 255，引用 1，回复 10，转发 7

全文（来自 `note_tweet.text`）：

> How to make a launch video in 2026:
>
> - first build an entire 3d video editing app
> - convert your entire app UI into a different programming language ensuring it’s pixel perfect
> - edit the video
>
> Incredible. 2 years ago this would have taken so long you couldn’t do it even with an infinite budget. I’m taking notes.

#### テツメモ（@tetumemo）

- 时间：2026-12-05 19:45:01 Asia/Shanghai（原文 `2026-12-05T11:45:01.000Z`）
- 链接：https://x.com/tetumemo/status/2129180238282449343
- 快照：书签 4，曝光 1573，赞 5，引用 1，回复 2，转发 0
- 这是第三方整理。文中的分辨率、帧数、LUFS 等数字，本文未在 Superlogical 公开文档页核到，只保留原文。

全文（来自 `note_tweet.text`）：

> 📝こんなに細かく作り方を紹介してくれるのねぇ、、、感謝！
> 製品の紹介動画は、もう画面を録画して作るものではなくなってきた。Rexの開発者almonkが公開した作り方は、工程が全部「測れる」形に分かれている
> https://t.co/xTdcCA5xQo
>
> Rexは、AIエージェントに仕事を任せるためのアプリで、2か月のベータを経て12月3日に正式公開された。今回公開されたのは製品の宣伝ではなく、その32秒の紹介動画の作り方のほうだった
>
> 工程は4つに分かれる
> ・エージェントが一晩かけて、アプリのUIをHTMLとCSSで複製する。本物とのピクセルの差を測り続けるので、似ているかどうかが数字で確かめられる
> ・2Dの各コマを静止画にして、three.jsの3D空間に配置する
> ・Blender風の自作の撮影画面で、絵コンテとシェーダーとカメラを実時間に調整する
> ・仮想の時計に合わせて描いた静止画をつなぎ、動画に書き出す。最後の組み立ては約1時間の調整で終わった
>
> 公式サイトの裏側ページには、数字も出ている。出力は3840×2160で24fps、カメラの動きにキーフレームは無く、時刻から計算で決まる。撮影したフレームは216枚で、音楽は合成で作られ、音量はマイナス16 LUFSにそろえてある
>
> ただし、手順と数字は本人の解説ポストと公式サイトの分で、第三者が同じ手順で再現した記録はまだない。「ほぼ完璧」な複製という評価も、本人の物差しでの話になる。Rex自体の料金や対応環境は、このポストの対象ではない
>
> それでも、この分け方は強いと思う。一発で生成させるのではなく、測れる部品に分けて、部品ごとに確かめられる形にする。エージェントに一晩任せても崩れなかったのは、その物差しがあったからだ

#### Joshua Guo（@jshguo）

- 时间：2026-12-05 23:47:08 Asia/Shanghai（原文 `2026-12-05T15:47:08.000Z`）
- 链接：https://x.com/jshguo/status/2129241167435026641
- 快照：书签 5，曝光 768，赞 14

> He built a studio, then directed it himself. A sudden idea and then acting on it matters far more than how you write the prompt.

#### Zayn Hao（@ZaynHao）

- 时间：2026-12-05 22:48:03 Asia/Shanghai（原文 `2026-12-05T14:48:03.000Z`）
- 链接：https://x.com/ZaynHao/status/2129226297364906328
- 快照：书签 2，曝光 722，赞 4

> 看到这个第一张图就感觉太厉害并且太有趣了。

#### Bob Durie（@mobob）

- 时间：2026-12-05 22:32:22 Asia/Shanghai（原文 `2026-12-05T14:32:22.000Z`）
- 链接：https://x.com/mobob/status/2129222353875779641
- 快照：书签 0，曝光 10，赞 0

> A good reminder that truly great content still requires great creativity and skill as it used to - just not as much time anymore.

#### Cheng（@TheyCallMeCheng）

- 时间：2026-12-06 01:15:03 Asia/Shanghai（原文 `2026-12-05T17:15:03.000Z`）
- 链接：https://x.com/TheyCallMeCheng/status/2129263291520172430
- 快照：书签 0，曝光 115，赞 0
- 附 25 秒视频，自称让 neon 为 Mac 剪贴板管理器仿做一条类似的片。本文未审这条仿片。

> I asked neon to copy this video for a clipboard manager for mac, ngl it's pretty good
