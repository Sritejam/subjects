# Subjects: master plan

Status: **approved 2026-12-12**. This file is the plan every session follows. Background and research: [PLAN-restructure.md](PLAN-restructure.md) (history, not instructions). House style: [STYLE.md](STYLE.md). Session rules: [CLAUDE.md](CLAUDE.md).

---

## 1. What this repo is

> **The owner's reason (2026-12-12):** "We are in the AI development era. AI helps us write and debug code. But we should have all the technical knowledge to draft the plan, connect the dots and architect efficiently. These topics were chosen to cover all the key topics for that."
> So the book teaches what's needed to **plan, connect dots and architect**; it shows **no code** (AI writes the code).

**Audience (2026-12-13, the repo is public):** developers and learners who already met a topic (a course, work, exam prep) and want to **revise** it, fill gaps, or check they haven't missed a sub-topic. Everything is written for that reader:

- **Key points, not a course.** A note holds what to remember about one concept, never the whole subject. Depth goes behind a ⊕ expandable or a link to the best official page.
- **Revision first:** skimmable (summary line, diagram, bold lead-ins), a scenario and a quiz to test recall, a free visual tool to see it, sources to check it.
- **Primary reader: the website** (GitHub Pages, all subjects, homepage, search, dark mode). **Secondary: one PDF per subject** for annotating on a tablet (Goodnotes). The notes in `knowledge/` are the single source for both; trackers, maps and source records stay on GitHub for maintainers and AI sessions.
- **Honest about origin:** notes are drafted by an AI assistant from official pages that were actually read; every fact is cited, unverified points carry ⚠. Readers report mistakes through the issue link on each note.

## 2. Decisions (all approved)

| # | Decision |
|---|---|
| D1 | **One concept, one home.** Content lives once in `knowledge/`. Certs, courses and paths are *maps* that link to notes. |
| D2 | **Companion style** for notes, exactly as in [STYLE.md §4](STYLE.md). No front matter. No "my notes" section. |
| D3 | **Grounded, not from AI memory.** Notes are written from official pages that were actually read; every fact carries `<sup>n</sup>`; unsourced points are marked ⚠. A source record per note in `sources/`. [STYLE.md §12](STYLE.md) |
| D4 | **⊕ expandables** for prereqs, edge cases and optimisations. Expand on GitHub; in the PDF they are tappable lines + a Deeper page with back links. |
| D5 | **One PDF per subject ("volume")**, released as **editions** (`YYYY-MM-DD`). A volume = one knowledge domain. Cover · What changed (this volume only) · Contents · chapter · notes (each with its back page: answers, deeper, sources). **Maps are not printed** (owner, 2026-12-12): they stay on GitHub for sessions to use. Only volumes whose content changed get a new edition, so the owner re-imports only those. Links into another volume print as "Title (Volume volume)", not tappable. The full one-file book is still built by CI as a check. [STYLE.md §4b](STYLE.md) |
| D5b | **Website is the primary reader (2026-12-13).** GitHub Pages, built by `.github/workflows/pages.yml` on every merge to `main` that touches `knowledge/` or `tools/site/`: `tools/site/build.py` stages a copy of `knowledge/` (the notes are never edited for the site), builds it with MkDocs Material, writes a homepage of subject cards, and applies the PDF's look (`tools/site/assets/`: per-subject accent, coloured boxes and expandables). Links between subjects work; links to maps/sources/trackers go to GitHub. Each note ends with its last-updated date (from git) and a "report a mistake" link. The repo must stay public (Pages on a private repo needs a paid plan and would still be public). |
| D6 | **PDF delivery via Google Drive**, folder **`Subjects`**: the latest file of each volume sits directly in `Subjects/` with **no date in the name** (`AI.pdf`; owner, 2026-12-12); when a volume gets a new edition its old file moves to `Subjects/Archive/<Volume>/<Volume> – <edition>.pdf`. The Drive file's description says `edition <ED>`. `Archive/Full book/` keeps the early one-file books. No `Current/` folder. The owner imports from the iPad Files picker. |
| D6b | **Versioning and automation:** each release is a git tag `edition-YYYY-MM-DD`. Creating the tag runs `.github/workflows/release.yml`: it builds that edition's volumes, uploads them to Drive (archiving the previous file of each) and attaches them to a GitHub Release. Setup once: [meta/release-setup.md](meta/release-setup.md). `packs/manifest.json` lists each edition's volumes and commit; `packs/changelog.md` keeps every edition's changes. PDFs are never committed. |
| D7 | **Editions in batches** (about every 1–2 weeks, or when a chapter is done), not after every note, so the owner imports rarely. |
| D8 | Tracking lives in `tracker/`, never in notes. Checkboxes only in tracker files. |
| D9 | **Granularity:** one note per concept (~150 notes in the end). |
| D10 | **Order of writing:** the owner's **current Udemy course** first (now **CCDV-F**, domain they are on first), then the core path, then cloud and AI tracks. |
| D11 | Work happens in **Claude Code sessions** (desktop or mobile), on demand: the owner asks "add X" / "I finished §5"; the session grounds, writes, builds, publishes. |
| D12 | Visual resources: **link** by default; embed only MIT / Apache-2.0 / CC BY with credit; vendoring as submodules is **not** done for now (links only). |

