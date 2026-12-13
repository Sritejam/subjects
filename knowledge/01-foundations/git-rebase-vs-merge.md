# Rebase vs merge

*Both bring one branch's work into another and end with the same files; rebase gives a straight history by rewriting commits, so it is only safe on commits nobody else has.*

**Before this:** [Branches, merges and conflicts](git-branches-merges.md)

```mermaid
flowchart LR
    subgraph Merge
    A1[C2] --> A3[C3 main]
    A1 --> A4[C4 feature]
    A3 --> M[C5 merge commit]
    A4 --> M
    end
    subgraph Rebase
    B1[C2] --> B3[C3 main] --> B4["C4' feature replayed"]
    end
```

- **Merge ties two histories together.** A three-way merge of the two tips and their common ancestor creates a new snapshot and a merge commit. Both original lines of work stay visible.<sup>1</sup>
- **Rebase replays your commits on a new base.** Git finds the common ancestor, saves the change each of your commits introduced, moves your branch to the new base and re-applies the changes one by one.<sup>1</sup>
- **The end result is the same, the history is not.** The final snapshot is identical either way; rebase makes the log look linear, as if the work happened in series.<sup>1</sup>
- **Rebased commits are new commits.** The old ones are abandoned and similar-but-different ones created, with new hashes.<sup>1</sup>
- **Common use:** rebase your work onto the project's latest branch before submitting it, so the maintainer only has to fast-forward or apply it cleanly.<sup>1</sup>
- **The golden rule:** do not rebase commits that exist outside your repository and that people may have based work on.<sup>1</sup>

**Traps and failure modes**
- **Rewriting published history.** If you rebase pushed commits and force-push, teammates who built on the old ones must re-merge, and pulling can bring the same work back in as duplicate commits with the same author, date and message.<sup>1</sup>
- **Recovering from someone else's force-push.** Git can compare the *change* each commit introduces (its patch-id) and often work out which commits are really yours, so rebasing onto the rewritten branch can be safer than merging.<sup>1</sup>
- **Choosing by habit.** Neither is "right": merge keeps the true record of parallel work, rebase tidies private work before sharing. Agree a team rule and let the AI follow it.

**See it, go deeper**
- 📘 [Pro Git: Rebasing](https://git-scm.com/book/en/v2/Git-Branching-Rebasing) — the replay figures and the "perils" story · free · ~15 min

**Think it through** — a teammate has pushed a branch you both started from, and you pushed two commits on it yesterday. Today they rebase their branch and force-push. What happens to your two commits if you just pull, and what does the rule say they should have done?

**Quiz**

<details><summary>Q1 — Do merge and rebase give different files? Different history?</summary>

Same final snapshot; different history. Merge keeps both lines and adds a merge commit, rebase replays commits to look linear.<sup>1</sup>
</details>

<details><summary>Q2 — State the rule for when not to rebase.</summary>

Do not rebase commits that exist outside your repository and that others may have based work on.<sup>1</sup>
</details>

<details><summary>Q3 — Why does a rebase change commit hashes?</summary>

The commits are replayed as new commits on a new base, so they are different objects.<sup>1</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

Pulling merges the rewritten commits with your old ones, so the same work appears twice and history gets confusing. They should not have rewritten commits that others had already pulled and built on.<sup>1</sup>
</details>

**Sources** · checked 2026-12-13
1. Pro Git — [Rebasing](https://git-scm.com/book/en/v2/Git-Branching-Rebasing) · official

---
← [Branches, merges and conflicts](git-branches-merges.md) · → [Undoing things: reset, stash and the reflog](git-undo.md)
