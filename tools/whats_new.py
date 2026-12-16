#!/usr/bin/env python3
"""Write the "What's new" page from the app's CHANGELOG.md.

    python tools/whats_new.py path/to/core/CHANGELOG.md          write
    python tools/whats_new.py path/to/core/CHANGELOG.md --check  exit 1 if the pages are behind

Releases newer than HISTORY_END go between the markers of docs/whats-new.md, and the newest one is
summed up on the home page. Everything up to HISTORY_END was written by hand and is left alone.
"""
import argparse
import re
import sys
from pathlib import Path

HISTORY_END = (1, 92, 2)
ROOT = Path(__file__).resolve().parent.parent
HEADING = re.compile(r"^## (\d+\.\d+(?:\.\d+)?)\s*(?:[—:]\s*(.*))?$", re.M)  # 2.2: ": " titles (no em dashes); older ones keep "—"


def releases(changelog):
    """(version, title, body) of every release, newest first, maintainer comments removed"""
    text = re.sub(r"[ \t]*<!--.*?-->", "", changelog, flags=re.S)
    marks = list(HEADING.finditer(text))
    ends = [m.start() for m in marks[1:]] + [len(text)]
    return [(m[1], (m[2] or "").strip(), text[m.end():end].strip()) for m, end in zip(marks, ends)]


def number(version):
    return tuple(int(x) for x in (version.split(".") + ["0"])[:3])


def section(version, title, body):
    # sub-headings become bold lines, so the page's table of contents lists releases only
    body = re.sub(r"^### (.+)$", r"**\1**\n", body, flags=re.M)
    head = f"## {version}: {title}" if title else f"## {version}"
    return f"{head}\n\n{body}"


def latest(version, title, body):
    areas = re.findall(r"^### (.+)$", body, flags=re.M)
    lines = [f"**{version}: {title}**" if title else f"**{version}**", ""]
    if areas:
        lines += [f"In this release: {', '.join(areas)}.", ""]
    lines.append("[All releases and what changed in each](whats-new.md).")
    return "\n".join(lines)


def fill(text, name, content):
    pattern = re.compile(rf"(<!-- {name}:start[^\n]*-->\n).*?(<!-- {name}:end -->)", re.S)
    out, count = pattern.subn(lambda m: f"{m[1]}\n{content}\n\n{m[2]}", text)
    if count != 1:
        sys.exit(f"whats_new: expected one '{name}' marker pair, found {count}")
    return out


def main():
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("changelog", type=Path)
    parser.add_argument("--check", action="store_true", help="write nothing; exit 1 if a page is behind")
    args = parser.parse_args()
    found = releases(args.changelog.read_text(encoding="utf-8"))
    new = [r for r in found if number(r[0]) > HISTORY_END]
    if not new:
        sys.exit(f"whats_new: no release newer than the hand-written history in {args.changelog}")
    pages = {
        "docs/whats-new.md": ("changelog", "\n\n".join(section(*r) for r in new)),
        "docs/index.md": ("latest", latest(*new[0])),
    }
    behind = []
    for path, (name, content) in pages.items():
        file = ROOT / path
        old = file.read_text(encoding="utf-8")
        out = fill(old, name, content)
        if out == old:
            continue
        behind.append(path)
        if not args.check:
            file.write_text(out, encoding="utf-8")
    if args.check and behind:
        print(f"whats_new: behind the changelog ({new[0][0]}): {', '.join(behind)}")
        sys.exit(1)
    print(f"whats_new: {new[0][0]}, {len(new)} generated releases, {'checked' if args.check else 'written'}: "
          f"{', '.join(behind) or 'no change'}")


if __name__ == "__main__":
    main()
