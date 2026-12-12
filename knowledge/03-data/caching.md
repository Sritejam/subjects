# Caching

*Keep a fast copy of slow-to-get data so repeat reads skip the slow path, and decide how stale that copy is allowed to be.*

**Before this:** [Database types](db-types.md) · [Big O](../02-dsa/big-o.md)

<details><summary>⊕ Prereq: key, value, TTL</summary>

- A cache entry is a **value stored under a key**, e.g. `cache:user:42` → the user row.<sup>1</sup>
- A **TTL** (time to live) is set per key, e.g. Redis `SET key value EX 60`; the key expires after 60 s. The TTL is the upper bound on how long a stale copy can be served.<sup>1</sup>
- **Expiry and eviction are different:** expiry removes a key when its TTL ends; eviction removes keys early because the cache hit its memory limit.<sup>3</sup>
</details>

```mermaid
sequenceDiagram
    participant App
    participant Cache as Cache (RAM)
    participant DB as Primary DB
    App->>Cache: GET cache:user:42
    alt hit
        Cache-->>App: value (sub-ms)
    else miss
        Cache-->>App: nil
        App->>DB: read row 42
        DB-->>App: row
        App->>Cache: SET cache:user:42 row EX 60
    end
    Note over App,DB: on update: write DB, then DEL cache:user:42
```

- **A cache holds copies, so it may drop them.** Entries copy data whose real home is the database, so the cache can evict them when it runs out of memory and load them again later.<sup>3</sup> The price is staleness: a TTL bounds how long a copy can be out of date.<sup>1</sup>
- **Caches are private or shared.** A private cache belongs to one client (the browser) and may hold personal data. A shared cache sits between clients and server: proxy caches, and managed caches you deploy yourself (reverse proxies, CDNs, service workers).<sup>4</sup> Application caches such as Redis sit in front of the database.<sup>1</sup>
- **Hit ratio tells you if the cache works.** Hits ÷ (hits + misses). In Redis: `keyspace_hits / (keyspace_hits + keyspace_misses)` from `INFO stats`; a low ratio can mean the wrong eviction policy.<sup>3</sup> Python's `lru_cache` reports the same with `cache_info()`.<sup>6</sup>
- **Cache-aside is the usual read pattern.** Read the cache; on a miss read the primary and write the result back with a TTL. On an update, write the primary and **delete** the cache key. Only requested data is cached, so memory stays bounded to the working set.<sup>1</sup>
- **Cache-aside always misses first.** The first read of every key, and the first read after each expiry, goes to the database.<sup>2</sup>
- **Prefetch fixes cold misses for reference data.** Load the whole working set at start-up and keep it in sync from the source (e.g. a change-data-capture feed). The cache becomes the only read path, so sync lag becomes a correctness bug, not just staleness.<sup>2</sup>
- **Write-through and write-behind mirror every write.** Write-through writes cache and primary in lock-step;<sup>2</sup> both keep the full dataset in the cache, unlike cache-aside.<sup>1</sup> ⚠ Write-behind (cache now, database later) can lose writes if the cache fails before it flushes: not yet sourced.
- **A full cache evicts by policy.** Redis checks memory on each write and evicts per `maxmemory-policy`: `allkeys-lru` is the suggested default when some keys are much hotter than others; `allkeys-lfu` evicts by frequency; `allkeys-random` fits even access; `noeviction` returns errors on writes instead.<sup>3</sup>

**Traps and failure modes**
- **Stampede:** a popular key expires under load and many processes query the database for the same row at once, the very spike the cache was meant to prevent.<sup>1</sup>
- **Cold start:** after a restart or flush every read misses, so the database takes the full load until the cache warms up.<sup>2</sup>
- **Leaking private data:** personal content stored in a shared cache can be served to other users. Mark it `Cache-Control: private`; a cookie alone does not make a response private.<sup>4</sup>
- **Writes fail with volatile policies:** `volatile-*` policies only evict keys that have a TTL. If no key has one, Redis behaves like `noeviction` and rejects writes.<sup>3</sup>
- **Not prompt caching:** LLM prompt caching reuses a processed prompt prefix to cut cost and latency. Same word, different mechanism.

<details><summary>⊕ Edge case: Redis can go over its memory limit</summary>

- One command that adds a lot of data (e.g. storing a big set intersection) can push memory well past `maxmemory` before eviction catches up.<sup>3</sup>
- With replication or persistence, Redis keeps buffers that are **not counted** toward `maxmemory`. Leave some RAM free for them; `INFO memory` shows the size as `mem_not_counted_for_evict`.<sup>3</sup>
</details>

