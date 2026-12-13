# Branches, merges and conflicts

*A branch is just a movable label on a commit, so branching is nearly free; the real decision is how you bring branches back together.*

**Before this:** [How Git stores history](git-storage.md)

```mermaid
gitGraph
    commit id: "C1"
    commit id: "C2"
    branch hotfix
    commit id: "C4 fix"
    checkout main
    branch iss53
    commit id: "C3 footer"
    checkout main
    merge hotfix
    merge iss53
```

- **A branch is a pointer, not a copy.** It is a small file holding the hash of one commit (41 bytes). Creating one is instant, which is why Git encourages branching and merging several times a day.<sup>1</sup>
- **`HEAD` says which branch you are on.** A commit moves the branch that `HEAD` points to forward; other branches stay where they were, so histories can diverge.<sup>1</sup>
- **Switching branches rewrites your files.** Your working directory is reset to the last commit of the branch you switch to. If uncommitted changes would be lost or conflict, Git refuses to switch.<sup>1,2</sup>
- **`master` is not special.** It is only the default name that `git init` creates; any branch name works the same.<sup>1</sup>
- **Fast-forward merge.** If the branch you merge is directly ahead of yours, Git just moves your pointer forward. No new commit, because there is no divergent work.<sup>2</sup>
- **Three-way merge.** If both sides have moved on, Git compares the two branch tips with their common ancestor and records the result as a **merge commit**, which has two parents.<sup>2</sup>
- **A conflict is two edits to the same spot.** Git pauses, lists the files as unmerged, and marks both versions in the file. You pick one side or combine them, remove the marker lines, stage the file to mark it resolved, then commit.<sup>2</sup>

**Traps and failure modes**
- **Merging from the wrong side.** You merge *into* the branch you have checked out. Check out the receiving branch first (usually the main one).<sup>2</sup>
- **Leaving markers in a file.** Unresolved marker lines get committed if you stage the file without editing it. Search the file for them before staging.<sup>2</sup>
- **Dirty working directory blocks a switch.** Commit, or park the work with stash (see [Undoing things](git-undo.md)).<sup>2</sup>
- **A finished branch is not cleaned up.** After merging, delete it; the work is safe in the history because the main branch now points past it.<sup>2</sup>

**See it, go deeper**
- 📘 [Pro Git: Branches in a nutshell](https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell) — the figures of pointers moving · free · ~10 min
- 📘 [Pro Git: Basic branching and merging](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging) — the hotfix story, fast-forward vs merge commit · free · ~15 min

**Think it through** — you are halfway through a new feature on its own branch when production breaks. Describe, in plain words, how you fix production without shipping the half-done feature, and what kind of merge the fix needs when you bring it into the main branch. Then say what happens when the feature branch later changes the same line the fix changed.

**Quiz**

<details><summary>Q1 — What is a branch, physically, and why is creating one fast?</summary>

A tiny file holding the hash of one commit. Nothing is copied, so creation is instant.<sup>1</sup>
</details>

<details><summary>Q2 — When does a merge produce no new commit?</summary>

When the branch being merged is directly ahead of yours: a fast-forward just moves the pointer.<sup>2</sup>
</details>

<details><summary>Q3 — What three snapshots does a three-way merge use?</summary>

The two branch tips and their most recent common ancestor.<sup>2</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

Switch to the main branch, create a hotfix branch, fix and test it, and merge it into main. Main has not moved, so this is a fast-forward. Later, merging the feature gives a three-way merge, and if both changed the same line it stops with a conflict you resolve by hand.<sup>2</sup>
</details>

**Sources** · checked 2026-12-13
1. Pro Git — [Branches in a nutshell](https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell) · official
2. Pro Git — [Basic branching and merging](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging) · official

---
← [How Git stores history: snapshots, commits, objects](git-storage.md) · → [Rebase vs merge](git-rebase-vs-merge.md)
