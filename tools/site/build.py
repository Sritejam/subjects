#!/usr/bin/env python3
"""Build the GitHub Pages site (all subjects, or the ones named) with MkDocs Material.

usage: python3 tools/site/build.py [12-ai 08-cloud-gcp ...] [--out site-out]

Notes stay the single source in knowledge/. This script stages a copy, fixes what
GitHub-flavoured Markdown does but MkDocs does not, writes the homepage and builds
the nav from each chapter README ("Notes in this chapter" list):
  - <details> blocks: add markdown="1" so the bullets inside render;
  - a blank line before lists that follow a text line;
  - links that leave knowledge/ (maps/, sources/ ...) become GitHub URLs.
The look (PDF-style boxes, per-subject accent colour) is in assets/extra.css + extra.js.
"""
import html, re, shutil, subprocess, sys
from pathlib import Path

REPO = "Sritejam/subjects"
root = Path(__file__).resolve().parents[2]
here = Path(__file__).resolve().parent
argv = sys.argv[1:]
out = Path(argv[argv.index("--out") + 1]) if "--out" in argv else root / "site-out"
names = [a for a in argv if not a.startswith("--") and a != str(out)]
kdir = root / "knowledge"
subjects = sorted(d.name for d in kdir.iterdir() if d.is_dir() and (d / "README.md").exists() and any(d.glob("*.md")))
if names:
    subjects = [s for s in subjects if s in names]
if not subjects:
    sys.exit("no subjects found")

stage = out / "_stage"
docs = stage / "docs"
shutil.rmtree(out, ignore_errors=True)
docs.mkdir(parents=True)
for s in subjects:
    shutil.copytree(kdir / s, docs / s)
shutil.copytree(here / "assets", docs / "assets")

link = re.compile(r"\]\((?!https?:|#|mailto:)([^)\s#]+)(#[^)\s]*)?\)")
item = re.compile(r"^\s*([-*+]|\d+\.)\s")

def fix_link(m, md):
    target, frag = m.group(1), m.group(2) or ""
    resolved = (md.parent / target).resolve()
    try:
        resolved.relative_to(docs.resolve())
        if resolved.exists():
            return m.group(0)
    except ValueError:
        pass
    # outside the staged site (or a subject not built): point at the repo
    real = (kdir / md.relative_to(docs)).parent / target
    real = Path(real).resolve().relative_to(root)
    return f"](https://github.com/{REPO}/blob/main/{real.as_posix()}{frag})"

def blank_before_lists(text):
    """GitHub lets a list follow a text line directly; python-markdown needs a blank line."""
    out_, fence, prev = [], False, ""
    for line in text.split("\n"):
        if line.lstrip().startswith("```"):
            fence = not fence
        elif not fence and item.match(line) and prev.strip() and not item.match(prev) and not prev.startswith((" ", "\t")):
            out_.append("")
        out_.append(line)
        prev = line
    return "\n".join(out_)

for md in docs.rglob("*.md"):
    t = md.read_text(encoding="utf-8")
    t = t.replace("<details>", '<details markdown="1">')
    t = blank_before_lists(t)
    t = link.sub(lambda m: fix_link(m, md), t)
    md.write_text(t, encoding="utf-8")

nav, cards, total = [], [], 0
for i, s in enumerate(subjects):
    readme = (docs / s / "README.md").read_text(encoding="utf-8")
    title = readme.splitlines()[0].lstrip("# ").strip()
    tag = re.search(r"^\*([^*\n]+)\*\s*$", readme, re.M)
    tag = tag.group(1) if tag else ""
    items = re.findall(r"^\d+\.\s+\[([^\]]+)\]\(([^)]+\.md)\)", readme, re.M)
    listed = {p for _, p in items}
    extra = sorted(p.name for p in (docs / s).glob("*.md") if p.name != "README.md" and p.name not in listed)
    section = [{"Overview": f"{s}/README.md"}] + [{t: f"{s}/{p}"} for t, p in items]
    for p in extra:
        h = (docs / s / p).read_text(encoding="utf-8").splitlines()[0].lstrip("# ").strip()
        section.append({h: f"{s}/{p}"})
    nav.append({title: section})
    n = len(items) + len(extra)
    total += n
    num = int(s.split("-")[0])
    cards.append(
        f'<a class="subj-card" data-i="{num - 1}" href="{s}/">'
        f'<span class="subj-num">{num:02d}</span><span class="subj-title">{html.escape(title)}</span>'
        f'<span class="subj-tag">{html.escape(tag)}</span><span class="subj-count">{n} notes</span></a>'
    )

(docs / "index.md").write_text(f"""---
hide:
  - navigation
  - toc
---

# Subjects

<p class="home-lead">Revision companion: what you need to plan, connect the dots and architect. {len(subjects)} subjects, {total} notes, every fact sourced, no code.</p>

<div class="subj-grid">
{chr(10).join(cards)}
</div>

<p class="home-foot">Pick a subject, or use search (top right) to find a topic across all of them. The same notes are also built as PDFs for iPad.</p>
""", encoding="utf-8")

def yaml_nav(items, ind=0):
    lines = []
    for it in items:
        (k, v), = it.items()
        key = '"' + k.replace('"', "'") + '"'
        if isinstance(v, list):
            lines.append(" " * ind + f"- {key}:")
            lines += yaml_nav(v, ind + 4)
        else:
            lines.append(" " * ind + f"- {key}: {v}")
    return lines

(stage / "mkdocs.yml").write_text(f"""site_name: Subjects
site_url: ""
use_directory_urls: true
docs_dir: docs
site_dir: site
theme:
  name: material
  font:
    text: Lato
    code: Roboto Mono
  features: [navigation.top, navigation.indexes, navigation.footer, search.suggest, search.highlight, toc.follow]
  palette:
    - scheme: default
      primary: custom
      accent: custom
      toggle: {{icon: material/weather-night, name: Dark mode}}
    - scheme: slate
      primary: custom
      accent: custom
      toggle: {{icon: material/weather-sunny, name: Light mode}}
extra_css: [assets/extra.css]
extra_javascript: [assets/extra.js]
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
    - Home: index.md
{chr(10).join(yaml_nav(nav, 4))}
""", encoding="utf-8")

subprocess.run([sys.executable, "-m", "mkdocs", "build", "-q", "-f", str(stage / "mkdocs.yml")], check=True)
shutil.move(str(stage / "site"), str(out / "html"))
shutil.rmtree(stage)
print(f"built {len(subjects)} subjects, {total} notes -> {out/'html'}")
