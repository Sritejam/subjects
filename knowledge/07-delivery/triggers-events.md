# Triggers and events

*Pick the narrowest event that does the job; some events run with more privileges than others.*

```mermaid
flowchart LR
  P["push / pull_request"] --- S["schedule"] --- M["workflow_dispatch"] --- W["webhooks"]
```

- **Workflow triggers are events;** some have multiple activity types you can filter.<sup>1</sup>
- **Not all webhook events trigger workflows.**<sup>1</sup>
- **Every event runs with a defined commit (GITHUB_SHA) and ref (GITHUB_REF);** for example branch-protection-rule events use the default branch.<sup>1</sup>
- **Workflows can run on a schedule, manually, via the REST API, or by a repository-dispatch webhook.**<sup>2</sup>
- **Restrict risky triggers:** policies can limit pull_request_target and workflow_dispatch to reduce poisoned-pipeline and manual-trigger abuse.<sup>3</sup>

**Traps and failure modes**
- **Using pull_request_target with untrusted code** runs it with repository secrets. See [Script injection](script-injection-pinning.md).<sup>3</sup>

**See it, go deeper**
- 📘 [Events that trigger workflows](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows) — event table · free · ~15 min

**Think it through** — a nightly job and a button in the UI should both run the same workflow. Which triggers?

**Quiz**

<details><summary>Q1 — Does every webhook event trigger workflows?</summary>

No.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

schedule and workflow_dispatch.
</details>

**Sources** · checked 2026-12-13
1. GitHub Docs — [Events that trigger workflows](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows) · official (read from github/docs source, commit 9fb6558)
2. GitHub Docs — [Understand GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions) · official (read from github/docs source, commit 9fb6558)
3. GitHub Docs — [About Actions policies](https://docs.github.com/en/actions/concepts/about-actions-policies) · official (read from github/docs source, commit 9fb6558)

---
← [How GitHub Actions works: workflows, events, jobs, steps, runners](actions-how-it-works.md) · → [Workflow structure: jobs, dependencies, conditions, service containers](workflow-structure-jobs.md)
