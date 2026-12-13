# Workflow structure: jobs, dependencies, conditions, service containers

*Jobs run in parallel unless you chain them; conditions and service containers shape what runs and what it can talk to.*

```mermaid
flowchart LR
  B["build"] --> T["test"] --> D["deploy"]
  B --> L["lint (parallel)"]
```

- **Give jobs ids and names;** define prerequisite jobs with needs so they run in order.<sup>1</sup>
- **Jobs without dependencies run in parallel** by default.<sup>2</sup>
- **Use a matrix to run a job with different variables** such as operating systems or language versions.<sup>1</sup>
- **Conditions (if) decide whether a step or job runs,** using expressions.<sup>3</sup>
- **Service containers** (such as a database for tests) run alongside a job. ⚠ details not captured.

**Traps and failure modes**
- **A deploy job without needs** can run before tests finish. ⚠ our guidance.

**See it, go deeper**
- 📘 [Using jobs in a workflow](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-jobs) — ids, needs, matrix · free · ~10 min

**Think it through** — deploy sometimes starts while tests are still running. What is missing?

**Quiz**

<details><summary>Q1 — How do you order jobs?</summary>

With needs.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A needs dependency from deploy on the test job.
</details>

**Sources** · checked 2026-12-13
1. GitHub Docs — [Using jobs](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-jobs) · official (read from github/docs source, commit 9fb6558)
2. GitHub Docs — [Understand GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions) · official (read from github/docs source, commit 9fb6558)
3. GitHub Docs — [Expressions](https://docs.github.com/en/actions/concepts/workflows-and-actions/expressions) · official (read from github/docs source, commit 9fb6558)

---
← [Triggers and events](triggers-events.md) · → [Matrix strategies](matrix-strategies.md)
