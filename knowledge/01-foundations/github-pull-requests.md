# Pull requests and code review

*A pull request is a proposal to merge a branch, with a place to discuss, test and approve it first; the model you pick (fork or shared) depends on who may push.*

**Before this:** [Branches, merges and conflicts](git-branches-merges.md)

```mermaid
flowchart LR
    B[Topic branch] --> PR[Pull request]
    PR --> C[Conversation<br/>comments, reviews]
    PR --> F[Files changed<br/>the diff]
    PR --> K[Checks<br/>tests, builds]
    C --> M{Ready and<br/>approved?}
    F --> M
    K --> M
    M -->|yes| Merge[Merge into base]
```

- **A pull request is a proposal to merge code changes.** It is GitHub's main collaboration feature: you discuss and review changes before they land, which catches issues early.<sup>1</sup>
- **It collects the context reviewers need in tabs.** Conversation (description, comments, reviews), Commits, Checks (automated tests and builds), Files changed (the diff) and Findings (automated review results such as code scanning).<sup>1</sup>
- **A merge status shows blockers.** The pull request header and merge box show missing approvals and other requirements before merging.<sup>1</sup>
- **Drafts are work in progress.** A draft cannot be merged and does not automatically request code owners. Mark it ready for review when you want feedback, and you can convert back to a draft at any time.<sup>1</sup>
- **Fork and pull model.** Anyone with read access forks the project, pushes to their own fork and proposes changes back. Good for open source, because contributors need no permission upfront. A fork shares the same Git data as its upstream, so what you upload to a fork is visible from upstream.<sup>1</sup>
- **Shared repository model.** Collaborators with push access create topic branches in one repository. Common for small teams and private projects; the pull request is where review happens.<sup>1</sup>

**Traps and failure modes**
- **Different diffs in different places.** The compare page and the pull request page can show different changed files when the base branch has moved on since the pull request was opened.<sup>1</sup>
- **Forking publishes your uploads to the upstream's network.** Do not push secrets to a fork.<sup>1</sup>
- ⚠ Branch protection, required reviews and merge options (merge commit, squash, rebase) are not covered: those GitHub pages have not been read yet.

**See it, go deeper**
- 📘 [GitHub Docs: About pull requests](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests) — the tabs, drafts and the two models · free · ~10 min

**Think it through** — an open-source tool you use has a bug you can fix. You have no write access. Which model do you use, and what does your first push go to? Then your company's private repository: why would the team prefer the other model?

**Quiz**

<details><summary>Q1 — Name the main tabs of a pull request and what each shows.</summary>

Conversation (description, comments, reviews), Commits, Checks (tests and builds), Files changed (the diff), Findings (automated review results).<sup>1</sup>
</details>

<details><summary>Q2 — What is different about a draft pull request?</summary>

It cannot be merged, and code owners are not automatically requested; you mark it ready when you want review.<sup>1</sup>
</details>

<details><summary>Q3 — Which model needs no upfront permission to contribute?</summary>

Fork and pull: you work in your own fork and propose changes back.<sup>1</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

Fork and pull: you push to your own fork and open a pull request to the original. A private company repo usually uses the shared repository model: team members have push access and work on topic branches, with the pull request as the review step.<sup>1</sup>
</details>

**Sources** · checked 2026-12-13
1. GitHub Docs — [About pull requests](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests) · official

---
← [Undoing things: reset, stash and the reflog](git-undo.md) · → [Containers and images](containers-and-images.md)
