# Sources: How Git stores history

Record for [knowledge/01-foundations/git-storage.md](../../knowledge/01-foundations/git-storage.md). Not printed in the book.

**Read on 2026-12-13**

| # | Source | Tier | Read from | Commit |
|---|---|---|---|---|
| 1 | [Pro Git 1.3 What is Git?](https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F) | official | git-scm.com page, read 2026-12-13 | page, no commit |
| 2 | [Pro Git 10.2 Git Objects](https://git-scm.com/book/en/v2/Git-Internals-Git-Objects) | official | git-scm.com page, read 2026-12-13 | page, no commit |

**Coverage**

- [1] ✔ snapshots vs deltas · ✔ local operations · ✔ integrity and hashes · ✔ mostly adds data · ✔ three states and three areas · ✗ the version-control history (not needed to plan)
- [2] ✔ content-addressable store, blob/tree/commit, commit fields · ⊕ header, compression, storage path, modes · ✗ the plumbing commands (hash-object, update-index, write-tree, commit-tree): command practice, not architecture · ✗ shell quoting notes

**Still needed**
- The book text describes SHA-1 names. ⚠ Whether current Git can use a longer hash was not checked; the note says only what the book page says. Check the Git hash-function documentation (`gitformat-hash-function-transition`) before stating it.
- The recovery commands are covered by the undoing note (not written yet).
