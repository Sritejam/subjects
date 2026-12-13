# Designing a URL shortener

*Short code in, long URL out: a read-heavy key-value problem.*

```mermaid
flowchart LR
  C["Client"] --> LB["Load balancer"] --> A["App"] --> X["Store / cache / queue"]
```

- **Estimate.** Reads far outnumber writes; size storage from links × bytes per link ⚠ design exercise from this chapter's notes, not an official source.
- **Store.** A key-value lookup by short code; see [Database types](../03-data/db-types.md) ⚠ design exercise from this chapter's notes, not an official source.
- **Speed.** Cache hot codes ([Caching](../03-data/caching.md)) and serve redirects near users ([CDNs](cdns.md)) ⚠ design exercise from this chapter's notes, not an official source.
- **Code generation.** Avoid collisions with unique ids or a counter; shard by code ([Sharding](sharding-consistent-hashing.md)) ⚠ design exercise from this chapter's notes, not an official source.

**Traps and failure modes**
- **Designing before estimating.** Do the numbers first. See [Estimation](back-of-envelope-estimation.md).

**See it, go deeper**
- 📘 [Google Cloud Well-Architected Framework](https://docs.cloud.google.com/architecture/framework) — check your design against the pillars · free · ~10 min

**Think it through** — a link goes viral and one code gets 50,000 reads per second. Which two blocks absorb it?

**Quiz**

<details><summary>Q1 — Which building blocks does it combine?</summary>

See the bullets; each links a chapter note.
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A cache in front of the store and CDN/edge caching of the redirect.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Well-Architected Framework](https://docs.cloud.google.com/architecture/framework) · official

---
← [Cost-aware design](cost-aware-design.md) · → [Designing a rate limiter](design-rate-limiter.md)
