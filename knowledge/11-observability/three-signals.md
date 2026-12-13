# What observability is: the three signals

*Observability means you can ask new questions about a running system from the outside; logs, metrics and traces are the raw material.*

```mermaid
flowchart LR
  A["Application emits telemetry"] --> L["Logs: what happened"]
  A --> M["Metrics: how much, how often"]
  A --> T["Traces: the path of one request"]
```

- **Observability lets you understand a system from the outside** by asking questions without knowing its internals, including "unknown unknowns".<sup>1</sup>
- **Your code must be instrumented** to emit signals: traces, metrics and logs; that emitted data is called telemetry.<sup>1</sup>
- **Monitoring and alerting tell you when something is broken or about to break;** dashboards answer basic questions about the service; telemetry also supports retrospective debugging.<sup>2</sup>
- **White-box monitoring uses internals** (metrics, logs, handlers that emit statistics); **black-box monitoring tests externally visible behaviour** as a user would.<sup>2</sup>
- **Alerts go to a human** as a ticket, email or page, depending on urgency.<sup>2</sup>

**Traps and failure modes**
- **Dashboards full of metrics nobody asks questions of.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Observability primer](https://opentelemetry.io/docs/concepts/observability-primer/) — read the first sections · free · ~10 min

**Think it through** — users say checkout is slow but all your servers show normal CPU. Which signal first, and why?

**Quiz**

<details><summary>Q1 — Name the three signals.</summary>

Logs, metrics, traces.<sup>1</sup>
</details>

<details><summary>Q2 — White-box vs black-box?</summary>

Internal metrics vs external user-like probes.<sup>2</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

Traces show where one slow request spends time across services; metrics tell how widespread it is.
</details>

**Sources** · checked 2026-12-13
1. OpenTelemetry — [Observability primer](https://opentelemetry.io/docs/concepts/observability-primer/) · official (CNCF project)
2. Google SRE book — [Monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/) · official (Google)

---
→ [Logs: structure, levels, what not to log](logs.md)
