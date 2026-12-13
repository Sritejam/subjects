# Validation and sensitive data

*Check inputs and results early, and assume the state file holds your secrets.*

```mermaid
flowchart LR
  V["variable validation"] --> P["precondition"] --> A["apply"] --> Q["postcondition / check"]
```

- **Validation can verify input variables meet requirements, check resources after apply, and document assumptions.**<sup>1</sup>
- **Input validation runs at plan; preconditions run before an object is created; postconditions verify it after;** check blocks validate broader infrastructure (v1.5+).<sup>1</sup>
- **Secrets added to configuration are stored in state and plan files.**<sup>2</sup>
- **Local state is a plaintext file** that may hold secret values; keep it out of Git and secure it.<sup>2</sup>
- **Remote state is held only in memory while in use;** encryption at rest depends on the backend.<sup>2</sup>
- **Tools: sensitive (0.15+), ephemeral (1.10+), write-only arguments (1.11+).**<sup>2</sup>

**Traps and failure modes**
- **Marking a value sensitive does not remove it from state.** ⚠ inferred from "stored in state" above; confirm.

**See it, go deeper**
- 📘 [Validate](https://developer.hashicorp.com/terraform/language/validate) — validation types · free · ~10 min
- 📘 [Manage sensitive data](https://developer.hashicorp.com/terraform/language/manage-sensitive-data) — options and trade-offs · free · ~10 min

**Think it through** — a database password is passed as a variable. Where else does it end up?

**Quiz**

<details><summary>Q1 — Where do secrets end up?</summary>

In state and plan files.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

In state and plan files, so state needs protection.
</details>

**Sources** · checked 2026-12-13
1. HashiCorp — [Validate](https://developer.hashicorp.com/terraform/language/validate) · official (read 2026-12-13)
2. HashiCorp — [Manage sensitive data](https://developer.hashicorp.com/terraform/language/manage-sensitive-data) · official (read 2026-12-13)

---
← [Variables, outputs, types, expressions and functions](terraform-variables-outputs.md) · → [Modules](terraform-modules.md)
