# Script injection and pinning actions

*Anything an outsider can type (issue titles, branch names) must never be pasted into a shell command; and third-party actions should be pinned.*

```mermaid
flowchart LR
  A["attacker: PR title with shell code"] --> C["github.event... in run:"] --> X["executes on runner"]
```

- **Workflow code can execute untrusted input** if attacker-controlled strings land in a script.<sup>1</sup>
- **Treat github context fields ending in body, head_ref, label, message, name, ref, title as untrusted,** for example an issue title or pull request body.<sup>1</sup>
- **Do not let such values flow directly into scripts, actions or API calls.**<sup>1</sup>
- **Pin third-party actions to a full commit SHA** so a moved tag cannot change them. ⚠ not captured from the page text read.

**Traps and failure modes**
- **Echoing PR titles in a shell step.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Script injections](https://docs.github.com/en/actions/concepts/security/script-injections) — the risk · free · ~10 min

**Think it through** — a workflow runs echo of the pull request title in a shell step. How can a stranger exploit it?

**Quiz**

<details><summary>Q1 — Which context fields are untrusted?</summary>

Those ending in body, title, ref, head_ref, etc.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

By a title containing shell commands, which then run on your runner.
</details>

**Sources** · checked 2026-12-13
1. GitHub Docs — [Script injections](https://docs.github.com/en/actions/concepts/security/script-injections) · official (read from github/docs source, commit 9fb6558)

---
← [OIDC to cloud providers](oidc-cloud.md) · → [Artifact attestations and provenance](artifact-attestations.md)
