"""
Compile every reference example with real maxpylang, ahead of time.

    python docs-site/scripts/build_examples.py

Each example is a short maxpylang script at content/examples/<stub>/<n>.py, where <stub>
is the object's Python name in maxpylang.objects (cycle_tilde for cycle~). Its docstring's
first line is the example's title; the rest is a sentence or two shown under it.

The script runs each one the way the browser's Python worker does (web/src/compiler/
pyodide-worker.ts, __compile): MaxPatch.save is captured instead of writing a file. The
patch JSON is stored with the code, so the page can play an example at once, without
loading Python in the browser.

An example fails the build if it raises, places an object maxpylang does not know,
uses dac~ (silent in the browser; use ezdac~), writes a name Max doesn't load (minus for -,
see not_in_max), or makes no patch.

It also builds a wheel of this repo's maxpylang into public/py/, which the browser's
Python installs when someone edits an example, and records its file name in
src/generated/wheel.json.

    python docs-site/scripts/build_examples.py --check FILE...   # compile only, write nothing

Writes src/generated/examples.json, plus two files the page uses for every entry:
  stubs.json  Max object name -> Python name in maxpylang.objects ("cycle~": "cycle_tilde")
  known.json  objects maxpylang can place, with the arguments it requires
and starters.json: for every object with no example, a few lines that place it and its patch.
"""

import ast
import io
import json
import re
import shutil
import subprocess
import sys
import warnings
from contextlib import redirect_stdout
from pathlib import Path

import maxpylang as mp
import os
import tempfile

from maxpylang.exceptions import ConnectionWarning, GraphWarning, UnknownObjectWarning

HERE = Path(__file__).resolve().parent
SITE = HERE.parent
ROOT = SITE.parent
EXAMPLES = SITE / "content" / "examples"
OUT = SITE / "src" / "generated"

STUB_LINE = re.compile(r"^(\w+) = MaxObject\('(.+)'\)$", re.M)


def aliases():
    """maxpylang's alias table: '*~' -> 'times~', 't' -> 'trigger', ... (as reffile.check_aliases)."""
    return json.loads((ROOT / "maxpylang" / "data" / "OBJ_INFO" / "obj_aliases.json").read_text())


def stub_names():
    """Max object name -> Python name, read from maxpylang/objects/{max,msp,jit,m4l}.py.

    An alias gets its target's stub: '*~' -> times_tilde, which places times~, the same
    object as *~.
    """
    names = {}
    for pkg in ("max", "msp", "jit", "m4l"):
        for py, max_name in STUB_LINE.findall((ROOT / "maxpylang" / "objects" / f"{pkg}.py").read_text()):
            names.setdefault(max_name, py)
    for alias, target in aliases().items():
        if target in names:
            names.setdefault(alias, names[target])
    return names


def not_in_max():
    """maxpylang's spelled-out names for the operators, each with the symbol the page uses.

    maxpylang names the operators after their reference pages: minus for -, times~ for *~.
    Max 9 doesn't load the control ones (minus 12 opens as "No such object"; checked in
    Max 9.2.1, content/max_check.json), nor dsp_delay. It does load the audio ones (times~),
    but they are the same objects as *~ and the rest. So the page lists each operator once,
    by its symbol, never shows these names, and an example that uses one fails.
    """
    out = {target: alias for alias, target in aliases().items() if re.fullmatch(r"(mc\.)?[^\w.]+~?", alias)}
    out["dsp_delay"] = "delay"
    return out


def max_has_no():
    """Objects maxpylang has data for that Max doesn't load: the names Max itself reported as
    "No such object" when check_in_max.py opened every patch (content/max_check.json). Some
    were removed from Max (rewire~), some are Windows-only (jit.dx.*) or load only inside
    Live. The page leaves them out, so its counts are of objects that load in Max."""
    path = SITE / "content" / "max_check.json"
    return set(json.loads(path.read_text())["no_such_object"]) if path.exists() else set()


def page_stubs(stubs):
    """The stubs the page offers: none that writes a name Max doesn't load (minus writes
    "minus", so - is shown as patch.place("- 12") instead)."""
    bad = not_in_max()
    wrong = {py for name, py in stubs.items() if name in bad}
    return {name: py for name, py in stubs.items() if name not in bad and py not in wrong}


STUB_DIGEST = re.compile(r'^class _T_\w+\(MaxObject\):\n    """\n(\S+) - (.+)$', re.M)


