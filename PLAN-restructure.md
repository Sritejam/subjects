# Restructure plan (history: superseded by [PLAN.md](PLAN.md))

> **This file is background research and the first draft.** The approved plan, with the task list, is [PLAN.md](PLAN.md). Where they differ, PLAN.md wins.

**Goal:** your **Udemy courses stay the main way you learn**. This repo sits around them as:
- a **revision guide** you skim (each concept in 1–2 minutes, visual first),
- a **gap filler**: the sub-topics a course skipped or went light on, and the prerequisites/foundations it assumed,
- a **knowledge tracker** run by **AI assistant skills**: what you've covered, from which course, how well you remember it, what's due for revision.

It is *not* a replacement course: notes summarize and point, they don't re-teach at Udemy length.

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
├── CLAUDE.md                 rules every Claude session follows here (your preferences, STYLE.md, how to update the tracker)
├── .claude/skills/           AI ASSISTANT SKILLS: revise, quiz, course-map, gap-check, prereq-check, log-miss, add-resource (§6)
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
├── courses/                  VIEWS: one file per Udemy course you take: its sections mapped to concept notes,
│   │                         your progress, and the gaps it didn't cover (§2b)
│   └── _template.md
│
├── paths/                    VIEWS: ordered study sequences (what to do next)
│   ├── 00-diagnostic.md      Phase 0 quizzes, decides what to skip
│   ├── core-engineering.md   the original 9–10 week plan (phases 1–6)
│   ├── cloud-track.md        GH-200 → Terraform → ACE → GKE → PCSE
│   └── ai-track.md           LLM fundamentals → CCDV-F → LCAE → NCP-AAI
│
├── sources/                  SOURCE RECORDS (not in the book): per note, the official pages read, commit/date, coverage ✔/⊕/✗ (STYLE.md §12)
├── tracker/                  TRACKING DATA (not in notes): per-domain status, confidence, review dates, covered_by, depth,
│                             tickable key points, misses. Updated by the AI skills.
│
├── packs/                    GENERATED book PDF for iPad/Goodnotes, one file per edition (see STYLE.md §4b)
├── tools/pdf/                book builder (Markdown + Mermaid + paged.js → contents, page refs, wide pencil margin, answer key)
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

## 2b. How the repo fits around your Udemy courses

```mermaid
flowchart LR
  A[Pick a course] --> B[prereq-check:<br/>foundations you're missing]
  B --> C[course-map:<br/>sections → concept notes]
  C --> D[Take the course]
  D --> E[After each section:<br/>tick key points, mark covered]
  E --> F[gap-check:<br/>blueprint/notes the course skipped]
  F --> G[Fill gaps with short<br/>visual resources]
  G --> H[revise + quiz on a schedule]
  H --> H
```

