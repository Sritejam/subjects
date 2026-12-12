---
id: caching
title: Caching
domain: data
status: learning
confidence: 2
last_reviewed: 2026-12-12
next_review: 2026-12-15
certs: []
covered_by: []
depth: unknown
prereqs: [db-types, big-o]
tags: [performance, system-design]
---
# Caching

> **TL;DR** — A cache keeps a copy of slow-to-get data somewhere fast (usually RAM), so repeat reads skip the slow path.
> It trades **freshness** for **speed**: the copy can be stale.
> The hard parts are deciding *when to update it* and *what to throw away* when it's full.

```mermaid
sequenceDiagram
    participant App
    participant Cache as Cache (RAM)
    participant DB as Database (disk)
    App->>Cache: get(user:42)
    alt hit
        Cache-->>App: value (~1 ms)
    else miss
        Cache-->>App: nothing
        App->>DB: SELECT … WHERE id=42
        DB-->>App: row (~20+ ms)
        App->>Cache: set(user:42, row, TTL=60s)
    end
```
_Cache-aside (lazy loading): the most common pattern. Diagram drawn for this repo._

## Key points
- [ ] Where caches live: client, CDN, web server, application (Redis/Memcached), database
- [ ] Hit, miss, hit ratio
- [ ] Update patterns
  - [ ] Cache-aside (app loads on miss)
  - [ ] Write-through (write cache + DB together)
  - [ ] Write-behind / write-back (write cache now, DB later)
  - [ ] Refresh-ahead (reload before expiry)
- [ ] Expiry (TTL) and invalidation
- [ ] Eviction policies (LRU, LFU)
- [ ] Stampede / thundering herd on a popular key expiring

## See it
- 🧪 [Paperdraw](https://paperdraw.dev) — draw `client → app → DB`, run traffic, note DB load; add a cache in front of the DB and run again; then kill the cache and watch the DB · free · ~15 min
- 🖼 [ByteByteGo system-design-101](https://github.com/ByteByteGoHq/system-design-101) — open the caching visuals (where caches sit, eviction, top strategies) · free · ~10 min
- 🧪 [sysdojo](https://learnsystem.design) — pick the caching lesson and its lab; answer its junior caching questions · free · ~20 min

## Learn it
- 📘 [System Design Primer: Cache](https://github.com/donnemartin/system-design-primer#cache) — clearest one-page summary of all four update patterns, with diagrams · free · ~15 min
- 📘 [AWS ElastiCache caching strategies](http://docs.aws.amazon.com/AmazonElastiCache/latest/UserGuide/Strategies.html) — lazy loading vs write-through, with TTL advice, from a real product · free · ~10 min

## Try it
Predict the timings first, then run (Python 3, no installs):

```python
from functools import lru_cache
import time

@lru_cache(maxsize=2)
def get_user(uid):
    time.sleep(0.2)          # pretend this is a slow DB call
    return f"user-{uid}"

for uid in [1, 2, 1, 3, 1, 2]:
    t = time.perf_counter()
    get_user(uid)
    print(uid, f"{(time.perf_counter()-t)*1000:.0f} ms")
print(get_user.cache_info())
```

<details><summary>Expected result</summary>

`1 200 ms`, `2 200 ms`, `1 0 ms`, `3 200 ms`, `1 0 ms`, `2 200 ms` → `hits=2, misses=4`.
The last `2` is slow because adding `3` evicted the **least recently used** key, which was `2` (`1` had just been used).
</details>

## Fails · observe · abuse
- **Fails when:** data changes but the cache still serves the old copy (stale reads); a hot key expires and thousands of requests hit the DB at once (stampede); the cache restarts empty and the DB gets the full load (cold start).
- **You'd notice by:** hit ratio dropping, DB queries/sec and p99 latency jumping together, eviction rate rising, users seeing old data after an update.
- **Abused by:** web cache poisoning (an attacker gets a harmful response stored and served to others, see [PortSwigger](https://portswigger.net/web-security)); a shared cache or CDN storing a logged-in user's private page and serving it to everyone.

## Exam angle
No cert in this repo tests it directly. It's a staple of **system design interviews**: expect "where would you add a cache, what pattern, what TTL, and what happens when it fails?"
↔ Not the same as LLM **prompt caching** (CCDV-F), which reuses a processed prompt prefix, not stored data.

## Self-quiz
<details><summary>Q1 — In cache-aside, who writes to the cache, and when?</summary>

The application, after a miss: it reads the DB, then stores the result in the cache (usually with a TTL).
</details>

<details><summary>Q2 — Write-through vs write-behind: what does each trade?</summary>

Write-through: always consistent, but every write is slower (cache + DB). Write-behind: fast writes, but data can be lost if the cache dies before it flushes to the DB.
</details>

<details><summary>Q3 — Why can adding a cache make a database outage *worse*?</summary>

The DB gets sized for the cached load. When the cache empties (restart, mass expiry), the full traffic hits a DB that can't take it: stampede, then cascade.
</details>

<details><summary>Q4 — Name two ways to soften a stampede on a hot key.</summary>

Any two: a lock so only one request refills the key; random jitter on TTLs; refresh-ahead before expiry; serve stale while one request refreshes.
</details>

## My notes
_TODO_

## Related
← [Database types](../db-types.md) · ← [Big O](../big-o.md) · → [Replication and consistency](../replication-consistency.md) · ↔ [CDN](../cdn.md) · ↔ [Prompt caching](../prompt-caching.md)
