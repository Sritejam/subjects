# SLIs, SLOs and error budgets

*Pick the few measurements users feel (SLIs), promise a level (SLO), and treat the gap to 100% as a budget you may spend on change.*

```mermaid
flowchart LR
  I["SLI: measured"] --> O["SLO: target, e.g. 99.9%"] --> B["error budget = 100% - SLO"]
```

- **An SLI is a carefully defined quantitative measure of service level,** commonly latency, error rate and throughput.<sup>1</sup>
- **Measurements are aggregated** over a window into a rate, average or percentile.<sup>1</sup>
- **An SLO is the target for an SLI;** an SLA is the agreement with consequences. The terms are often confused.<sup>1</sup>
- **You cannot manage a service without knowing which behaviours matter** and how to measure them.<sup>1</sup>
- **100% is the wrong target:** past a point more reliability hurts users, because it slows features and raises cost.<sup>2</sup>
- **Error budget:** the allowed unreliability. ⚠ the term itself was not captured from the text read.

**Traps and failure modes**
- **Setting SLOs from what the system does today** rather than what users need. ⚠ our guidance.

**See it, go deeper**
- 📘 [SRE: service level objectives](https://sre.google/sre-book/service-level-objectives/) — terminology · free · ~20 min
- 📘 [SRE: embracing risk](https://sre.google/sre-book/embracing-risk/) — why not 100% · free · ~15 min

**Think it through** — a service at 99.99% availability ships one feature a quarter because every change is "too risky". What would you propose?

**Quiz**

<details><summary>Q1 — SLI vs SLO?</summary>

Measurement vs target.<sup>1</sup>
</details>

<details><summary>Q2 — Why not aim for 100%?</summary>

Cost and slower change outweigh the benefit past a point.<sup>2</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

Agree an SLO (say 99.9%) and use the error budget: when budget remains, ship faster.
</details>

**Sources** · checked 2026-12-13
1. Google SRE book — [Service level objectives](https://sre.google/sre-book/service-level-objectives/) · official (Google)
2. Google SRE book — [Embracing risk](https://sre.google/sre-book/embracing-risk/) · official (Google)

---
← [OpenTelemetry and the Collector](opentelemetry-collector.md) · → [Alerting on SLOs](alerting-on-slos.md)
