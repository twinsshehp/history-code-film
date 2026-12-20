#!/usr/bin/env python3
"""Render a silent (0-voiceover) history code film with BGM beat alignment and 3x3 QA sheet."""
import argparse
import json
import os
import subprocess
from pathlib import Path

SKILL_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_BGM = SKILL_ROOT / "assets" / "bgm" / "default_master.m4a"
BGM_BEATS = SKILL_ROOT / "assets" / "bgm" / "bgm_beats.json"
STANDALONE_RENDERER = SKILL_ROOT / "scripts" / "render_video.mjs"


def resolve_renderer() -> Path:
    lemo_dir = os.environ.get("LEMO_OPUSCAR_DIR", "").strip()
    if lemo_dir:
        cand = Path(lemo_dir).expanduser() / "core" / "render" / "video.mjs"
        if cand.is_file():
            return cand
    home_lemo = Path.home() / "lemo-opuscar" / "core" / "render" / "video.mjs"
    if home_lemo.is_file():
        return home_lemo
    return STANDALONE_RENDERER


def probe_duration(path: Path) -> float:
    out = subprocess.check_output(
        [
            "ffprobe", "-v", "error",
            "-show_entries", "format=duration",
            "-of", "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        text=True,
    ).strip()
    return float(out)


def verify_silent_contract(project_dir: Path) -> dict:
    tl_path = project_dir / "assets" / "timeline.json"
    if not tl_path.is_file():
        raise SystemExit(f"[TIMELINE_MISSING] Missing {tl_path}")
    tl = json.loads(tl_path.read_text(encoding="utf-8"))
    if tl.get("voiceover", False) is not False:
        raise SystemExit('[VOICEOVER_FORBIDDEN] timeline.json must set "voiceover": false (0 narration allowed).')
    dur = float(tl.get("duration", 0))
    if dur <= 5:
        raise SystemExit(f"[BAD_DURATION] Invalid timeline duration: {dur}")
    return tl


def build_bgm_track(bgm_src: Path, out_audio: Path, dur: float, mode: str, beats: dict) -> None:
    src_dur = probe_duration(bgm_src)
    if mode == "full" and src_dur >= dur - 0.8:
        subprocess.run(
            [
                "ffmpeg", "-y", "-loglevel", "error",
                "-i", str(bgm_src),
                "-t", f"{dur:.3f}",
                "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2",
                str(out_audio),
            ],
            check=True,
        )
        return

    splice = beats.get("short_mode_splice", {})
    tail_start = float(splice.get("tail_start_sec", max(0.0, src_dur - 28.0)))
    tail_end = min(src_dur, float(splice.get("tail_end_sec", src_dur)))
    xfade = float(splice.get("crossfade_sec", 1.8))
    tail_len = max(0.0, tail_end - tail_start)

    if src_dur < tail_end or dur <= tail_len + 12.0 or tail_len < 6.0:
        fade_out_st = max(0.0, dur - 2.5)
        subprocess.run(
            [
                "ffmpeg", "-y", "-loglevel", "error",
                "-stream_loop", "-1", "-i", str(bgm_src),
                "-t", f"{dur:.3f}",
                "-af", f"afade=t=out:st={fade_out_st:.3f}:d=2.5",
                "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2",
                str(out_audio),
            ],
            check=True,
        )
        return

    head_len = dur - tail_len + xfade
    filter_complex = (
        f"[0:a]atrim=0:{head_len:.3f},asetpts=PTS-STARTPTS[head];"
        f"[0:a]atrim={tail_start:.3f}:{tail_end:.3f},asetpts=PTS-STARTPTS[tail];"
        f"[head][tail]acrossfade=d={xfade:.3f}:c1=tri:c2=tri,atrim=0:{dur:.3f}[out]"
    )
    subprocess.run(
        [
            "ffmpeg", "-y", "-loglevel", "error",
            "-i", str(bgm_src),
            "-filter_complex", filter_complex,
            "-map", "[out]",
            "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2",
            str(out_audio),
        ],
        check=True,
    )


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--project", required=True, help="Project folder containing index.html")
    ap.add_argument("--bgm", default="", help="Path to your royalty-free BGM audio file")
    ap.add_argument("--mode", choices=("short", "full"), default="short")
    ap.add_argument("--size", default="1920x1080", help="Output WxH (e.g. 1920x1080 or 2560x1440)")
    ap.add_argument("--fps", type=int, default=30)
    ap.add_argument("--workers", type=int, default=6)
    ap.add_argument("--output-name", default="film_silent_bgm.mp4")
    args = ap.parse_args()

    project_dir = Path(args.project).expanduser().resolve()
    bgm_src = Path(args.bgm).expanduser().resolve() if args.bgm else DEFAULT_BGM
    if not bgm_src.is_file():
        raise SystemExit(
            f"[BGM_MISSING] BGM file not found: {bgm_src}\n"
            "Place a royalty-free audio file at assets/bgm/default_master.m4a or pass --bgm /path/to/bgm.mp3."
        )

    beats = json.loads(BGM_BEATS.read_text(encoding="utf-8"))
    tl = verify_silent_contract(project_dir)
    dur = float(tl["duration"])
    renderer = resolve_renderer()

    out_dir = project_dir / "out"
    out_dir.mkdir(parents=True, exist_ok=True)
    silent_mp4 = out_dir / "_silent_render.mp4"
    bgm_m4a = out_dir / "_bgm_ready.m4a"
    final_mp4 = out_dir / args.output_name
    sheet_jpg = out_dir / "verify_sheet.jpg"

    print(f"[1/4] Preparing BGM ({args.mode}, dur={dur:.2f}s, voiceover=0)...", flush=True)
    build_bgm_track(bgm_src, bgm_m4a, dur, args.mode, beats)

    print(f"[2/4] Rendering via {renderer.name} ({args.size} @ {args.fps}fps, {args.workers} workers)...", flush=True)
    subprocess.run(
        [
            "node", str(renderer), str(project_dir),
            "--fps", str(args.fps),
            "--workers", str(args.workers),
            "--size", args.size,
            "--out", str(silent_mp4),
        ],
        check=True,
    )

    print(f"[3/4] Muxing silent visual + BGM -> {final_mp4.name}...", flush=True)
    subprocess.run(
        [
            "ffmpeg", "-y", "-loglevel", "error",
            "-i", str(silent_mp4),
            "-i", str(bgm_m4a),
            "-c:v", "copy", "-c:a", "copy",
            "-movflags", "+faststart", "-shortest",
            str(final_mp4),
        ],
        check=True,
    )

    print("[4/4] Generating 3x3 contact sheet and probing final MP4...", flush=True)
    step = max(1.0, dur / 9.2)
    subprocess.run(
        [
            "ffmpeg", "-y", "-loglevel", "error",
            "-i", str(final_mp4),
            "-vf", f"fps=1/{step:.3f},scale=640:360,tile=3x3",
            "-frames:v", "1",
            str(sheet_jpg),
        ],
        check=True,
    )
    probe = subprocess.check_output(
        [
            "ffprobe", "-v", "error",
            "-show_entries", "format=duration,size:stream=codec_name,width,height,r_frame_rate,sample_rate,channels",
            "-of", "default=noprint_wrappers=1",
            str(final_mp4),
        ],
        text=True,
    )
    silent_mp4.unlink(missing_ok=True)
    bgm_m4a.unlink(missing_ok=True)
    print(f"DONE -> {final_mp4}\nSHEET -> {sheet_jpg}\n{probe.strip()}")


if __name__ == "__main__":
    main()
