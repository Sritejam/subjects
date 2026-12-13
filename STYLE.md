# Style guide

Fixed **before** migration so every note looks and reads the same. If something isn't covered here, add the rule here first, then write the note.

## 1. Principles

0. **Knowledge to architect, not code to type.** The owner's reason for this repo: *We are in the AI development era. AI helps us write and debug code. But we should have all the technical knowledge to draft the plan, connect the dots and architect efficiently. These topics were chosen to cover all the key topics for that.* So every note answers "what do I need to know to plan, decide and connect this to the rest of the system?": behaviour, trade-offs, limits, numbers, failure modes, decision rules. **No code blocks in notes.** Name an API parameter, config key or command inline only when the concept or the exam is about it (e.g. `cache_control`, `max_tokens`), never as a program to read.
1. **See it before you read it.** Every concept note opens with a visual: an embedded image, a Mermaid diagram, or a link to an interactive tool. Text explains the visual, not the other way round.
2. **One concept, one home.** Content is written once in `knowledge/`. Everywhere else links to it. Never copy a paragraph between files.
3. **Short and skimmable.** Title + italic line + diagram fit on one screen; every bullet starts with a bold phrase you can skim. Depth goes behind links.
4. **Curated, not complete.** Each note gets the best 1–3 resources, not every resource. The full list lives in `resources/catalog.md`.
5. **Grounded in official sources.** Notes are written from official docs and specs that were actually read, not from AI memory. Every fact carries a source number; unsourced points are marked ⚠ (§12).

## 2. Files and names

| Thing | Rule | Example |
|---|---|---|
| Folders | `NN-kebab-case/` (number = suggested reading order) | `knowledge/03-data/` |
| Concept notes | `kebab-case.md`, no number (order lives in paths) | `caching.md` |
| Images | `assets/<domain>/<note-id>-<what>.<png\|svg>` | `assets/data/caching-aside-flow.png` |
| Vendored repos | `vendor/<owner>-<repo>/` (git submodule) | `vendor/bbycroft-llm-viz/` |
| IDs | file name without `.md`, unique repo-wide | `caching` |

Max size: ~2 printed pages per concept note. Bigger → split into sub-notes in a folder with a `README.md` hub.

## 3. No front matter in notes: tracking lives in `tracker/`

Notes are **reading material only**. GitHub shows YAML front matter as a table at the top, which pulls attention, and it means nothing on paper. So:
- A note has no front matter. Its id is its file name (`caching.md` → `caching`).
- Status, confidence, review dates, `covered_by`, depth, misses and tickable key points live in `tracker/` (one file per domain), updated by the AI skills.
- Prerequisites and certs are linked inside the note's text and in the tracker, not in metadata.

Status rules: `learning` = started; `review` = passed the quiz once; `mastered` = passed it on 3 spaced reviews in a row.

## 4. Concept note layout (companion style)

Modelled on the course companion PDFs: a heading, one italic line saying what it's about, then dense fact bullets. Sections in this order:

```markdown
# <Title>

*One italic sentence: what this is and the single trade-off that matters.*

**Before this:** [Prereq note](../x.md) · [Another](../y.md)

<details><summary>⊕ Prereq: short refresher for a prereq that has no note</summary>

- 2–4 sourced bullets.<sup>1</sup>
</details>

<one Mermaid diagram (or credited image) — the visual you should remember>

- **Bold lead-in that states the fact.** Then 1–3 sentences of detail: numbers, decision rules, when to choose what.<sup>1</sup>
- … 4–8 bullets total, in learning order. Each bullet stands alone when skimmed.

**Traps and failure modes**
- **Name:** what goes wrong, how you'd notice, the fix. Include abuse/security and exam traps here.

<details><summary>⊕ Edge case: name</summary>

- Sourced bullets.<sup>2</sup>
</details>

<details><summary>⊕ Optimisation: name</summary>

- Sourced bullets.<sup>2</sup>
</details>

**See it, go deeper**
- 🧪 [Tool](url) — what to do there · free · ~10 min   (max 3 lines, visual/interactive first)

**Think it through** — optional: one short scenario in plain words (a design or ops situation: predict what happens, or make the call). No code. Its answer goes in the quiz.

**Quiz**
<details><summary>Q1 — question?</summary>

Answer in 1–3 lines.
</details>

**Sources** · checked YYYY-MM-DD
1. Publisher — [Page title](url) · official
2. Publisher — [Page title](url) · vendor

---
← [prereq](../x.md) · → [next](../y.md) · ↔ [compare](../z.md)
```

