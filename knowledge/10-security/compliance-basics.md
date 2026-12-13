# Compliance basics

*Know which duties are yours and which belong to the provider.*

```mermaid
flowchart LR
  P["provider"] --- Y["you"]
```

- **The shared responsibility model describes which security tasks you hold in the cloud and how they differ from the provider's.**<sup>1</sup>
- **Understanding it matters when deciding how to protect data and workloads.**<sup>1</sup>
- **See [Compliance on Google Cloud](../08-cloud-gcp/compliance-shared-responsibility.md).**

**Traps and failure modes**
- **Assuming the provider's certification covers your configuration.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Shared responsibility (Google Cloud)](https://docs.cloud.google.com/architecture/framework/security/shared-responsibility-shared-fate) — cheat sheet · free · ~10 min

**Think it through** — a cloud provider is certified. Does that make your app compliant?

**Quiz**

<details><summary>Q1 — What does the model describe?</summary>

Who does which security tasks.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

No; your configuration and data duties remain yours.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Shared responsibility (Google Cloud)](https://docs.cloud.google.com/architecture/framework/security/shared-responsibility-shared-fate) · official / community standard (read 2026-12-13)

---
← [Security logging and audit trails](security-logging.md)