def digests():
    """One-line summaries for every object, from the stubs' docstrings (maxpylang/objects/*.pyi, all four packages).

    web/src/generated/objdocs.json has fuller docs, but misses some objects (abs, whose stub
    is abs_); the page falls back to these.
    """
    out = {}
    for pkg in ("max", "msp", "jit", "m4l"):
        for name, digest in STUB_DIGEST.findall((ROOT / "maxpylang" / "objects" / f"{pkg}.pyi").read_text()):
            out.setdefault(name, digest.strip())
    return out


def known_objects():
    """Objects maxpylang has data for, with their required arguments."""
    known = {}
    for path in sorted((ROOT / "maxpylang" / "data" / "OBJ_INFO").glob("*/*.json")):
        info = json.loads(path.read_text())
        args = info.get("args", {})
        if isinstance(args, str):  # most files store this as a Python-literal string
            args = ast.literal_eval(args)
        required = [a.get("name") for a in args.get("required", []) if isinstance(a, dict)]
        known[path.stem] = {"required": required}
    for alias, target in aliases().items():
        if target in known:
            known.setdefault(alias, {**known[target], "aliasOf": target})
    for name in [*not_in_max(), *max_has_no()]:
        known.pop(name, None)
    return known


# What an example must never trigger: an object maxpylang doesn't know, a cord that sends
# audio where it can't go (checked at connect), or a patch whose shape is wrong: a hot
# loop, audio feedback with no delay, output that reaches nothing (checked at save).
PROBLEMS = (UnknownObjectWarning, ConnectionWarning, GraphWarning)

# Warnings known to be false alarms in maxpylang, each matched exactly. Remove an entry
# once maxpylang is fixed (the build then fails until the entry goes).
# - maxpylang/data/graph_roles.json lists number~ as a display but not mc.number~, so a
#   patch that only shows a value in mc.number~ is reported as having a dead output.
# - graphcheck.py reads only the name typed in a forward box, so a "send high" message that
#   points the forward at "high" is not seen, and that receive is reported as unreachable.
FALSE_ALARMS = {
    "GraphWarning: receive high (obj-9): nothing in this patch sends to 'high', so nothing ever comes out. It needs a `send high`.",
    "GraphWarning: mc.number~ (obj-5): output never reaches an output, a display, or a side effect.",
}


def compile_example(source):
    """Run a script and return the patch it saves, and any warnings maxpylang raised.

    save() really runs, with its checks, into a scratch folder; the patch is captured as
    the browser worker does (web/src/compiler/pyodide-worker.ts).
    """
    captured = {}
    original = mp.MaxPatch.save

    def _save(self, filename="default.maxpat", *args, **kwargs):
        captured["json"] = self.get_json()
        kwargs["verbose"] = False
        original(self, os.path.basename(str(filename)), *args, **kwargs)

    mp.MaxPatch.save = _save
    namespace = {}
    cwd = os.getcwd()
    try:
        with tempfile.TemporaryDirectory() as scratch, warnings.catch_warnings(record=True) as caught, \
                redirect_stdout(io.StringIO()):
            os.chdir(scratch)
            warnings.simplefilter("always")
            exec(compile(source, "<example>", "exec"), namespace)
    finally:
        os.chdir(cwd)
        mp.MaxPatch.save = original
    problems = [f"{w.category.__name__}: {str(w.message).splitlines()[0]}"
                for w in caught if issubclass(w.category, PROBLEMS)]
    problems = [p for p in problems if p not in FALSE_ALARMS]
    return captured.get("json"), problems


def box_names(patch):
    out = []
    for b in patch["patcher"]["boxes"]:
        box = b["box"]
        if box.get("maxclass") == "newobj":
            out.append(box.get("text", "").split(" ")[0])
        else:
            out.append(box.get("maxclass"))
    return out


def split_docstring(source):
    """(docstring, code after it); the page shows the code and the docstring separately."""
    m = re.match(r'\s*"""(.*?)"""\n*', source, re.S)
    return (m.group(1), source[m.end():]) if m else ("", source)


def parse_docstring(source):
    m = re.match(r'\s*"""(.*?)"""', source, re.S)
    if not m:
        return "", ""
    lines = m.group(1).strip().splitlines()
    return lines[0].strip(), " ".join(line.strip() for line in lines[1:]).strip()


# Values for the arguments some objects require, so a starter places a working object.
ARG_VALUES = {"host": "localhost", "port": 7400, "expression": "$i1 + 1", "name": "myname"}
# Objects whose argument has a grammar of its own.
# Checked in Max (check_in_max.py): with a made-up word these print an error when loaded.
OBJECT_ARGS = {
    "if": ["$i1 > 0 then bang"],
    "adstatus": ["sr"],             # which setting: sr is the sample rate
    "filepath": ["search", 1],      # which search path
    "setclock": ["myclock", "mul"],  # a clock name, then its mode
    "zl": ["group"],                # the mode: zl.group
    "serial": ["a"],                # the port letter
    "windowed-fft~": [512, 512],    # fft size and interval (Max needs 16 or more)
}


