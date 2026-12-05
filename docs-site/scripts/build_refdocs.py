"""Reference docs for every object the page lists, from Max's own reference pages.

Writes content/refdocs.json: for each object maxpylang can place, the summary,
description, inlets, outlets, arguments and messages from its *.maxref.xml. The page uses
these where its other data (web/src/generated/objdocs.json) has gaps, so an object with no
example still has its basic documentation, and the Reference tab lists the messages each
object accepts.

Needs a Max install (Max's reference pages are not in this repo), so the output is committed;
run it again after a Max update:

    python scripts/build_refdocs.py [/Applications/Max.app]
"""

import json
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
MAX = Path(sys.argv[1] if len(sys.argv) > 1 else "/Applications/Max.app")
REFPAGES = MAX / "Contents/Resources/C74/docs/refpages"
OUT = HERE / "content/refdocs.json"

# Placeholder text Max's generated pages leave in when nobody wrote the entry.
PLACEHOLDERS = {"", "TEXT_HERE", "OBJARG_NAME", "INLET_TYPE", "OUTLET_TYPE", "OBJARG_TYPE"}
# A message whose only text says it's another message adds nothing to a short list.
MAX_MESSAGES = 12
SAME_AS = re.compile(r"^(performs|has) the same (function|effect) as", re.I)


def text(el) -> str:
    """An element's text with its markup (<m>, <o>, <i>…) dropped and spaces collapsed."""
    if el is None:
        return ""
    t = re.sub(r"\s+", " ", "".join(el.itertext())).strip()
    return "" if t in PLACEHOLDERS else t


def first_sentence(t: str, limit: int = 420) -> str:
    """Descriptions can run to several paragraphs; keep them to a readable length."""
    if len(t) <= limit:
        return t
    cut = t.rfind(". ", 0, limit)
    return t[: cut + 1] if cut > 0 else t[:limit].rstrip() + "…"


def ports(root, kind: str) -> list:
    out = []
    for p in root.findall(f"{kind}list/{kind}"):
        label = text(p.find("digest")) or text(p.find("description"))
        if not label:
            continue
        ptype = (p.get("type") or "").lower()
        domain = "signal" if "signal" in ptype else ("" if ptype in ("", "inlet_type", "outlet_type") else "control")
        out.append({"index": int(p.get("id", len(out))), "text": label, "domain": domain})
    return out


def parse(path: Path) -> dict:
    root = ET.parse(path).getroot()
    args = []
    for a in root.findall("objarglist/objarg"):
        name = a.get("name") or ""
        if name in PLACEHOLDERS:
            continue
        args.append({"name": name, "type": a.get("type") or "", "optional": a.get("optional") == "1",
                     "text": text(a.find("digest"))})
    messages = []
    for m in root.findall("methodlist/method"):
        digest = text(m.find("digest"))
        if not digest or SAME_AS.match(digest):
            continue
        margs = [a.get("name") for a in m.findall("arglist/arg") if a.get("name") and a.get("name") not in PLACEHOLDERS]
        messages.append({"name": m.get("name"), "args": margs, "text": digest})
    return {
        "digest": text(root.find("digest")),
        "description": first_sentence(text(root.find("description"))),
        "inlets": ports(root, "inlet"),
        "outlets": ports(root, "outlet"),
        "args": args,
        # The common ones come first in Max's pages; past a dozen the list stops being read.
        "messages": messages[:MAX_MESSAGES],
    }


def main() -> None:
    if not REFPAGES.is_dir():
        sys.exit(f"No Max reference pages at {REFPAGES}: pass the path to Max.app.")
    pages = {p.name[: -len(".maxref.xml")]: p for p in REFPAGES.glob("*/*.maxref.xml")}
    known = json.loads((HERE / "src/generated/known.json").read_text())
    out, missing = {}, []
    for name in sorted(known):
        page = pages.get(name) or pages.get(known[name].get("aliasOf") or "")
        if not page:
            missing.append(name)
            continue
        out[name] = parse(page)
    OUT.write_text(json.dumps(out, separators=(",", ":"), sort_keys=True, ensure_ascii=False) + "\n")
    print(f"{len(out)} objects from {REFPAGES}; {len(missing)} have no reference page")
    if missing:
        print("  " + " ".join(missing))


if __name__ == "__main__":
    main()
