# Least privilege and defence in depth

*Give the minimum access, and layer controls so one failure is not fatal.*

```mermaid
flowchart LR
  A["layer 1: identity"] --> B["layer 2: network"] --> C["layer 3: data"]
```

- **Authorization is distinct from authentication:** being authenticated does not mean you may do everything.<sup>1</sup>
- **Admins and regular users illustrate different authorised actions** for authenticated identities.<sup>1</sup>
- **Layering:** see how Google Cloud layers IAM, perimeters and encryption in [VPC Service Controls](../08-cloud-gcp/vpc-service-controls.md). ⚠ principle itself not quoted from the cheat sheet; verify.

**Traps and failure modes**
- **One big control** (e.g. just a firewall). ⚠ our guidance.

**See it, go deeper**
- 📘 [Authorization cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) — cheat sheet · free · ~10 min

**Think it through** — an internal service account has Owner. What principle is broken?

**Quiz**

<details><summary>Q1 — Authentication vs authorization?</summary>

Who you are vs what you may do.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Least privilege.
</details>

**Sources** · checked 2026-12-13
1. OWASP — [Authorization cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) · official / community standard (read 2026-12-13)

---
← [Threat modelling](threat-modelling.md) · → [The OWASP Top 10 as a map](owasp-top-10.md)
