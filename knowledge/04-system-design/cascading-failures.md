# Cascading failures

*One overloaded replica fails, its load shifts to the others, they fail too: a domino effect fed by positive feedback.*

```mermaid
flowchart LR
  A["one replica overloaded"] --> B["fails"] --> C["load shifts to others"] --> D["they overload"] --> A
```

- **A cascading failure grows over time through positive feedback.**<sup>1</sup>
- **Example:** a replica fails from overload, raising load and failure odds on the remaining replicas until all fail.<sup>1</sup>
- **Server overload is the most common cause;** most cascades are variations of it.<sup>1</sup>
- **Overloaded frontends run out of resources, crash or miss deadlines,** which makes it worse.<sup>1</sup>
- **Defences are the earlier notes:** [load shedding](rate-limiting-load-shedding.md), [backoff and breakers](retries-backoff-circuit-breakers.md), capacity planning. ⚠ detail not captured.

**Traps and failure modes**
- **Restarting everything at once** under load. ⚠ our guidance.

**See it, go deeper**
- 📘 [SRE: addressing cascading failures](https://sre.google/sre-book/addressing-cascading-failures/) — causes and designs · free · ~30 min

**Think it through** — at peak, two of five servers crash. Why might adding the five back together crash them again?

**Quiz**

<details><summary>Q1 — What drives a cascade?</summary>

Positive feedback, most often from overload.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Full load hits cold servers at once; bring them back gradually while shedding load.
</details>

**Sources** · checked 2026-12-13
1. Google SRE book — [Addressing cascading failures](https://sre.google/sre-book/addressing-cascading-failures/) · official (Google)

---
← [Retries, backoff and circuit breakers](retries-backoff-circuit-breakers.md) · → [Cost-aware design](cost-aware-design.md)
