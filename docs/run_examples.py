"""
Check that every example in docs/examples/ works as the docs say.

    python docs/run_examples.py            # run the examples
    python docs/run_examples.py --types    # also type-check them with mypy and pyright
    python docs/run_examples.py --write    # rewrite docs/examples/rules/*.txt from a run

Each example runs in a fresh temporary folder, and must
  - exit without an error,
  - place no unknown objects (no UnknownObjectWarning, no "PatchCheck: unknown objects :" list),
  - raise none of maxpylang's warnings (UnknownObjectWarning, AttributeWarning,
    ConnectionWarning, GraphWarning, MessageWarning, DeviceWarning),
  - save at least one .maxpat or .amxd file.

bad_*.py files are never run. With --types, the other examples must type-check with 0 errors,
and in bad_*.py exactly the lines ending in `# error` must be flagged, which shows the checks fire.

docs/examples/rules/ holds one pair per check in the rules reference (docs/source/guide/checks/):
  - <rule>.py makes the mistake. It must raise exactly the warnings in <rule>.txt, which the
    reference page shows as the example's output, and still save a patch. --write rewrites
    the .txt files from a run, for when a message is changed on purpose.
  - <rule>_fixed.py is the "Use instead" version, and must pass like any other example.
"""

import re
import shutil
import subprocess
import sys
import tempfile
import textwrap
from pathlib import Path

EXAMPLES = Path(__file__).resolve().parent / "examples"
RULES = EXAMPLES / "rules"
UNKNOWN_LIST = re.compile(r"PatchCheck: unknown objects :\s*\n\s+obj-")
WARNINGS = ("UnknownObjectWarning", "AttributeWarning", "ConnectionWarning",
            "GraphWarning", "MessageWarning", "DeviceWarning")

# Runs an example with every warning shown once each, on a line of its own.
RECORD = """
import runpy, sys, warnings
warnings.simplefilter("always")
def show(message, category, filename, lineno, file=None, line=None):
    sys.stderr.write("@@warning " + category.__name__ + ": " + " ".join(str(message).split()) + "\\n")
warnings.showwarning = show
runpy.run_path(sys.argv[1], run_name="__main__")
"""


def execute(path, record=False):
    with tempfile.TemporaryDirectory() as tmp:
        cmd = [sys.executable, "-W", "ignore::SyntaxWarning"]
        cmd += ["-c", RECORD, str(path)] if record else [str(path)]
        result = subprocess.run(cmd, cwd=tmp, capture_output=True, text=True)
        saved = [p.name for p in Path(tmp).iterdir() if p.suffix in (".maxpat", ".amxd")]
    return result, saved


def run(path):
    result, saved = execute(path)
    output = result.stdout + result.stderr
    problems = []
    if result.returncode != 0:
        problems.append(f"exited with {result.returncode}")
    if "UnknownObjectWarning" in result.stderr or UNKNOWN_LIST.search(output):
        problems.append("placed an unknown object")
    for warning in WARNINGS[1:]:
        if warning in result.stderr:
            problems.append(f"raised a {warning}")
    if not saved:
        problems.append("saved no patch")
    return problems, output, saved


def recorded_warnings(path):
    """The warnings a rule example raises, one string each, and what went wrong running it."""
    result, saved = execute(path, record=True)
    found = [line[len("@@warning "):] for line in result.stderr.splitlines() if line.startswith("@@warning ")]
    problems = []
    if result.returncode != 0:
        problems.append(f"exited with {result.returncode}\n{result.stderr}")
    if not saved:
        problems.append("saved no patch")
    return found, problems


def snapshot(found):
    """How a rule example's warnings are kept in its .txt file: wrapped, one block each."""
    return "\n\n".join(textwrap.fill(w, width=80, break_long_words=False, break_on_hyphens=False)
                       for w in found) + "\n"


def check_rule(path, write):
    found, problems = recorded_warnings(path)
    expected_file = path.with_suffix(".txt")
    if not found:
        problems.append("raised no warning: a rule example must show its check firing")
    if write:
        expected_file.write_text(snapshot(found))
    elif not expected_file.exists():
        problems.append(f"has no {expected_file.name}; run with --write to make it")
    else:
        want = [" ".join(block.split()) for block in expected_file.read_text().split("\n\n") if block.strip()]
        if found != want:
            problems.append("raised other warnings than its .txt file shows:\n  got:\n    "
                            + "\n    ".join(found) + "\n  expected:\n    " + "\n    ".join(want))
    return problems


def checker_commands(path):
    pyright = shutil.which("pyright") or str(Path(sys.executable).parent / "pyright")
    return {
        "mypy": [sys.executable, "-m", "mypy", "--follow-imports=silent", "--no-error-summary",
                 "--hide-error-context", "--no-incremental", str(path)],
        "pyright": [pyright, "--pythonpath", sys.executable, str(path)],
    }


def flagged_lines(path, output):
    pattern = re.compile(re.escape(path.name) + r":(\d+)(?::\d+)?:?(?: -)? error")
    return {int(m.group(1)) for m in pattern.finditer(output)}


def expected_lines(path):
    return {n for n, line in enumerate(path.read_text().splitlines(), start=1)
            if line.rstrip().endswith("# error")}


def type_check(path):
    problems = []
    with tempfile.TemporaryDirectory() as tmp:
        # Check a copy outside the repo, so maxpylang resolves as an installed package.
        copy = Path(tmp) / path.name
        shutil.copy(path, copy)
        for name, cmd in checker_commands(copy).items():
            result = subprocess.run(cmd, cwd=tmp, capture_output=True, text=True)
            got, want = flagged_lines(copy, result.stdout + result.stderr), expected_lines(path)
            if got != want:
                problems.append(f"{name}: flagged lines {sorted(got)}, expected {sorted(want)}\n"
                                + result.stdout + result.stderr)
    return problems


def report(label, problems):
    status = "FAIL" if problems else "ok"
    print(f"{status:4}  {label}")
    for p in problems:
        print("      " + p.replace("\n", "\n      "))
    return bool(problems)


def main():
    types = "--types" in sys.argv
    write = "--write" in sys.argv
    failed = 0
    for path in sorted(EXAMPLES.glob("*.py")):
        problems = []
        if not path.name.startswith("bad_"):
            run_problems, output, saved = run(path)
            problems += run_problems
            if run_problems:
                problems.append(output)
        if types:
            problems += type_check(path)
        failed += report(path.name, problems)
    for path in sorted(RULES.glob("*.py")):
        if path.stem.endswith("_fixed"):
            problems, output, saved = run(path)
            if problems:
                problems.append(output)
        else:
            problems = check_rule(path, write)
        if types:
            problems += type_check(path)
        failed += report(f"rules/{path.name}", problems)
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
