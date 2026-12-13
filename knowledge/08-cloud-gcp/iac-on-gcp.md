# Infrastructure as code on Google Cloud

*Use Terraform to describe Google Cloud, as in [the Terraform notes](../07-delivery/terraform-iac.md).*

```mermaid
flowchart LR
  T["Terraform"] --> G["Google Cloud resources"]
```

- **Google documents Terraform as a way to automate infrastructure on Google Cloud** with labs for writing IaC.<sup>1</sup>
- **Config Connector and other GCP-specific tools:** ⚠ not read; see Still needed.

**Traps and failure modes**
- **Mixing console clicks with IaC** causes drift (see [Drift](../07-delivery/terraform-drift-import.md)).

**See it, go deeper**
- 📘 [Terraform on Google Cloud](https://docs.cloud.google.com/docs/terraform) — overview · free · ~10 min

**Think it through** — how do you reproduce a project's setup in a new environment?

**Quiz**

<details><summary>Q1 — What reproduces infrastructure?</summary>

IaC.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Describe it in Terraform and apply.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Terraform on Google Cloud](https://docs.cloud.google.com/docs/terraform) · official (read 2026-12-13)

---
← [Network telemetry: VPC Flow Logs, Packet Mirroring, Cloud IDS](network-telemetry.md)
