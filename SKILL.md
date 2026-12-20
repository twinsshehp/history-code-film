---
name: history-code-film
display_name: 历史人物纯代码动画（无旁白 · 节拍卡点版）
description: 工程化的纯代码 2D 矢量历史人物叙事动画制作 Skill。强制「全程零人声旁白（禁用 TTS 口播）+ 音乐节拍精准卡点 + 第二人称短锤字幕 + 左上角年份/年龄/核心倒计时 HUD + 参数化汉唐宫殿与粒子特效」，通过多核确定性 Chromium 渲染引擎输出 1080p/2K 高清成片并自动生成九宫格验片图。当用户想做「历史人物代码动画」「无旁白纯音乐历史动画」「纯代码叙事短片」「history-code-film」时使用本 Skill。
---

# History Code Film（历史人物纯代码动画）

**零人声旁白，一首节奏 BGM 定节拍，第二人称短锤字幕 + 2D 矢量代码剧场讲透历史人物一生。**

## 三条核心约束

1. **全程 0 人声旁白（禁用 TTS）**：严禁调用任何语音合成生成口播音轨，叙事完全由画面、第二人称短锤字幕、左上角状态栏和音乐节拍承载。
2. **音乐节拍精准卡点**：按 `assets/bgm/bgm_beats.json` 规划分镜起止时间点（序幕铺垫、重拍爆发切第一幕、静默反转、高潮收尾）；构建时通过 `--bgm` 指定无版权音乐文件，或将音频放于 `assets/bgm/default_master.m4a`。
3. **确定性纯函数渲染与模块化上限**：所有粒子、火焰、飘雪与烛火必须由当前秒数 `t` 与确定性哈希计算（禁用 `Math.random()`），确保多核并发渲染零闪烁；单个源码文件不超过 500 行。

## 五步标准流水线

1. **拆解人物剧本**：阅读 [剧本与卡点指南](references/SCRIPT_AND_BEAT_GUIDE.md)，确定第二人称视角、左上角倒计时核心指标、开场钩子与终局首尾呼应金句。
2. **初始化工程脚手架**：
   ```bash
   python3 scripts/scaffold_film.py --out-dir ./my-film --title "《人物标题》" --mode short
   ```
3. **定制分镜与短句字幕**：修改 `./my-film/assets/timeline.json` 与 `src/` 模块，复用 `src/palace.js` 的 4 套宫殿皮肤（`royal` / `regency` / `mourning` / `luoyang`）并编写专属角色与动作组件。
4. **一键渲染与封装**：
   ```bash
   python3 scripts/build_film.py \
     --project ./my-film \
     --bgm /path/to/your_bgm.m4a \
     --mode short \
     --size 1920x1080 \
     --fps 30 \
     --workers 6 \
     --output-name "output_film.mp4"
   ```
5. **验片交付**：打开 `./my-film/out/verify_sheet.jpg` 逐格检查 9 幕画面，确认无穿帮、无字压图且音画同步。
