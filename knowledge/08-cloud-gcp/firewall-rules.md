# Firewall rules and Cloud NGFW policies

*Allow or deny traffic per VM, enforced whether or not the VM is configured.*

```mermaid
flowchart LR
  T["traffic"] --> F{"firewall rule"} --> A["allow"]
  F --> X["deny"]
```

- **VPC firewall rules apply to a project and network** and allow or deny connections to or from VM instances.<sup>1</sup>
- **Enabled rules are always enforced,** regardless of instance configuration or OS, even before startup.<sup>1</sup>
- **Defined at network level, enforced per instance.**<sup>1</sup>
- **For multiple networks in an organisation use firewall policies.**<sup>1</sup>

**Traps and failure modes**
- **Wide-open rules for convenience** defeat the control. ⚠ our guidance.

**See it, go deeper**
- 📘 [Firewalls](https://docs.cloud.google.com/firewall/docs/firewalls) — overview · free · ~10 min

**Think it through** — one team needs the same rules across ten VPCs. Which feature?

**Quiz**

<details><summary>Q1 — Are rules enforced if the OS firewall is off?</summary>

Yes.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Firewall policies at organisation level.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Firewalls](https://docs.cloud.google.com/firewall/docs/firewalls) · official (read 2026-12-13)

---
← [VPC networks, subnets and IP addresses](vpc-subnets-ips.md) · → [Shared VPC and VPC Network Peering](shared-vpc-peering.md)
