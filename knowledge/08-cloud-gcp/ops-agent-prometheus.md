# Ops Agent and Managed Service for Prometheus

*Collect telemetry from VMs and Prometheus-style workloads.*

```mermaid
flowchart LR
  V["VM"] --> O["Ops Agent"] --> M["Monitoring + Logging"]
```

- **The Ops Agent is the primary agent for telemetry from Compute Engine VMs,** combining logs, metrics and traces.<sup>1</sup>
- **It uses Fluent Bit for logs and the OpenTelemetry Collector for metrics and traces.**<sup>1</sup>
- **Managed Service for Prometheus is a fully managed, multi-cloud solution** querying with PromQL and keeping data for 24 months.<sup>2</sup>

**Traps and failure modes**
- **Running VMs without an agent** leaves memory and app metrics invisible. ⚠ our reading.

**See it, go deeper**
- 📘 [Ops Agent](https://docs.cloud.google.com/stackdriver/docs/solutions/agents/ops-agent) — overview · free · ~10 min
- 📘 [Managed Prometheus](https://docs.cloud.google.com/stackdriver/docs/managed-prometheus) — overview · free · ~10 min

**Think it through** — a team already has Grafana dashboards using PromQL. Which service keeps them?

**Quiz**

<details><summary>Q1 — What does the Ops Agent combine?</summary>

Logs, metrics and traces collection.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Managed Service for Prometheus.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Ops Agent](https://docs.cloud.google.com/stackdriver/docs/solutions/agents/ops-agent) · official (read 2026-12-13)
2. Google Cloud — [Managed Prometheus](https://docs.cloud.google.com/stackdriver/docs/managed-prometheus) · official (read 2026-12-13)

---
← [Cloud Audit Logs](cloud-audit-logs.md) · → [Network telemetry: VPC Flow Logs, Packet Mirroring, Cloud IDS](network-telemetry.md)
