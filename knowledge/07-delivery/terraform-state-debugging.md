# Inspecting state and debugging

*Read state through commands, not by editing the file.*

```mermaid
flowchart LR
  S["state"] --> C["terraform state ..."] --> I["inspect"]
```

- **terraform state commands are for advanced state management** and let you modify state instead of editing it directly.<sup>1</sup>
- **With remote state each read and write is a network round trip.**<sup>1</sup>
- **Set TF_LOG to enable detailed logs, written to stderr.**<sup>2</sup>

**Traps and failure modes**
- **Hand-editing the state file.** ⚠ our guidance.

**See it, go deeper**
- 📘 [state commands](https://developer.hashicorp.com/terraform/cli/commands/state) — subcommands · free · ~10 min
- 📘 [Enable logs](https://developer.hashicorp.com/terraform/internals/debugging) — TF_LOG · free · ~10 min

**Think it through** — a provider call misbehaves. What do you turn on?

**Quiz**

<details><summary>Q1 — Where do TF_LOG logs go?</summary>

stderr.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

TF_LOG detailed logging.
</details>

**Sources** · checked 2026-12-13
1. HashiCorp — [state commands](https://developer.hashicorp.com/terraform/cli/commands/state) · official (read 2026-12-13)
2. HashiCorp — [Enable logs](https://developer.hashicorp.com/terraform/internals/debugging) · official (read 2026-12-13)

---
← [Drift, refactoring and import](terraform-drift-import.md) · → [HCP Terraform: workspaces, projects, governance](hcp-terraform.md)
