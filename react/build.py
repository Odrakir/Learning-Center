#!/usr/bin/env python3
"""
Inline the shared assets into every page of the course.

Why this exists
---------------
Lessons are opened straight off disk (file://), and browsers do not reliably
load subresources from a *parent* directory that way — `../assets/styles.css`
silently fails and the page renders unstyled, with dead sandboxes and quizzes.
So every published page has to be self-contained.

But copying the stylesheet into ten files by hand guarantees drift. So the
shared components in ./assets/ stay the single source of truth, and this script
inlines them into each page between markers:

    <!-- inline:styles.css -->   ...generated...   <!-- /inline -->

Edit ./assets/*, then run:  python3 build.py

The script is idempotent: it replaces whatever is already between the markers.
Pages keep working if it is never run again — they carry their own copy.

The only files NOT inlined are the big vendored libraries (React, React DOM,
Babel — ~4 MB), which live in ./lessons/vendor/ as a *sub*directory of the
lesson that loads them, with a CDN fallback in the page if that fails too.
"""

import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).parent
ASSETS = ROOT / "assets"

MARKER = re.compile(
    r"(?P<open><!--\s*inline:(?P<name>[\w.\-]+)\s*-->)"
    r".*?"
    r"(?P<close><!--\s*/inline\s*-->)",
    re.DOTALL,
)

PAGES = sorted(
    [ROOT / "index.html"]
    + list((ROOT / "lessons").glob("*.html"))
    + list((ROOT / "reference").glob("*.html"))
)


def wrap(name: str, body: str) -> str:
    """Wrap an asset's contents in the right tag for its type.

    The escaping is not optional. An HTML parser ends a <script> at the first
    literal `</script` in the text, wherever it appears — including inside a
    JavaScript comment or string. sandbox.js documents its own markup in a
    comment and so contains one; without this the page breaks in half.
    """
    if name.endswith(".css"):
        return "<style>\n" + body.replace("</style", "<\\/style") + "\n</style>"
    if name.endswith(".js"):
        js = body.replace("</script", "<\\/script").replace("<!--", "<\\!--")
        return "<script>\n" + js + "\n</script>"
    raise SystemExit(f"don't know how to inline {name}")


def build() -> int:
    changed = 0
    for page in PAGES:
        src = page.read_text()
        missing = []

        def substitute(m: re.Match) -> str:
            name = m.group("name")
            asset = ASSETS / name
            if not asset.exists():
                missing.append(name)
                return m.group(0)
            return (
                m.group("open")
                + "\n"
                + wrap(name, asset.read_text().strip())
                + "\n"
                + m.group("close")
            )

        out = MARKER.sub(substitute, src)

        if missing:
            print(f"  !! {page.name}: no such asset: {', '.join(missing)}")
            return 1

        n = len(MARKER.findall(src))
        if out != src:
            page.write_text(out)
            changed += 1
            print(f"  ✓ {page.relative_to(ROOT)} — {n} asset(s) inlined")
        else:
            print(f"    {page.relative_to(ROOT)} — {n} asset(s), already current")

    print(f"\n{len(PAGES)} pages, {changed} rewritten")
    return 0


if __name__ == "__main__":
    sys.exit(build())
