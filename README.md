# MaxPyLang

[![CI](https://github.com/Barnard-PL-Labs/MaxPyLang/actions/workflows/ci.yml/badge.svg)](https://github.com/Barnard-PL-Labs/MaxPyLang/actions/workflows/ci.yml)
[![PyPI](https://img.shields.io/pypi/v/maxpylang)](https://pypi.org/project/maxpylang/)

MaxPyLang is a Python package for metaprogramming of MaxMSP: it uses Python to generate and edit Max patches. You can move freely between text-based Python programming and visual programming in Max, which makes it much easier to build dynamic patches, random patches, and patches with many objects placed and connected at once.

As a text-based interface to MaxMSP, MaxPyLang lets you vibecode Max patches with a coding agent (Claude Code, Cursor, Codex, etc.). See [Using MaxPyLang with a coding agent](#using-maxpylang-with-a-coding-agent), or give the agent [llms-full.txt](https://barnard-pl-labs.github.io/MaxPyLang/llms-full.txt), the whole documentation as one file.

**Documentation: [barnard-pl-labs.github.io/MaxPyLang](https://barnard-pl-labs.github.io/MaxPyLang/)**: every Max object maxpylang can place, grouped by what it does, with an example you can play, edit and run in your browser.

## Installation

MaxPyLang is on PyPI as [maxpylang](https://pypi.org/project/maxpylang/) and needs Python 3.9 or newer. You need Max only to open the patches it makes.

```bash
python3 -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
pip install maxpylang
```

### Using MaxPyLang with a coding agent

After installing, run this once in your project folder:

```bash
maxpylang setup-agent
```

If your shell cannot find `maxpylang`, run `python -m maxpylang setup-agent` instead.

This writes a guide to the MaxPyLang API into `AGENTS.md`, which most coding agents read on their own, and adds one line (`@AGENTS.md`) to `CLAUDE.md` so Claude Code reads it too. Anything else in those files is kept. Run it again after upgrading MaxPyLang to refresh the guide.

## Documentation

- [Object reference](https://barnard-pl-labs.github.io/MaxPyLang/#objects): over 1,000 Max objects, each checked to load in Max 9; about 300 of them play in your browser (for example [cycle~](https://barnard-pl-labs.github.io/MaxPyLang/#objects/cycle~/0))
- [Getting started](https://barnard-pl-labs.github.io/MaxPyLang/guide/getting-started.html) and the [tutorial](https://barnard-pl-labs.github.io/MaxPyLang/tutorial.html)
- [Connecting objects](https://barnard-pl-labs.github.io/MaxPyLang/guide/connecting.html)
- [Max for Live](https://barnard-pl-labs.github.io/MaxPyLang/guide/max-for-live.html): save a patch as an `.amxd` device
- [Checks](https://barnard-pl-labs.github.io/MaxPyLang/guide/checks.html) and [editor setup](https://barnard-pl-labs.github.io/MaxPyLang/guide/editor-setup.html): see wrong patch cords as you type
- [Known issues](https://barnard-pl-labs.github.io/MaxPyLang/guide/known-issues.html)
- [All guide pages](https://barnard-pl-labs.github.io/MaxPyLang/contents.html) and the [API reference](https://barnard-pl-labs.github.io/MaxPyLang/API/API.html)
- [Examples](https://github.com/Barnard-PL-Labs/MaxPyLang/tree/main/examples)
- For coding agents: [llms-full.txt](https://barnard-pl-labs.github.io/MaxPyLang/llms-full.txt), the whole site as one Markdown file
- [MaxPyStudio](https://www.maxpystudio.com/): write maxpylang in the browser and hear the patch, with no install

## Quick Start

This is [examples/hello_world](https://github.com/Barnard-PL-Labs/MaxPyLang/tree/main/examples/hello_world). Running `python3 examples/hello_world/main.py` writes `hello_world.maxpat`, a sine oscillator connected to the speaker. Open it in Max and click the speaker (`ezdac~`) to hear a 440 Hz tone.

```python
import maxpylang as mp
from maxpylang.objects import cycle_tilde, ezdac_tilde

patch = mp.MaxPatch()
osc = patch.place(cycle_tilde(440))[0]
dac = patch.place(ezdac_tilde)[0]
patch.connect((osc.outs[0], dac.ins[0]))
patch.save("hello_world.maxpat")
```

Building a patch prints nothing; `save()` prints one line, `saved hello_world.maxpat (2 objects, 1 cord, no problems found)`. Pass `verbose=True` to `MaxPatch()`, `place()` or `connect()` to see each step.

### Checking your script

Written this way (objects from `maxpylang.objects`, `(outlet, inlet)` tuples in `connect()`), a type checker catches two mistakes before the script runs: audio wired into an inlet that takes only messages (`cycle~` into `flonum`), and an inlet or outlet number that does not exist. In VS Code, set **Python › Analysis: Type Checking Mode** to `basic` to see them as you type (it is `off` by default). Or run:

```bash
pip install pyright
pyright your_script.py
```

Running the script with `python` checks the first mistake too, for every connection, including objects placed by string and the list form: it prints a `ConnectionWarning` at the line that made the bad cord, and `save()` ends with one line counting every problem, e.g. `saved feedback.maxpat (4 objects, 4 cords, 1 problem, see warning above)`. The cord is still saved, so fix every warning.

## What's in this repository

| Folder | What it is |
|--------|------------|
| [`maxpylang/`](https://github.com/Barnard-PL-Labs/MaxPyLang/tree/main/maxpylang) | The Python package |
| [`tests/`](https://github.com/Barnard-PL-Labs/MaxPyLang/tree/main/tests) | Its tests (`pytest`) |
| [`examples/`](https://github.com/Barnard-PL-Labs/MaxPyLang/tree/main/examples) | Example scripts, including Max for Live devices (`m4l_instrument`, `m4l_audio_effect`) |
| [`docs/`](https://github.com/Barnard-PL-Labs/MaxPyLang/tree/main/docs) | The documentation site: guide and API pages (Sphinx, in `docs/source`) |
| [`docs-site/`](https://github.com/Barnard-PL-Labs/MaxPyLang/tree/main/docs-site) | The object reference, the documentation's front page |
| [`web/`](https://github.com/Barnard-PL-Labs/MaxPyLang/tree/main/web) | The browser engine behind MaxPyStudio, which also plays the reference's examples |
| [`share-worker/`](https://github.com/Barnard-PL-Labs/MaxPyLang/tree/main/share-worker) | Short links for sharing patches from MaxPyStudio |

To work on MaxPyLang itself:

```bash
git clone https://github.com/Barnard-PL-Labs/MaxPyLang.git
cd MaxPyLang
pip install -e ".[dev]" --config-settings editable_mode=compat
python -m pytest tests/
```

`docs-site/README.md` and `web/README.md` say how to run and test those parts.

## Citation

MaxPy was published as a [demo paper](https://github.com/Barnard-PL-Labs/MaxPyLang/tree/main/examples/NIME2023/MaxPy-NIME-2023-Paper.pdf) for NIME 2023.
The package name was updated to MaxPyLang in 2025 to avoid confusion with other similarly named packages.


## Watch MaxPyLang in Action

We post demos, tutorials, and generated patch examples on our YouTube channel:  
-> https://www.youtube.com/@FishPyler

## Video Demos

### Simple Demo of Jitter Patch
[![Simple Demo of Jitter Patch](https://img.youtube.com/vi/rMhSA1ZN5Mg/0.jpg)](https://www.youtube.com/watch?v=rMhSA1ZN5Mg)

A demo showing MaxPyLang generating a Jitter patch programmatically, demonstrating dynamic patch creation and integration with visual systems.

### Generating Your First Max Patch with Python
[![First MaxPatch Generation](https://img.youtube.com/vi/e5arn3SkfJI/0.jpg)](https://www.youtube.com/watch?v=e5arn3SkfJI)

Walkthrough of generating a basic Max patch using Python, including object placement and connections.


More videos (including tutorials and advanced examples) coming soon!


## Older Video Demos 
### [Basics](https://www.youtube.com/watch?v=F8Fpe0Udc4M)      
[![Introduction to MaxPy](https://img.youtube.com/vi/F8Fpe0Udc4M/0.jpg)](https://www.youtube.com/watch?v=F8Fpe0Udc4M)     
Mark demonstrates the basics of installing MaxPy, creating patches, and placing objects.   
<br>
### [Variable-Oscillator Synth](https://www.youtube.com/watch?v=nxusu32kkxs)       
[![Variable-Oscillator Synth Explanation](https://img.youtube.com/vi/nxusu32kkxs/0.jpg)](https://www.youtube.com/watch?v=nxusu32kkxs)      
Ranger explains a MaxPy script that dynamically generates an additive synth with a variable number of oscillators. The code for this synth is under [examples/variable-osc-synth](https://github.com/Barnard-PL-Labs/MaxPyLang/tree/main/examples/variable-osc-synth). 
<br>
### [Replace() function](https://youtu.be/RgYRqXn8Z6o)       
[![Using Replace() function with MaxPy](https://img.youtube.com/vi/RgYRqXn8Z6o/0.jpg)](https://youtu.be/RgYRqXn8Z6o)      
Satch explains using the replace() function to selectively replace objects in a loaded patch to sonify stock data. The code for this is under [examples/stocksonification_v1](https://github.com/Barnard-PL-Labs/MaxPyLang/tree/main/examples/stocksonification_v1). 
