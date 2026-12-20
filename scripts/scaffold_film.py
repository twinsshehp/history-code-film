#!/usr/bin/env python3
"""Scaffold a silent, original-BGM-synced historical code animation project."""
import argparse
import json
import shutil
from pathlib import Path

SKILL_ROOT = Path(__file__).resolve().parent.parent
TEMPLATE_DIR = SKILL_ROOT / "template"


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--out-dir", required=True, help="Target project directory")
    ap.add_argument("--title", default="《扶不起的阿斗》", help="Film title")
    ap.add_argument("--mode", choices=("short", "full"), default="short", help="Timeline duration preset")
    ap.add_argument("--force", action="store_true", help="Overwrite existing directory")
    args = ap.parse_args()

    out_dir = Path(args.out_dir).expanduser().resolve()
    if out_dir.exists() and not args.force:
        raise SystemExit(f"Target already exists: {out_dir} (pass --force to overwrite)")
    if out_dir.exists():
        shutil.rmtree(out_dir)

    shutil.copytree(TEMPLATE_DIR, out_dir)
    tl_path = out_dir / "assets" / "timeline.json"
    tl = json.loads(tl_path.read_text(encoding="utf-8"))
    tl["title"] = args.title
    tl["mode"] = args.mode
    tl["voiceover"] = False

    if args.mode == "full":
        scale = 246.6 / float(tl["duration"])
        tl["duration"] = 246.6
        for sc in tl["scenes"]:
            if sc["scene"] == "opening":
                sc["start"] = 0.0
                sc["end"] = 9.8
            else:
                sc["start"] = round(9.8 + (sc["start"] - 9.8) * ((246.6 - 9.8) / (78.0 - 9.8)), 3)
                sc["end"] = round(9.8 + (sc["end"] - 9.8) * ((246.6 - 9.8) / (78.0 - 9.8)), 3)
        tl["scenes"][-1]["end"] = 246.6
        for ln in tl["lines"]:
            if ln["scene"] != "opening":
                for k in ("segStart", "start", "end", "segEnd"):
                    ln[k] = round(9.8 + (ln[k] - 9.8) * ((246.6 - 9.8) / (78.0 - 9.8)), 3)

    tl_path.write_text(json.dumps(tl, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Scaffolded history-code-film project -> {out_dir} (mode={args.mode}, dur={tl['duration']}s, voiceover=False)")


if __name__ == "__main__":
    main()
