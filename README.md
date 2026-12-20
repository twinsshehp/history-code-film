# history-code-film

**Zero-voiceover, deterministic 2D vector historical storytelling animation Skill for AI Agents (Claude Code / Codex / Antigravity / OpenClaw).**

一套专为 AI Agent 打造的**纯代码 2D 矢量历史人物叙事动画开源 Skill**。

无需 AI 视频抽卡，无需 AI 播音腔旁白，用 HTML5 Canvas 2D 纯代码 + 多核确定性无头浏览器渲染 + 音乐节拍卡点门禁，25 秒批量出 1080p/2K 高清成片。

## 核心特性

- **零人声旁白硬门禁**：强制 `voiceover: false`，彻底告别出戏的 AI 口播腔，靠第二人称短锤字幕、左上角年份/年龄/核心倒计时 HUD、竖排古籍引用与音乐节拍留住观众。
- **一套宫殿代码，四套皮肤复用**：`template/src/palace.js` 参数化封装汉唐宫殿，一键切换暗金朝堂、天光束、冷蓝白幡灵堂与暖红灯笼宴席，无需重写背景。
- **确定性纯函数 `f(t)` 渲染，多核并发零闪烁**：火焰波浪、大臣金光粒子消散、漫天飘雪、烛火摇曳全部由时间 `t` 与确定性哈希算出，禁用 `Math.random()`，6 个并发 Chromium 渲染进程拼接严丝合缝。
- **内置一键脚手架与九宫格验片图**：一条命令初始化工程，一条命令完成门禁校验、配乐合成、多核渲染与 3x3 验片接触表输出。

## 目录结构

```text
history-code-film/
├── SKILL.md                           # Agent Skill 主指令文件
├── README.md                          # 项目说明与快速开始
├── LICENSE                            # MIT 开源协议
├── assets/bgm/bgm_beats.json          # 音乐节拍节点与双模式拼剪配置
├── references/SCRIPT_AND_BEAT_GUIDE.md# 无旁白第二人称剧本心法与卡点表
├── scripts/
│   ├── scaffold_film.py               # 一键初始化新历史人物工程
│   ├── build_film.py                  # 零旁白门禁 + 配乐合成 + 渲染封装 + 九宫格验片
│   └── render_video.mjs               # 独立开箱可用的多核确定性 Playwright 渲染器
└── template/                          # 完整 HTML5 Canvas 2D 模块化动画母版
    ├── index.html
    ├── assets/timeline.json
    └── src/
        ├── utils.js                   # PRNG、HUD、竖排注、短锤字幕
        ├── palace.js                  # 四皮肤参数化汉唐大殿
        ├── chars-palace.js            # 朝堂与特写矢量人物组件
        ├── chars-action.js            # 战马、玉玺交接与粒子消散组件
        ├── scenes-early.js            # 前半程分镜与火焰转场
        └── scenes-late.js             # 后半程分镜、拔剑投影、大雪寒梅与余烬收尾
```

## 快速开始

### 1. 环境准备

- Python 3.9+
- Node.js 18+ 与 `playwright`（`npm i playwright` 并安装 Chromium；如已配置 `LEMO_OPUSCAR_DIR` 会自动优先复用其渲染引擎）
- FFmpeg (`brew install ffmpeg`)

### 2. 准备你的无版权 BGM

> 为遵守音乐版权合规，本公开仓库不包含第三方受版权保护的音频文件。

请将你自己的无版权节奏纯音乐放入 `assets/bgm/default_master.m4a`（或在构建时通过 `--bgm /path/to/your_bgm.mp3` 指定），并在 `assets/bgm/bgm_beats.json` 按实际乐段调整重拍时间点。

### 3. 两行命令出片

```bash
# 1) 初始化一个新历史人物工程（short 为 78s 精华版，full 为完整长版）
python3 scripts/scaffold_film.py --out-dir ./my-film --title "《人物标题》" --mode short

# 2) 按需修改 ./my-film/assets/timeline.json 与 src/ 分镜后，一键渲染高清成片
python3 scripts/build_film.py \
  --project ./my-film \
  --bgm /path/to/your_bgm.m4a \
  --mode short \
  --size 1920x1080 \
  --fps 30 \
  --workers 6 \
  --output-name "output_film.mp4"
```

构建完成后，成片与 3x3 验片接触表将输出到 `./my-film/out/` 目录。

## 安装为 AI Agent Skill

将本仓库克隆到你的 Agent 技能目录（如 `~/.agents/skills/history-code-film`、`~/.claude/skills/history-code-film` 或 `~/.codex/skills/history-code-film`），随后直接对 Agent 说：

> 用 history-code-film 帮我做一条张飞（或姜维、荀彧、岳飞）的无旁白纯代码历史动画。

## License

MIT
