# Governing Actions in an organisation

*Policies at enterprise, organisation and repository level decide which workflows may run and from whom.*

```mermaid
flowchart TB
  E["Enterprise policy"] --> O["Organisation policy"] --> R["Repository policy"]
```

- **Actions policies govern how workflows run** at enterprise, organisation and repository levels.<sup>1</sup>
- **The current policy type is workflow execution protections,** with more planned.<sup>1</sup>
- **Protections disrupt attack patterns:** restrict pull_request_target, limit workflow_dispatch to trusted identities, block low-trust actors from triggering workflows.<sup>1</sup>
- **Allowed-actions lists and required reviewers** ⚠ not captured from the page read.

**Traps and failure modes**
- **Allowing any third-party action** widens the supply-chain risk. ⚠ our guidance.

**See it, go deeper**
- 📘 [About Actions policies](https://docs.github.com/en/actions/concepts/about-actions-policies) — execution protections · free · ~5 min

**Think it through** — a public repo's workflows run on pull_request_target and leak a token. Which control helps?

**Quiz**

<details><summary>Q1 — Levels where policies apply?</summary>

Enterprise, organisation, repository.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A policy restricting pull_request_target.
</details>

**Sources** · checked 2026-12-13
1. GitHub Docs — [About Actions policies](https://docs.github.com/en/actions/concepts/about-actions-policies) · official (read from github/docs source, commit 9fb6558)

---
← [Runners: GitHub-hosted, self-hosted, runner groups](runners.md) · → [Secrets and variables: scopes and use](secrets-variables.md)
