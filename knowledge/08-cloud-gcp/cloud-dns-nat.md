# Cloud DNS and Cloud NAT

*Names in, outbound translation out.*

```mermaid
flowchart LR
  Z["Cloud DNS zone"] --> R["name → IP"]
  V["VM no external IP"] --> N["Cloud NAT"] --> I["internet"]
```

- **Cloud DNS publishes your zones to global DNS** without you running DNS servers.**<sup>1</sup>
- **A public zone is visible to the internet; a private zone only from VPC networks you specify.**<sup>1</sup>
- **Cloud NAT provides address translation for outbound traffic** from VMs without external IPs.<sup>2</sup>
- **It translates established inbound responses only,** and a gateway is created per region of the subnets served.<sup>2</sup>

**Traps and failure modes**
- **Expecting NAT to allow inbound connections.**<sup>2</sup>

**See it, go deeper**
- 📘 [Cloud DNS](https://docs.cloud.google.com/dns/docs/overview) — overview · free · ~10 min
- 📘 [Cloud NAT](https://docs.cloud.google.com/nat/docs/overview) — overview · free · ~10 min

**Think it through** — private VMs must download updates from the internet. Which service?

**Quiz**

<details><summary>Q1 — Private zone visibility?</summary>

Only from the VPCs you choose.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Cloud NAT.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Cloud DNS](https://docs.cloud.google.com/dns/docs/overview) · official (read 2026-12-13)
2. Google Cloud — [Cloud NAT](https://docs.cloud.google.com/nat/docs/overview) · official (read 2026-12-13)

---
← [Load balancing on Google Cloud](load-balancing-gcp.md) · → [Private access to Google APIs and services](private-google-access.md)
