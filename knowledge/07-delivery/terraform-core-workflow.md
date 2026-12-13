# The core workflow: init, validate, plan, apply, destroy, fmt

*Write, plan, apply: preview before you change anything.*

```mermaid
flowchart LR
  W["write"] --> I["init"] --> P["plan"] --> A["apply"]
```

- **The core workflow has three steps: write, plan, apply.**<sup>1</sup>
- **terraform plan creates an execution plan,** previewing the changes Terraform will make to your infrastructure.<sup>2</sup>
- **By default plan first reads the current state of existing remote objects** so state is up to date, then compares to configuration.<sup>2</sup>
- **-out=FILE saves the plan to disk,** and passing that file to apply runs exactly that plan.<sup>2</sup>
- **init downloads providers and sets up the backend; validate, fmt, apply and destroy do what they say.** ⚠ detail for init/validate/fmt/destroy not read.

**Traps and failure modes**
- **Applying without reading the plan** destroys things you did not mean to. ⚠ our guidance.

**See it, go deeper**
- 📘 [Core workflow](https://developer.hashicorp.com/terraform/intro/core-workflow) — three steps · free · ~10 min
- 📘 [terraform plan](https://developer.hashicorp.com/terraform/cli/commands/plan) — plan options · free · ~10 min

**Think it through** — how do you make sure what was reviewed is exactly what gets applied?

**Quiz**

<details><summary>Q1 — Three core steps?</summary>

Write, plan, apply.<sup>1</sup>
</details>

<details><summary>Q2 — What does -out do?</summary>

Saves the plan so apply can run it exactly.<sup>2</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

Save the plan with -out and apply that file.
</details>

**Sources** · checked 2026-12-13
1. HashiCorp — [Core workflow](https://developer.hashicorp.com/terraform/intro/core-workflow) · official (read 2026-12-13)
2. HashiCorp — [terraform plan](https://developer.hashicorp.com/terraform/cli/commands/plan) · official (read 2026-12-13)

---
← [Providers and the dependency lock file](terraform-providers-lock.md) · → [Configuration: resources, data sources, references, dependencies](terraform-configuration.md)
