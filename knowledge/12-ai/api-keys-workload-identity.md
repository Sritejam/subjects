# API keys, authentication and workload identity

*Prefer short-lived federated tokens to long-lived keys.*

```mermaid
flowchart LR
  I["identity provider (OIDC)"] --> T["short-lived token"] --> API["Claude API"]
```

- **API keys suit tools that need one and servers with no identity provider available.**<sup>1</sup>
- **A Developer API key calls Claude; an Admin API key manages an organisation.**<sup>1</sup>
- **Workload Identity Federation lets workloads use short-lived OIDC tokens instead of long-lived sk-ant keys,** from IdPs such as AWS, Google Cloud, GitHub Actions or Kubernetes.<sup>2</sup>
- **Federation is only as strong as the upstream identity provider.**<sup>2</sup>

**Traps and failure modes**
- **Committing keys to Git.** ⚠ our guidance; see [Secrets](../10-security/secrets-management.md).

**See it, go deeper**
- 📘 [API keys](https://platform.claude.com/docs/en/manage-claude/api-keys) — official · free · ~10 min
- 📘 [Workload identity federation](https://platform.claude.com/docs/en/manage-claude/workload-identity-federation) — official · free · ~10 min

**Think it through** — a GitHub Actions job calls Claude. Which credential?

**Quiz**

<details><summary>Q1 — What does federation replace?</summary>

Long-lived API keys.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Federated short-lived OIDC token, not a stored key.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [API keys](https://platform.claude.com/docs/en/manage-claude/api-keys) · official (read 2026-12-13)
2. Anthropic — [Workload identity federation](https://platform.claude.com/docs/en/manage-claude/workload-identity-federation) · official (read 2026-12-13)

---
← [Refusals, errors and fallback](refusals-fallback.md) · → [From business need to a Claude application](business-need-to-claude-app.md)
