# Custom actions: JavaScript, Docker, composite

*An action is a reusable step you write once; choose the type by where it must run.*

```mermaid
flowchart LR
  A["action"] --- J["JavaScript"] --- D["Docker container"] --- C["composite"]
```

- **Actions can do anything your code can,** including calling APIs, publishing packages or deploying.<sup>1</sup>
- **They run directly on a machine or in a Docker container** and define inputs, outputs and environment variables.<sup>1</sup>
- **To share publicly the repository must be public;** to share inside an enterprise it must be internal.<sup>1</sup>
- **Types: Docker container, JavaScript, composite.** ⚠ OS support table was not captured.
- **Pin versions of actions you publish and use.** See [Script injection and pinning](script-injection-pinning.md).

**Traps and failure modes**
- **A Docker action only runs on Linux runners.** ⚠ not sourced; check the table.

**See it, go deeper**
- 📘 [About custom actions](https://docs.github.com/en/actions/concepts/workflows-and-actions/custom-actions) — types · free · ~10 min

**Think it through** — you want one reusable step used by 10 repos in your enterprise only. Where does it live?

**Quiz**

<details><summary>Q1 — Who can use an action from a public repo?</summary>

Anyone.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

In an internal repository, so only enterprise members can use it.
</details>

**Sources** · checked 2026-12-13
1. GitHub Docs — [Custom actions](https://docs.github.com/en/actions/concepts/workflows-and-actions/custom-actions) · official (read from github/docs source, commit 9fb6558)

---
← [Environments, protection rules and approvals](environments-protection.md) · → [Runners: GitHub-hosted, self-hosted, runner groups](runners.md)
