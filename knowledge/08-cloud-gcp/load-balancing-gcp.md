# Load balancing on Google Cloud

*Spread requests across backends and hide failures.*

```mermaid
flowchart LR
  U["users"] --> L["load balancer"] --> B1["backend"]
  L --> B2["backend"]
```

- **A load balancer distributes traffic across multiple instances,** reducing performance risk.<sup>1</sup>
- **Cloud Load Balancing is built on technologies such as Maglev, Andromeda, Google Front Ends and Envoy.**<sup>1</sup>
- **It offers application and network load balancers.**<sup>1</sup> See also [Load balancing concepts](../04-system-design/load-balancing.md).

**Traps and failure modes**
- **Choosing the wrong type** for the protocol (HTTP vs TCP). ⚠ type matrix not read.

**See it, go deeper**
- 📘 [Load balancing overview](https://docs.cloud.google.com/load-balancing/docs/load-balancing-overview) — overview · free · ~10 min

**Think it through** — HTTP traffic from the world to services in several regions. Which family?

**Quiz**

<details><summary>Q1 — Two families?</summary>

Application and network load balancers.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

An external application load balancer (⚠ confirm type in the matrix).
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Load balancing overview](https://docs.cloud.google.com/load-balancing/docs/load-balancing-overview) · official (read 2026-12-13)

---
← [Hybrid connectivity: Cloud VPN and Interconnect](hybrid-vpn-interconnect.md) · → [Cloud DNS and Cloud NAT](cloud-dns-nat.md)
