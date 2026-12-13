# Drift, refactoring and import

*Real infrastructure changes outside Terraform; refactoring and import bring config and state back in line.*

```mermaid
flowchart LR
  R["real change"] --> D["drift"] --> P["plan shows diff"]
```

- **Refactoring requires updating both configuration and state.**<sup>1</sup>
- **Reasons to refactor:** slow applies, different lifecycles, ownership changes, reusable modules.<sup>1</sup>
- **removed and import blocks keep a record of configuration history,** which is why they are recommended; terraform state mv moves resources between state files directly.<sup>1</sup>
- **The import block imports during apply,** so imports can be automated in CI/CD.<sup>2</sup>
- **HCP Terraform can run health assessments** checking real infrastructure against configuration.<sup>3</sup>

**Traps and failure modes**
- **Renaming a resource without a moved block** reads as destroy and create. ⚠ moved block page not read.

**See it, go deeper**
- 📘 [Refactor state](https://developer.hashicorp.com/terraform/language/state/refactor) — approaches · free · ~10 min
- 📘 [import](https://developer.hashicorp.com/terraform/cli/commands/import) — import block · free · ~10 min

**Think it through** — you rename a resource in code. How do you avoid a rebuild?

**Quiz**

<details><summary>Q1 — Why prefer import blocks?</summary>

They keep history and run in apply.<sup>1,2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Record the move so state follows the new name (moved block or state mv).
</details>

**Sources** · checked 2026-12-13
1. HashiCorp — [Refactor state](https://developer.hashicorp.com/terraform/language/state/refactor) · official (read 2026-12-13)
2. HashiCorp — [import](https://developer.hashicorp.com/terraform/cli/commands/import) · official (read 2026-12-13)
3. HashiCorp — [Workspaces](https://developer.hashicorp.com/terraform/cloud-docs/workspaces) · official (read 2026-12-13)

---
← [State: purpose, backends and locking](terraform-state-backends.md) · → [Inspecting state and debugging](terraform-state-debugging.md)
