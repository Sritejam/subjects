# Sharding and consistent hashing

*Split data over many nodes by key so no node holds everything; the mapping from key to node decides how painful growth is.*

```mermaid
flowchart LR
  K["key"] --> H["hash → slot"] --> N["node that owns the slot"]
```

- **Redis Cluster maps keys to hash slots and slots to nodes** (a distributed Redis with linear scalability up to ~1000 nodes as a goal).<sup>1</sup>
- **Goals in order:** performance and scale, acceptable write safety (best effort), availability while a majority of masters and a replica per lost master are reachable.<sup>1</sup>
- **Hash tags force related keys into the same slot,** so multi-key operations work.<sup>1</sup>
- **During manual resharding multi-key operations may be briefly unavailable;** single-key ones stay available.<sup>1</sup>
- **Consistent hashing** reduces data moved when nodes join or leave. ⚠ not sourced here.

**Traps and failure modes**
- **A hot shard** from a skewed key. ⚠ our guidance.
- **Cross-shard queries and transactions** become expensive. See [Sagas](distributed-transactions-sagas.md).

**See it, go deeper**
- 📘 [Redis Cluster specification](https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/) — hash slots section · free · ~20 min

**Think it through** — a user-id-sharded store needs one more node. Why is a plain "id mod N" scheme a problem?

**Quiz**

<details><summary>Q1 — What do hash tags do?</summary>

Put chosen keys in the same slot.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Changing N remaps almost every key; slots or consistent hashing move only a fraction. ⚠ reasoning.
</details>

**Sources** · checked 2026-12-13
1. Redis — [Redis Cluster specification](https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/) · vendor docs

---
← [CAP and consensus](cap-consensus.md) · → [Distributed transactions: sagas and the outbox](distributed-transactions-sagas.md)
