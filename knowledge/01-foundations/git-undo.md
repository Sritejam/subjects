# Undoing things: reset, stash and the reflog

*Most Git mistakes are recoverable because Git keeps history; the one command that truly destroys uncommitted work is a hard reset.*

**Before this:** [How Git stores history](git-storage.md)

```mermaid
flowchart LR
    H[HEAD<br/>last commit] -->|git add| I[Index<br/>next commit]
    I -->|git commit| H
    W[Working directory<br/>your edits] -->|git add| I
    R1[reset --soft<br/>moves branch only] -.-> H
    R2[reset --mixed<br/>also resets index] -.-> I
    R3[reset --hard<br/>also overwrites files] -.-> W
```

- **Git manages three "trees".** `HEAD` is the last commit (and the parent of the next one), the *index* is the proposed next commit, and the *working directory* is your sandbox of real files.<sup>1</sup>
- **Reset works in up to three steps.** It moves the branch that `HEAD` points to; then makes the index match; then makes the working directory match. You choose where it stops.<sup>1</sup>
- **Soft stops after step 1.** It undoes the commit but keeps your changes staged. **Mixed** (the default) stops after step 2: it also unstages, keeping the files as edited. **Hard** goes all the way and overwrites your files.<sup>1</sup>
- **Hard reset is the dangerous one.** It is the only form of reset that destroys data: files that were never committed cannot be recovered. A committed state can still be found in the reflog.<sup>1</sup>
- **Reset with a file path only touches the index and files.** `git reset file` just unstages that file, the opposite of `git add`.<sup>1</sup>
- **Stash parks unfinished work.** It saves modified tracked files and staged changes on a stack and gives you a clean directory, so you can switch branches without committing half-done work. You can re-apply it later, even on another branch.<sup>2</sup>
- **Stash defaults are narrow.** Untracked files are skipped unless you include them, and ignored files need a further option. Applying does not restage by default, and `apply` keeps the stash while `pop` applies and drops it.<sup>2</sup>
- **The reflog is your local safety net.** Git logs where `HEAD` and branches have been for the last few months, so a commit that seems lost after a reset can often be found and restored from it. It is local only: others do not have it, and a fresh clone starts empty.<sup>3</sup>

**Traps and failure modes**
- **`reset --hard` on uncommitted work.** Unrecoverable. If unsure, stash first.<sup>1,2</sup>
- **`git clean` deletes untracked files for good.** A safer option is to stash everything including untracked and ignored files.<sup>2</sup>
- **Expecting the reflog to last forever.** It only covers a limited period and only your own repository.<sup>3</sup>
- ⚠ **Cherry-pick** (copying one commit onto another branch) is in the plan for this note but its Pro Git page has not been read yet; it is not covered here.

**See it, go deeper**
- 📘 [Pro Git: Reset demystified](https://git-scm.com/book/en/v2/Git-Tools-Reset-Demystified) — the three-trees figures for each reset mode · free · ~20 min
- 📘 [Pro Git: Stashing and cleaning](https://git-scm.com/book/en/v2/Git-Tools-Stashing-and-Cleaning) · free · ~10 min

**Think it through** — you made a commit by mistake, and you also have a half-edited file you have not staged. Which kind of reset would you use to undo the commit while keeping all your edits, and which one would wipe the half-edited file? Then: you ran the wrong one and lost a *committed* change. Where do you look?

**Quiz**

<details><summary>Q1 — What are the three steps of reset, and which flag stops where?</summary>

Move the branch (stop with soft); make the index match (stop with mixed, the default); make the working directory match (hard).<sup>1</sup>
</details>

<details><summary>Q2 — Which reset cannot be undone, and why?</summary>

Hard, because it overwrites files in the working directory, and uncommitted content is not stored anywhere.<sup>1</sup>
</details>

<details><summary>Q3 — Does stash save untracked files by default?</summary>

No, only modified tracked files and staged changes; you opt in to untracked or ignored files.<sup>2</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

Soft (or mixed) reset undoes the commit and keeps edits; hard would wipe the half-edited file. For a lost committed change, look in the reflog.<sup>1,3</sup>
</details>

**Sources** · checked 2026-12-13
1. Pro Git — [Reset demystified](https://git-scm.com/book/en/v2/Git-Tools-Reset-Demystified) · official
2. Pro Git — [Stashing and cleaning](https://git-scm.com/book/en/v2/Git-Tools-Stashing-and-Cleaning) · official
3. Pro Git — [Revision selection (reflog)](https://git-scm.com/book/en/v2/Git-Tools-Revision-Selection) · official

---
→ [Rebase vs merge](git-rebase-vs-merge.md) · → [Pull requests and code review](github-pull-requests.md)
