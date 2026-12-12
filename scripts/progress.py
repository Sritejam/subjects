#!/usr/bin/env python3
"""Count ticked checkboxes in every topic folder and write progress tables.

Layout:
  <topic>/README.md        topic overview (gets a sub-topic progress table)
  <topic>/<subtopic>.md    checklists:  - [ ] item  /  - [x] done  (nest with 2 spaces)
  README.md                gets the overall progress table

Tables are written between <!-- progress:start --> and <!-- progress:end -->.
Folders starting with "." or "_" and the scripts folder are skipped.
Run:  python3 scripts/progress.py
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BOX = re.compile(r"^\s*[-*+]\s+\[( |x|X)\]\s", re.M)
START, END = "<!-- progress:start -->", "<!-- progress:end -->"
SKIP = {"scripts"}


def count(path):
    marks = BOX.findall(path.read_text(encoding="utf-8"))
    return sum(m.lower() == "x" for m in marks), len(marks)


def bar(done, total, width=10):
    if not total:
        return "—"
    filled = round(width * done / total)
    return "█" * filled + "░" * (width - filled) + f" {100 * done // total}%"


def title(path):
    for line in path.read_text(encoding="utf-8").splitlines():
        if line.startswith("# "):
            return line[2:].strip()
    return path.stem.replace("-", " ").title()


def replace_block(path, body):
    text = path.read_text(encoding="utf-8") if path.exists() else ""
    block = f"{START}\n{body}\n{END}"
    if START in text and END in text:
        new = re.sub(re.escape(START) + r".*?" + re.escape(END), lambda _: block, text, flags=re.S)
    else:
        new = text.rstrip() + "\n\n" + block + "\n"
    if new != text:
        path.write_text(new, encoding="utf-8")


def main():
    topics = sorted(
        d for d in ROOT.iterdir()
        if d.is_dir() and not d.name.startswith((".", "_")) and d.name not in SKIP
    )
    rows, grand_done, grand_total = [], 0, 0
    for topic in topics:
        readme = topic / "README.md"
        if not readme.exists():
            readme.write_text(f"# {topic.name.replace('-', ' ').title()}\n", encoding="utf-8")
        sub_rows, t_done, t_total = [], 0, 0
        for f in sorted(topic.rglob("*.md")):
            if f.name == "README.md":
                continue
            d, t = count(f)
            t_done, t_total = t_done + d, t_total + t
            rel = f.relative_to(topic).as_posix()
            sub_rows.append(f"| [{title(f)}]({rel}) | {d}/{t} | {bar(d, t)} |")
        replace_block(readme, "\n".join(
            ["| Sub-topic | Done | Progress |", "|---|---|---|", *sub_rows,
             f"| **Total** | **{t_done}/{t_total}** | {bar(t_done, t_total)} |"]))
        grand_done, grand_total = grand_done + t_done, grand_total + t_total
        rows.append(f"| [{title(readme)}]({topic.name}/) | {t_done}/{t_total} | {bar(t_done, t_total)} |")
    replace_block(ROOT / "README.md", "\n".join(
        ["| Topic | Done | Progress |", "|---|---|---|", *rows,
         f"| **Overall** | **{grand_done}/{grand_total}** | {bar(grand_done, grand_total)} |"]))
    print(f"Overall: {grand_done}/{grand_total}")


if __name__ == "__main__":
    main()
