# Retries, backoff and circuit breakers

*Retry transient errors, but with growing waits and a limit, and stop calling a dependency that is clearly down.*

```mermaid
stateDiagram-v2
  [*] --> Closed
  Closed --> Open: failures pass threshold
  Open --> HalfOpen: after wait
  HalfOpen --> Closed: probe succeeds
  HalfOpen --> Open: probe fails
```

- **Transient errors** (throttling, brief network loss, temporary unavailability) are worth retrying.<sup>1</sup>
- **Exponential backoff increases the wait between attempts;** without it frequent retries degrade the service.<sup>1</sup>
- **Retried operations should be idempotent:** many calls have the same effect as one.<sup>1</sup>
- **A circuit breaker stops a caller from repeating calls that keep failing,** like an electrical breaker interrupting current.<sup>2</sup>
- **Without it, timeouts cascade** through synchronous microservice calls.<sup>2</sup>
- **Jitter (randomised waits)** avoids synchronised retries. ⚠ not captured from the pages read.

**Traps and failure modes**
- **Retry at every layer.** Multiplies load. ⚠ our guidance.

**See it, go deeper**
- 📘 [Retry with backoff](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/retry-backoff.html) — pattern page · free · ~10 min
- 📘 [Circuit breaker](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/circuit-breaker.html) — states and use · free · ~10 min

**Think it through** — a payment service times out for 2 minutes and every caller retries instantly. What happens, and what 3 changes?

**Quiz**

<details><summary>Q1 — Why idempotent?</summary>

So a retried call does not repeat the effect.<sup>1</sup>
</details>

<details><summary>Q2 — What does an open breaker do?</summary>

Fails fast without calling the dependency.<sup>2</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

Retry storm worsens it. Add backoff with jitter, a retry cap, and a circuit breaker; make payment calls idempotent.
</details>

**Sources** · checked 2026-12-13
1. AWS — [Retry with backoff](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/retry-backoff.html) · official
2. AWS — [Circuit breaker](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/circuit-breaker.html) · official

---
← [Rate limiting and load shedding](rate-limiting-load-shedding.md) · → [Cascading failures](cascading-failures.md)
