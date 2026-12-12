# Caching

*Keep a fast copy of slow-to-get data so repeat reads skip the slow path, and decide when that copy is allowed to be wrong.*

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

- **A cache trades freshness for speed.** It holds a copy, usually in RAM, so a hit costs about a millisecond instead of a disk or network round trip. The copy can be out of date, so every cache needs a rule for how stale is acceptable.
- **Caches sit at every layer**: the client (browser), a CDN at the edge, the web server or reverse proxy, the application (Redis, Memcached), and inside the database. The closer to the user, the bigger the speed-up and the harder the invalidation.
- **Hit ratio is the number that matters.** Hits ÷ all reads. A cache with a low hit ratio adds a hop and saves little, so cache hot, read-heavy data, not everything.
- **Cache-aside is the default pattern.** The app reads the cache; on a miss it reads the DB and writes the result into the cache with a TTL. Simple and resilient (if the cache dies, reads still work), but the first read is always slow and data can go stale until the TTL ends.
- **Write patterns trade consistency for write speed.** Write-through writes cache and DB together: consistent, slower writes. Write-behind writes the cache now and the DB later: fast writes, data lost if the cache dies first. Refresh-ahead reloads hot keys before they expire: fewer slow reads, wasted work if it guesses wrong.
- **Full caches evict.** LRU drops the least recently used key, LFU the least frequently used. TTL removes entries by age regardless of space. Eviction and expiry are separate tools.

**Traps and failure modes**
- **Stampede:** a hot key expires and thousands of requests hit the DB at once. Fixes: a lock so one request refills, random jitter on TTLs, refresh-ahead, or serving stale while one request refreshes.
- **Cold start and outage:** the DB gets sized for the cached load; when the cache empties, full traffic hits a DB that can't take it. Watch hit ratio, DB queries/sec and p99 latency together.
- **Abuse:** web cache poisoning gets a harmful response stored and served to everyone; a shared cache or CDN storing a logged-in page leaks private data.
- **Not prompt caching:** LLM prompt caching (CCDV-F) reuses a processed prompt prefix to cut cost and latency. Same word, different mechanism.

**See it, go deeper**
- 🧪 [Paperdraw](https://paperdraw.dev) — draw client → app → DB, run traffic, add a cache, then kill it and watch the DB · free · 15 min
- 🖼 [ByteByteGo system-design-101](https://github.com/ByteByteGoHq/system-design-101) — the caching visuals: where caches sit, eviction, top strategies · free · 10 min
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

<details><summary>Q1 — In cache-aside, who writes to the cache, and when?</summary>

The application, after a miss: it reads the DB, then stores the result in the cache with a TTL.
</details>

<details><summary>Q2 — Write-through vs write-behind: what does each trade?</summary>

Write-through: always consistent, every write slower. Write-behind: fast writes, but data is lost if the cache dies before it flushes to the DB.
</details>

<details><summary>Q3 — Why can adding a cache make a database outage worse?</summary>

The DB is sized for the cached load. When the cache empties, the full traffic hits a DB that can't take it: stampede, then cascade.
</details>

<details><summary>Q4 — In the "Try it" code, why is the last call slow?</summary>

Adding key 3 evicted the least recently used key, which was 2 (key 1 had just been used). Result: hits=2, misses=4.
</details>

---
← [Database types](../db-types.md) · ← [Big O](../big-o.md) · → [Replication and consistency](../replication-consistency.md) · ↔ [CDN](../cdn.md)
