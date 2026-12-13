# Designing a chat app

*Real-time delivery to online users, durable history for offline ones.*

```mermaid
flowchart LR
  C["Client"] --> LB["Load balancer"] --> A["App"] --> X["Store / cache / queue"]
```

- **Delivery.** A persistent connection per online user; route messages through a pub/sub layer ([Queues](queues-pubsub.md)) ⚠ design exercise from this chapter's notes, not an official source.
- **History.** Store messages durably, partitioned by conversation ([Sharding](sharding-consistent-hashing.md)) ⚠ design exercise from this chapter's notes, not an official source.
- **Presence and sessions.** Keep connection state outside app servers ([State](state-stateless-sessions.md)) ⚠ design exercise from this chapter's notes, not an official source.
- **Ordering.** Per-conversation order needs a single writer or sequence numbers ⚠ design exercise from this chapter's notes, not an official source.

**Traps and failure modes**
- **Designing before estimating.** Do the numbers first. See [Estimation](back-of-envelope-estimation.md).

**See it, go deeper**
- 📘 [Google Cloud Well-Architected Framework](https://docs.cloud.google.com/architecture/framework) — check your design against the pillars · free · ~10 min

**Think it through** — a user is offline when a message arrives. How do they still get it?

**Quiz**

<details><summary>Q1 — Which building blocks does it combine?</summary>

See the bullets; each links a chapter note.
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

It is stored durably and delivered (or fetched) on reconnect.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Well-Architected Framework](https://docs.cloud.google.com/architecture/framework) · official

---
← [Designing a rate limiter](design-rate-limiter.md) · → [Designing a news feed](design-news-feed.md)
