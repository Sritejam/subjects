# Secret Manager

*Store keys and passwords outside code and config.*

```mermaid
flowchart LR
  S["secret"] --> V["versions"] --> A["IAM-controlled access"]
```

- **Secret Manager stores API keys, usernames, passwords, certificates and other sensitive data.**<sup>1</sup>
- **A secret is a global resource holding metadata and secret versions.**<sup>1</sup>
- **A regional service also exists;** the default global service is for access from any region.<sup>1</sup>

**Traps and failure modes**
- **Secrets in environment files or Git.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Secret Manager](https://docs.cloud.google.com/secret-manager/docs/overview) — overview · free · ~10 min

**Think it through** — where should a database password live?

**Quiz**

<details><summary>Q1 — What is a secret composed of?</summary>

Metadata and versions.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Secret Manager with IAM-limited access.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Secret Manager](https://docs.cloud.google.com/secret-manager/docs/overview) · official (read 2026-12-13)

---
← [Encryption and keys: default, CMEK, EKM](encryption-keys.md) · → [Sensitive Data Protection](sensitive-data-protection.md)
