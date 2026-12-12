# Style guide

Fixed **before** migration so every note looks and reads the same. If something isn't covered here, add the rule here first, then write the note.

## 1. Principles

1. **See it before you read it.** Every concept note opens with a visual: an embedded image, a Mermaid diagram, or a link to an interactive tool. Text explains the visual, not the other way round.
2. **One concept, one home.** Content is written once in `knowledge/`. Everywhere else links to it. Never copy a paragraph between files.
3. **Short.** A note's top part (TL;DR + visual) fits on one phone screen. Depth goes behind links or `<details>`.
4. **Curated, not complete.** Each note gets the best 1–3 resources, not every resource. The full list lives in `resources/catalog.md`.
5. **Honest sources.** Every external fact or outline says where it came from and whether it was checked.

## 2. Files and names

| Thing | Rule | Example |
|---|---|---|
| Folders | `NN-kebab-case/` (number = suggested reading order) | `knowledge/03-data/` |
| Concept notes | `kebab-case.md`, no number (order lives in paths) | `caching.md` |
| Images | `assets/<domain>/<note-id>-<what>.<png\|svg>` | `assets/data/caching-aside-flow.png` |
| Vendored repos | `vendor/<owner>-<repo>/` (git submodule) | `vendor/bbycroft-llm-viz/` |
| IDs | `id` in front matter = file name without `.md`, unique repo-wide | `id: caching` |

Max size: ~150 lines per concept note. Bigger → split into sub-notes in a folder with a `README.md` hub.

## 3. Front matter (every concept note)

```yaml
---
id: caching
title: Caching
domain: data                 # one of the knowledge/ folders, without number
status: not-started          # not-started | learning | review | mastered
confidence: 0                # 0 = never quizzed, 1–5 after a quiz
last_reviewed:               # YYYY-MM-DD
next_review:                 # YYYY-MM-DD, set by scripts/build.py
certs: [ace]                 # cert ids that link here
covered_by: []               # e.g. [udemy-terraform-zeal §4] — set by course-progress
depth: unknown               # deep | ok | light | skipped — how well your course covered it
prereqs: [indexes-btrees]    # ids
tags: [performance]
---
```

Status rules: `learning` = started; `review` = passed the self-quiz once; `mastered` = passed it on 3 spaced reviews in a row.

## 4. Concept note layout (sections in this order, headings exactly as written)

```markdown
# <Title>

> **TL;DR** — 2–5 short lines. What it is, why it matters, one trade-off.

<visual: embedded image, Mermaid diagram, or the single best interactive link in bold>

## Key points
- [ ] Atomic, checkable items (one idea each, max ~8, nest max 2 levels)

## See it
- 🧪 [Tool](url) — what to do there (e.g. "add 3 nodes, then kill one") · free · ~10 min

## Learn it
- ▶ / 📘 / 🧭 [Resource](url) — why this one · cost · length

## Try it
One "predict, then run" exercise or a tiny lab. State the expected result.

## Fails · observe · abuse
- **Fails when:** …
- **You'd notice by:** …
- **Abused by:** …

## Exam angle
Which cert objective tests it and the common traps; if none, say so and give the interview angle instead.

## Self-quiz
<details><summary>Q1 — question?</summary>

Answer in 1–3 lines.
</details>

## My notes
Your own words. Misses from `practice/misses.md` get copied here as `- YYYY-MM-DD: missed …`.

## Related
← [prereq](../path.md) · → [next](../path.md) · ↔ [compare with](../path.md)
```

Sections with nothing yet keep the heading plus `_TODO_` so gaps are visible and searchable.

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
- **Interactive tools** can't be embedded in GitHub Markdown: link them in **See it**, and say what to do there.

## 7. Vendoring (bringing a repo's code in)

Use a git submodule under `vendor/` only when **all** are true:
1. Licence is MIT, Apache-2.0, BSD or CC BY (record it in `resources/catalog.md`).
2. You'd run it locally or read its source (e.g., an offline visualizer), not just read its README.
3. It's reasonably sized (no huge demo stacks; link those instead).

Each vendored repo gets a row in `vendor/README.md`: name, licence, pinned commit, how to run, which notes use it. Notes link to the vendored path **and** the upstream URL.

## 8. Checkboxes

- Concept notes: **Key points** only. One idea per box, written as a noun phrase ("Cache-aside vs write-through").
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