## 3. Target layout

```
subjects/
├── README.md            short intro + how to get the book + dashboard (generated)
├── CLAUDE.md            rules for every Claude session in this repo
├── PLAN.md              this plan (status ticks in §6)
├── STYLE.md             house style + grounding rules
├── .claude/skills/      add-topic, build-book, publish-edition, course-map, course-progress, quiz, revise, log-miss, add-resource
├── knowledge/           NOTES, the only content (12 domains, below)
│   └── NN-domain/README.md   chapter intro: mind map, visual tour, ordered list of notes
├── sources/NN-domain/<note>.md   source record per note (not printed)
├── maps/                certs/, courses/, paths/  (on GitHub only; not printed)
├── tracker/             NN-domain.md: status table, key-point checkboxes, misses
├── resources/catalog.md every resource once (link, type, free/paid, licence, verified date)
├── CHANGES.md           "What changed" for the next edition (reset after each release)
├── packs/               manifest.json (volumes, editions, Drive ids), changelog.md; built PDFs in packs/out/ are git-ignored
├── tools/pdf/           book builder (node)
├── meta/                preferences, how-to-learn, books, verification notes (moved from _about/)
└── archive/             old 00–17 checklist folders, read-only, for reference during migration
```

**Domains** (`knowledge/`):

| Folder | Covers | Feeds maps |
|---|---|---|
| `01-foundations` | shell, git, pull requests, HTTP & DNS, containers | core path |
| `02-dsa` | structures, Big O, sorting/searching, recursion | core path |
| `03-data` | DB types, SQL, indexes & B-trees, caching, replication & consistency | core, ACE |
| `04-system-design` | building blocks, scaling, reliability patterns, state & sessions, estimation, case studies | core |
| `05-languages` | memory management (Go/Rust/Python), Go basics → concurrency → tooling | core, Go |
| `06-apis` | REST/gRPC/GraphQL, resource design, OpenAPI contracts, idempotency & pagination | APIs |
| `07-delivery` | CI/CD concepts, GitHub Actions (workflows, actions, runners, secrets/OIDC, enterprise), versioning, Terraform (IaC, workflow, state, modules, HCP) | GH-200, Terraform 004, ACE |
| `08-cloud-gcp` | resource hierarchy & billing, IAM & service accounts, compute, storage & data, networking, operations | ACE, PCSE |
| `09-kubernetes-gke` | k8s objects, cluster modes, GKE networking, GKE security, scaling & upgrades | GKE, ACE |
| `10-security` | authn/authz, secrets, injection, least privilege, supply chain, KMS/DLP, SCC & compliance | PCSE, core |
| `11-observability` | logs/metrics/traces, SLOs & alerting | core, ACE, PCSE |
| `12-ai` | LLM fundamentals, prompting & context, structured output, RAG, tools & MCP, agents, evals, safety, LLMOps; `platforms/` (Claude API, Claude Code, Agent SDK, LangChain/LangGraph, LangSmith, NVIDIA NIM/NeMo) | CCDV-F, LCAE, NCP-AAI |

