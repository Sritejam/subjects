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
from urllib.parse import quote
from pathlib import Path

REPO = "Sritejam/subjects"
root = Path(__file__).resolve().parents[2]
here = Path(__file__).resolve().parent
argv = sys.argv[1:]
out = Path(argv[argv.index("--out") + 1]) if "--out" in argv else root / "site-out"
design = argv[argv.index("--design") + 1] if "--design" in argv else "a"
names = [a for a in argv if not a.startswith("--") and a not in (str(out), design)]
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
(docs / "assets" / "design.css").write_text((here / "assets" / f"design-{design}.css").read_text(encoding="utf-8"), encoding="utf-8")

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

def last_updated(real):
    r = subprocess.run(["git", "log", "-1", "--format=%cs", "--", str(real)], cwd=root, capture_output=True, text=True)
    return r.stdout.strip()

for md in docs.rglob("*.md"):
    t = md.read_text(encoding="utf-8")
    t = t.replace("<details>", '<details markdown="1">')
    t = blank_before_lists(t)
    t = link.sub(lambda m: fix_link(m, md), t)
    rel = md.relative_to(docs)
    if len(rel.parts) == 2 and rel.name != "README.md":
        title = (t.splitlines() or ["# note"])[0].lstrip("# ").strip()
        when = last_updated(kdir / rel)
        issue = f"https://github.com/{REPO}/issues/new?title=" + quote(f"[{rel.parts[0]}] {title}: ")
        edit = f"https://github.com/{REPO}/blob/main/knowledge/{rel.as_posix()}"
        t += f'\n\n<p class="note-foot">{"Last updated " + when + " · " if when else ""}<a href="{edit}">View source</a> · <a href="{issue}">Report a mistake or gap</a></p>\n'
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

## How to use these notes

<div class="how">
<div><strong>Key points, not a course.</strong> Each note keeps what you need to remember about one concept. Use it to revise, to fill a gap, or to check you haven't missed a sub-topic. When a topic needs more, the note links the best official page.</div>
<div><strong>Skim in 5 minutes.</strong> One-line summary, a diagram, bold lead-ins. Open a <strong>⊕</strong> section only for prerequisites, edge cases or optimisations.</div>
<div><strong>Test yourself.</strong> Try the <em>Think it through</em> scenario and the quiz before you open the answers. Use the free <em>See it</em> tool to watch the idea in action.</div>
<div><strong>Trust, but check.</strong> Every fact cites an official source. A <strong>⚠</strong> marks something not yet verified.</div>
</div>

<p class="home-foot">Use search (top right) to find a topic across all subjects. Each subject is also built as a PDF for annotating on a tablet. Found a mistake or a gap? Every note has a report link.</p>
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
extra_css: [assets/extra.css, assets/design.css]
extra_javascript: [assets/extra.js]
markdown_extensions:
  - md_in_html
  - tables
  - toc: {{permalink: false}}
  - pymdownx.superfences:
      custom_fences:
        - name: mermaid
          class: mermaid-src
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
