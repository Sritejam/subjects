# Modules

*A module is a folder of configuration you call like a function.*

```mermaid
flowchart TD
  R["root module"] --> C1["child module A"]
  R --> C2["child module B"]
```

- **A module is a collection of resources managed together.**<sup>1</sup>
- **The configuration in your working directory is the root module;** modules called with module blocks are child modules.<sup>1</sup>
- **The root module calls the child,** and its resources are managed as part of the configuration.<sup>1</sup>
- **Remote modules are not lock-pinned:** Terraform picks the newest version meeting your constraint, so pin exactly if you need stability.<sup>2</sup>

**Traps and failure modes**
- **Unpinned module versions** change under you.<sup>2</sup>

**See it, go deeper**
- 📘 [Modules](https://developer.hashicorp.com/terraform/language/modules) — root and child · free · ~10 min
- 📘 [Lock file](https://developer.hashicorp.com/terraform/language/files/dependency-lock) — module versions · free · ~10 min

**Think it through** — ten teams copy the same network code. What is the fix?

**Quiz**

<details><summary>Q1 — Root module?</summary>

The configuration in the working directory.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Extract a module and pin its version.
</details>

**Sources** · checked 2026-12-13
1. HashiCorp — [Modules](https://developer.hashicorp.com/terraform/language/modules) · official (read 2026-12-13)
2. HashiCorp — [Dependency lock file](https://developer.hashicorp.com/terraform/language/files/dependency-lock) · official (read 2026-12-13)

---
← [Validation and sensitive data](terraform-validation-sensitive.md) · → [State: purpose, backends and locking](terraform-state-backends.md)
