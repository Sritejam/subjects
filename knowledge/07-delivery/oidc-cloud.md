# OIDC to cloud providers

*Instead of a stored cloud password, the workflow proves who it is and receives a short-lived cloud token.*

```mermaid
sequenceDiagram
  Workflow->>GitHub: request OIDC token
  Workflow->>Cloud: present token
  Cloud-->>Workflow: short-lived access token
```

- **Workflows often need cloud access to deploy,** traditionally with credentials stored as secrets.<sup>1</sup>
- **Hardcoded secrets duplicate cloud credentials into GitHub.**<sup>1</sup>
- **With OIDC you set up a trust connection with the cloud provider** and the workflow requests a short-lived token directly.<sup>1</sup>
- **No long-lived cloud keys to rotate or leak.** ⚠ benefits list was cut off in the page text read.

**Traps and failure modes**
- **Trust too broad** (any repo or branch can assume the role). ⚠ our guidance; scope the trust condition.

**See it, go deeper**
- 📘 [OpenID Connect](https://docs.github.com/en/actions/concepts/security/openid-connect) — overview · free · ~10 min

**Think it through** — a deploy workflow stores a cloud service-account key as a secret. What replaces it?

**Quiz**

<details><summary>Q1 — What does OIDC remove?</summary>

Long-lived cloud credentials stored as secrets.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

OIDC trust so the workflow gets short-lived tokens, with no key stored.
</details>

**Sources** · checked 2026-12-13
1. GitHub Docs — [About OpenID Connect](https://docs.github.com/en/actions/concepts/security/openid-connect) · official (read from github/docs source, commit 9fb6558)

---
← [GITHUB_TOKEN and least privilege](github-token-least-privilege.md) · → [Script injection and pinning actions](script-injection-pinning.md)
