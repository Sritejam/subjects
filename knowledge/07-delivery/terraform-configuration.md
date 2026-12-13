# Configuration: resources, data sources, references, dependencies

*Resource blocks create things; data blocks only read things.*

```mermaid
flowchart LR
  D["data: read existing"] --> R["resource: create/manage"] --> O["other resource refers to it"]
```

- **A resource block describes one or more infrastructure objects.**<sup>1</sup>
- **Data sources fetch data from a provider but do not create or modify resources.**<sup>2</sup>
- **You reference their attributes elsewhere** in the configuration.<sup>2</sup>
- **Dependencies:** Terraform uses the configuration to determine order, e.g. when one resource refers to another.<sup>3</sup> ⚠ explicit depends_on not read.

**Traps and failure modes**
- **Using a data source expecting it to build something.** It only reads.<sup>2</sup>

**See it, go deeper**
- 📘 [Resources](https://developer.hashicorp.com/terraform/language/resources) — resource blocks · free · ~10 min
- 📘 [Data sources](https://developer.hashicorp.com/terraform/language/data-sources) — data blocks · free · ~10 min

**Think it through** — you need an existing network's ID but must not manage the network here. Which block?

**Quiz**

<details><summary>Q1 — Does a data block create anything?</summary>

No, it only fetches.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A data block.
</details>

**Sources** · checked 2026-12-13
1. HashiCorp — [Resources](https://developer.hashicorp.com/terraform/language/resources) · official (read 2026-12-13)
2. HashiCorp — [Data sources](https://developer.hashicorp.com/terraform/language/data-sources) · official (read 2026-12-13)
3. HashiCorp — [Purpose of state](https://developer.hashicorp.com/terraform/language/state/purpose) · official (read 2026-12-13)

---
← [The core workflow: init, validate, plan, apply, destroy, fmt](terraform-core-workflow.md) · → [Variables, outputs, types, expressions and functions](terraform-variables-outputs.md)
