# Environments, protection rules and approvals

*A job that names an environment waits for that environment's rules and only then can use its secrets.*

```mermaid
flowchart LR
  J["job: environment prod"] --> R{"protection rules pass?"}
  R -->|"approved"| RUN["runs, secrets available"]
  R -->|"no"| WAIT["waits / blocked"]
```

- **Each job can reference a single environment.**<sup>1</sup>
- **Protection rules must pass before the job is sent to a runner,** and the job can use the environment's secrets only after that.<sup>1</sup>
- **The environment shows in the repository's deployments** for history.<sup>1</sup>
- **Concurrency controls stop two deployments at once** or cancel outdated runs.<sup>2</sup>
- **Rule types (reviewers, wait timers, branches)** ⚠ not captured from the page read.

**Traps and failure modes**
- **Secrets at repository level instead of environment level** let any workflow job use production credentials. ⚠ our guidance.

**See it, go deeper**
- 📘 [Deployment environments](https://docs.github.com/en/actions/concepts/workflows-and-actions/deployment-environments) — how references work · free · ~5 min

**Think it through** — only the release manager should be able to deploy to production. Which feature?

**Quiz**

<details><summary>Q1 — When can a job read environment secrets?</summary>

After protection rules pass and it is sent to a runner.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

An environment with required reviewers; the deploy job names it.
</details>

**Sources** · checked 2026-12-13
1. GitHub Docs — [Deployment environments](https://docs.github.com/en/actions/concepts/workflows-and-actions/deployment-environments) · official (read from github/docs source, commit 9fb6558)
2. GitHub Docs — [Concurrency](https://docs.github.com/en/actions/concepts/workflows-and-actions/concurrency) · official (read from github/docs source, commit 9fb6558)

---
← [Reading runs and troubleshooting](reading-runs-troubleshooting.md) · → [Custom actions: JavaScript, Docker, composite](custom-actions.md)
