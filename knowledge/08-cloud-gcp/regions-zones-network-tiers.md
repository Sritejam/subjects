# Regions, zones and Network Service Tiers

*Where to run, and how traffic gets there.*

```mermaid
flowchart LR
  R["region"] --> Z1["zone"]
  R --> Z2["zone"]
```

- **Products are served from regional failure domains** with SLAs, in locations worldwide.<sup>1</sup>
- **You choose where to locate applications for latency, availability and durability.**<sup>1</sup>
- **Network Service Tiers: Premium uses Google's backbone; Standard uses regular ISP networks.**<sup>2</sup>
- **Premium optimises performance; Standard optimises cost.**<sup>2</sup>

**Traps and failure modes**
- **Single zone deployments** fail with the zone. ⚠ our guidance.

**See it, go deeper**
- 📘 [Geography and regions](https://docs.cloud.google.com/docs/geography-and-regions) — overview · free · ~10 min
- 📘 [Network tiers](https://docs.cloud.google.com/network-tiers/docs/overview) — overview · free · ~10 min

**Think it through** — a cost-sensitive batch app with tolerant users. Which tier?

**Quiz**

<details><summary>Q1 — Premium vs Standard?</summary>

Performance vs cost.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Standard.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Geography and regions](https://docs.cloud.google.com/docs/geography-and-regions) · official (read 2026-12-13)
2. Google Cloud — [Network tiers](https://docs.cloud.google.com/network-tiers/docs/overview) · official (read 2026-12-13)

---
← [Private access to Google APIs and services](private-google-access.md) · → [Perimeter: IAP, Cloud Armor, Secure Web Proxy](perimeter-iap-armor-swp.md)
