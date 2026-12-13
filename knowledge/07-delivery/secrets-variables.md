# Secrets and variables: scopes and use

*Secrets are encrypted values a workflow can read only if it asks; scope them as narrowly as the job needs.*

```mermaid
flowchart TB
  O["organisation secret"] --> R["repository secret"] --> E["environment secret"]
```

- **Secrets store sensitive values at organisation, repository or environment level.**<sup>1</sup>
- **A workflow can read a secret only if it explicitly includes it.**<sup>1</sup>
- **Secrets are encrypted client-side with libsodium sealed boxes** before reaching GitHub, minimising accidental logging risks.<sup>1</sup>
- **Variables hold non-sensitive configuration.** ⚠ detail not captured.
- **Environment secrets are released only after protection rules pass.**<sup>2</sup>

**Traps and failure modes**
- **Secrets printed in logs or passed to untrusted code.** ⚠ our guidance.

**See it, go deeper**
- 📘 [About secrets](https://docs.github.com/en/actions/concepts/security/secrets) — how secrets work · free · ~10 min

**Think it through** — a cloud deploy key is stored as a repository secret and every workflow can use it. How do you narrow it?

**Quiz**

<details><summary>Q1 — How are secrets protected in transit?</summary>

Sealed-box encryption before they reach GitHub.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Move it to the production environment with required reviewers (or replace with OIDC).
</details>

**Sources** · checked 2026-12-13
1. GitHub Docs — [About secrets](https://docs.github.com/en/actions/concepts/security/secrets) · official (read from github/docs source, commit 9fb6558)
2. GitHub Docs — [Deployment environments](https://docs.github.com/en/actions/concepts/workflows-and-actions/deployment-environments) · official (read from github/docs source, commit 9fb6558)

---
← [Governing Actions in an organisation](governing-actions-org.md) · → [GITHUB_TOKEN and least privilege](github-token-least-privilege.md)
