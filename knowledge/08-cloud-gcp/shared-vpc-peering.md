# Shared VPC and VPC Network Peering

*Two ways to connect projects: share one network, or link two.*

```mermaid
flowchart LR
  H["host project network"] --> S1["service project"]
  H --> S2["service project"]
```

- **Shared VPC connects resources from multiple projects to one common VPC** using internal IPs.<sup>1</sup>
- **You designate a host project and attach service projects** whose eligible resources use the host's subnets.<sup>1</sup>
- **VPC Network Peering connects two VPC networks** so resources can talk; networks may be in the same project, same organisation or different organisations.<sup>2</sup>
- **It works with Compute Engine, GKE and App Engine flexible,** and supports SaaS publishing between networks.<sup>2</sup>

**Traps and failure modes**
- **Peering is not transitive.** ⚠ not read from page; confirm.

**See it, go deeper**
- 📘 [Shared VPC](https://docs.cloud.google.com/vpc/docs/shared-vpc) — overview · free · ~10 min
- 📘 [VPC peering](https://docs.cloud.google.com/vpc/docs/vpc-peering) — overview · free · ~10 min

**Think it through** — central network team wants to control networking for 30 app projects. Which?

**Quiz**

<details><summary>Q1 — Shared VPC roles?</summary>

Host project and service projects.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Shared VPC with a host project.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Shared VPC](https://docs.cloud.google.com/vpc/docs/shared-vpc) · official (read 2026-12-13)
2. Google Cloud — [VPC peering](https://docs.cloud.google.com/vpc/docs/vpc-peering) · official (read 2026-12-13)

---
← [Firewall rules and Cloud NGFW policies](firewall-rules.md) · → [Hybrid connectivity: Cloud VPN and Interconnect](hybrid-vpn-interconnect.md)
