# Reading runs and troubleshooting

*Read the run log from the failing step upward, and re-run only what you need.*

```mermaid
flowchart LR
  R["failed run"] --> J["failed job"] --> S["failed step"] --> L["log lines"]
```

- **Each workflow run has logs per job and step.** ⚠ detail from the how-to page not captured (the page was not read).
- **Re-run failed jobs or a single matrix job** instead of everything. ⚠ not sourced.
- **Add debug logging when logs are not enough.** ⚠ not sourced.

**Traps and failure modes**
- **Debugging by pushing blind commits.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Using workflow run logs](https://docs.github.com/en/actions/how-tos/monitor-workflows/use-workflow-run-logs) — how to read logs · free · ~10 min

**Think it through** — a matrix job fails on Windows only. What do you do first?

**Quiz**

<details><summary>Q1 — Where do you start reading?</summary>

The failed step's log.
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Open that job's failing step log and re-run only that job.
</details>

**Sources** · checked 2026-12-13
1. GitHub Docs — [Workflow run logs](https://docs.github.com/en/actions/how-tos/monitor-workflows/use-workflow-run-logs) · official (read from github/docs source, commit 9fb6558)

---
← [Reuse: reusable workflows, templates, composite actions](reuse-workflows-actions.md) · → [Environments, protection rules and approvals](environments-protection.md)