**Maps** (`maps/`): `certs/` ccdv-f, gcp-ace, gcp-pcse, lcae, ncp-aai, terraform-004, gh-200 · `courses/` one per Udemy course · `paths/` core-engineering, cloud-track, ai-track. Overlap table (which old folder goes where): [PLAN-restructure.md §2](PLAN-restructure.md).

## 4. Workflows (what a session does)

### 4a. "Add topic X" / "write the notes for chapter Y"
1. Read [CLAUDE.md](CLAUDE.md), this plan, [STYLE.md](STYLE.md). Look at the existing chapter README and tracker.
2. **Find official sources** (STYLE §12 tiers). Exam guides for cert topics. If a website is blocked, look for its docs-as-code repo on GitHub (`git clone --depth 1 --filter=blob:none --no-checkout`, then `git checkout HEAD -- <path>`; never `git grep` across a blobless clone, it downloads everything).
3. **Write the source record** `sources/NN-domain/<note>.md` (table of sources + coverage ✔/⊕/✗ + Still needed).
4. **Write the note** in `knowledge/NN-domain/<note>.md` from that record. Add it to the chapter README's note list (order = reading order) and to the tracker. Link from the relevant maps.
5. **Check:** no code blocks in the note (STYLE §1 principle 0); check every link resolves; every fact has `<sup>n</sup>` or ⚠.
6. Add a line to `CHANGES.md` (`- **New:** [Title](knowledge/…)` or `- **Changed:** …: what changed`).
7. Commit per note (or small group), push.