<details><summary>⊕ Edge case: Python lru_cache quirks</summary>

- Thread-safe, but the function can still run twice if a second thread calls it before the first call finishes: a stampede in miniature.<sup>6</sup>
- Arguments must be hashable. `f(a=1, b=2)` and `f(b=2, a=1)` may be two separate entries.<sup>6</sup>
- `maxsize=None` turns LRU off: the cache grows without bound.<sup>6</sup>
</details>

<details><summary>⊕ Optimisation: beat stampedes</summary>

- **Lock so only one caller refills:** in Redis, a mutex or probabilistic early refresh done atomically in a Lua script (`EVAL`).<sup>1</sup>
- **Collapse requests:** a shared HTTP cache sends one request to the origin for many identical requests arriving together.<sup>4</sup>
- **Serve stale while refreshing:** `Cache-Control: stale-while-revalidate=N` lets an HTTP cache reuse a stale response while it revalidates.<sup>5</sup> `stale-if-error=N` serves stale when the origin returns 500, 502, 503 or 504.<sup>5</sup>
</details>

<details><summary>⊕ Optimisation: tune eviction and storage</summary>

- Redis LRU and LFU are **approximations**: they sample keys. Raising `maxmemory-samples` from 5 to 10 gets closer to true LRU for more CPU.<sup>3</sup>
- `allkeys-lru` uses less memory than `volatile-*` because it needs no TTL on each key.<sup>3</sup>
- Store entities as Redis hashes or JSON to read or update one field without rewriting the whole object.<sup>1</sup>
- Revalidate instead of re-downloading: HTTP conditional requests (`If-None-Match` with an ETag, `If-Modified-Since`) turn a stale copy fresh again.<sup>4</sup>
</details>

**See it, go deeper**
- 🧪 [Paperdraw simulator](https://paperdraw.dev/?canvas) — draw client → app → DB, run traffic, add a cache, then kill it and watch the DB · free · 15 min
- 🖼 ByteByteGo visuals: [where caches sit](https://bytebytego.com/guides/cache-systems-every-developer-should-know), [eviction](https://bytebytego.com/guides/most-popular-cache-eviction), [top 5 strategies](https://bytebytego.com/guides/top-5-caching-strategies) · free · 10 min
- 🖼 [MDN request collapse diagram](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching#request_collapse) — many clients, one origin request · free · 2 min
- 📘 [System Design Primer: Cache](https://github.com/donnemartin/system-design-primer#cache) — all four update patterns on one page, with diagrams · free · 15 min

**Try it** — predict the timings, then run (Python 3, no installs):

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

**Quiz**

<details><summary>Q1 — In cache-aside, what happens on a read miss, and what on an update?</summary>

Miss: the app reads the primary, then writes the result to the cache with a TTL. Update: the app writes the primary and deletes the cache key.
</details>

<details><summary>Q2 — Cache-aside vs prefetch: which one has cold misses, and what does the other risk instead?</summary>

Cache-aside misses on the first read of each key and after each expiry. Prefetch has no misses, but the cache is the only read path, so sync lag is a correctness bug.
</details>

<details><summary>Q3 — Your Redis uses volatile-lru and writes start failing. Why?</summary>

No (or too few) keys have a TTL, so nothing can be evicted and Redis acts like noeviction.
</details>

<details><summary>Q4 — In the "Try it" code, why is the last call slow?</summary>

Adding key 3 evicted the least recently used key, which was 2 (key 1 had just been used). Result: hits=2, misses=4.
</details>

**Sources** · checked 2026-12-12
1. Redis docs — [Redis cache-aside](https://redis.io/docs/latest/develop/use-cases/cache-aside/) · vendor
2. Redis docs — [Redis prefetch cache](https://redis.io/docs/latest/develop/use-cases/prefetch-cache/) · vendor
3. Redis docs — [Key eviction](https://redis.io/docs/latest/develop/reference/eviction/) · vendor
4. MDN — [HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) · reference (based on the RFC 9111 standard)
5. MDN — [Cache-Control](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control) · reference
6. Python docs — [functools.lru_cache](https://docs.python.org/3/library/functools.html#functools.lru_cache) · official

---
← [Database types](db-types.md) · ← [Big O](../02-dsa/big-o.md) · → [Replication and consistency](replication-consistency.md) · ↔ CDN (note not written yet)
