# Sensitive Data Protection

*Find, classify and mask personal data.*

```mermaid
flowchart LR
  D["data"] --> S["discover and classify"] --> M["de-identify"]
```

- **Sensitive Data Protection helps discover, classify and de-identify sensitive data** inside and outside Google Cloud.<sup>1</sup>
- **The API name remains Cloud Data Loss Prevention (DLP) API.**<sup>1</sup>

**Traps and failure modes**
- **Logging unmasked personal data.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Sensitive Data Protection](https://docs.cloud.google.com/sensitive-data-protection/docs/sensitive-data-protection-overview) — overview · free · ~10 min

**Think it through** — a log bucket may contain card numbers. What scans for them?

**Quiz**

<details><summary>Q1 — Old API name?</summary>

Cloud DLP API.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Sensitive Data Protection.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Sensitive Data Protection](https://docs.cloud.google.com/sensitive-data-protection/docs/sensitive-data-protection-overview) · official (read 2026-12-13)

---
← [Secret Manager](secret-manager.md) · → [Confidential Computing](confidential-computing.md)
