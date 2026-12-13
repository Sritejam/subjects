# State: purpose, backends and locking

*State is Terraform's map from your config to real objects.*

```mermaid
flowchart LR
  C["config"] --> S["state"] --> R["real resources"]
  S --> B["backend"]
```

- **Terraform needs a database mapping configuration to the real world;** that is its state.<sup>1</sup>
- **Each remote object should bind to only one resource instance;** otherwise the mapping is ambiguous.<sup>1</sup>
- **State also tracks metadata such as dependencies.**<sup>1</sup>
- **A backend defines where state is stored** and provides state locking.<sup>2,3</sup>
- **The local backend stores a JSON file;** non-local backends do not persist state on disk (unless a write fails).<sup>3</sup>
- **state push overwrites remote state and is described as extremely dangerous;** lineage and serial checks protect against some mistakes.<sup>3</sup>
- **A configuration with a cloud block cannot also have a backend block.**<sup>2</sup>

**Traps and failure modes**
- **Local state on a laptop** means no sharing and no locking across a team. ⚠ our guidance.

**See it, go deeper**
- 📘 [Purpose of state](https://developer.hashicorp.com/terraform/language/state/purpose) — why state · free · ~10 min
- 📘 [Backends](https://developer.hashicorp.com/terraform/language/state/backends) — storage and locking · free · ~10 min

**Think it through** — two engineers apply at once. What protects the state?

**Quiz**

<details><summary>Q1 — What does state map?</summary>

Configuration to real objects.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

State locking in the backend.
</details>

**Sources** · checked 2026-12-13
1. HashiCorp — [Purpose of state](https://developer.hashicorp.com/terraform/language/state/purpose) · official (read 2026-12-13)
2. HashiCorp — [Backend block](https://developer.hashicorp.com/terraform/language/backend) · official (read 2026-12-13)
3. HashiCorp — [State storage and locking](https://developer.hashicorp.com/terraform/language/state/backends) · official (read 2026-12-13)

---
← [Modules](terraform-modules.md) · → [Drift, refactoring and import](terraform-drift-import.md)
