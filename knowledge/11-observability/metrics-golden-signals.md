# Metrics: the four golden signals

*Metrics are cheap numbers over time; if you can only watch four, watch latency, traffic, errors and saturation.*

```mermaid
flowchart LR
  S["Service"] --- L["Latency"] --- T["Traffic"] --- E["Errors"] --- Sa["Saturation"]
```

- **A metric is a measurement captured at runtime;** a metric event holds the value, the time and metadata.<sup>1</sup>
- **Request metrics are key indicators of availability and performance;** custom metrics link them to user or business impact.<sup>1</sup>
- **Dashboards should normally include some form of the four golden signals.**<sup>2</sup>
- **The four are latency, traffic, errors and saturation.** ⚠ the individual definitions were not captured from the page text read.
- **Instrument by creating metric instruments from a Meter,** and export them to a consumer.<sup>1</sup>
- **Counters vs gauges vs histograms:** ⚠ not captured; see the OpenTelemetry metrics page.

**Traps and failure modes**
- **Averages hide slow tails.** Use percentiles or histograms. ⚠ our guidance (SLO chapter measures percentiles).

**See it, go deeper**
- 📘 [OpenTelemetry metrics](https://opentelemetry.io/docs/concepts/signals/metrics/) — components · free · ~10 min

**Think it through** — average latency is fine but customers complain. What do you look at?

**Quiz**

<details><summary>Q1 — Name the four golden signals.</summary>

Latency, traffic, errors, saturation.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Latency percentiles (p95/p99); averages hide the slow tail.
</details>

**Sources** · checked 2026-12-13
1. OpenTelemetry — [Metrics](https://opentelemetry.io/docs/concepts/signals/metrics/) · official (CNCF project)
2. Google SRE book — [Monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/) · official (Google)

---
← [Logs: structure, levels, what not to log](logs.md) · → [Traces and context propagation](traces-context.md)
