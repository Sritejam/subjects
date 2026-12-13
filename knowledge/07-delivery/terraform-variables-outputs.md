# Variables, outputs, types, expressions and functions

*Variables are the inputs of a configuration, outputs its return values.*

```mermaid
flowchart LR
  V["variables (inputs)"] --> M["configuration"] --> O["outputs (return values)"]
```

- **A variable block works like a function argument;** type sets a type constraint, default sets a default.<sup>1</sup>
- **Variables without a default are required.**<sup>1</sup>
- **An output block exposes information about your infrastructure,** similar to a return value.<sup>2</sup>
- **Types, expressions and functions:** ⚠ pages not read.

**Traps and failure modes**
- **Hard-coding values** that differ per environment. ⚠ our guidance.

**See it, go deeper**
- 📘 [Variable block](https://developer.hashicorp.com/terraform/language/block/variable) — arguments · free · ~10 min
- 📘 [Output block](https://developer.hashicorp.com/terraform/language/block/output) — outputs · free · ~10 min

**Think it through** — same code, dev and prod differ in size. What mechanism?

**Quiz**

<details><summary>Q1 — Output block analogy?</summary>

A return value.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A variable with different values per environment.
</details>

**Sources** · checked 2026-12-13
1. HashiCorp — [Variable block](https://developer.hashicorp.com/terraform/language/block/variable) · official (read 2026-12-13)
2. HashiCorp — [Output block](https://developer.hashicorp.com/terraform/language/block/output) · official (read 2026-12-13)

---
← [Configuration: resources, data sources, references, dependencies](terraform-configuration.md) · → [Validation and sensitive data](terraform-validation-sensitive.md)
