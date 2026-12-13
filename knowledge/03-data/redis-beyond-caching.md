# Redis beyond caching: persistence, pub/sub, streams

*Redis can keep data on disk, broadcast messages and hold event logs, but each feature has durability and delivery limits you must know before trusting it.*

```mermaid
flowchart LR
  W["writes"] --> M["memory"]
  M --> RDB["RDB snapshots"]
  M --> AOF["AOF log of every write"]
```

- **Persistence options: RDB, AOF, or both.** RDB takes point-in-time snapshots at intervals; AOF logs every write.<sup>1</sup>
- **RDB is compact, great for backups and quick restarts,** but a crash can lose writes since the last snapshot.<sup>1</sup>
- **AOF minimises loss** by logging each write. ⚠ fsync trade-offs not captured.
- **Pub/sub decouples publishers and subscribers:** messages go to channels and are pushed to all current subscribers in publish order.<sup>2</sup>
- **Pub/sub is fire-and-forget:** a subscriber that is offline misses messages. ⚠ delivery guarantee wording not captured from the page read.
- **Streams are an append-only log type** with consumer groups, acknowledging and claiming messages; commands such as add and range are O(1) per message ID.<sup>3</sup>

**Traps and failure modes**
- **Using pub/sub where you need no message loss.** Use streams or a queue. ⚠ our guidance.
- **Treating Redis as the only copy of data** without persistence configured.<sup>1</sup>

**See it, go deeper**
- 📘 [Redis persistence](https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/) — RDB vs AOF pros and cons · free · ~15 min
- 📘 [Redis streams](https://redis.io/docs/latest/develop/data-types/streams/) — consumer groups · free · ~15 min

**Think it through** — a notification service uses Redis pub/sub and users report missed alerts after restarts. What do you change?

**Quiz**

<details><summary>Q1 — RDB vs AOF?</summary>

RDB = periodic snapshots; AOF = log of every write.<sup>1</sup>
</details>

<details><summary>Q2 — What does pub/sub decouple?</summary>

Publishers and subscribers.<sup>2</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

Pub/sub does not store messages; use a stream with consumer groups (acknowledged delivery) or a durable queue.
</details>

**Sources** · checked 2026-12-13
1. Redis — [Persistence](https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/) · vendor docs
2. Redis — [Pub/sub](https://redis.io/docs/latest/develop/pubsub/) · vendor docs
3. Redis — [Streams](https://redis.io/docs/latest/develop/data-types/streams/) · vendor docs

---
← [Caching](caching.md)
