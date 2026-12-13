# Rules for Claude sessions in this repo

Read these before doing anything: **[TODO.md](TODO.md)** (everything still open), **[PLAN.md](PLAN.md)** (what to do next, workflows, environment facts) and **[STYLE.md](STYLE.md)** (how notes look, how they are sourced).

## Who this is for
- **A public revision site** ([sritejam.github.io/subjects](https://sritejam.github.io/subjects/)) for developers and learners who already met a topic and want to **revise** it, fill gaps or check coverage. It is **key points, not a course**: never try to teach a whole subject in a note; keep what to remember, put depth in a ⊕ expandable or a link to the best official page.
- **Why it exists:** "We are in the AI development era. AI helps us write and debug code. But we should have all the technical knowledge to draft the plan, connect the dots and architect efficiently." So: knowledge, trade-offs and decisions; no code.
- **Readers see the website first**, PDFs second (annotating on a tablet). Write so a stranger can skim a note in five minutes and test themselves; don't assume background, and don't write "I/my" notes.
- **The owner** (repo maintainer) is not asked for depth ratings or past courses; note those only if volunteered. Working preferences: [meta/preferences.md](meta/preferences.md) (check online, not from memory; complete lists with all links; visual, interactive, free tools first; concepts before syntax).
- **The repo is public:** never commit secrets, personal data or private course material. Keep personal details out of notes, TODO.md and commit messages.

## Hard rules
0. **TODO.md is the one to-do list.** At the start of a session (and whenever the owner says "continue"), read it and tell the owner the open **For you** items in a few short lines, then work through **For the next session**. Whenever you ask the owner to do something, leave work unfinished, or spot a problem you don't fix, add a dated line to TODO.md in the same commit. Tick lines when done. Never leave a to-do only in the chat.
1. **Never write a fact from memory.** Read the official source first (STYLE.md §12), record it in `sources/`, cite it with `<sup>n</sup>`. If you can't source it, mark it `⚠ … not yet sourced` and list it under "Still needed".
2. **One concept, one home.** Before creating a note, search `knowledge/` for an existing one; extend it instead of duplicating.
3. **Follow STYLE.md exactly** (companion layout, ⊕ expandables, icons, plain English, own words). No front matter in notes; tracking only in `tracker/`.
4. **No code in notes.** The owner learns to plan and architect; AI writes the code (STYLE.md §1 principle 0, [meta/preferences.md](meta/preferences.md)). Scenarios are in plain words. If you check a claim by running something, do it in your scratch space, not in the note.
5. **Pick up where the plan is.** Find the first unticked item in PLAN.md §6, do it, tick it in the same commit.
6. **Never push to `main`** (owner, 2026-12-13, for audit). Work on the session branch, small commits (one note or task each; message says what and why), then open a PR and **merge it yourself** with `gh api -X PUT repos/Sritejam/subjects/pulls/<n>/merge -f merge_method=squash`. Restart the branch from `main` after each merge.
7. **Every user-visible change gets a CHANGES.md line** (the website redeploys on every merge to `main`, so a merged note is live within minutes); editions are released only when asked or when a chapter is done (PLAN.md 4c).
8. Ask the owner before: vendoring code, changing STYLE.md or the book layout, deleting content that isn't covered by the plan.

## Handy commands
```bash
pip install mkdocs-material && python3 tools/site/build.py --out /tmp/site   # the website (all subjects; name subjects to build some)
cd tools/pdf && npm ci
node release.mjs --dry                                   # which volumes changed since their last edition
node build.mjs --root ../.. --volume 12-ai --out /tmp/ai.pdf --edition test   # one volume, to check by eye
node release.mjs                                         # release: builds changed volumes, manifest, changelog (PLAN 4c)
pdftotext -layout /tmp/ai.pdf - | grep -E "p\. [0-9]+$"  # footer check
```
