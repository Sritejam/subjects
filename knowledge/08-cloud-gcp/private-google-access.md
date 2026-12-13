# Private access to Google APIs and services

*Reach Google APIs from VMs with no external IP.*

```mermaid
flowchart LR
  V["VM internal IP only"] -->|"Private Google Access"| G["Google APIs"]
```

- **VMs with only internal IPs can use Private Google Access** to reach Google APIs and services.<sup>1</sup>
- **If you disable it, such VMs reach only the VPC network.**<sup>1</sup>
- **It has no effect on instances with external IPs.**<sup>1</sup>

**Traps and failure modes**
- **Disabling it** on a private subnet breaks API calls. <sup>1</sup>

**See it, go deeper**
- 📘 [Private Google Access](https://docs.cloud.google.com/vpc/docs/private-google-access) — overview · free · ~10 min

**Think it through** — a private VM cannot call Cloud Storage. First thing to check?

**Quiz**

<details><summary>Q1 — Who needs it?</summary>

VMs with only internal IPs.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Whether Private Google Access is enabled on its subnet.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Private Google Access](https://docs.cloud.google.com/vpc/docs/private-google-access) · official (read 2026-12-13)

---
← [Cloud DNS and Cloud NAT](cloud-dns-nat.md) · → [Regions, zones and Network Service Tiers](regions-zones-network-tiers.md)
