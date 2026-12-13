# VPC Service Controls and Access Context Manager

*A perimeter around data services that holds even if IAM is misconfigured.*

```mermaid
flowchart LR
  IN["inside perimeter"] -.->|"blocked"| OUT["outside"]
```

- **VPC Service Controls creates service perimeters around services such as Cloud Storage and BigQuery.**<sup>1</sup>
- **Perimeters reduce data exfiltration by controlling access by context such as identity and network origin.**<sup>1</sup>
- **They add a defence layer independent of IAM.**<sup>1</sup>
- **Access Context Manager defines access levels (device, IP, identity) and service perimeters in an organisation-wide access policy.**<sup>2</sup>
- **Resources within a perimeter exchange data freely but cannot export outside it.**<sup>2</sup>

**Traps and failure modes**
- **Assuming IAM alone prevents exfiltration:** a permitted user can still copy data out. ⚠ our reading.

**See it, go deeper**
- 📘 [VPC Service Controls](https://docs.cloud.google.com/vpc-service-controls/docs/overview) — overview · free · ~10 min
- 📘 [Access Context Manager](https://docs.cloud.google.com/access-context-manager/docs/overview) — overview · free · ~10 min

**Think it through** — an admin with valid IAM tries to copy a dataset to a personal project. What blocks it?

**Quiz**

<details><summary>Q1 — Is it independent of IAM?</summary>

Yes.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A service perimeter.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [VPC Service Controls](https://docs.cloud.google.com/vpc-service-controls/docs/overview) · official (read 2026-12-13)
2. Google Cloud — [Access Context Manager](https://docs.cloud.google.com/access-context-manager/docs/overview) · official (read 2026-12-13)

---
← [Perimeter: IAP, Cloud Armor, Secure Web Proxy](perimeter-iap-armor-swp.md) · → [Encryption and keys: default, CMEK, EKM](encryption-keys.md)
