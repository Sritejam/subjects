# Security logging and audit trails

*Log security events consistently so they can be correlated.*

```mermaid
flowchart LR
  E["security event"] --> L["log"] --> A["analysis"]
```

- **Application logging should always include security events.**<sup>1</sup>
- **Custom application logging is often missing, disabled or poorly configured** compared with infrastructure logs.<sup>1</sup>
- **Logging should be consistent across the organisation** using industry standards so data can be correlated.<sup>1</sup>

**Traps and failure modes**
- **Logging secrets or personal data.** ⚠ our guidance; see [Logs](../11-observability/logs.md).

**See it, go deeper**
- 📘 [Logging cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) — cheat sheet · free · ~10 min

**Think it through** — which events should always be logged?

**Quiz**

<details><summary>Q1 — Why consistent logging?</summary>

To correlate and analyse across systems.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Security events (e.g. logins, access denials).
</details>

**Sources** · checked 2026-12-13
1. OWASP — [Logging cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) · official / community standard (read 2026-12-13)

---
← [Software supply chain](software-supply-chain.md) · → [Compliance basics](compliance-basics.md)
