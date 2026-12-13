# CI and CD: what each stage buys you

*Continuous integration finds mistakes within minutes of the commit; continuous deployment turns every good commit into a release.*

```mermaid
flowchart LR
  C["commit"] --> B["build"] --> T["test"] --> R["release"] --> D["deploy"]
```

- **CI means committing to a shared repository frequently,** which detects errors sooner and leaves less code to debug.<sup>1</sup>
- **Each commit is built and tested automatically;** checks can include linters, security checks, coverage and functional tests.<sup>1</sup>
- **Frequent small merges make integration easier** for teams.<sup>1</sup>
- **CD is automation that publishes and deploys software updates,** usually after the code is built and tested.<sup>2</sup>
- **A CD workflow can run on a push to the default branch, on a schedule, manually, or on an external event.**<sup>2</sup>
- **Speed versus safety:** more gates mean slower feedback; add manual approval where risk requires it (see [Environments](environments-protection.md)). ⚠ our guidance.

**Traps and failure modes**
- **Long-lived branches** defeat CI. ⚠ our guidance.
- **Flaky tests** teach everyone to ignore red builds. ⚠ our guidance.

**See it, go deeper**
- 📘 [About continuous integration](https://docs.github.com/en/actions/get-started/continuous-integration) — overview · free · ~5 min
- 📘 [About continuous deployment](https://docs.github.com/en/actions/get-started/continuous-deployment) — overview · free · ~5 min

**Think it through** — tests take 40 minutes and developers batch big changes. What is the trade-off and one fix?

**Quiz**

<details><summary>Q1 — Benefit of frequent commits?</summary>

Errors found sooner, less to debug.<sup>1</sup>
</details>

<details><summary>Q2 — What does CD add over CI?</summary>

Automated release and deployment.<sup>2</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

Slow feedback leads to big risky merges; split and parallelise tests so CI returns in minutes.
</details>

**Sources** · checked 2026-12-13
1. GitHub Docs — [About continuous integration](https://docs.github.com/en/actions/get-started/continuous-integration) · official (read from github/docs source, commit 9fb6558)
2. GitHub Docs — [About continuous deployment](https://docs.github.com/en/actions/get-started/continuous-deployment) · official (read from github/docs source, commit 9fb6558)

---
→ [Deployment strategies: rolling, blue/green, canary](deployment-strategies.md)
