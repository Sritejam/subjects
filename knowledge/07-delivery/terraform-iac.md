# Infrastructure as code and why Terraform

*Describe the infrastructure in files, review it like code, and let a tool make reality match.*

```mermaid
flowchart LR
  F["config files in Git"] --> T["Terraform"] --> C["cloud + on-prem resources"]
```

- **Terraform is an infrastructure as code tool** to build, change and version cloud and on-prem resources safely and efficiently.<sup>1</sup>
- **You define resources in human-readable configuration files** that you can version, reuse and share.<sup>1</sup>
- **Because the files live in version control,** infrastructure changes get code review and history. ⚠ our reading; the page was read only in part.
- **One tool, many platforms:** providers (plugins) let the same workflow drive different clouds (see [Providers](terraform-providers-lock.md)).<sup>1</sup>

**Traps and failure modes**
- **Clicking in the console as well as using Terraform** creates drift (see [Drift](terraform-drift-import.md)). ⚠ our guidance.

**See it, go deeper**
- 📘 [What is Terraform](https://developer.hashicorp.com/terraform/intro) — overview · free · ~10 min

**Think it through** — a team builds servers by hand and cannot reproduce staging. What does IaC change?

**Quiz**

<details><summary>Q1 — What is Terraform?</summary>

An IaC tool to build, change and version cloud and on-prem resources.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

The environment is described in versioned files, so it can be reviewed, repeated and rolled back.
</details>

**Sources** · checked 2026-12-13
1. HashiCorp — [What is Terraform](https://developer.hashicorp.com/terraform/intro) · official (read 2026-12-13)

---
← [Artifact attestations and provenance](artifact-attestations.md) · → [Providers and the dependency lock file](terraform-providers-lock.md)
