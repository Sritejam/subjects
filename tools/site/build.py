#!/usr/bin/env python3
"""Build a GitHub Pages site for ONE subject (volume) with MkDocs Material.

usage: python3 tools/site/build.py 12-ai [--out site-out]

Notes stay the single source in knowledge/. This script stages a copy, fixes what
GitHub-flavoured Markdown does but MkDocs does not, and builds the nav from the
chapter README ("Notes in this chapter" list):
  - <details> blocks: add markdown="1" so the bullets inside render;
  - links that leave the subject folder (other volumes, maps/, sources/) become
    GitHub URLs, so nothing breaks in a one-subject site.
"""
import re, shutil, subprocess, sys
from pathlib import Path

REPO = "Sritejam/subjects"
root = Path(__file__).resolve().parents[2]
args = [a for a in sys.argv[1:] if not a.startswith("--")]
subject = args[0] if args else "12-ai"
out = Path(sys.argv[sys.argv.index("--out") + 1]) if "--out" in sys.argv else root / "site-out"
src = root / "knowledge" / subject
if not src.is_dir():
    sys.exit(f"no such subject: {src}")

stage = out / "_stage"
docs = stage / "docs"
shutil.rmtree(out, ignore_errors=True)
shutil.copytree(src, docs)

link = re.compile(r"\]\((?!https?:|#|mailto:)([^)\s#]+)(#[^)\s]*)?\)")

def fix_link(m, md):
    target, frag = m.group(1), m.group(2) or ""
    resolved = (md.parent / target).resolve()
    try:
        resolved.relative_to(docs.resolve())
        return m.group(0)
    except ValueError:
        pass
    # path outside the staged subject: map back to the real repo path
    rel = (src / md.relative_to(docs)).parent / target
    rel = Path(rel).resolve().relative_to(root)
    return f"](https://github.com/{REPO}/blob/main/{rel.as_posix()}{frag})"

item = re.compile(r"^\s*([-*+]|\d+\.)\s")

def blank_before_lists(text):
    """GitHub lets a list follow a text line directly; python-markdown needs a blank line."""
    out, fence, prev = [], False, ""
    for line in text.split("\n"):
        if line.lstrip().startswith("```"):
            fence = not fence
        elif not fence and item.match(line) and prev.strip() and not item.match(prev) and not prev.startswith((" ", "\t")):
            out.append("")
        out.append(line)
        prev = line
    return "\n".join(out)

for md in docs.rglob("*.md"):
    t = md.read_text(encoding="utf-8")
    t = re.sub(r"<details>", '<details markdown="1">', t)
    t = blank_before_lists(t)
    t = link.sub(lambda m: fix_link(m, md), t)
    md.write_text(t, encoding="utf-8")

readme = (docs / "README.md").read_text(encoding="utf-8")
title = readme.splitlines()[0].lstrip("# ").strip()
items = re.findall(r"^\d+\.\s+\[([^\]]+)\]\(([^)]+\.md)\)", readme, re.M)
nav = ["  - Home: README.md"] + [f'  - "{t.replace(chr(34), chr(39))}": {p}' for t, p in items]
listed = {p for _, p in items}
extra = sorted(p.name for p in docs.glob("*.md") if p.name != "README.md" and p.name not in listed)
if extra:
    print("note: not in the README list, left out of the nav:", ", ".join(extra))

(stage / "mkdocs.yml").write_text(f"""site_name: {title} · Subjects
site_url: ""
use_directory_urls: true
docs_dir: docs
site_dir: site
theme:
  name: material
  features: [navigation.top, navigation.footer, search.suggest, search.highlight, content.code.copy, toc.follow]
  palette:
    - scheme: default
      toggle: {{icon: material/weather-night, name: Dark mode}}
    - scheme: slate
      toggle: {{icon: material/weather-sunny, name: Light mode}}
markdown_extensions:
  - md_in_html
  - tables
  - toc: {{permalink: false}}
  - pymdownx.superfences:
      custom_fences:
        - name: mermaid
          class: mermaid
          format: !!python/name:pymdownx.superfences.fence_code_format
plugins: [search]
nav:
{chr(10).join(nav)}
""", encoding="utf-8")

subprocess.run([sys.executable, "-m", "mkdocs", "build", "-q", "-f", str(stage / "mkdocs.yml")], check=True)
shutil.move(str(stage / "site"), str(out / "html"))
shutil.rmtree(stage)
print(f"built {len(items)} notes of {subject} -> {out/'html'}")
