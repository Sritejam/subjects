# Subjects

> **Being restructured.** The plan is in [PLAN.md](PLAN.md), the style in [STYLE.md](STYLE.md), rules for Claude sessions in [CLAUDE.md](CLAUDE.md). The checklists below are the old layout and will move to `archive/` in Phase 1.

AI-era dev learning plan as nested Markdown checklists. Source: the Claude doc *AI-era dev learning plan: topics, references, preferences*.

**Start here:** [How to learn](_about/how-to-learn.md) · [Roadmap](00-roadmap/) · [Books](_about/books.md) · [Verification notes](_about/verification-notes.md) · [My preferences](_about/preferences.md)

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
| [Roadmap](00-roadmap/) | 0/40 | ░░░░░░░░░░ 0% |
| [Topic 1: Delivery layer](01-delivery-layer/) | 0/45 | ░░░░░░░░░░ 0% |
| [Topic 2: DSA intuition](02-dsa-intuition/) | 0/22 | ░░░░░░░░░░ 0% |
| [Topic 3: Data and databases](03-data-and-databases/) | 0/23 | ░░░░░░░░░░ 0% |
| [Topic 4: System design](04-system-design/) | 0/47 | ░░░░░░░░░░ 0% |
| [Topic 5: Language internals and session management](05-language-internals/) | 0/14 | ░░░░░░░░░░ 0% |
| [Topic 6: Security and observability](06-security-observability/) | 0/19 | ░░░░░░░░░░ 0% |
| [Topic 7: AI side](07-ai-side/) | 0/29 | ░░░░░░░░░░ 0% |
| [Topic 8: Claude Certified Developer Foundations (CCDV-F)](08-claude-developer-foundations/) | 0/44 | ░░░░░░░░░░ 0% |
| [Topic 9: GCP Associate Cloud Engineer (ACE)](09-gcp-ace/) | 0/99 | ░░░░░░░░░░ 0% |
| [Topic 10: GCP Professional Cloud Security Engineer (PCSE)](10-gcp-security-engineer/) | 0/30 | ░░░░░░░░░░ 0% |
| [Topic 11: APIs](11-apis/) | 0/27 | ░░░░░░░░░░ 0% |
| [Topic 12: LangChain Certified Agent Engineer (LCAE)](12-langchain-lcae/) | 0/36 | ░░░░░░░░░░ 0% |
| [Topic 13: NVIDIA-Certified Professional: Agentic AI (NCP-AAI)](13-nvidia-agentic-ai/) | 0/19 | ░░░░░░░░░░ 0% |
| [Topic 14: Terraform (Terraform Associate 004)](14-terraform/) | 0/33 | ░░░░░░░░░░ 0% |
| [Topic 15: GKE (Google Kubernetes Engine)](15-gke/) | 0/25 | ░░░░░░░░░░ 0% |
| [Topic 16: Golang](16-golang/) | 0/31 | ░░░░░░░░░░ 0% |
| [Topic 17: GitHub Actions workflows (GH-200)](17-gha-workflows/) | 0/26 | ░░░░░░░░░░ 0% |
| [Maps](maps/) | 0/0 | — |
| [Tools](tools/) | 0/0 | — |
| **Overall** | **0/609** | ░░░░░░░░░░ 0% |
<!-- progress:end -->
