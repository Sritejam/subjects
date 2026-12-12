# Subjects

My revision book and knowledge tracker. I learn through full Udemy courses; this repo fills the gaps, revises what I forget and tracks what I know.

- **Read:** one PDF per subject (a *volume*: DSA, Data, AI, …). The latest of each sits in the Google Drive folder **Subjects** as `<Volume>.pdf` (e.g. `AI.pdf`); older editions move to `Subjects/Archive/<Volume>/<Volume> – YYYY-MM-DD.pdf`. Maps (certs, courses, paths) are not in the PDFs; they stay here. On the iPad: Files → Drive → Subjects → open in Goodnotes as a **new document** (so handwriting on older editions is kept; the "What changed" page shows what is new).
- **Release:** creating a git tag `edition-YYYY-MM-DD` (GitHub → Releases → Draft a new release) runs [the release workflow](.github/workflows/release.yml): it builds the volumes, puts them in Drive and makes a GitHub Release. One-time setup: [meta/release-setup.md](meta/release-setup.md). History: [packs/changelog.md](packs/changelog.md), [packs/manifest.json](packs/manifest.json).
- **Write:** notes are written by Claude sessions from official sources only, with every fact cited. Ask a session "add X" or "I finished §5".

## Where things are

| Folder | What |
|---|---|
| [knowledge/](knowledge/) | The notes, one folder per domain: [Foundations](knowledge/01-foundations/README.md) · [DSA](knowledge/02-dsa/README.md) · [Data](knowledge/03-data/README.md) · [System design](knowledge/04-system-design/README.md) · [Languages](knowledge/05-languages/README.md) · [APIs](knowledge/06-apis/README.md) · [Delivery](knowledge/07-delivery/README.md) · [Cloud: GCP](knowledge/08-cloud-gcp/README.md) · [Kubernetes and GKE](knowledge/09-kubernetes-gke/README.md) · [Security](knowledge/10-security/README.md) · [Observability](knowledge/11-observability/README.md) · [AI](knowledge/12-ai/README.md) |
| [maps/](maps/) | Certs, courses and paths. They link to notes; they hold no content. Now: [CCDV-F course](maps/courses/ccdv-f-udemy.md), [core engineering path](maps/paths/core-engineering.md) |
| [tracker/](tracker/) | Per-domain status, planned notes, key points, misses |
| [sources/](sources/) | What each note was written from (not printed) |
| [resources/catalog.md](resources/catalog.md) | Every link once, with type, cost, licence |
| [meta/](meta/) | [How to learn](meta/how-to-learn.md) · [Books](meta/books.md) · [Verification notes](meta/verification-notes.md) · [Preferences](meta/preferences.md) |
| [archive/](archive/) | The old checklist folders (read-only, kept for reference) |

## The rules

[TODO.md](TODO.md) is everything still open, for you and for the next session · [PLAN.md](PLAN.md) is the plan · [STYLE.md](STYLE.md) is how notes look and how they are sourced · [CLAUDE.md](CLAUDE.md) is what every Claude session reads first · [CHANGES.md](CHANGES.md) is what the next edition will say is new.

## Build the book yourself

```bash
cd tools/pdf && npm ci
node release.mjs --dry        # which volumes changed
node build.mjs --root ../.. --volume 12-ai --out ../../packs/ai.pdf --edition $(date +%F)
```
