# history-code-film

**说一个历史人物名字，让 AI 直接帮你做出一条「纯音乐卡点 + 无机械配音」的历史故事动画短视频。**

不需要会写代码，不需要买视频剪辑软件，也不用花钱去 AI 视频网站抽卡。你只需要在支持 Skill 的 AI 工具里（如 Claude Code、Codex、Cursor、Antigravity、OpenClaw 等）打一句话，AI 就会自动写好剧本、画好场景、卡好音乐节奏，直接导出高清 MP4 成片。

---

## 一、小白直接看：你对 AI 说什么，能得到什么

装好以后，你不需要懂任何命令，只要像聊天一样对 AI 说话就行。

### 场景 1：先出一条 1 分钟左右的精华样片试试水

**直接复制发给 AI：**

> 用 history-code-film 帮我做一条关于「张飞」的 1 分钟精华版历史故事动画，背景音乐用我桌面上的 `bgm.mp3`，成品放到桌面的 `zhangfei-video` 文件夹里。

**你会得到：**
- **高清成品视频（`.mp4`）**：在 `zhangfei-video/out/` 里。1080p 高清画质，全程没有出戏的 AI 播音腔，靠节奏音乐、大号重点字幕、左上角「年份 + 年龄 + 核心数字倒计时」（比如结义兄弟从 3 变成 0）和古风动画把故事讲完。
- **九宫格预览图（`verify_sheet.jpg`）**：也在 `out/` 里，把全片 9 个关键画面拼成一张图，不用拉进度条，一眼就能检查有没有满意。

### 场景 2：做一条 4 分钟完整版，讲透人物一生

**直接复制发给 AI：**

> 用 history-code-film 帮我做一条「姜维」的完整版历史动画，时长控制在 4 分钟左右，讲清他从归降诸葛亮到十一次北伐的一生。先给我看分镜和台词大纲，我确认后再渲染出片，背景音乐用 `~/Music/epic.m4a`。

**你会得到：**
- 先拿到一份通俗的分镜和字幕稿，你可以随便删改台词、换剧情重点。
- 确认后，AI 会自动生成 4 分钟完整高清 MP4 视频和九宫格预览图，可以直接拿去发短视频平台。

### 场景 3：已经做好一条片子，只想微调几句台词或画面

**直接复制发给 AI：**

> 刚才那条张飞的视频，第 3 幕的台词帮我改成「长坂桥头一声吼，吓退百万曹兵」，把大殿背景换成下雪和白幡的悲凉氛围，其他不变，重新导出一条 2K 超清版。

**你会得到：**
- 人物长相、前面满意的镜头**完全不会变样**（不会像 AI 生视频那样一改全崩）。
- 只替换你指定的那几句词和那一幕氛围，几十秒内重新输出 `2560×1440` 2K 超清视频。

### 场景 4：把你自带的草稿或故事改编成视频

**直接复制发给 AI：**

> 用 history-code-film 把下面这段关于岳飞的故事做成 1 分多钟的无旁白历史动画，左上角倒计时用「十二道金牌：1 -> 12」，配乐用我给的 `yuefei.mp3`：【粘贴你的故事文本】

**你会得到：**
- AI 会把你的故事自动改成适合短视频看的短句字幕、配好人物动作与古风场景，直接导出成品 MP4。

---

## 二、使用前需要准备什么

你只需要准备两样东西：

1. **一个能帮你干活的 AI 编程助手**（任选其一即可）：Claude Code、Codex、Antigravity、Cursor、OpenClaw 等。
2. **一首你自己的背景音乐**（`.mp3`、`.m4a` 或 `.wav` 格式都可以）。因为版权原因，仓库里不自带音乐文件；你找一首喜欢的无版权纯音乐／古风节奏曲就行。

### 需要安装哪些依赖环境（你不用自己手动装）

电脑里一共只需要 4 个免费的基础工具：
- **Python 3.9+**（负责调度整个制片流程）
- **Node.js 18+**（负责运行画画和截图程序）
- **Playwright 和 Chromium**（在后台悄悄把动画一帧帧拍下来）
- **FFmpeg**（把画面和背景音乐合成最终的 MP4 视频）

**重要提示：上面这些软件你完全不需要懂，也不需要自己去搜教程安装，直接复制下面这段话发给 AI，让 AI 自己帮你查缺补漏装好就行。**

---

## 三、第 1 步：一句话让 AI 帮你装好环境和 Skill

打开你的 AI 助手（Claude Code / Codex / Antigravity / Cursor 等），**直接复制下面整段话发给它**：

> 请帮我安装并配置 Skill `https://github.com/twinsshehp/history-code-film`：
> 1. 把这个仓库克隆到我当前 AI 工具对应的 skills 目录（例如 `~/.agents/skills/history-code-film`、`~/.claude/skills/history-code-film` 或 `~/.codex/skills/history-code-film`）。
> 2. 检查我电脑上是否已经安装了 `python3`（3.9+）、`node`（18+）和 `ffmpeg`；如果缺哪个，请帮我安装好（macOS 优先用 Homebrew，Windows 用 winget）。
> 3. 进入刚装好的 `history-code-film` 目录，安装 `playwright` 并下载它需要的 Chromium 浏览器内核（`npm install playwright && npx playwright install chromium`）。
> 4. 全部装完后帮我做一次环境自检，告诉我是否已经准备就绪，以及接下来我该怎么把我的背景音乐文件交给你。

