# Restructure plan (draft for review)

**Goal:** turn this repo from 18 overlapping checklists into one study system that works as a **reference** (read a concept in 2 minutes), a **mentor** (quizzes, failure modes, what to do next), and a **tracker** (progress, mastery, what is due for revision).

**Core idea:** every concept is written **once**, in one note. Certifications and roadmaps don't hold content: they are *views* that link to concept notes. Ticking or updating a concept once updates every cert and path that uses it.

---

## 1. What's wrong today

| Problem | Example |
|---|---|
| Same concept in several folders | GitHub Actions in 01, 06, 17 (and ACE 3.6). Caching/replication in 03, 04, 09. Sessions/state in 04 and 05. SLOs/alerting in 04, 06, 09. Agents/RAG/evals/MCP in 07, 08, 12, 13. GKE in 09 and 15. Terraform in 09 and 14. Go in 05 and 16. IAM/service accounts in 09, 10, 15. |
| Learning content mixed with exam outlines | Topic folders 01–07 are concepts; 08–17 are exam blueprints; both hold the same items. |
| Checkbox = "done" only | No difference between "read once", "can explain" and "mastered". Nothing tells you what to revise. |
| No explanations | Items are names only. To revise you have to leave the repo. |
| Links scattered | The same resource (roadmap.sh, sysdojo, Paperdraw, System Design Primer) is repeated in 3–4 files. |

---

## 2. Target architecture

```
subjects/
├── README.md                 DASHBOARD (generated): progress by domain / cert / path, due-for-review, recently studied
├── CLAUDE.md                 mentor instructions for any Claude session opened on this repo
│
├── knowledge/                THE SINGLE SOURCE OF TRUTH: one note per concept
│   ├── 01-foundations/       shell, git, pull requests, http-and-dns, containers
│   ├── 02-dsa/               structures, big-o, sorting-searching, recursion
│   ├── 03-data/              db-types, sql, indexes-btrees, caching, replication-consistency
│   ├── 04-system-design/     building-blocks, scaling, reliability-patterns, state-and-sessions, estimation, case-studies/
│   ├── 05-languages/         memory-management (go/rust/python), go/ (basics … concurrency, tooling)
│   ├── 06-apis/              styles (REST/gRPC/GraphQL), resource-design, contracts-openapi, idempotency-pagination
│   ├── 07-delivery/          ci-cd-concepts, gha/ (workflows, actions, runners, secrets-oidc, enterprise), versioning, terraform/ (iac, workflow, state, modules, hcp)
│   ├── 08-cloud-gcp/         resource-hierarchy-billing, iam-service-accounts, compute (gce, cloud-run, functions), storage-data, networking, operations-logging
│   ├── 09-kubernetes-gke/    k8s-objects, cluster-modes, gke-networking, gke-security, scaling-upgrades
│   ├── 10-security/          fundamentals (authn/authz, secrets, injection, least-privilege), supply-chain, cloud-data-protection (kms, dlp), scc-compliance
│   ├── 11-observability/     logs-metrics-traces, slos-alerting
│   └── 12-ai/                llm-fundamentals, prompting-context, structured-output, rag, tools-mcp, agents (patterns, planning-memory, multi-agent), evals, safety-guardrails, llmops-monitoring,
│                             platforms/ (claude-api, claude-code, agent-sdk, langchain-langgraph, langsmith, nvidia-nim-nemo)
│
├── certs/                    VIEWS: one file per exam = official blueprint, each objective links to concept notes
│   ├── ccdv-f.md  gcp-ace.md  gcp-pcse.md  lcae.md  ncp-aai.md  terraform-004.md  gh-200.md
│
├── paths/                    VIEWS: ordered study sequences (what to do next)
│   ├── 00-diagnostic.md      Phase 0 quizzes, decides what to skip
│   ├── core-engineering.md   the original 9–10 week plan (phases 1–6)
│   ├── cloud-track.md        GH-200 → Terraform → ACE → GKE → PCSE
│   └── ai-track.md           LLM fundamentals → CCDV-F → LCAE → NCP-AAI
│
├── resources/
│   └── catalog.md            EVERY resource once: name, link, type (visual/interactive/course/book/video), free/paid, length, domains, verified date
│
├── practice/
│   ├── labs.md               hands-on outputs (repo + workflow + release, 3 designs with simulated failures, …)
│   └── misses.md             quiz-miss log: date, concept, what I got wrong → feeds revision
│
├── meta/                     how-to-learn, preferences, verification notes, books, this plan
├── templates/                concept-note.md, cert.md, path.md
└── scripts/                  build.py (dashboard + views), check_links.py, new_note.py
```

