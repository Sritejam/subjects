# Designing a rate limiter

*A counter per client per window, kept somewhere fast and shared.*

```mermaid
flowchart LR
  C["Client"] --> LB["Load balancer"] --> A["App"] --> X["Store / cache / queue"]
```

- **Where.** At the edge or gateway so rejected calls are cheap; see [Rate limiting](rate-limiting-load-shedding.md) ⚠ design exercise from this chapter's notes, not an official source.
- **State.** Counters in a shared fast store such as Redis ([Redis](../03-data/redis-beyond-caching.md)) ⚠ design exercise from this chapter's notes, not an official source.
- **Races.** Concurrent increments need atomic operations or locks ([Locks](locks-leases-fencing.md)) ⚠ design exercise from this chapter's notes, not an official source.
- **Answer.** Reject with 429 and tell clients when to retry ([Retries](retries-backoff-circuit-breakers.md)) ⚠ design exercise from this chapter's notes, not an official source.

**Traps and failure modes**
- **Designing before estimating.** Do the numbers first. See [Estimation](back-of-envelope-estimation.md).

**See it, go deeper**
- 📘 [Google Cloud Well-Architected Framework](https://docs.cloud.google.com/architecture/framework) — check your design against the pillars · free · ~10 min

**Think it through** — two gateway servers each count a client separately. What goes wrong?

**Quiz**

<details><summary>Q1 — Which building blocks does it combine?</summary>

See the bullets; each links a chapter note.
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

The client gets twice the limit; counters must be shared or partitioned by client.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Well-Architected Framework](https://docs.cloud.google.com/architecture/framework) · official

---
← [Designing a URL shortener](design-url-shortener.md) · → [Designing a chat app](design-chat-app.md)
