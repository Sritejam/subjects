# Matrix strategies

*One job definition fans out into a job per combination of variables; cost grows multiplicatively.*

```mermaid
flowchart LR
  M["os × version"] --> J1["ubuntu, 10"]
  M --> J2["ubuntu, 12"]
  M --> J3["windows, 10"]
  M --> J4["windows, 12"]
```

- **Define a matrix under the job's strategy with variables and value arrays.**<sup>1</sup>
- **A job runs for every combination:** os with 2 values and version with 3 values makes six jobs.<sup>1</sup>
- **Contexts can build matrices** from run, runner, job or step information.<sup>1</sup>
- **Include, exclude and fail-fast** tune the set. ⚠ details not captured.

**Traps and failure modes**
- **Big matrices burn runner minutes.** Exclude combinations you do not support. ⚠ our guidance.

**See it, go deeper**
- 📘 [Run job variations](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/run-job-variations) — matrix examples · free · ~10 min

**Think it through** — you test 4 Python versions on 3 operating systems. How many jobs, and how do you cut cost?

**Quiz**

<details><summary>Q1 — 2 OS × 3 versions = ?</summary>

6 jobs.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

12 jobs; exclude unsupported pairs or test only the extremes.
</details>

**Sources** · checked 2026-12-13
1. GitHub Docs — [Run job variations](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/run-job-variations) · official (read from github/docs source, commit 9fb6558)

---
← [Workflow structure: jobs, dependencies, conditions, service containers](workflow-structure-jobs.md) · → [Contexts, expressions and variables](contexts-expressions-variables.md)
