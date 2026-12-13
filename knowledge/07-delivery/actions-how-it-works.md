# How GitHub Actions works: workflows, events, jobs, steps, runners

*An event triggers a workflow; its jobs run on runners; each job is steps that run scripts or reusable actions.*

```mermaid
flowchart LR
  E["event"] --> W["workflow"] --> J1["job 1"] --> S["steps"]
  W --> J2["job 2"]
  J1 --> R1["runner"]
```

- **A workflow is triggered by an event** such as a pull request opening or an issue being created.<sup>1</sup>
- **A workflow has one or more jobs,** run in sequence or in parallel; each job runs on its own runner (a VM) or in a container.<sup>1</sup>
- **A job is a set of steps on the same runner;** steps run in order and can share data because they share the machine.<sup>1</sup>
- **A step runs a script or an action,** a reusable extension.<sup>1</sup>
- **Events** can come from repository activity, a schedule, the REST API or a manual start.<sup>1</sup>
- **Runners:** GitHub provides Linux, Windows and macOS VMs, or you host your own.<sup>1</sup>

**Traps and failure modes**
- **Assuming jobs share files.** Each job gets a fresh runner; pass data explicitly (see [Passing data](passing-data-artifacts-cache.md)). ⚠ inferred from the runner-per-job model.

**See it, go deeper**
- 📘 [Understand GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions) — the components · free · ~10 min

**Think it through** — a "build" job creates a binary and a "deploy" job cannot find it. Why?

**Quiz**

<details><summary>Q1 — What triggers a workflow?</summary>

An event.<sup>1</sup>
</details>

<details><summary>Q2 — Do two jobs share a filesystem?</summary>

No: each has its own runner (steps in one job do).<sup>1</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

They run on different runners; upload the binary as an artifact and download it in the deploy job.
</details>

**Sources** · checked 2026-12-13
1. GitHub Docs — [Understand GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions) · official (read from github/docs source, commit 9fb6558)

---
← [Versioning releases: semver and Conventional Commits](semver-conventional-commits.md) · → [Triggers and events](triggers-events.md)
