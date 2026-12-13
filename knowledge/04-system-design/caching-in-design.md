# Caching in system design

*Decide where to cache (browser, edge, app, database) and what staleness you accept; details live in the Data chapter.*

```mermaid
flowchart LR
  B["browser"] --> E["CDN edge"] --> A["app cache"] --> D["database"]
```

- **Performance optimisation trades performance against cost,** and can sometimes cut cost.<sup>1</sup>
- **Cache at several layers:** browser, edge ([CDNs](cdns.md)), application (see [Caching](../03-data/caching.md)), database.<sup>1</sup>
- **Each layer adds staleness risk** and an invalidation question.  ⚠ our guidance.
- **It is a continuous process** measured against real load.<sup>1</sup>

**Traps and failure modes**
- **Caching before measuring.** Add a cache for a measured hot spot. ⚠ our guidance.

**See it, go deeper**
- 📘 [Performance optimization pillar](https://docs.cloud.google.com/architecture/framework/performance-optimization) — principles · free · ~10 min

**Think it through** — the product page is slow only on sale days. Which cache layers help, and what do you accept?

**Quiz**

<details><summary>Q1 — Is performance work one-off?</summary>

No, continuous.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

CDN for static assets, app cache for product data; accept short staleness for prices unless they must be exact.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Performance optimization pillar](https://docs.cloud.google.com/architecture/framework/performance-optimization) · official

---
← [CDNs](cdns.md) · → [Queues and pub/sub](queues-pubsub.md)
