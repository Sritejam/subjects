# How Git stores history: snapshots, commits, objects

*Git keeps a chain of full-project snapshots in a small key-value store, which is why it is fast, safe to experiment in, and hard to lose work in.*

<details><summary>⊕ Prereq: hash (checksum)</summary>

- A **hash** is a short fingerprint calculated from some content: the same content always gives the same fingerprint, and any change gives a different one.<sup>1</sup>
- Git uses a 40-character hexadecimal hash (SHA-1) of each item's content as that item's name.<sup>1</sup>
</details>

```mermaid
flowchart LR
    C3[Commit 3<br/>author, date, message] --> T3[Tree 3<br/>root folder]
    C3 -->|parent| C2[Commit 2]
    C2 --> T2[Tree 2]
    C2 -->|parent| C1[Commit 1]
    C1 --> T1[Tree 1]
    T3 --> B1[Blob: README v2]
    T3 --> S[Tree: lib folder]
    S --> B2[Blob: app file]
    T2 --> B0[Blob: README v1]
    T2 --> S
```

- **Snapshots, not differences.** Older version-control systems store a list of changes per file. Git instead stores what the whole project looked like at each commit, and for files that did not change it keeps only a link to the identical copy already stored.<sup>1</sup>
- **A commit is a labelled pointer to one snapshot.** It records the top-level folder of the project, the commit before it (its parent, if any), who made it and when, and the message.<sup>2</sup> Following the parent links is what `git log` shows as history.
- **Three object types hold everything.** A **blob** is the contents of one file, a **tree** is a folder (a list of names pointing to blobs or to other trees), and a **commit** points to one tree plus its parents.<sup>2</sup> Git calls itself a content-addressable filesystem: a simple key-value store where the key comes from the content.<sup>2</sup>
- **Names come from content, so tampering is detectable.** Everything is checksummed before it is stored and is referred to by that checksum, so Git notices if a file or folder changes underneath it, and corruption in transit is detected too.<sup>1</sup> A file's name is not part of its blob; the tree holds the name.<sup>2</sup>
- **Most work happens on your own disk.** Because you hold the whole history locally, browsing history, comparing versions and committing need no network. You can work offline and upload later.<sup>1</sup>
- **Git mostly adds data.** Almost every Git action adds to the database, so after you commit a snapshot it is hard to lose, particularly if you also push to another repository. Uncommitted changes are the ones you can lose.<sup>1</sup>
- **Your files live in three states.** *Modified* means changed but not recorded; *staged* means marked to go into the next commit; *committed* means safely in the local database. These match three places: the working tree (the files you edit), the staging area (also called the index), and the Git directory (the database, which is what a clone copies).<sup>1</sup>

**Traps and failure modes**
- **Staging is a step people skip in their head.** `git commit` records what is *staged*, not everything you changed, so a changed file that was never staged is missing from the commit. Check the staged list before committing.<sup>1</sup>
- **"Lost" work is usually still stored.** If a commit seems gone, its snapshot is normally still in the database; the risk is changes that were never committed.<sup>1</sup> The recovery tools are in [Undoing things](git-undo.md).
- **A hash names content, not a place.** Two identical files share one blob, and a changed file gets a new blob, which is why history never silently changes.<sup>2</sup>

<details><summary>⊕ Edge case: how one object is stored on disk</summary>

- Git builds a header (the type, a space, the content size in bytes, and a null byte), joins it to the content, takes the checksum of that, compresses it, and stores it in a file named by the checksum: the first 2 characters become the folder and the remaining 38 the file name.<sup>2</sup>
- Tree and commit objects are stored the same way, with the type `tree` or `commit` in the header.<sup>2</sup>
- Files in a tree carry a mode: normal file, executable file or symbolic link.<sup>2</sup>
</details>

**See it, go deeper**
- 📘 [Pro Git: What is Git?](https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F) — the snapshot diagrams and the three states figure · free · ~10 min
- 📘 [Pro Git: Git objects](https://git-scm.com/book/en/v2/Git-Internals-Git-Objects) — the object graph figures, then skip the commands · free · ~15 min

**Think it through** — you commit a project of 1,000 files, then change one file and commit again. Roughly what does the second commit store, and what does it keep for the other 999 files? Then say what happens to the first snapshot.

**Quiz**

<details><summary>Q1 — Is Git a list of changes per file or a series of snapshots? How does it avoid storing unchanged files again?</summary>

A series of snapshots of the whole project. For an unchanged file it stores only a link to the copy it already has.<sup>1</sup>
</details>

<details><summary>Q2 — Name the three kinds of Git object and what each holds.</summary>

Blob: file contents. Tree: a folder, listing names that point to blobs or trees. Commit: a pointer to one top-level tree, its parent commit(s), author, time and message.<sup>2</sup>
</details>

<details><summary>Q3 — Why can Git tell that a file was corrupted?</summary>

Everything is checksummed when stored and referred to by that checksum, so changed content would no longer match its name.<sup>1</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

The second commit stores one new blob (the changed file), new trees for the folders that contain it, and a new commit; for the other 999 files it just links to the existing blobs. The first snapshot stays intact and still reachable through the parent link.<sup>1,2</sup>
</details>

**Sources** · checked 2026-12-13
1. Pro Git — [What is Git?](https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F) · official
2. Pro Git — [Git objects](https://git-scm.com/book/en/v2/Git-Internals-Git-Objects) · official

---
← [HTTP: requests, responses, versions](http-basics.md) · → [Branches, merges and conflicts](git-branches-merges.md)
