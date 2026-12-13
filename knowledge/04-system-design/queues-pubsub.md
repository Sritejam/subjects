# Queues and pub/sub

*Put a message buffer between services so they run at their own pace; the price is delivery semantics you must design for (duplicates, ordering).*

```mermaid
flowchart LR
  P["Publisher"] --> T["Topic"] --> S1["Subscriber A"]
  T --> S2["Subscriber B"]
```

- **Pub/Sub is an asynchronous, scalable messaging service** that decouples producers from consumers.<sup>1</sup>
- **Publishers broadcast events without regard to how or when they are processed;** with RPCs the caller must wait.<sup>1</sup>
- **Typical latencies are around 100 ms,** and tasks can be distributed over many workers.<sup>1</sup>
- **Redelivery:** with exactly-once enabled, no redelivery after a successful ack or while a message is outstanding (until the ack deadline); subscribers can tell whether an ack succeeded.<sup>2</sup>
- **Ack on time and keep progress state** to avoid duplicate work when an ack fails.<sup>2</sup>
- **Back-pressure:** a queue absorbs bursts and shows lag. ⚠ not sourced.

**Traps and failure modes**
- **Assuming exactly-once everywhere.** Design handlers to be idempotent. ⚠ our guidance.

**See it, go deeper**
- 📘 [What is Pub/Sub](https://docs.cloud.google.com/pubsub/docs/overview) — use cases · free · ~10 min
- 📘 [Exactly-once delivery](https://docs.cloud.google.com/pubsub/docs/exactly-once-delivery) — semantics · free · ~10 min

**Think it through** — an order service calls email and billing directly; when email is down orders fail. How does a queue help?

**Quiz**

<details><summary>Q1 — What does pub/sub decouple?</summary>

Services producing messages from those processing them.<sup>1</sup>
</details>

<details><summary>Q2 — When does redelivery stop?</summary>

After a successful ack.<sup>2</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

Publish an order event; email and billing consume at their pace, so email outages delay but do not break orders.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [What is Pub/Sub](https://docs.cloud.google.com/pubsub/docs/overview) · official
2. Google Cloud — [Exactly-once delivery](https://docs.cloud.google.com/pubsub/docs/exactly-once-delivery) · official

---
← [Caching in system design](caching-in-design.md) · → [Microservices vs monolith](microservices-vs-monolith.md)
