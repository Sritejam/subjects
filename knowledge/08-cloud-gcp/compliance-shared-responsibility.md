# Compliance: shared responsibility, Assured Workloads, Access Transparency

*Who secures what, and how regulated data stays bounded.*

```mermaid
flowchart LR
  G["Google: platform"] --- C["you: data, config, access"]
```

- **Understanding shared responsibility is essential to protecting data and workloads on Google Cloud.**<sup>1</sup>
- **Google adds "shared fate": partnering with customers on security challenges.**<sup>1</sup>
- **Assured Workloads configures sovereign data and access boundaries** with residency and access controls for regulated workloads.<sup>2</sup>
- **Access Approval lets you authorise Google personnel access to customer data; Access Transparency shows when it happened.**<sup>3</sup>

**Traps and failure modes**
- **Assuming the cloud provider handles configuration.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Shared responsibility and shared fate](https://docs.cloud.google.com/architecture/framework/security/shared-responsibility-shared-fate) — overview · free · ~10 min
- 📘 [Assured Workloads](https://docs.cloud.google.com/assured-workloads/docs/overview) — overview · free · ~10 min
- 📘 [Access Transparency](https://docs.cloud.google.com/assured-workloads/access-transparency/docs/overview) — overview · free · ~10 min

**Think it through** — an auditor asks when Google staff touched your data. Which feature?

**Quiz**

<details><summary>Q1 — What does Assured Workloads give?</summary>

A data and access boundary for regulated workloads.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Access Transparency.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Shared responsibility and shared fate](https://docs.cloud.google.com/architecture/framework/security/shared-responsibility-shared-fate) · official (read 2026-12-13)
2. Google Cloud — [Assured Workloads](https://docs.cloud.google.com/assured-workloads/docs/overview) · official (read 2026-12-13)
3. Google Cloud — [Access Transparency](https://docs.cloud.google.com/assured-workloads/access-transparency/docs/overview) · official (read 2026-12-13)

---
← [Securing AI workloads](securing-ai-workloads-gcp.md) · → [Cloud Monitoring: metrics, dashboards, alerts](cloud-monitoring.md)
