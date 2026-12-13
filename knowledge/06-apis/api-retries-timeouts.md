# Retries, timeouts and backoff

*Callers must decide how long to wait and when to retry; done wrong, retries turn a slow service into a dead one.*

```mermaid
flowchart LR
  C["call"] --> T{"timeout?"}
  T -->|"no"| OK["ok"]
  T -->|"yes"| B["wait (backoff + jitter)"] --> C
```

- **No matter how good the balancing, some part of the system will eventually be overloaded;** handle it gracefully.<sup>1</sup>
- **Servers redirect, serve degraded results, or return resource errors;** clients should handle those errors transparently.<sup>1</sup>
- **Retry only idempotent calls** (see [Idempotency](idempotency-request-ids.md)) and with backoff; details in [Retries, backoff and circuit breakers](../04-system-design/retries-backoff-circuit-breakers.md).
- **Set a timeout on every call** and a retry budget. ⚠ not captured from the page read.

**Traps and failure modes**
- **No timeout:** a hung dependency holds your threads. ⚠ our guidance.

**See it, go deeper**
- 📘 [SRE: handling overload](https://sre.google/sre-book/handling-overload/) — client-side behaviour · free · ~20 min

**Think it through** — your service retries 3 times per call and depends on a service with 5 s timeouts. Under outage, what load multiplies?

**Quiz**

<details><summary>Q1 — What should clients do with resource errors?</summary>

Handle them gracefully, retrying with care.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Each user call becomes up to 3 slow calls; use fewer retries, backoff and a circuit breaker.
</details>

**Sources** · checked 2026-12-13
1. Google SRE book — [Handling overload](https://sre.google/sre-book/handling-overload/) · official (Google)

---
← [Idempotency and request IDs](idempotency-request-ids.md)
