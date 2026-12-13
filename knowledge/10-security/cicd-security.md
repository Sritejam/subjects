# CI/CD security

*Pipelines are targets: they hold secrets and can ship code.*

```mermaid
flowchart LR
  C["code"] --> P["pipeline"] --> D["production"]
```

- **CI/CD pipelines are an appealing target** for attackers, so their security matters.<sup>1</sup>
- **The pipeline begins when code is pushed and ends with software built, tested and deployed.**<sup>1</sup>
- **See GitHub-specific controls** in [GITHUB_TOKEN](../07-delivery/github-token-least-privilege.md) and [Script injection](../07-delivery/script-injection-pinning.md).

**Traps and failure modes**
- **Pipelines with admin credentials.** ⚠ our guidance.

**See it, go deeper**
- 📘 [CI/CD security](https://cheatsheetseries.owasp.org/cheatsheets/CI_CD_Security_Cheat_Sheet.html) — cheat sheet · free · ~10 min

**Think it through** — why would an attacker target the build pipeline?

**Quiz**

<details><summary>Q1 — What does a pipeline do?</summary>

Build, test, deploy.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

It can ship malicious code to production and holds credentials.
</details>

**Sources** · checked 2026-12-13
1. OWASP — [CI/CD security](https://cheatsheetseries.owasp.org/cheatsheets/CI_CD_Security_Cheat_Sheet.html) · official / community standard (read 2026-12-13)

---
← [Encryption at rest and in transit](encryption-at-rest-in-transit.md) · → [Software supply chain](software-supply-chain.md)