### 4b. "I'm starting / finished part of course Z"
- Starting: owner pastes the curriculum (Udemy pages can't be read). Create `maps/courses/<id>.md`: `§ | Section | Notes | Done | Depth`. Missing notes become the next "add topic" work, in course order.
- Progress: tick in the course map and tracker; ask the owner to rate depth (deep / ok / light / skipped); light/skipped sections get gap notes or ⊕ prereqs.

### 4c. "Release an edition"
1. `cd tools/pdf && npm ci && node release.mjs --dry`: lists changed volumes (content hash vs `packs/manifest.json`). Use `--all` only after a layout change.
2. `node release.mjs`: builds `packs/out/<edition>/<Volume>.pdf` for each changed volume, adds the edition (and its volumes) to the manifest, moves `CHANGES.md` into `packs/changelog.md`, resets `CHANGES.md`.
3. Look at each PDF (3–4 pages as images): contents numbers, footer, a ⊕ link, an "Answer p.N" link, no code.
4. Commit and push. Put the commit id in `packs/manifest.json` → `editions[0].commit` (commit + push again).
5. **Publishing is done by the tag.** Cloud sessions cannot create tags (the proxy refuses; don't work around it). Tell the owner: *"Edition `<edition>` is ready: create tag `edition-<edition>` on `main` (github.com → Releases → Draft a new release)."* The workflow then uploads to Drive and makes the GitHub Release.
6. Only if the owner asks for it now and the workflow can't run (e.g. `RCLONE_CONF` not set up yet): upload with the Drive connector instead: move each volume's previous file from `Subjects/` to `Subjects/Archive/<Volume>/` (`update_file` `parentId`, create the folder the first time), then `create_file` into `Subjects/` (`contentMimeType: application/pdf`, `disableConversionToGoogleType: true`, `base64Content: sha256:<hex>:<absolute path>`; copy the PDF to a path without spaces or "–" first).
7. Tell the owner: edition, which volumes changed (one line each), which files to import.

### 4d. Revision (later phase)
`revise` lists due/weak notes from `tracker/`; `quiz` asks the note's quiz + new "what breaks if…" questions, updates confidence and next review, logs misses.

## 5. Environment and tooling facts

- **Use the cloud environment "Subjects study notes (official docs)".** It allows: docs.cloud.google.com, cloud.google.com, developer.hashicorp.com, docs.anthropic.com, platform.claude.com, docs.nvidia.com, docs.langchain.com, go.dev, pkg.go.dev, kubernetes.io, docs.github.com, docs.aws.amazon.com, www.rfc-editor.org, developer.mozilla.org, redis.io, docs.python.org, plus GitHub and package registries. If another official host is blocked, ask the owner before adding it.
- Docs-as-code repos that work over GitHub: github/docs, kubernetes/website, golang/website, hashicorp/web-unified-docs, mdn/content, redis/docs, python/cpython (`Doc/`).
- **PDF builder** `tools/pdf/build.mjs`: Node 22, Playwright (global, via `createRequire`), marked, mermaid, pagedjs 0.4.3, Lato. Known paged.js limits: one `string-set` selector per name (we use the `.running` marker div); no `leader()`.
- **Website** (`tools/site/`): Python 3 + `pip install mkdocs-material`; `python3 tools/site/build.py [subject …] --out site-out`. Pages source = GitHub Actions (set in repo Settings → Pages). Mermaid and the Lato font load from CDNs, so they can't be checked from a sandbox that blocks them. `site-out/` is git-ignored.
- `packs/`: PDFs are never committed (`packs/out/` is git-ignored). Old editions live in Drive `Archive/` and in GitHub Releases (tag `edition-…`).
- CI: replace `progress.yml` with `book.yml` (since 2026-12-13: link check on push, PDF build manual only) and uploads it as a workflow artifact (no auto-commit, no tokens spent).
- Token budget: grounded notes cost the most (reading sources). Aim for **3–6 notes per session**; finish a note fully (record + note + checks) before starting the next.

## 6. Rollout (tick as done)

### Phase 0: style and tooling ✅
- [x] STYLE.md companion style, grounding rules (§12), ⊕ expandables, book layout
- [x] Book builder with contents, page refs, answers on each note's back page, colour, side column
- [x] Test edition in `_samples/book/` (approved)

### Phase 1: skeleton (1 session)
- [x] Create `knowledge/01…12` with a README per domain (title, italic line, mind map placeholder, empty note list), `sources/`, `tracker/`, `maps/{certs,courses,paths}/`, `resources/catalog.md`, `packs/`, `meta/`, `CHANGES.md`
- [x] Move `_samples/book/knowledge/*` notes and `sources/*` into the real folders (git mv), fix links; move the sample map to `maps/paths/core-engineering.md`; keep `maps/courses/ccdv-f-udemy.md` (already in place)
- [x] Move `_about/*` → `meta/`; move `00-roadmap … 17-gha-workflows`, `_example-topic`, `scripts/progress.py` → `archive/`; delete `.github/workflows/progress.yml`
- [x] Builder: read `knowledge/` + `maps/` from repo root (maps from subfolders certs/courses/paths, in that order); skip `archive/`, `sources/`, `tracker/`; confirm a full build works
- [x] `.github/workflows/book.yml` (build PDF, upload artifact)
- [x] `tracker/NN-domain.md` per domain from `_samples/tracker-data.md` format; carry over the old checklist items as "planned notes" rows
- [x] `resources/catalog.md`: every resource from the old folders + PLAN-restructure appendix, with licence and verified date
- [x] README rewrite: what this is, how to get the book (Drive → Goodnotes), links to PLAN, STYLE, maps
- [x] Remove `_samples/` once everything is moved (kept only `_samples/book/subjects-test-edition.pdf`, which STYLE.md §4b links to; owner to decide)
- Done when: a build from root gives the 4 sample notes in the right chapters, and no file links to a missing path.

### Phase 2: skills (1 session)
- [ ] `.claude/skills/add-topic/SKILL.md`: workflow 4a, including the source-record template and the checks
- [ ] `.claude/skills/build-book/SKILL.md` and `publish-edition/SKILL.md`: workflow 4c
- [ ] `.claude/skills/course-map/` and `course-progress/`: workflow 4b
- [ ] Try each skill once on a small real task
- Done when: "add topic X" in a new session follows 4a without extra instructions.

### Phase 3: edition 1: CCDV-F (3–5 sessions)
**Main track (owner, 2026-12-13): write every topic of every subject.** Per subject: outline first (Phase 3b, in `tracker/NN-*.md` → "Outline"), then notes in outline order, each in STYLE with sources and exact-page links. Order: AI (D6 → D1–D4 → D7 → D8, following the course) → core path 01–04, 11 → 06 → 07–10 → 05. Everything else (review fixes, skills, layout) is fitted in between. **Outlines done for all 12 subjects (2026-12-13): 286 planned notes, all 286 written (2026-12-13; some thin ⚠, see TODO.md)**, each row with its official source pages (all opened) and exam objective. Next: write notes in the order above, starting with AI D6 (Prompt and context engineering) from [tracker/12-ai.md](tracker/12-ai.md) branch D.

Current course: **CCDV-F exam prep (Udemy)**, owner on **Domain 5** (2026-12-12). Seed map: [maps/courses/ccdv-f-udemy.md](maps/courses/ccdv-f-udemy.md).
- [x] Owner gives the current course → `maps/courses/ccdv-f-udemy.md` (topics from the course description; lecture list still to paste)
- [x] **Official blueprint** (2026-12-13): owner allowed the host; [maps/certs/ccdv-f.md](maps/certs/ccdv-f.md) written from the official exam guide **v1.0 (July 2026)**, which the course follows. ⚠ An "Updated Dec 7" guide on `cc.sj-cdn.net` (not allowed) is unread (TODO.md).
- [x] **D5 Model selection and optimization** (10 notes, 2026-12-12; ⚠ items in each `sources/12-ai/*.md` “Still needed”) notes in `knowledge/12-ai/` (current domain, highest value now), grounded in the official Claude docs (platform.claude.com / docs.anthropic.com): tokens & context windows, sampling & non-determinism, models compared (Opus/Sonnet/Haiku), extended/adaptive thinking & effort, fast mode, prompt caching & breakpoints, token counting & cost, model versions & deprecations, SDKs over REST & streaming connections, zero/one/few-shot
- [x] Release a **mini edition** with D5 (Drive: `Subjects/Subjects – 2026-12-12.pdf`) so the owner can revise it while finishing the domain
- [ ] **Review fixes (2026-12-12, second reviewer)**, do before D6:
  - [x] **Visual-first gap** (done 2026-12-13; demo pages unopened, marked ⚠): every D5 "See it" box is 📘 docs only. Add 1–2 visual/interactive tools where they fit, after checking each one exists, works and has a licence (STYLE §6, §11). Candidates (repos exist, checked with `git ls-remote`): poloclub/transformer-explainer (interactive: temperature, top-k, top-p → sampling note), bbycroft/llm-viz (3D walk through a GPT → tokens / next-token prereq), dqbd/tiktokenizer (token boundaries; it shows OpenAI tokenizers, so say Claude's differ → tokens note). Add them to `resources/catalog.md`.
  - [x] **AI chapter README** (done 2026-12-13): the mind map has 10 branches on one level and prints tiny; regroup to 4–5 branches with children (e.g. Fundamentals / Building / Agents and tools / Quality and safety / Platforms). Add a **Visual tour** in the new format (STYLE §4 rules: `→ [Note](note.md)`, no URLs).
  - [x] **Title:** "Models compared: Opus, Sonnet, Haiku" also covers Fable 5.2 → rename to "Models compared: Haiku, Sonnet, Opus, Fable" (file name can stay).
  - [x] **No code (owner's rule, 2026-12-12), done 2026-12-13:** in all 11 notes with a "Try it" code block (caching + 10 AI notes), replace it with a **"Think it through"** scenario in plain words (STYLE §4), and rewrite the quiz question that referred to the code. The build.mjs filter is removed.
  - [ ] Re-read each `sources/12-ai/*.md` "Still needed" list; resolve what the docs can answer, keep the rest as ⚠.
  - [ ] Rebuild, check the book visually (contents, a tour link, an "Answer p.N" link and its ↩ back), release a new edition to Drive.
- [x] **D6 Prompt and context engineering** (branch D of `tracker/12-ai.md`, 6 notes, 2026-12-13; the structured-output, grounding and RAG notes of branch C are still to write)
- [ ] Back-fill **D1–D4** (already watched: revision value), then **D7, D8** as the course reaches them
- [ ] Ask the owner for the depth rating of each finished domain; turn light/skipped topics into gap notes
- [ ] Redo the 3 non-caching sample notes (Big O, DB types, replication) to the grounded standard
- [x] Edition 2026-12-13 built (4c); tag `edition-2026-12-13` to be created by the owner

### Phase 3b: full topic outline per subject (before writing more notes in a subject)
- [x] (2026-12-13, all 12 subjects) For each subject, check `tracker/NN-*.md` "Planned notes" (today: only the top-level items of the old checklists) against the official syllabus, exam guide or docs index for it; add missing topics and sub-topics, each with its source. Mark overlaps (one concept, one home). Start with the subject the owner is studying (AI / CCDV-F), then the core path (01–04, 11).
- [ ] Draw each chapter README mind map from that outline (4–5 branches, children under them).
- [ ] Notes are then written from the outline, in course order; each edition adds the ones written since the last. The PDF shows only written notes unless the owner approves showing planned ones (TODO.md).

### Phase 3c: website (done 2026-12-13)
- [x] GitHub Pages site, one subject first, then all 12 with a homepage of subject cards (D5b)
- [x] PDF look on the web: Lato, per-subject accent, red/blue/green/purple boxes, coloured expandables, dark mode
- [x] Last-updated date and "report a mistake" link on every note; "How to use these notes" on the homepage
- [x] README, PLAN, CLAUDE.md rewritten for a public, revision-first audience
- [ ] Site gaps: right-hand side notes and page numbers of the PDF have no web equivalent; check Mermaid diagrams and the Lato font live
- [ ] Per-note "reading time" and a "key points only" mode (maybe)

### Phase 4: rolling editions (ongoing)
- [ ] Cert maps from the official exam guides (now reachable): GCP ACE, PCSE, Terraform 004, GH-200, CCDV-F, LCAE, NCP-AAI, each objective → note or `_no note yet_`
- [ ] Domains in order: core path (01–04, 11) → the owner's next course → cloud (07–10) → AI (12)
- [ ] An edition every 1–2 weeks or per finished chapter

### Phase 5: revision
- [ ] `quiz`, `revise`, `log-miss` skills; tracker review dates; re-check notes whose sources are > 12 months old

## 7. Open items (ask the owner when relevant)

All open owner items are also in [TODO.md](TODO.md), which every session reads first.


1. ~~Current course~~ (done: CCDV-F, Domain 5). Still useful: the lecture list of the course, for §-level mapping.
2. List of finished and planned courses (for `maps/courses/`).
3. Whether to try Obsidian on the iPad as well (optional; GitHub + Goodnotes is the default).
