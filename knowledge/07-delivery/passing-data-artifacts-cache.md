# Passing data: outputs, artifacts, caching, job summaries

*Outputs pass small values, artifacts keep files after a run, caches speed up repeated downloads: three tools for three jobs.*

```mermaid
flowchart LR
  A["job A"] -->|"output: small value"| B["job B"]
  A -->|"artifact: files"| B
  C["cache: dependencies"] --> A
```

- **An artifact is a file or set of files produced during a run,** persisting after a job ends and shareable with another job; use the upload-artifact and download-artifact actions.<sup>1</sup>
- **Typical artifacts:** logs, test results, binaries, coverage output.<sup>1</sup>
- **Dependency caching reuses downloaded dependencies between runs,** because hosted runners start clean each time, reducing network use, time and cost.<sup>2</sup>
- **Caches are shared by branch or tag,** not by workflow identity: a security consideration.<sup>2</sup>
- **Job outputs pass small values to later jobs.** ⚠ detail not captured.

**Traps and failure modes**
- **Using cache for build results you must keep.** Caches can be evicted; use artifacts. ⚠ our guidance.

**See it, go deeper**
- 📘 [Workflow artifacts](https://docs.github.com/en/actions/concepts/workflows-and-actions/workflow-artifacts) — what artifacts are · free · ~5 min
- 📘 [Dependency caching](https://docs.github.com/en/actions/concepts/workflows-and-actions/dependency-caching) — cache security · free · ~10 min

**Think it through** — every run spends 4 minutes downloading npm packages. What do you add?

**Quiz**

<details><summary>Q1 — Artifact vs cache?</summary>

Artifact keeps run output; cache speeds repeated dependency downloads.<sup>1,2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A dependency cache keyed to the lock file.
</details>

**Sources** · checked 2026-12-13
1. GitHub Docs — [Workflow artifacts](https://docs.github.com/en/actions/concepts/workflows-and-actions/workflow-artifacts) · official (read from github/docs source, commit 9fb6558)
2. GitHub Docs — [Dependency caching](https://docs.github.com/en/actions/concepts/workflows-and-actions/dependency-caching) · official (read from github/docs source, commit 9fb6558)

---
← [Contexts, expressions and variables](contexts-expressions-variables.md) · → [Reuse: reusable workflows, templates, composite actions](reuse-workflows-actions.md)