等 AI 回复「环境已全部就绪」，安装就彻底完成了！

> **偷懒小技巧**：如果你希望以后每次做视频都不用再提音乐路径，可以把你的默认配乐告诉 AI：  
> 「把桌面上的 `bgm.mp3` 复制为 `history-code-film` 的默认背景音乐（放到 `assets/bgm/default_master.m4a`），以后我没单独指定音乐时就默认用这首。」

---

## 四、常见问题（大白话版）

**1. 为什么视频里没有配音（旁白）？**  
这是本工具的刻意设计。很多 AI 历史视频一开口就是机械播音腔，观众听两秒就划走了。这套模板主打「大字短句 + 强节奏配乐 + 左上角数字变化」，让观众静下心看画面和文字，完播率反而更高。

**2. 导出一条视频要多久？收费吗？**  
个人学习、研究与非商业体验完全免费，全部在你自己电脑本地生成，不消耗任何视频生成网站的积分；如需用于任何商业用途，须先获得作者书面授权（详见文末 License 说明）。普通电脑渲染一条 1 分钟出头的 1080p 视频，大约只需要半分钟到 1 分钟左右。

**3. 只能做中国古代历史人物吗？**  
内置的现成背景模板是汉唐古风大殿（支持朝堂、阳光、灵堂白幡、红灯笼宴席 4 种氛围切换），做三国、秦汉、唐宋人物最顺手、最快；如果你想做战场、雪山、城墙或其他时代的故事，也可以直接跟 AI 说，AI 会按你的描述现场画出新场景。

**4. 生成出来的视频画风是什么样的？**  
简洁利落的 2D 扁平国风插画风格，画面干净、文字锐利、人物从头到尾长相统一，非常适合历史故事、人物一生盘点类短视频。

---

## 五、给开发者看的手动命令与目录说明

<details>
<summary>如果你习惯自己敲命令行，点这里展开技术细节</summary>

### 目录结构

```text
history-code-film/
├── SKILL.md                             # AI Agent 技能主规范
├── README.md                            # 使用说明
├── LICENSE                              # PolyForm Noncommercial License 1.0.0（非商用许可）
├── NOTICE                               # 版权与必填声明（Required Notice）
├── assets/bgm/bgm_beats.json            # 音乐节拍配置（可按自己的曲子微调重拍秒数）
├── references/SCRIPT_AND_BEAT_GUIDE.md  # 无旁白第二人称剧本与卡点写作指南
├── scripts/
│   ├── scaffold_film.py                 # 初始化单个视频工程
│   ├── build_film.py                    # 校验配置、合成配乐、渲染视频并输出九宫格预览图
│   └── render_video.mjs                 # 内置多进程 Playwright 渲染器
└── template/                            # 动画工程母版（HTML5 Canvas 2D）
    ├── index.html
    ├── assets/timeline.json             # 分镜时间轴与字幕配置
    └── src/                             # 场景、宫殿皮肤与人物绘制模块
```

### 手动两行命令出片

```bash
# 1. 新建工程（short 为约 78 秒精华版，full 为约 4 分钟完整版）
python3 scripts/scaffold_film.py --out-dir ./my-film --title "《人物标题》" --mode short

# 2. 修改 ./my-film/assets/timeline.json 和 src/ 后，渲染成片（2K 可将 --size 改为 2560x1440）
python3 scripts/build_film.py \
  --project ./my-film \
  --bgm /path/to/your_bgm.mp3 \
  --mode short \
  --size 1920x1080 \
  --fps 30 \
  --workers 6 \
  --output-name "output_film.mp4"
```

成片与九宫格预览图会生成在 `./my-film/out/` 目录下。如本地已安装 `lemo-opuscar` 并设置了 `LEMO_OPUSCAR_DIR`，脚本会自动优先复用其渲染器；未设置则自动使用内置的 `scripts/render_video.mjs`。

</details>

## License 与商业授权

本项目采用 **[PolyForm Noncommercial License 1.0.0](LICENSE)**（SPDX：`PolyForm-Noncommercial-1.0.0`）发布。

- **允许的免费用途**：个人学习、研究、实验测试与非营利用途可免费使用、修改与分发（二次分发时须完整保留 `LICENSE` 文件及 `NOTICE` 中的 `Required Notice` 版权声明）。
- **禁止未经授权的商业用途**：未经作者书面授权，严禁将本项目（含全部或部分代码、模板、脚本、Skill 规范及衍生作品）用于任何商业用途，包括但不限于商用内容变现与商单制作、对外提供付费服务或 SaaS／API、二次打包售卖、付费培训课程、MCN／团队／企业商业生产等。
- **申请商业授权**：如需用于任何商业场景，请先通过本仓库 [GitHub Issues](https://github.com/twinsshehp/history-code-film/issues) 联系作者 `twinsshehp` 获取正式书面授权。