### Overlap → single home (examples)

| Concept | Today | New home | Linked from |
|---|---|---|---|
| GitHub Actions workflows | 01/04, 06/02, 17/* | `knowledge/07-delivery/gha/` | core path, gh-200, ace 3.6, security |
| Caching | 03/04, 04/03, 09 (Cloud CDN) | `knowledge/03-data/caching.md` | system design, ace |
| State and sessions | 04/05, 05/02 | `knowledge/04-system-design/state-and-sessions.md` | core path |
| SLOs and alerting | 04/04, 06/04, 09/4.6 | `knowledge/11-observability/slos-alerting.md` | core, ace, pcse |
| IAM and service accounts | 09/1.1, 09/5, 10/01, 15/04 | `knowledge/08-cloud-gcp/iam-service-accounts.md` | ace, pcse, gke |
| GKE | 09/3.2, 09/4.2, 15/* | `knowledge/09-kubernetes-gke/` | ace, cloud path |
| Terraform | 09/3.6, 14/* | `knowledge/07-delivery/terraform/` | terraform-004, ace |
| Go memory/GC | 05/01, 16 | `knowledge/05-languages/memory-management.md` | core, go |
| RAG / evals / MCP / agents | 07, 08, 12, 13 | `knowledge/12-ai/*` (shared concepts) + `platforms/*` (vendor-specific) | ccdv-f, lcae, ncp-aai, ai path |

Rule: **concepts are vendor-neutral; vendor specifics go in sub-notes** (e.g., `rag.md` explains RAG once; `platforms/langsmith.md` covers LangSmith online evals; `ncp-aai.md` links both).

---

## 3. The concept note (the heart of it)

Every note follows one template so revision is fast and predictable:

```markdown
---
id: caching
title: Caching
domain: data
status: learning          # not-started | learning | review | mastered
confidence: 3             # 1–5, your own rating after a quiz
last_reviewed: 2026-12-12
next_review: 2026-12-15   # set by spaced repetition (1, 3, 7, 14, 30, 60 days)
certs: [ace]
paths: [core-engineering]
prereqs: [indexes-btrees]
---
# Caching

> **TL;DR** — 3–5 lines a beginner can read in 30 seconds.

## Mental model
A diagram in Mermaid (GitHub renders it), or one strong analogy.

## Key points  (tickable)
- [ ] Cache-aside vs write-through vs write-back
- [ ] TTL and invalidation
  - [ ] Stale reads
- [ ] Eviction (LRU, LFU)

## Learn it (best 1–3, visual/interactive first)
- ▶ Visual: <link> — 5 min
- 🧪 Interactive: <link>
- 📘 Short course / chapter: <link>

## Try it
One small lab or "predict then run" exercise.

## How it fails · how I'd observe it · how it's abused
(The standing rules from the original plan, built into every note.)

## Exam angle
Which certs test it and the usual traps (e.g., "ACE: Cloud CDN vs Memorystore").

## Self-quiz
<details><summary>Q1. Why can a cache make a DB outage worse?</summary>Thundering herd …</details>

## My notes & misses
Your own words, plus misses copied from practice/misses.md.

## Related
← prereqs · → next concepts
```

Why this shape:
- **Reference:** TL;DR + mental model = 2-minute refresh.
- **Mentor:** self-quiz with hidden answers, failure modes, exam traps, "next".
- **Tracker:** checkboxes = coverage; `status`/`confidence`/`next_review` = mastery and revision.
- Plain Markdown + YAML: works on GitHub (web and mobile), VS Code and **Obsidian** (clickable boxes, graph view, Dataview queries over the front matter).

---

## 4. Certs and paths as views

`certs/gcp-ace.md` keeps the official blueprint wording and weights, but each objective points to notes:

```markdown
## Section 4: Ensuring successful operation (~20%)
- 4.2 Managing GKE resources → [node pools](../knowledge/09-kubernetes-gke/cluster-modes.md#node-pools) · [autoscaling](../knowledge/09-kubernetes-gke/scaling-upgrades.md)
- 4.6 Monitoring and logging → [logs/metrics/traces](../knowledge/11-observability/logs-metrics-traces.md) · [SLOs](../knowledge/11-observability/slos-alerting.md)
```

Plus a header block: exam facts, **verified-against-official: yes/no + date**, sources, target date, practice-test scores, booked/passed.

`scripts/build.py` computes **cert readiness** = progress of the linked notes, weighted by section %. Same for paths.

---

## 5. Revision loop (the "frequently from now on" part)

1. Dashboard shows **Due for review today** (from `next_review`) and **weakest concepts** (low confidence).
2. Open a note → read TL;DR → answer the self-quiz without peeking.
3. Update `confidence`, `last_reviewed`; build script sets `next_review` (good recall → longer interval; miss → back to 1 day).
4. Log misses in `practice/misses.md` (links back to the note).
5. A GitHub Action rebuilds the dashboard on every push. Optionally a weekly scheduled run opens an issue "This week's revision list" (shows on your phone).

---

## 6. Mentor mode with Claude (`CLAUDE.md`)

Instructions any Claude session on this repo follows:
- Your preferences (concepts first, visual/free tools, check online, no trimmed lists, don't assume background).
- Commands you can say: "quiz me on X", "what's due", "explain X simpler", "I missed Y" (logs it + updates the note), "plan my week", "add resource Z" (adds to catalog, verifies link).
- Always update front matter + misses log after a quiz session.

---

## 7. Tooling

| Script | Does |
|---|---|
| `build.py` | Reads front matter + checkboxes → dashboard, per-domain/cert/path progress, due list, cert readiness |
| `check_links.py` | Finds broken relative links and notes not linked from any cert/path (orphans) |
| `new_note.py` | Creates a note from the template in the right folder |
| CI workflow | Runs build + link check on push; weekly revision issue (optional) |

Optional later: an **MkDocs Material** site (search, tabs, Mermaid, dark mode, mobile-friendly). Note: GitHub Pages for a *private* repo needs a paid GitHub plan; Obsidian or the GitHub app work without it.

---

## 8. Migration phases

| Phase | Work | Result |
|---|---|---|
| A. Skeleton | Folders, templates, `build.py`, `CLAUDE.md`, dashboard | Architecture in place, nothing lost |
| B. Migrate & dedupe | Move every existing item into concept notes (≈150 notes), rewrite certs/paths as link views, single resource catalog. Old folders removed. | No overlap; all 609 items preserved (as key points or blueprint lines) |
| C. Explanations | TL;DR + mental model + 1–3 best links per note, in path order (core first, then cloud, then AI). Links checked online. | Usable as reference |
| D. Quizzes | 3–5 self-quiz Qs per note + exam traps for cert-linked notes | Usable as mentor |
| E. Revision | Spaced-repetition fields, due list, weekly issue | Usable for frequent revision |
| F. Verify certs | Fill official blueprints (needs network access to the official sites) | Trustworthy cert views |

Phases C–D are the big ones (~150 notes). Do them in batches by path order so what you study next is always ready first.

---

## 9. Decisions needed from you

1. **Reading app:** GitHub only, or also Obsidian (recommended for clickable boxes + graph view)?
2. **Granularity:** one note per concept (~150 files, recommended) or one per sub-domain (~50 bigger files)?
3. **Track priority** for Phase C: core engineering first, cloud track first, or AI track first?
4. **Network access** for official cert pages (Phase F): allow the hosts, or keep third-party outlines marked "unverified"?
