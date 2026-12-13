# Traces and context propagation

*A trace follows one request through many services as a tree of spans; context propagation is what carries the trace id between them.*

```mermaid
flowchart TB
  R["root span: API call"] --> A["child span: auth"]
  R --> B["child span: database"]
```

- **A trace is the path of a request through your application,** essential for monoliths and service meshes alike.<sup>1</sup>
- **It is made of spans.** Every span carries the trace id; a child span also carries a parent id equal to its parent's span id; the root has none.<sup>1</sup>
- **Context propagation lets signals be correlated** wherever they are generated and builds causal information across process and network boundaries.<sup>2</sup>
- **Sampled vs not sampled:** a sampled trace or span is processed and exported; the rest is dropped.<sup>3</sup>
- **Sampling controls cost and volume.** ⚠ head vs tail sampling detail not captured.

**Traps and failure modes**
- **Broken propagation at one hop** splits a trace in two. ⚠ our guidance.

**See it, go deeper**
- 📘 [Traces](https://opentelemetry.io/docs/concepts/signals/traces/) — spans example · free · ~10 min
- 📘 [Context propagation](https://opentelemetry.io/docs/concepts/context-propagation/) — what travels · free · ~10 min

**Think it through** — a trace shows a 3 s request but a gap of 2.5 s with no child span. What does it suggest?

**Quiz**

<details><summary>Q1 — What links child to parent spans?</summary>

The parent id equals the parent's span id.<sup>1</sup>
</details>

<details><summary>Q2 — What does propagation enable?</summary>

Correlating signals across services.<sup>2</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

Time spent in code or an uninstrumented dependency between spans; instrument that part.
</details>

**Sources** · checked 2026-12-13
1. OpenTelemetry — [Traces](https://opentelemetry.io/docs/concepts/signals/traces/) · official (CNCF project)
2. OpenTelemetry — [Context propagation](https://opentelemetry.io/docs/concepts/context-propagation/) · official (CNCF project)
3. OpenTelemetry — [Sampling](https://opentelemetry.io/docs/concepts/sampling/) · official (CNCF project)

---
← [Metrics: the four golden signals](metrics-golden-signals.md) · → [OpenTelemetry and the Collector](opentelemetry-collector.md)
