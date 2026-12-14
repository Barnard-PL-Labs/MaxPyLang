---
description: "Getting help, reporting a bug, contributing, citing MaxPyLang, and videos."
---

# Support

## Getting help

Ask a question or report a bug on
[GitHub Issues](https://github.com/Barnard-PL-Labs/MaxPyLang/issues). Check
{doc}`guide/known-issues` first: it lists what does not work yet, and why.

A bug report is quickest to fix with:

- the output of `pip show maxpylang` and `python --version`, and your Max version,
- the smallest script that shows the problem, and what it printed,
- the `.maxpat` it wrote, or a screenshot of the patch in Max.

## Contributing

Fixes, examples and docs are welcome as pull requests. To work on MaxPyLang, install it from
source (see {doc}`install`), then run the checks before you open a pull request:

```bash
pytest                                 # the package's tests
python docs/run_examples.py --types    # every docs example runs and type-checks
```

The docs are in `docs/source/` (Markdown and reStructuredText, built with Sphinx), and the
object reference on the front page is in `docs-site/` (see its README). To build the guides:

```bash
pip install -r docs/requirements.txt
sphinx-build -b html docs/source docs/html
```

## Citing MaxPyLang

MaxPyLang (then MaxPy) was published as a
[demo paper at NIME 2023](https://github.com/Barnard-PL-Labs/MaxPyLang/blob/main/examples/NIME2023/MaxPy-NIME-2023-Paper.pdf).
The package was renamed MaxPyLang in 2025, to tell it apart from other packages of similar
names.

## Videos

Demos, tutorials and generated patches are on the lab's YouTube channel,
[@fishpyler](https://youtube.com/@fishpyler).

## Who makes it

MaxPyLang is made at the Barnard Programming Languages Lab by Ranger Liu, Mark Santolucito
and contributors. The source is on [GitHub](https://github.com/Barnard-PL-Labs/MaxPyLang)
and the package on [PyPI](https://pypi.org/project/maxpylang/).
