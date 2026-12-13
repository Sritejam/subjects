# CDNs

*A CDN keeps copies of content at the edge near users so most requests never reach your servers; the catch is stale copies.*

```mermaid
flowchart LR
  U["User"] --> E["Edge cache"]
  E -->|"hit"| U
  E -->|"miss"| O["Origin server"] --> E
```

- **Cloud CDN serves content from Google's global edge network closer to users,** accelerating sites and apps.<sup>1</sup>
- **Backends are called origin servers;** requests arrive at a Google Front End at the edge.<sup>1</sup>
- **Cache hit: the edge replies with its copy. Cache miss: it fetches from the origin.**<sup>1</sup>
- **Cached content is a copy of cacheable content on origin servers.**<sup>1</sup>
- **Invalidation and lifetimes decide freshness.** ⚠ details not captured from the page read.

**Traps and failure modes**
- **Caching personalised pages** can show one user another's data. ⚠ our guidance.

**See it, go deeper**
- 📘 [Cloud CDN overview](https://docs.cloud.google.com/cdn/docs/overview) — hits and misses · free · ~10 min

**Think it through** — a new logo is deployed but half the world still sees the old one. What happened?

**Quiz**

<details><summary>Q1 — What is an origin?</summary>

The backend that holds the real content.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Edge copies were not yet expired or invalidated; change the file name or invalidate.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Cloud CDN overview](https://docs.cloud.google.com/cdn/docs/overview) · official

---
← [Load balancing](load-balancing.md) · → [Caching in system design](caching-in-design.md)