Rules:
- Bold labels (`**Traps and failure modes**`), not `##` headings, below the title, so the note reads as one block like the companion, not a form.
- **Links go to the exact page, never a home page** (owner, 2026-12-12): the tool page, guide or doc section for that topic (`visualgo.net/en/sorting`, not `visualgo.net`). A link to a section of another note uses `note.md#heading`; the PDF jumps to that heading.
- **Chapter README "Visual tour"**: each line names the tool and what to do, then `→ [Note](note.md)`; no URL in the README. The full link lives in that note's **See it** box, and the PDF line jumps straight to that box. Tools whose note doesn't exist yet go in one *Coming with future notes:* line.
- Course references go in the italic line when known: `*… (Udemy Terraform §4–5)*`.
- No "My notes" section: handwritten notes live in Goodnotes; typed misses live in the tracker.
- Empty parts are left out, not marked TODO; the tracker shows what's missing.
- **Expandables (⊕):** `<details>` whose summary starts with `⊕ Prereq:`, `⊕ Edge case:` or `⊕ Optimisation:`. Keep the main bullets to what you must know; put the rest here. On GitHub and Obsidian they expand in place. In the PDF each becomes a tappable line with a page number, and its content moves to a **Deeper** panel at the end of the note with a "↩ back" link. Quiz `<details>` have no ⊕.
- **Before this:** prereq notes as links (the PDF shows their page numbers). A prereq with no note of its own gets a `⊕ Prereq:` refresher instead.
- **Source numbers:** every fact ends with `<sup>n</sup>` pointing into **Sources**. See §12.

## 4b. Print / iPad (Goodnotes): one book, in editions

Notes are built into **one PDF per subject (a volume)** by `tools/pdf/build.mjs --volume NN-name`; `release.mjs` builds only the volumes that changed. The whole repo can still be built as one book (CI does this as a check).

Order of the book:
1. **Cover**, with the edition (e.g. `2027-01`).
2. **What changed**: new and changed notes in this edition, with page numbers, so you only re-read those.
3. **Contents**, with page numbers. The PDF also has bookmarks (the Goodnotes outline).
4. **The chapter**: its domain. A chapter opens with a mind map, a visual tour, and its list of notes. Notes follow the order in the chapter README. Each note is followed by its **back page**: Answers, Deeper (⊕ content), Sources, then the ←/→ links.

**Maps are not printed** (owner, 2026-12-12). Certs, courses and paths stay in `maps/` on GitHub for sessions to read; the PDF holds only knowledge. A link from a note to a map prints as plain text.

Rules:
- Lato 11 pt, ▸ bullets, A4. The text column is ~150 mm wide; a **~31 mm side column** on the right holds "Before this" and the ⊕ links. Diagrams, code and Deeper panels use the full width. Space next to the side notes is left free for pencil notes.
- **Colour:** each chapter has an accent colour (titles, bullets, links, diagram fills). Fixed colours for blocks: **Traps** red, **See it** blue, **Think it through** green, **Quiz** purple; ⊕ panels grey (prereq), amber (edge case), green (optimisation). Backgrounds are pale so pencil ink stays readable.
- The **back page** starts on a new page after the note. Each quiz question has an "Answer p.N" link; each answer and ⊕ box has "↩ back p.N".
- **Every note starts on a new page**, so pages of unchanged notes stay stable between editions.
- Footer: `Chapter · Note` on the left, `p. N` on the right.
- Links between notes become tappable cross-references with page numbers (`Caching p.11`); web links stay tappable; links to files outside the book become plain text.
- Quiz questions stay in place with writing space; answers are on the note's back page (on GitHub they expand under the question).
- Diagrams are rendered from Mermaid.
- CI builds editions into `packs/`. Import a new edition into Goodnotes as a **new document**, so the handwriting on the old one is kept; "What changed" shows what to copy over.
- A separate per-course companion PDF is built only when asked for.

## 5. Resource icons (use exactly these)

| Icon | Means |
|---|---|
| 🧪 | Interactive: you change inputs and watch it react (simulator, playground, visualizer) |
| 🖼 | Static visual: diagram, sketchnote, comic, infographic |
| ▶ | Video or animation |
| 📘 | Reading: article, doc page, book chapter |
| 🧭 | Course or structured path |
| 🛠 | Tool you install or run |
| 📦 | GitHub repo (also vendored if marked `vendor/…`) |
| 🎯 | Exam guide, practice test |

Resource line format: `- <icon> [Name](url) — <what to do / why> · <free|paid|freemium> · <~time>`. Add `⚠ unverified` if the link wasn't opened, only seen in search.

## 6. Visuals