def placeholder(arg):
    """A plain value for a required argument, by its name or else its type."""
    name, types = arg.get("name") or "", arg.get("type") or []
    for key, value in ARG_VALUES.items():
        if key in name.lower():
            return value
    if "int" in types:
        return 1
    if "float" in types or "number" in types:
        return 1.0
    if "list" in types:
        return "1 2 3"
    return "myname"


def required_args(name):
    path = next((ROOT / "maxpylang" / "data" / "OBJ_INFO").glob(f"*/{name}.json"), None)
    if path is None:
        return []
    args = json.loads(path.read_text()).get("args", {})
    if isinstance(args, str):
        args = ast.literal_eval(args)
    return [a for a in args.get("required", []) if isinstance(a, dict)]


def starter_source(name, stub, ins=1, outs=1):
    """A few lines that place one object, with the arguments it needs, ready to connect."""
    values = OBJECT_ARGS.get(name) or [placeholder(a) for a in required_args(name)]
    if stub and not any(isinstance(v, str) and " " in v for v in values):
        call = f"{stub}({', '.join(repr(v) for v in values)})" if values else stub
        lines = [f"from maxpylang.objects import {stub}", "", "patch = mp.MaxPatch()",
                 f"obj = patch.place({call})[0]"]
    else:
        text = " ".join([name] + [str(v) for v in values])
        lines = ["", "patch = mp.MaxPatch()", f"obj = patch.place({text!r})[0]"]
    return "\n".join(["import maxpylang as mp", *lines,
                      ("# connect it: patch.connect((obj.outs[0], other.ins[0]))" if outs else
                       "# connect it: patch.connect((other.outs[0], obj.ins[0]))" if ins else
                       "# it has no inlets or outlets: it works on its own"),
                      f"patch.save({(stub or 'patch')!r})", ""])


def starters(examples, stubs):
    """A starting point for every object with no example: code that places it, and its patch.

    The page shows these where an example would be (Code and Patch tabs), so every object
    has the same panel. A lone object can't make sound, so these are never played, and a
    starter that maxpylang can't build is left out (the object then shows its reference only).
    """
    have = {e["object"] for e in examples}
    alias = aliases()
    # An alias shares its object's starter, except a name like -, whose object's other
    # name (minus) Max doesn't load: - gets its own.
    shared = {a for a, target in alias.items() if target not in not_in_max()}
    out, skipped = {}, []
    for name in sorted(known_objects()):
        if name in shared or name in have or any(alias.get(o) == name for o in have):
            continue
        source = starter_source(name, stubs.get(name))
        try:
            patch, problems = compile_example(source)
        except Exception as exc:
            skipped.append(f"{name} ({type(exc).__name__})")
            continue
        if patch is None or any(p.startswith(("UnknownObjectWarning", "ConnectionWarning")) for p in problems):
            skipped.append(name)
            continue
        box = patch["patcher"]["boxes"][0]["box"]
        # The hint under the object names a cord it can really take.
        source = starter_source(name, stubs.get(name), box.get("numinlets", 0), box.get("numoutlets", 0))
        out[name] = {"code": source, "patch": patch}
    return out, skipped


def build_wheel():
    """A wheel of this checkout's maxpylang, for Python in the browser."""
    dest = SITE / "public" / "py"
    shutil.rmtree(dest, ignore_errors=True)
    dest.mkdir(parents=True)
    subprocess.run([sys.executable, "-m", "pip", "wheel", str(ROOT), "--no-deps", "--quiet",
                    "--wheel-dir", str(dest)], check=True)
    (wheel,) = dest.glob("maxpylang-*.whl")
    return wheel.name


