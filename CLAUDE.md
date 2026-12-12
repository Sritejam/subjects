# Rules for Claude sessions in this repo

Read these before doing anything: **[PLAN.md](PLAN.md)** (what to do next, workflows, environment facts) and **[STYLE.md](STYLE.md)** (how notes look, how they are sourced).

## The owner
- Learns through full Udemy courses; uses this repo to revise, fill gaps and track. Reads the book PDF on iPad in Goodnotes.
- Preferences ([meta/preferences.md](meta/preferences.md), currently `_about/preferences.md`): check online, not from memory; complete lists with all links; don't assume background; visual, interactive, free tools first; concepts before syntax.

## Hard rules
1. **Never write a fact from memory.** Read the official source first (STYLE.md §12), record it in `sources/`, cite it with `<sup>n</sup>`. If you can't source it, mark it `⚠ … not yet sourced` and list it under "Still needed".
2. **One concept, one home.** Before creating a note, search `knowledge/` for an existing one; extend it instead of duplicating.
3. **Follow STYLE.md exactly** (companion layout, ⊕ expandables, icons, plain English, own words). No front matter in notes; tracking only in `tracker/`.
4. **Run what you write**: every "Try it" snippet, every quiz answer that depends on it.
5. **Pick up where the plan is.** Find the first unticked item in PLAN.md §6, do it, tick it in the same commit.
6. **Small commits, pushed to `main`**, one note or one task each. Message says what and why.
7. **Every user-visible change gets a CHANGES.md line**; editions are released only when asked or when a chapter is done (PLAN.md 4c).
8. Ask the owner before: adding network hosts, vendoring code, changing STYLE.md or the book layout, deleting content that isn't covered by the plan.

## Handy commands
```bash
cd tools/pdf && npm ci
node build.mjs --root ../.. --out ../../packs/subjects-$(date +%F).pdf --title "Subjects" --edition $(date +%F)
pdftotext -layout ../../packs/subjects-*.pdf - | grep -E "p\. [0-9]+$"   # footer check
```
(Until Phase 1 is done, the sample book is built with `--root ../../_samples/book`.)
