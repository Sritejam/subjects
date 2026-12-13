# Perimeter: IAP, Cloud Armor, Secure Web Proxy

*Check identity at the app, filter attacks at the edge, and govern outbound web traffic.*

```mermaid
flowchart LR
  U["user"] --> A["Cloud Armor"] --> I["IAP"] --> App["app"]
  App --> P["Secure Web Proxy"] --> W["internet"]
```

- **IAP is a central authorisation layer for HTTPS apps,** using application-level access control instead of network firewalls.<sup>1</sup>
- **Cloud Armor protects against DDoS and application attacks such as XSS and SQL injection.**<sup>2</sup>
- **Armor security policies are ordered rule collections applied to requests;** some features need global external Application Load Balancers.<sup>2</sup>
- **Secure Web Proxy secures outbound HTTP/HTTPS traffic** as a mandatory checkpoint for sites outside the organisation.<sup>3</sup>

**Traps and failure modes**
- **Relying on the network edge alone** when the app is reachable by identity. ⚠ our guidance.

**See it, go deeper**
- 📘 [IAP](https://docs.cloud.google.com/iap/docs/concepts-overview) — overview · free · ~10 min
- 📘 [Cloud Armor](https://docs.cloud.google.com/armor/docs/cloud-armor-overview) — overview · free · ~10 min
- 📘 [Secure Web Proxy](https://docs.cloud.google.com/secure-web-proxy/docs/overview) — overview · free · ~10 min

**Think it through** — an internal admin app must be reachable only by employees from anywhere. Which service?

**Quiz**

<details><summary>Q1 — What does Cloud Armor block?</summary>

DDoS and application attacks.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

IAP.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [IAP](https://docs.cloud.google.com/iap/docs/concepts-overview) · official (read 2026-12-13)
2. Google Cloud — [Cloud Armor](https://docs.cloud.google.com/armor/docs/cloud-armor-overview) · official (read 2026-12-13)
3. Google Cloud — [Secure Web Proxy](https://docs.cloud.google.com/secure-web-proxy/docs/overview) · official (read 2026-12-13)

---
← [Regions, zones and Network Service Tiers](regions-zones-network-tiers.md) · → [VPC Service Controls and Access Context Manager](vpc-service-controls.md)
