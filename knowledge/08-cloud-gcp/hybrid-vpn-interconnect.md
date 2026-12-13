# Hybrid connectivity: Cloud VPN and Interconnect

*Encrypted over the internet (VPN) or a dedicated link (Interconnect).*

```mermaid
flowchart LR
  O["on-prem"] -->|"IPsec over internet"| V["Cloud VPN"] --> N["VPC"]
  O -->|"dedicated/partner link"| I["Interconnect"] --> N
```

- **Cloud VPN extends your network to your VPC through an IPsec connection,** encrypting traffic between gateways.<sup>1</sup>
- **It is for private-network communication, not for routing to the public internet.**<sup>1</sup>
- **Cloud Interconnect provides low-latency, high-availability connections for reliable data transfer.**<sup>2</sup>
- **Options: Dedicated, Partner, Cross-Cloud and Partner Cross-Cloud Interconnect.**<sup>2</sup>

**Traps and failure modes**
- **Single tunnel** is a single point of failure. ⚠ HA details not read.

**See it, go deeper**
- 📘 [Cloud VPN](https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/overview) — overview · free · ~10 min
- 📘 [Interconnect](https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/overview) — overview · free · ~10 min

**Think it through** — an office needs a quick, cheap, encrypted link. Which?

**Quiz**

<details><summary>Q1 — Which has a direct physical connection?</summary>

Dedicated Interconnect.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Cloud VPN.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Cloud VPN](https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/overview) · official (read 2026-12-13)
2. Google Cloud — [Interconnect](https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/overview) · official (read 2026-12-13)

---
← [Shared VPC and VPC Network Peering](shared-vpc-peering.md) · → [Load balancing on Google Cloud](load-balancing-gcp.md)