1. **Before:** paste the course curriculum (Udemy pages can't be read from here). The `course-map` skill creates `courses/<course>.md`, matching each section to concept notes, and creating missing notes as stubs. `prereq-check` lists the foundations the course assumes that you haven't marked as known, with a 10-minute visual for each.
2. **During:** after each section, tick the note's key points; the note records `covered_by: <course> §N`.
3. **After:** `gap-check` compares what the course covered against the cert blueprint (if any) and the domain's notes, and lists what's missing or thin, with the shortest visual resource for each.
4. **Forever:** `revise` gives you today's due notes; `quiz` tests you and updates confidence and the next review date.

The course file looks like:

| § | Section (from curriculum) | Notes | Done | Depth |
|---|---|---|---|---|
| 4 | State management | [state](…), [backends](…) | ✅ 2026-12-20 | light → see gap |

**Depth** = how well the course covered it (`deep` / `ok` / `light` / `skipped`), so gaps are visible even inside a "done" course.

---

## 3. The concept note (the heart of it)

> **Updated 2026-12-12:** the final layout is the **companion style** in [STYLE.md §4](STYLE.md) (no front matter; tracking moved to `tracker/`; print/iPad book in §4b). See the sample note [_samples/book/knowledge/03-data/caching.md](_samples/book/knowledge/03-data/caching.md) and the test edition [_samples/book/subjects-test-edition.pdf](_samples/book/subjects-test-edition.pdf). The older draft below is kept for reference.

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

The exact rules (headings, icons, front matter, limits) are fixed in **[STYLE.md](STYLE.md)** before any migration, so nothing has to be redone later.

---

## 3b. Visual-first layer (the core of how you learn)

The links in the original doc were hand-picked so you can **see patterns** instead of reading long docs. That stays the backbone and gets extended to every domain.

**Three ways a visual enters the repo:**

| Tier | What | When | Example |
|---|---|---|---|
| 1. Link | Interactive site linked in a note's **See it**, with *what to do there* | Always the default | VisuAlgo, Paperdraw, sysdojo, Transformer Explainer |
| 2. Embed | Image copied into `assets/` and shown inline, with credit | Licence allows it (MIT, Apache, CC BY) | GCP Sketchnotes (CC BY 4.0), System Design Primer diagrams (CC BY 4.0) |
| 3. Vendor | Repo added as a git submodule in `vendor/`, runnable offline | Permissive licence + you'd run it or read its code + reasonable size | llm-viz, transformer-explainer, learnGitBranching, kexp |

Plus **our own Mermaid diagrams** in every note (we draw them, so no licence issue, and they render on GitHub and Obsidian).

**Domain visual maps:** each `knowledge/NN-domain/README.md` starts with a Mermaid mind map of the domain and a short "visual tour": the 3–5 best interactive tools for that domain in the order to use them.

**Finding new resources (ongoing):** I search for visual/interactive tools, open-source visualizers and GitHub repos per domain, score them (visual? free? short? maintained? licence?), and add the winners to `resources/catalog.md` and the matching notes. The first round of research is in the appendix below.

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

## 6. AI assistant skills (the tracker's engine)

Claude Code skills live in `.claude/skills/<name>/SKILL.md`; any Claude Code session on this repo can use them (type `/<name>` or just ask). `CLAUDE.md` holds the shared rules: your preferences, STYLE.md, and "always update front matter + misses log after a session".

| Skill | You say | It does |
|---|---|---|
| `revise` | "what's due" / `/revise` | Lists notes due today and the weakest ones; walks you through them TL;DR-first |
| `quiz` | "quiz me on caching" | Asks the note's self-quiz plus fresh "what breaks if…" questions; scores; updates `confidence`, `last_reviewed`, `next_review`; logs misses |
| `course-map` | "I'm starting <course>" + pasted curriculum | Creates `courses/<id>.md`, maps sections to notes, creates stub notes for new concepts |
| `course-progress` | "finished section 5" | Ticks key points, sets `covered_by`, asks you to rate depth |
| `gap-check` | "what did this course miss?" | Compares the course against the cert blueprint and domain notes; lists gaps with the shortest visual fix |
| `prereq-check` | "am I ready for <course/note>?" | Walks the `prereqs` graph; lists unknown foundations with 10-minute visuals |
| `log-miss` | "I didn't know X" | Adds to `practice/misses.md`, links the note, resets its review interval |
| `add-resource` | "add <link> to Terraform" | Scores it against the rubric, checks licence, adds to the catalog and 1–2 notes |
| `explain` | "explain X simpler" | Explains from the note + its visual; offers to save a better TL;DR |

Skills only edit the repo's Markdown (no hidden database), so everything they do is visible in git history.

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
| 0. Style freeze | Agree on [STYLE.md](STYLE.md) + write 2 sample notes (one core, one cert-heavy) for you to approve | Format locked; no rework later |
| A. Skeleton | Folders, templates, `build.py`, `CLAUDE.md`, dashboard | Architecture in place, nothing lost |
| A2. Skills | `.claude/skills/` for revise, quiz, course-map, course-progress, gap-check, prereq-check, log-miss, add-resource, explain | Tracker usable from day one |
| B. Migrate & dedupe | Move every existing item into concept notes (≈150 notes), rewrite certs/paths as link views, single resource catalog. Old folders removed. | No overlap; all 609 items preserved (as key points or blueprint lines) |
| B2. Visual layer | Domain mind maps, resource catalog with licences, `assets/` embeds (CC BY sketchnotes etc.), `vendor/` submodules + run instructions | Every domain has a visual tour |
| C. Explanations | TL;DR + mental model + 1–3 best links per note. **Order: notes for the course you're taking now first**, then path order. Links checked online. | Usable as reference |
| D. Quizzes | 3–5 self-quiz Qs per note + exam traps for cert-linked notes | Usable as mentor |
| E. Revision | Spaced-repetition fields, due list, weekly issue | Usable for frequent revision |
| F. Verify certs | Fill official blueprints (needs network access to the official sites) | Trustworthy cert views |

Phases C–D are the big ones (~150 notes). Do them in batches by path order so what you study next is always ready first.

---

## 9. Decisions needed from you

1. **Approve [STYLE.md](STYLE.md)** (or tell me what to change). Next step after that: 2 sample notes for sign-off.
2. **Your Udemy courses:** which ones have you finished, which are you taking now, which are planned? (Name + rough % done is enough; paste a curriculum for the current one so it becomes the first `courses/` file and its notes get written first.)
3. **Reading app:** GitHub only, or also Obsidian (recommended for clickable boxes + graph view)?
4. **Granularity:** one note per concept (~150 files, recommended) or one per sub-domain (~50 bigger files)?
5. **Track priority** for explanations: core engineering, cloud, or AI first?
6. **Vendoring:** OK to add permissive open-source visualizers as git submodules (tier 3), or links only?
7. **Network access** for official cert pages: allow the hosts, or keep third-party outlines marked "unverified"?

---

## Appendix: visual map, first research round (2026-12-12)

**Repo checks:** all 📦 repos below were confirmed to exist with `git ls-remote`; licences were read from each repo's LICENSE file. Stars and last-update dates couldn't be checked from this session. Web tools marked ⚠ were found through search and not opened yet.

### Kept from the original doc
| Domain | Visual picks |
|---|---|
| Git | 🧪 [Learn Git Branching](https://learngitbranching.js.org) · 📦 [pcottle/learnGitBranching](https://github.com/pcottle/learnGitBranching) (MIT, vendor candidate) |
| DSA | 🧪 [VisuAlgo](https://visualgo.dev) · 🧪 [AlgoVision](https://www.algovision.dev) · 🧪 [Staying.fun](https://staying.fun) · 🧪 [DSA Animator](https://dsaanimator.com) |
| Data | 🧪 [DSA Animator SQL](https://dsaanimator.com/sql) · 🧪 [PlanetScale B-trees](https://planetscale.com/blog/btrees-and-database-indexes) · 🧪 [Indexing visualized](https://visualizejs.com/backend/database-indexing) |
| System design | 🧪 [sysdojo](https://learnsystem.design) · 🧪 [Paperdraw](https://paperdraw.dev) · 🧪 [System Design in Depth](https://system-design-in-depth.vedgupta.in) · 🧪 [System Design Simulator](https://systemdesignsimulator.org) · 🧪 [designed-to-scale](https://designed-to-scale.vercel.app/#/) |
| LLMs | 🧪 [Transformer Explainer](https://poloclub.github.io/transformer-explainer) · 🧪 [How LLMs Work comic](https://howllmwork.com) · 🧪 [Anatomy of an LLM](https://www.royvanrijn.com/anatomy-of-an-llm/) |

### New finds
| Domain | Resource | Type | Licence / note |
|---|---|---|---|
| System design | 📦 [ByteByteGoHq/system-design-101](https://github.com/ByteByteGoHq/system-design-101) | 🖼 visual explanations (APIs, caching, queues, LB…) | no licence file → **link only** |
| System design | 📦 [donnemartin/system-design-primer](https://github.com/donnemartin/system-design-primer) | 🖼 diagrams + Anki | CC BY 4.0 → **embed OK** with credit |
| System design | 📦 [innovatorved/system-design-in-depth](https://github.com/innovatorved/system-design-in-depth) | 🧪 simulators | mixed licence (code vs content) → check before vendoring |
| System design | 📦 [liquidslr/system-design-notes](https://github.com/liquidslr/system-design-notes) | 📘 notes | no licence file → link only |
| LLMs | 🧪 [LLM Visualization (bbycroft)](https://bbycroft.net/llm) · 📦 [bbycroft/llm-viz](https://github.com/bbycroft/llm-viz) | 3D walk-through of a GPT | MIT → **vendor candidate** |
| LLMs | 📦 [poloclub/transformer-explainer](https://github.com/poloclub/transformer-explainer) | 🧪 | MIT → vendor candidate |
| LLMs | 🖼 Jay Alammar, The Illustrated Transformer / GPT-2 (jalammar.github.io) | illustrated posts | link only |
| Agents / MCP | 📦 [agenticloops-ai/agentic-ai-engineering](https://github.com/agenticloops-ai/agentic-ai-engineering) | 🧭 build an agent loop step by step | MIT |
| Agents / MCP | 🖼 [AI agent stack visual guide](https://rusi.github.io/ai-agent-stack) ⚠ | agent = model + tools + loop | link only |
| Claude | 📦 [anthropics/courses](https://github.com/anthropics/courses) | 🧭 official notebooks | CC BY-NC 4.0 → link/submodule for personal use, don't copy |
| Claude | 📦 [anthropics/claude-cookbooks](https://github.com/anthropics/claude-cookbooks) | 🛠 recipes (tools, RAG, evals) | MIT |
| LangChain | 📦 [langchain-ai/langchain-academy](https://github.com/langchain-ai/langchain-academy) | 🧭 official course notebooks | MIT |
| NVIDIA | 📦 [lai3d/ncp-aai](https://github.com/lai3d/ncp-aai) | notes, 32 notebooks, labs | MIT |
| Kubernetes / GKE | 📦 [iximiuz/kexp](https://github.com/iximiuz/kexp) | 🧪 see k8s objects as a graph | Apache-2.0 → vendor candidate |
| Kubernetes / GKE | 🧪 [iximiuz Labs playgrounds](https://labs.iximiuz.com/playgrounds/k8s-omni) · 🧪 Killercoda (linked from kubernetes.io) | browser clusters | free tiers |
| GCP | 📦 [priyankavergadia/GCPSketchnote](https://github.com/priyankavergadia/GCPSketchnote) | 🖼 one sketchnote per product | CC BY 4.0 → **embed in ACE/PCSE notes** |
| GCP | 🧭 [Google Cloud free labs / Skills](https://cloud.google.com/training/free-labs/) | hands-on labs | credits-based |
| Terraform | 📦 [im2nguyen/rover](https://github.com/im2nguyen/rover) | 🛠 visualize plan + state | MIT |
| Terraform | 📦 [hieven/terraform-visual](https://github.com/hieven/terraform-visual) | 🛠 interactive plan view | MIT |
| Terraform | 🛠 `terraform graph` + Graphviz | built in | — |
| GitHub Actions | 📦 [nektos/act](https://github.com/nektos/act) | 🛠 run workflows locally | — |
| GitHub Actions | 🧪 Workflow run graph in GitHub UI (built in) | | — |
| Go | ▶ Ivan Daniluk, *Visualizing Concurrency in Go* (talk + WebGL demos) ⚠ | goroutines/channels animated | link only |
| Go | 📦 [divan/gotrace](https://github.com/divan/gotrace) | 🛠 3D trace of your own program | MIT |
| Memory | 🧪 [Aquascope](https://cel.cs.brown.edu/aquascope/) · 📦 [cognitive-engineering-lab/aquascope](https://github.com/cognitive-engineering-lab/aquascope) | Rust ownership visualized | MIT |
| Memory | 📦 [fplab/rustviz](https://github.com/fplab/rustviz) | ownership timelines | — |
| Web / TLS | 🧪 [How HTTPS works (animated)](https://www.kunalganglani.com/demos/how-https-works) ⚠ · 🖼 [DNSimple comics](https://dnsimple.com/comics) ⚠ · 📘 [MDN How the web works](https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/How_the_Web_works) | | link only |
| Auth (OAuth/OIDC/JWT) | 🖼 [Okta illustrated guide](https://developer.okta.com/blog/2019/10/21/illustrated-guide-to-OAuth-and-oidc) · 🧪 identiflows.dev (Auth0) ⚠ · 🧪 [OAuth 2.0 playground](https://www.oauth.com/oauth2-servers/tools-and-libraries/) ⚠ | sequence diagrams, live flows | link only |
| Security | 🧪 [PortSwigger Web Security Academy](https://portswigger.net/web-security) | free hands-on labs (injection, XSS…) | link only |
| Security | 📦 [juice-shop/juice-shop](https://github.com/juice-shop/juice-shop) | 🛠 deliberately vulnerable app | link (large) |
| Observability | 📦 [open-telemetry/opentelemetry-demo](https://github.com/open-telemetry/opentelemetry-demo) | 🛠 full traced microservice demo + Jaeger | Apache-2.0, large → link only |
| Exams | 📦 [sathishvj/awesome-gcp-certifications](https://github.com/sathishvj/awesome-gcp-certifications) | 🎯 curated cert links | — |

### Still to search (round 2)
Raft / consensus visual (e.g. "The Secret Lives of Data"), consistent hashing visual, Python Tutor (memory), explainshell (shell), API design playgrounds, evals visual guides, GKE-specific visuals, Terraform for GCP labs, GH-200 visual material, NVIDIA NIM/NeMo visuals, Claude Code / MCP official visuals.
