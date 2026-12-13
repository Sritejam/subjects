# Subjects

**Key points for the technical topics you need to plan, decide and architect with AI, built to revise from, not to learn from scratch.**

### 👉 Read it: **[sritejam.github.io/subjects](https://sritejam.github.io/subjects/)**

AI now writes and debugs a lot of the code. What it can't do for you is know *what to build, how the parts connect, and what breaks at scale*. This site collects that knowledge as short notes you can skim, revise and quiz yourself on.

## Featured

- **[The website](https://sritejam.github.io/subjects/):** a calm, searchable reading site with a card per subject, diagrams that follow dark mode, and reading time on every note.
- **Agent Skills:** [what a Skill is](knowledge/12-ai/agent-skills.md), how it differs from [MCP](knowledge/12-ai/mcp.md), and [how to choose the lightest mechanism](knowledge/12-ai/choosing-mechanism.md) (built-in tool, custom tool, Skill or MCP). Start here if you build with AI agents.

## What this is (and isn't)

- **Revision, not a course.** Each note is the *key points* of one concept: what it is, how it behaves, the limits and numbers worth remembering, the traps. If a topic needs hours, the note tells you what to keep from them and where the best official page is.
- **For people who already met the topic**, in a course, at work or in an exam prep, and want to refresh it, fill a gap, or check they haven't missed a sub-topic.
- **No code.** You learn the decisions and trade-offs; your AI tool writes the code.
- **Visual first.** Every concept opens with a diagram or a link to a free interactive tool.
- **Sourced.** Every fact points to the official docs or spec it came from (numbered sources at the foot of each note). Anything not yet verified carries a ⚠ so you know not to trust it blindly.

## What's inside

12 subjects, 280+ notes, in a suggested order (the left-hand menu follows it):

| | Subject | The question it answers |
|---|---|---|
| 01 | [Foundations](knowledge/01-foundations/README.md) | What do shell, git, HTTP, DNS and containers do under everything else? |
| 02 | [DSA intuition](knowledge/02-dsa/README.md) | What does this loop cost, and why does that data structure fit? |
| 03 | [Data and databases](knowledge/03-data/README.md) | When will a query, index or schema be slow or wrong at scale? |
| 04 | [System design](knowledge/04-system-design/README.md) | How do building blocks combine so a system scales and stays up? |
| 05 | [Languages](knowledge/05-languages/README.md) | How do languages manage memory and run code (Go in depth)? |
| 06 | [APIs](knowledge/06-apis/README.md) | How do I design, describe and protect an API? |
| 07 | [Delivery](knowledge/07-delivery/README.md) | How does a commit reach production (CI/CD, GitHub Actions, Terraform)? |
| 08 | [Cloud: GCP](knowledge/08-cloud-gcp/README.md) | How is Google Cloud organised and secured? |
| 09 | [Kubernetes and GKE](knowledge/09-kubernetes-gke/README.md) | How do Kubernetes objects fit together and run on GKE? |
| 10 | [Security](knowledge/10-security/README.md) | Who may do what, and how do I stop untrusted input doing harm? |
| 11 | [Observability](knowledge/11-observability/README.md) | How do I see what a running system is doing? |
| 12 | [AI](knowledge/12-ai/README.md) | How do LLMs work and how do I build with them safely? |

Each note follows the same shape: a one-line summary, a diagram, the key points, the traps, a free tool to *see* it, a short "think it through" scenario, a quiz, and the sources. Expandable **⊕** sections hold prerequisites, edge cases and optimisations, so the main text stays short.

## Read it your way

- **On the web:** the [site](https://sritejam.github.io/subjects/) has search across every subject, dark mode and a mobile layout.
- **On a tablet, with a pen:** each subject is also built as a PDF for annotating (Goodnotes and similar). See [Release](#for-maintainers) below.
- **On GitHub or in Obsidian:** the notes are plain Markdown in [knowledge/](knowledge/).

## Spot a mistake or a gap?

Please [open an issue](https://github.com/Sritejam/subjects/issues/new) (every note on the site has a "report" link that pre-fills the note's name). These notes are drafted by an AI assistant from official sources and then curated; a wrong or outdated line is exactly what the ⚠ marks and your reports are for.

## License

Copyright 2026 Sritejam. The notes, site tooling and everything else in this repository are licensed under the [Apache License 2.0](LICENSE): you may use, copy, modify and share them, including commercially, as long as you keep the license and copyright notice. The notes summarise and link to third-party official documentation, whose text and trademarks stay with their owners. For what each open-source license allows, see the [licenses note](knowledge/01-foundations/open-source-licenses.md).

## For maintainers

The notes are the single source (`knowledge/`); the site and the PDFs are built from them.

| | |
|---|---|
| [PLAN.md](PLAN.md) · [STYLE.md](STYLE.md) · [CLAUDE.md](CLAUDE.md) | the plan, the house style and sourcing rules, the rules for AI sessions |
| [TODO.md](TODO.md) · [CHANGES.md](CHANGES.md) | everything still open · what changed since the last edition |
| [tracker/](tracker/) · [sources/](sources/) | per-subject outline and status · the official pages each note was written from |
| [maps/](maps/) · [resources/catalog.md](resources/catalog.md) | exam and course maps (they link to notes) · every external link once |
| [meta/](meta/) | how-to-learn, books, release setup |

**Website** (GitHub Pages, rebuilt on every merge to `main`):

```bash
pip install mkdocs-material
python3 tools/site/build.py --out site-out      # all subjects; name subjects to build only those
```

**PDFs** (one per subject; a git tag `edition-YYYY-MM-DD` runs the [release workflow](.github/workflows/release.yml), which builds them, uploads them to Drive and attaches them to a GitHub Release; setup in [meta/release-setup.md](meta/release-setup.md); history in [packs/changelog.md](packs/changelog.md)):

```bash
cd tools/pdf && npm ci
node release.mjs --dry        # which volumes changed
node build.mjs --root ../.. --volume 12-ai --out ../../packs/ai.pdf --edition $(date +%F)
```
