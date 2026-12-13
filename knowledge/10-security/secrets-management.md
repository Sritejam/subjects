# Secrets management

*Centralise, rotate and audit secrets; never hardcode them.*

```mermaid
flowchart LR
  S["secret store"] --> A["app (short-lived access)"]
```

- **Secrets include API keys, database credentials, IAM permissions, SSH keys and certificates.**<sup>1</sup>
- **Many organisations hardcode them in source or config files.**<sup>1</sup>
- **There is a need to centralise storage, provisioning, auditing and rotation** to prevent leaks.<sup>1</sup>
- **Shared secrets make it hard to find the source of a leak.**<sup>1</sup> See [Secret Manager](../08-cloud-gcp/secret-manager.md).

**Traps and failure modes**
- **One secret shared across services.**<sup>1</sup>

**See it, go deeper**
- 📘 [Secrets management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) — cheat sheet · free · ~10 min

**Think it through** — a leaked key is used by five services. Why is rotation painful?

**Quiz**

<details><summary>Q1 — Why centralise?</summary>

Storage, auditing and rotation.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Because it is shared; use per-service secrets.
</details>

**Sources** · checked 2026-12-13
1. OWASP — [Secrets management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) · official / community standard (read 2026-12-13)

---
← [LLM application risks](llm-application-risks.md) · → [Encryption at rest and in transit](encryption-at-rest-in-transit.md)
