# Designing a notification system

*Many producers, several channels (push, email, SMS), unreliable providers.*

```mermaid
flowchart LR
  C["Client"] --> LB["Load balancer"] --> A["App"] --> X["Store / cache / queue"]
```

- **Queue.** Producers publish events; workers per channel consume ([Queues](queues-pubsub.md)) ⚠ design exercise from this chapter's notes, not an official source.
- **Retries.** Provider failures need backoff and idempotent sends ([Retries](retries-backoff-circuit-breakers.md)) ⚠ design exercise from this chapter's notes, not an official source.
- **Limits.** Rate-limit per user and per provider ([Rate limiting](rate-limiting-load-shedding.md)) ⚠ design exercise from this chapter's notes, not an official source.
- **Duplicates.** At-least-once delivery means dedupe by notification id ⚠ design exercise from this chapter's notes, not an official source.

**Traps and failure modes**
- **Designing before estimating.** Do the numbers first. See [Estimation](back-of-envelope-estimation.md).

**See it, go deeper**
- 📘 [Google Cloud Well-Architected Framework](https://docs.cloud.google.com/architecture/framework) — check your design against the pillars · free · ~10 min

**Think it through** — the email provider is down for an hour. What should happen to the messages?

**Quiz**

<details><summary>Q1 — Which building blocks does it combine?</summary>

See the bullets; each links a chapter note.
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

They wait in the queue and are retried with backoff; a breaker avoids hammering the provider.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Well-Architected Framework](https://docs.cloud.google.com/architecture/framework) · official

---
← [Designing a news feed](design-news-feed.md) · → [Designing a key-value store](design-key-value-store.md)