- **Own diagrams:** Mermaid only (renders on GitHub and Obsidian, diffable). Use `flowchart LR` for flows, `sequenceDiagram` for request/response, `stateDiagram-v2` for lifecycles, `mindmap` for domain overviews. Max ~12 nodes; split if bigger.
- **Borrowed images:** only from sources whose licence allows it (MIT, Apache-2.0, CC BY). Save under `assets/`, and put a credit line right under the image: `_Source: [name](url), CC BY 4.0_`.
- **No licence or non-commercial:** link only, never copy into the repo.
- **Interactive tools** can't be embedded in GitHub Markdown or PDF: link them in **See it, go deeper**, and say what to do there.

## 7. Vendoring (bringing a repo's code in)

Use a git submodule under `vendor/` only when **all** are true:
1. Licence is MIT, Apache-2.0, BSD or CC BY (record it in `resources/catalog.md`).
2. You'd run it locally or read its source (e.g., an offline visualizer), not just read its README.
3. It's reasonably sized (no huge demo stacks; link those instead).

Each vendored repo gets a row in `vendor/README.md`: name, licence, pinned commit, how to run, which notes use it. Notes link to the vendored path **and** the upstream URL.

## 8. Checkboxes

- Concept notes: none (they're for reading and printing).
- Tracker files: one box per key point, mirroring the note's bold lead-ins.
- Cert files: no checkboxes; their progress is computed from linked notes.
- Path files: one box per milestone/output (e.g., "Repo with PR + CI + semver release").

## 9. Cert files (`certs/<id>.md`)

1. Header table: exam, version, questions, time, price, validity, **verified against official: ✅ date / ⚠ no**, sources.
2. Blueprint: official section names and weights, verbatim; under each objective, links to concept notes (`→ [note](…)`). Objectives with no note yet: `→ _no note yet_`.
3. Exam log: target date, practice scores (date, %, weak areas), booked, result.

## 9b. Course files (`courses/<id>.md`)

1. Header: course name, instructor, link, platform, started/finished dates, % done, linked certs.
2. Section table: `§ | Section | Notes | Done | Depth` (Depth: deep / ok / light / skipped).
3. Gaps: list of notes the course skipped or covered lightly, each with its shortest visual fix.
4. Course text is never copied; section titles only.

## 10. Writing

- Plain English, short sentences (aim < 20 words), active voice.
- Explain like to a smart beginner; define a term the first time it appears in a note.
- Concrete numbers and examples over adjectives.
- Dates as `YYYY-MM-DD`.
- No copied text from courses or books; summarize in your own words and link.

## 11. Adding a new resource

1. Check it against the rubric: visual/interactive? free? short? maintained (last update)? reputable or official? licence?
2. Add one row to `resources/catalog.md`.
3. Add it to at most the 1–2 notes it fits best (See it / Learn it), replacing a weaker one if the list is full.

## 12. Grounding: every fact has a source

Notes are written from sources that were actually read, not from an AI model's memory.

**Source tiers** (use the highest tier that covers the point):
1. **Official**: the spec or standard (RFC, language spec), the vendor's own docs for its product, the official exam guide.
2. **Vendor docs for a general concept**: e.g. Redis docs for caching patterns. Say which product they describe.
3. **Reference**: MDN, well-known textbooks, the original paper. Fine for concepts, never for exam facts.
4. **Secondary** (blogs, courses, videos): may go in **See it, go deeper**, but cannot be the only source of a fact.

**How a note is written**
1. **Find the official pages** for the topic: the exam guide objectives (for cert notes), the product docs, the spec. Many docs are published as source on GitHub (github/docs, kubernetes/website, golang/website, hashicorp/web-unified-docs, mdn/content, redis/docs, python/cpython `Doc/`); read those when the website is blocked.
2. **Read them and list their main points** in a source record, `sources/<domain>/<note>.md`: one row per source (link, tier, repo path, commit or date read), then the coverage list.
3. **Write the note from that list**: main bullets for what you must know, ⊕ for prereqs, edge cases and optimisations. Every fact gets `<sup>n</sup>`.
4. **Coverage check:** each main point of each source is marked ✔ main text, ⊕ expandable, or ✗ left out *with a reason* (e.g. "belongs in the CDN note"). For cert notes, every exam objective must map to a note or be listed as a gap.
5. **Anything not sourced** is marked `⚠ … not yet sourced` in the note and listed under **Still needed** in the source record. It is never stated as fact without the ⚠.
6. **Re-check:** the source record keeps the date read; notes older than ~12 months, or whose product had a major release, are re-checked (the tracker flags them).

Text is written in our own words. Short code, command names and config keys may be quoted exactly.

