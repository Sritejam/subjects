# Cost-aware design

*Treat cost as a requirement from the start: cloud cost is pay-as-you-go, so design choices show up directly on the bill.*

```mermaid
flowchart LR
  D["design choice"] --> U["resource use"] --> B["bill"]
```

- **Cost models differ:** on-premises has CapEx and OpEx with depreciated assets; cloud is consumption-based.<sup>1</sup>
- **The cost pillar gives principles and recommendations for optimising workloads in Google Cloud.**<sup>1</sup>
- **Autoscaling can cut cost** by removing unused resources at low load.<sup>2</sup>
- **Quotas cap spend** on specific resources by project.<sup>3</sup>

**Traps and failure modes**
- **Over-provisioning "just in case".** ⚠ our guidance.

**See it, go deeper**
- 📘 [Cost optimization pillar](https://docs.cloud.google.com/architecture/framework/cost-optimization) — principles · free · ~15 min

**Think it through** — a batch job runs 2 hours nightly on servers kept on all day. What do you change?

**Quiz**

<details><summary>Q1 — Which cost classes does on-prem have?</summary>

CapEx and OpEx.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Run on autoscaled or on-demand capacity only during the job.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Cost optimization pillar](https://docs.cloud.google.com/architecture/framework/cost-optimization) · official
2. Google Cloud — [Performance optimization pillar](https://docs.cloud.google.com/architecture/framework/performance-optimization) · official
3. Google Cloud — [Manage traffic and load](https://docs.cloud.google.com/architecture/rate-limiting-strategies-techniques) · official

---
← [Cascading failures](cascading-failures.md) · → [Designing a URL shortener](design-url-shortener.md)
