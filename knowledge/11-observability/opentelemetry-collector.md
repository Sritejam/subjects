# OpenTelemetry and the Collector

*One vendor-neutral standard for emitting telemetry and a pipeline that receives, processes and forwards it to any backend.*

```mermaid
flowchart LR
  A["apps (SDKs)"] --> C["Collector:<br/>receive · process · export"] --> B1["backend A"]
  C --> B2["backend B"]
```

- **OpenTelemetry is the mechanism by which code is instrumented** so a system becomes observable.<sup>1</sup>
- **The Collector is a vendor-agnostic way to receive, process and export telemetry data.**<sup>2</sup>
- **It removes the need for multiple agents** and is one codebase deployable as an agent or a collector for traces, metrics and logs.<sup>2</sup>
- **You can send directly from services to a backend,** or via a collector when you want central processing. ⚠ criteria not captured.

**Traps and failure modes**
- **Locking instrumentation to one vendor's SDK.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Collector](https://opentelemetry.io/docs/collector/) — when to use one · free · ~10 min

**Think it through** — you want to switch monitoring vendors without touching application code. What helps?

**Quiz**

<details><summary>Q1 — What does the Collector do?</summary>

Receives, processes and exports telemetry vendor-neutrally.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

OpenTelemetry instrumentation plus a Collector: change only its exporter.
</details>

**Sources** · checked 2026-12-13
1. OpenTelemetry — [Observability primer](https://opentelemetry.io/docs/concepts/observability-primer/) · official (CNCF project)
2. OpenTelemetry — [Collector](https://opentelemetry.io/docs/collector/) · official (CNCF project)

---
← [Traces and context propagation](traces-context.md) · → [SLIs, SLOs and error budgets](slis-slos-error-budgets.md)
