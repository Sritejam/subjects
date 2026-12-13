# Reuse: reusable workflows, templates, composite actions

*Stop copy-pasting pipelines: share a whole workflow, or share a few steps as an action.*

```mermaid
flowchart LR
  C1["repo A workflow"] --> R["reusable workflow<br/>(workflow_call)"]
  C2["repo B workflow"] --> R
```

- **Reusable workflows can be called from other workflows,** by you or anyone with access, avoiding duplication.<sup>1</sup>
- **Benefits:** easier maintenance, faster creation of new workflows, tested proven designs, and a centrally maintained organisation library.<sup>1</sup>
- **A reusable workflow isolates the build from the caller,** which can support SLSA Build Level 3.<sup>2</sup>
- **Workflow templates give starting points;** composite actions bundle steps. ⚠ detail not captured.

**Traps and failure modes**
- **Unpinned reusable workflow references** change under you. See [Script injection and pinning](script-injection-pinning.md).

**See it, go deeper**
- 📘 [Reusing workflow configurations](https://docs.github.com/en/actions/concepts/workflows-and-actions/reusing-workflow-configurations) — options compared · free · ~10 min

**Think it through** — 30 repos copy the same 80-line pipeline. What do you build?

**Quiz**

<details><summary>Q1 — Why reuse workflows?</summary>

Less duplication, proven designs, central maintenance.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

One reusable workflow in a central repo that others call, with inputs.
</details>

**Sources** · checked 2026-12-13
1. GitHub Docs — [Reusing workflow configurations](https://docs.github.com/en/actions/concepts/workflows-and-actions/reusing-workflow-configurations) · official (read from github/docs source, commit 9fb6558)
2. GitHub Docs — [Artifact attestations](https://docs.github.com/en/actions/concepts/security/artifact-attestations) · official (read from github/docs source, commit 9fb6558)

---
← [Passing data: outputs, artifacts, caching, job summaries](passing-data-artifacts-cache.md) · → [Reading runs and troubleshooting](reading-runs-troubleshooting.md)
