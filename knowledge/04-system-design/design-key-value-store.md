# Designing a key-value store

*Partition keys across nodes, replicate each partition, and choose a consistency level.*

```mermaid
flowchart LR
  C["Client"] --> LB["Load balancer"] --> A["App"] --> X["Store / cache / queue"]
```

- **Partitioning.** Hash keys to slots owned by nodes ([Sharding](sharding-consistent-hashing.md)) ⚠ design exercise from this chapter's notes, not an official source.
- **Replication.** Copy each partition; sync vs async trade-off ([Replication](../03-data/replication-consistency.md)) ⚠ design exercise from this chapter's notes, not an official source.
- **Coordination.** Leader election needs consensus ([CAP](cap-consensus.md)) ⚠ design exercise from this chapter's notes, not an official source.
- **Durability.** Write-ahead log plus snapshots ([Transactions](../03-data/transactions-acid.md), [Redis](../03-data/redis-beyond-caching.md)) ⚠ design exercise from this chapter's notes, not an official source.

**Traps and failure modes**
- **Designing before estimating.** Do the numbers first. See [Estimation](back-of-envelope-estimation.md).

**See it, go deeper**
- 📘 [Google Cloud Well-Architected Framework](https://docs.cloud.google.com/architecture/framework) — check your design against the pillars · free · ~10 min

**Think it through** — a node dies; how do reads continue?

**Quiz**

<details><summary>Q1 — Which building blocks does it combine?</summary>

See the bullets; each links a chapter note.
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Replicas of its partitions are promoted or read from, after the cluster agrees on the new leader.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Well-Architected Framework](https://docs.cloud.google.com/architecture/framework) · official

---
← [Designing a notification system](design-notification-system.md) · → [Designing a distributed scheduler (cron)](design-distributed-scheduler.md)
