# Confidential Computing

*Protect data while it is being processed.*

```mermaid
flowchart LR
  R["at rest"] --- T["in transit"] --- U["in use: confidential"]
```

- **Confidential Computing protects data in use by keeping it encrypted in memory during processing.**<sup>1</sup>
- **Combined with encryption at rest and in transit, it protects data across its lifecycle.**<sup>1</sup>
- **It uses a hardware-based trusted execution environment** that stays protected even if the host is compromised.<sup>1</sup>

**Traps and failure modes**
- **Thinking it replaces other controls.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Confidential Computing](https://docs.cloud.google.com/confidential-computing/docs/confidential-computing-overview) — overview · free · ~10 min

**Think it through** — which state of data is left by encryption at rest and in transit?

**Quiz**

<details><summary>Q1 — What is a TEE?</summary>

An isolated processor area protecting code and data.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Data in use (in memory).
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Confidential Computing](https://docs.cloud.google.com/confidential-computing/docs/confidential-computing-overview) · official (read 2026-12-13)

---
← [Sensitive Data Protection](sensitive-data-protection.md) · → [Software supply chain: Artifact Analysis and Binary Authorization](supply-chain-gcp.md)
