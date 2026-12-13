# Cloud Monitoring: metrics, dashboards, alerts

*Metrics collected for you, and alert policies on top.*

```mermaid
flowchart LR
  M["metrics"] --> P["alerting policy"] --> N["notification"]
```

- **Cloud Monitoring collects, stores and analyses metric data** about applications and Google Cloud services.<sup>1</sup>
- **Most Google Cloud services' metrics are collected automatically;** add Prometheus metrics or the Ops Agent for more.<sup>1</sup>
- **An alerting policy states when to alert and how;** it can watch metrics, logs or SQL query results.<sup>2</sup>
- **Matching conditions creates an alert and sends notifications.**<sup>2</sup> See [SLO alerting](../11-observability/alerting-on-slos.md).

**Traps and failure modes**
- **Alerting on causes (CPU) instead of user symptoms.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Monitoring overview](https://docs.cloud.google.com/monitoring/docs/monitoring-overview) — overview · free · ~10 min
- 📘 [Alerting](https://docs.cloud.google.com/monitoring/alerts) — overview · free · ~10 min

**Think it through** — which data can an alerting policy watch?

**Quiz**

<details><summary>Q1 — Three parts of alerting?</summary>

Policy, condition match, notification.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Metrics, logs or SQL query results.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Monitoring overview](https://docs.cloud.google.com/monitoring/docs/monitoring-overview) · official (read 2026-12-13)
2. Google Cloud — [Alerting](https://docs.cloud.google.com/monitoring/alerts) · official (read 2026-12-13)

---
← [Compliance: shared responsibility, Assured Workloads, Access Transparency](compliance-shared-responsibility.md) · → [Cloud Logging: router, sinks, buckets, Log Analytics](cloud-logging.md)
