# VPC networks, subnets and IP addresses

*A virtual network inside Google's own network; subnets are regional.*

```mermaid
flowchart TD
  V["VPC (global)"] --> S1["subnet region A"]
  V --> S2["subnet region B"]
```

- **A VPC network is a virtual version of a physical network** implemented inside Google's production network.<sup>1</sup>
- **It connects VMs, supports internal load balancers and connects to on-premises via VPN or Interconnect.**<sup>1</sup>
- **A network consists of subnets,** which are regional resources with IP ranges; a network needs at least one subnet to be usable.<sup>2</sup>
- **Custom-mode networks start with no subnets,** giving full control.<sup>2</sup>
- **Resources have internal or external addresses that let them communicate** with Google Cloud, on-premises or the internet.<sup>3</sup>

**Traps and failure modes**
- **Overlapping IP ranges** block later peering or hybrid links. ⚠ our guidance.

**See it, go deeper**
- 📘 [VPC](https://docs.cloud.google.com/vpc/docs/vpc) — overview · free · ~10 min
- 📘 [Subnets](https://docs.cloud.google.com/vpc/docs/subnets) — overview · free · ~10 min
- 📘 [IP addresses](https://docs.cloud.google.com/vpc/docs/ip-addresses) — overview · free · ~10 min

**Think it through** — you plan a VPN to the office later. What do you design now?

**Quiz**

<details><summary>Q1 — Are subnets global or regional?</summary>

Regional.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Non-overlapping IP ranges.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [VPC](https://docs.cloud.google.com/vpc/docs/vpc) · official (read 2026-12-13)
2. Google Cloud — [Subnets](https://docs.cloud.google.com/vpc/docs/subnets) · official (read 2026-12-13)
3. Google Cloud — [IP addresses](https://docs.cloud.google.com/vpc/docs/ip-addresses) · official (read 2026-12-13)

---
← [Moving and backing up data](moving-backing-up-data.md) · → [Firewall rules and Cloud NGFW policies](firewall-rules.md)
