# Style guide

Fixed **before** migration so every note looks and reads the same. If something isn't covered here, add the rule here first, then write the note.

## 1. Principles

1. **See it before you read it.** Every concept note opens with a visual: an embedded image, a Mermaid diagram, or a link to an interactive tool. Text explains the visual, not the other way round.
2. **One concept, one home.** Content is written once in `knowledge/`. Everywhere else links to it. Never copy a paragraph between files.
3. **Short and skimmable.** Title + italic line + diagram fit on one screen; every bullet starts with a bold phrase you can skim. Depth goes behind links.
4. **Curated, not complete.** Each note gets the best 1–3 resources, not every resource. The full list lives in `resources/catalog.md`.
5. **Honest sources.** Every external fact or outline says where it came from and whether it was checked.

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

<one Mermaid diagram (or credited image) — the visual you should remember>

- **Bold lead-in that states the fact.** Then 1–3 sentences of detail: numbers, decision rules, when to choose what.
- … 4–8 bullets total, in learning order. Each bullet stands alone when skimmed.

**Traps and failure modes**
- **Name:** what goes wrong, how you'd notice, the fix. Include abuse/security and exam traps here.

**See it, go deeper**
- 🧪 [Tool](url) — what to do there · free · ~10 min   (max 3 lines, visual/interactive first)

**Try it** — optional: one "predict, then run" exercise (code or lab). Answer goes in the quiz.

**Quiz**
<details><summary>Q1 — question?</summary>

Answer in 1–3 lines.
</details>

---
← [prereq](../x.md) · → [next](../y.md) · ↔ [compare](../z.md)
```

Rules:
- Bold labels (`**Traps and failure modes**`), not `##` headings, below the title, so the note reads as one block like the companion, not a form.
- Course references go in the italic line when known: `*… (Udemy Terraform §4–5)*`.
- No "My notes" section: handwritten notes live in Goodnotes; typed misses live in the tracker.
- Empty parts are left out, not marked TODO; the tracker shows what's missing.

## 4b. Print / iPad (Goodnotes): one book, in editions

All notes are built into **one book PDF** (`tools/pdf/build.mjs`) for reading and annotating on iPad. Sample: [_samples/book/subjects-test-edition.pdf](_samples/book/subjects-test-edition.pdf).

Order of the book:
1. **Cover**, with the edition (e.g. `2027-01`).
2. **What changed**: new and changed notes in this edition, with page numbers, so you only re-read those.
3. **Contents**, with page numbers. The PDF also has bookmarks (the Goodnotes outline).
4. **Part 1 · Knowledge**: one chapter per domain. A chapter opens with a mind map, a visual tour, and its list of notes. Notes follow the order in the chapter README.
5. **Part 2 · Maps**: certs, courses and paths. Each line points to the page of the note, so the book follows any course.
6. **Answer key**: quiz answers grouped by note.

Rules:
- Lato font, ▸ bullets, A4, **wide right margin (~6 cm) for Apple Pencil notes**.
- **Every note starts on a new page**, so pages of unchanged notes stay stable between editions.
- Footer: `Chapter · Note` on the left, `p. N` on the right.
- Links between notes become tappable cross-references with page numbers (`Caching p.11`); web links stay tappable; links to files outside the book become plain text.
- Quiz questions stay in place with writing space; answers move to the answer key.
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
