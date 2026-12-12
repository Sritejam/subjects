# Sources: Caching

Record for [knowledge/03-data/caching.md](../../knowledge/03-data/caching.md). Not printed in the book.

**Read on 2026-12-12**

| # | Source | Tier | Read from | Commit |
|---|---|---|---|---|
| 1 | [Redis cache-aside](https://redis.io/docs/latest/develop/use-cases/cache-aside/) | vendor | redis/docs `content/develop/use-cases/cache-aside/_index.md` | 585af11 |
| 2 | [Redis prefetch cache](https://redis.io/docs/latest/develop/use-cases/prefetch-cache/) | vendor | redis/docs `content/develop/use-cases/prefetch-cache/_index.md` | 585af11 |
| 3 | [Redis key eviction](https://redis.io/docs/latest/develop/reference/eviction/) | vendor | redis/docs `content/develop/reference/eviction/index.md` | 585af11 |
| 4 | [MDN HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) | reference | mdn/content `files/en-us/web/http/guides/caching/index.md` | 4c2dd66 |
| 5 | [MDN Cache-Control](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control) | reference | mdn/content `files/en-us/web/http/reference/headers/cache-control/index.md` | 4c2dd66 |
| 6 | [Python functools.lru_cache](https://docs.python.org/3/library/functools.html#functools.lru_cache) | official | python/cpython `Doc/library/functools.rst` | 3e9781c |

**Coverage** — the main points of each source and where they went (✔ main text, ⊕ expandable, ✗ left out and why)

- [1] ✔ read path, write-back with TTL, invalidate on write, working-set memory · ✔ stampede · ⊕ Lua mutex / probabilistic early refresh · ⊕ hashes/JSON partial fields · ✗ ecosystem library list (tool choice, not concept)
- [2] ✔ cold misses in cache-aside · ✔ prefetch, CDC sync, sync lag is correctness · ✔ write-through in lock-step · ✗ long safety-net TTL (add when a CDC note exists)
- [3] ✔ copies are safe to evict · ✔ policies and rule of thumb · ✔ hit ratio via INFO · ✔ volatile-* acts like noeviction · ⊕ temporary overshoot, replication buffers · ⊕ sampled LRU/LFU, maxmemory-samples · ⊕ allkeys-lru memory saving · ✗ LRM policy (new, niche) · ✗ LFU decay tuning
- [4] ✔ private vs shared, proxy vs managed caches · ✔ Cache-Control: private, cookies · ⊕ request collapse · ⊕ validation with ETag / If-Modified-Since · ✗ heuristic caching, cache busting, reload semantics (belong in a CDN / HTTP note)
- [5] ⊕ stale-while-revalidate, stale-if-error · ✗ the other directives (HTTP note)
- [6] ⊕ thread double-call, hashable args, keyword order, maxsize=None · ✔ cache_info

**Still needed**
- ⚠ Write-behind data-loss risk: no official source read yet. Checked 2026-12-12: the AWS caching-patterns page (now redirects to ElastiCache "Caching strategies") covers lazy loading, write-through and TTL, but not write-behind. Next candidate: Redis Data Integration write-behind docs once out of preview.
- RFC 9111 (HTTP caching standard) itself: MDN used for now; rfc-editor.org is now reachable, read it when the HTTP/CDN note is written.
