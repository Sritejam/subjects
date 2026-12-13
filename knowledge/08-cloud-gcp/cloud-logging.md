# Cloud Logging: router, sinks, buckets, Log Analytics

*Logs are routed to buckets by default; sinks send them elsewhere.*

```mermaid
flowchart LR
  L["log entries"] --> R["router"] --> B["log bucket"]
  R --> S["sink: Storage / BigQuery / Pub/Sub"]
```

- **Cloud Logging routes log entries from Google Cloud, your apps and other clouds to destinations.**<sup>1</sup>
- **By default entries go to log buckets in the originating project, folder or organization.**<sup>1</sup>
- **Sinks route to custom buckets, Cloud Storage, BigQuery or Pub/Sub.**<sup>1</sup>
- **Logs Explorer is for troubleshooting; Observability Analytics for joining logs and traces and finding trends.**<sup>2</sup>

**Traps and failure modes**
- **Keeping all logs in the default bucket forever** costs money. ⚠ retention not read.

**See it, go deeper**
- 📘 [Routing](https://docs.cloud.google.com/logging/docs/routing/overview) — overview · free · ~10 min
- 📘 [Log Analytics](https://docs.cloud.google.com/logging/docs/log-analytics) — overview · free · ~10 min

**Think it through** — security wants all audit logs in BigQuery. How?

**Quiz**

<details><summary>Q1 — What does a sink do?</summary>

Routes log data to a destination.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A log sink to BigQuery.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Routing](https://docs.cloud.google.com/logging/docs/routing/overview) · official (read 2026-12-13)
2. Google Cloud — [Log Analytics](https://docs.cloud.google.com/logging/docs/log-analytics) · official (read 2026-12-13)

---
← [Cloud Monitoring: metrics, dashboards, alerts](cloud-monitoring.md) · → [Cloud Audit Logs](cloud-audit-logs.md)
