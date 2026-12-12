# Subjects

My topics and sub-topics as nested Markdown checklists.

## How it works
- One **folder per topic**, one **`.md` file per sub-topic**.
- Inside a file, nest items with 2 spaces:
  ```markdown
  - [ ] Data structures
    - [x] Lists
    - [ ] Dicts
  ```
- **Tick** an item by changing `[ ]` to `[x]` (GitHub web editor, VS Code, or click it in Obsidian).
- On every push, a GitHub Action recounts the boxes and updates the tables below and in each topic's README.
  To update locally: `python3 scripts/progress.py`
- To add a topic, copy `_example-topic/` (folders starting with `_` are ignored) and rename it.

## Progress
<!-- progress:start -->
| Topic | Done | Progress |
|---|---|---|
| **Overall** | **0/0** | — |
<!-- progress:end -->
