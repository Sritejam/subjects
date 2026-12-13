# Software supply chain

*Every dependency and build step is a way in.*

```mermaid
flowchart LR
  D["dependencies"] --> B["build"] --> R["release"]
```

- **NIST defines the supply chain as steps that create, transform and assess software artifacts.**<sup>1</sup>
- **Threats include dependency confusion, upstream provider compromise, stolen signing certificates and CI/CD exploits.**<sup>1</sup>
- **Developers should understand the chain and practices to reduce risk.**<sup>1</sup> See [Attestations](../07-delivery/artifact-attestations.md).

**Traps and failure modes**
- **Installing dependencies unpinned.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Software supply chain security](https://cheatsheetseries.owasp.org/cheatsheets/Software_Supply_Chain_Security_Cheat_Sheet.html) — cheat sheet · free · ~10 min

**Think it through** — a package with your internal name appears on a public registry. Attack?

**Quiz**

<details><summary>Q1 — Name one threat?</summary>

Dependency confusion.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Dependency confusion.
</details>

**Sources** · checked 2026-12-13
1. OWASP — [Software supply chain security](https://cheatsheetseries.owasp.org/cheatsheets/Software_Supply_Chain_Security_Cheat_Sheet.html) · official / community standard (read 2026-12-13)

---
← [CI/CD security](cicd-security.md) · → [Security logging and audit trails](security-logging.md)
