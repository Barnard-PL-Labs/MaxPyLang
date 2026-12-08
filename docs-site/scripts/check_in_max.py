"""
Open every patch the reference builds in Max itself, and record what Max can't load.

    python docs-site/scripts/build_examples.py      # first: makes src/generated/*.json
    python docs-site/scripts/check_in_max.py        # macOS, with Max running

Writes every example, starter and sketch patch to a temporary folder, each with a
loadbang -> delay 400 -> dispose -> thispatcher chain added so it closes itself, and opens
them one at a time in Max (open -g -a Max). Max writes "<name>: No such object" to its log
(~/Library/Application Support/Cycling '74/Max 9/Logs/Max.log); the lines that appear while
a patch is open are its errors.

Writes content/max_check.json: the Max version, the names Max reported as "No such object"
(build_examples.py leaves those objects out of the page, so the counts only include objects
that load in Max), and every error or warning line, by patch.
"""

import copy
import datetime
import json
import os
import plistlib
import re
import subprocess
import sys
import tempfile
import time
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent
GEN = SITE / "src" / "generated"
OUT = SITE / "content" / "max_check.json"
MAX = Path("/Applications/Max.app")
LOG = Path.home() / "Library" / "Application Support" / "Cycling '74" / "Max 9" / "Logs" / "Max.log"
WAIT = 1.0  # seconds per patch; it closes itself after 0.4


def patches():
    for e in json.loads((GEN / "examples.json").read_text()):
        yield f"example {e['file']}", e["patch"]
    for i, e in enumerate(json.loads((GEN / "sketches.json").read_text())):
        yield f"sketch {i}", e["patch"]
    for name, s in json.loads((GEN / "starters.json").read_text()).items():
        yield f"starter {name}", s["patch"]
    # The page already leaves out what the last check found, so those have no starter: try
    # each again as a lone box, so an object Max gains comes back.
    last = json.loads(OUT.read_text())["no_such_object"] if OUT.exists() else []
    for name in last:
        yield f"probe {name}", {"patcher": {"boxes": [{"box": {
            "id": "obj-1", "maxclass": "newobj", "text": name, "numinlets": 1, "numoutlets": 0,
            "patching_rect": [30.0, 30.0, 120.0, 22.0]}}], "lines": []}}


def self_closing(patch):
    p = copy.deepcopy(patch)
    P = p["patcher"]
    def box(i, text, cls="newobj", ins=1, outs=1, y=0):
        return {"box": {"id": i, "maxclass": cls, "text": text, "numinlets": ins, "numoutlets": outs,
                        "patching_rect": [900.0, 30.0 + y, 90.0, 22.0]}}
    P["boxes"] += [box("zz-lb", "loadbang", ins=1), box("zz-del", "delay 400", ins=2, y=30),
                   box("zz-msg", "dispose", cls="message", ins=2, y=60), box("zz-tp", "thispatcher", outs=2, y=90)]
    P.setdefault("lines", []).extend(
        {"patchline": {"source": [a, 0], "destination": [b, 0]}}
        for a, b in [("zz-lb", "zz-del"), ("zz-del", "zz-msg"), ("zz-msg", "zz-tp")])
    return p


def main():
    if not MAX.exists():
        sys.exit(f"Max not found at {MAX}")
    version = plistlib.loads((MAX / "Contents" / "Info.plist").read_bytes())["CFBundleShortVersionString"].split()[0]
    items = list(patches())
    errors = {}
    with tempfile.TemporaryDirectory() as tmp:
        for i, (label, patch) in enumerate(items):
            path = Path(tmp) / f"{i:04d}.maxpat"
            path.write_text(json.dumps(self_closing(patch)))
            start = LOG.stat().st_size
            subprocess.run(["open", "-g", "-a", str(MAX), str(path)], check=True)
            time.sleep(WAIT)
            with LOG.open(errors="replace") as fh:
                fh.seek(start)
                lines = [l.split("] ", 2)[-1] for l in fh.read().splitlines() if " error]" in l or " warning]" in l]
            if lines:
                errors[label] = lines
            if i % 100 == 0:
                print(f"{i}/{len(items)}", flush=True)
    missing = sorted({m.group(1) for ls in errors.values() for l in ls
                      if (m := re.match(r"(\S+): No such object$", l))})
    OUT.write_text(json.dumps({
        "max": version, "checked": datetime.date.today().isoformat(), "patches": len(items),
        "no_such_object": missing, "errors": errors,
    }, indent=1, sort_keys=False) + "\n")
    print(f"{len(items)} patches opened in Max {version}: {len(errors)} with errors; "
          f"no such object: {', '.join(missing) or 'none'} -> {OUT.relative_to(SITE.parent)}")


if __name__ == "__main__":
    main()