def main():
    stubs = stub_names()
    by_stub = {}
    for name, py in stubs.items():  # the object's own name, not an alias
        if name not in aliases():
            by_stub.setdefault(py, name)
    # An example folder is named by stub (times_tilde); list it under the name the
    # reference uses (*~) when that is an alias of the stub's object.
    listed = {o for c in json.loads((SITE / "content" / "categories.json").read_text())["categories"] for o in c["objects"]}
    shown_as = {target: alias for alias, target in aliases().items() if alias in listed and target not in listed}
    examples, errors = [], []

    check = "--check" in sys.argv
    paths = ([Path(a).resolve() for a in sys.argv[sys.argv.index("--check") + 1:]] if check
             else sorted(EXAMPLES.glob("*/*.py")))
    for path in paths:
        stub = path.parent.name
        obj = by_stub.get(stub)
        obj = shown_as.get(obj, obj)
        obj = not_in_max().get(obj, obj)
        rel = path.relative_to(SITE)
        if obj is None:
            errors.append(f"{rel}: folder '{stub}' is not a name in maxpylang.objects")
            continue
        source = path.read_text()
        title, note = parse_docstring(source)
        try:
            patch, unknown = compile_example(source)
        except Exception as exc:  # report every failing example, not just the first
            errors.append(f"{rel}: {type(exc).__name__}: {exc}")
            continue
        if patch is None:
            errors.append(f"{rel}: makes no patch (call patch.save())")
            continue
        names = box_names(patch)
        for problem in unknown:
            errors.append(f"{rel}: {problem}")
        for name in sorted(set(names) & not_in_max().keys()):
            errors.append(f"{rel}: places {name}, which Max doesn't load; write {not_in_max()[name]}")
        if "dac~" in names:
            errors.append(f"{rel}: uses dac~, which is silent in the browser; use ezdac~")
        # Every example has an output: speakers (ezdac~, mc.ezdac~, playlist~, or plugout~,
        # a Max for Live device's output, which the browser plays too), or for a
        # video example, a picture (jit.pwindow / jit.window).
        outputs = {"ezdac~", "mc.ezdac~", "playlist~", "plugout~", "jit.pwindow", "jit.window"}
        if not outputs & set(names):
            errors.append(f"{rel}: has no output (ezdac~, or jit.pwindow for video), so nothing happens")
        if not title:
            errors.append(f"{rel}: needs a docstring whose first line is the example's title")
        examples.append({
            "object": obj, "stub": stub, "index": int(path.stem), "file": str(rel),
            "title": title, "note": note, "code": split_docstring(source)[1],
            "objects": sorted(set(names)), "patch": patch,
        })

    # Sketches: whole patches for the getting-started page (content/sketches/<name>.py),
    # compiled and checked the same way; the page plays the first one when it opens.
    sketches = []
    for path in ([] if check else sorted((SITE / "content" / "sketches").glob("*.py"))):
        rel = path.relative_to(SITE)
        source = path.read_text()
        try:
            patch, problems = compile_example(source)
        except Exception as exc:
            errors.append(f"{rel}: {type(exc).__name__}: {exc}")
            continue
        if patch is None:
            errors.append(f"{rel}: makes no patch (call patch.save())")
            continue
        errors.extend(f"{rel}: {p}" for p in problems)
        if "ezdac~" not in box_names(patch):
            errors.append(f"{rel}: has no ezdac~, so nothing is heard")
        sketches.append({"name": path.stem, "code": source, "patch": patch})

    if errors:
        print(f"{len(errors)} problem(s):", file=sys.stderr)
        for e in errors:
            print("  " + e, file=sys.stderr)
        sys.exit(1)
    if check:
        for e in examples:
            print(f"ok  {e['file']}  ->  {e['object']}: {e['title']}  [{', '.join(e['objects'])}]")
        return

    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "examples.json").write_text(json.dumps(examples, indent=1))
    (OUT / "sketches.json").write_text(json.dumps(sketches, indent=1))
    (OUT / "stubs.json").write_text(json.dumps(page_stubs(stubs), indent=1, sort_keys=True))
    (OUT / "known.json").write_text(json.dumps(known_objects(), indent=1, sort_keys=True))
    (OUT / "digests.json").write_text(json.dumps(digests(), indent=1, sort_keys=True))
    starter, skipped = starters(examples, page_stubs(stubs))
    (OUT / "starters.json").write_text(json.dumps(starter, separators=(",", ":"), sort_keys=True))
    print(f"{len(starter)} starters for objects with no example" + (f"; {len(skipped)} left out: {' '.join(skipped)}" if skipped else ""))
    # playlist~ in the browser fetches its sounds from <site>/samples/ (web's drum kit);
    # the examples that load a file use the loops in content/samples/fx.
    samples = SITE / "public" / "samples"
    shutil.rmtree(samples, ignore_errors=True)
    shutil.copytree(ROOT / "web" / "public" / "samples", samples)
    shutil.copytree(SITE / "content" / "samples", samples, dirs_exist_ok=True)
    if "--no-wheel" not in sys.argv:
        (OUT / "wheel.json").write_text(json.dumps({"file": build_wheel()}))
    print(f"{len(examples)} examples for {len({e['object'] for e in examples})} objects -> {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
