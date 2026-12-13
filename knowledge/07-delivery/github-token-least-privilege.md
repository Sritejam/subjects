# GITHUB_TOKEN and least privilege

*Each job gets its own short-lived token limited to its repository; shrink its permissions to what the job needs.*

```mermaid
flowchart LR
  J["job starts"] --> T["GITHUB_TOKEN issued"] --> U["used by steps"] --> X["expires at job end"]
```

- **GitHub creates a unique GITHUB_TOKEN at the start of each job** for authenticating in the workflow.<sup>1</sup>
- **It is an app installation access token limited to the repository** containing the workflow.<sup>1</sup>
- **It expires when the job finishes** or at its maximum lifetime (up to the job limit, 6 hours on hosted runners).<sup>1</sup>
- **Set the permissions block to the minimum** the job needs. ⚠ detail not captured.
- **Prefer it to personal access tokens,** which are long-lived and tied to a person. ⚠ our guidance.

**Traps and failure modes**
- **Leaving default write permissions** on tokens in workflows that do not need them. ⚠ our guidance.

**See it, go deeper**
- 📘 [About the GITHUB_TOKEN](https://docs.github.com/en/actions/concepts/security/github_token) — lifetime and scope · free · ~5 min

**Think it through** — a lint job only reads code. What token permissions should it have?

**Quiz**

<details><summary>Q1 — When does GITHUB_TOKEN expire?</summary>

When the job ends (or its max lifetime).<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Read-only for contents and nothing else.
</details>

**Sources** · checked 2026-12-13
1. GitHub Docs — [GITHUB_TOKEN](https://docs.github.com/en/actions/concepts/security/github_token) · official (read from github/docs source, commit 9fb6558)

---
← [Secrets and variables: scopes and use](secrets-variables.md) · → [OIDC to cloud providers](oidc-cloud.md)
