# Partitioning and sharding

*Split a huge table into pieces so queries and maintenance touch less data; sharding is the same idea spread across machines.*

```mermaid
flowchart TB
  T["logical table"] --> P1["partition: Jan"]
  T --> P2["partition: Feb"]
  T --> P3["partition: Mar"]
```

- **Partitioning splits one logical table into smaller physical pieces.**<sup>1</sup>
- **Query benefits:** when hot rows live in few partitions, indexes are smaller and more likely to fit in memory, and large scans can be sequential over one partition.<sup>1</sup>
- **Bulk loads and deletes become attaching or dropping a partition.**<sup>1</sup>
- **Partitions are normal tables, or foreign tables** (data on another server, with care).<sup>1</sup>
- **Sharding = partitions on different servers.** ⚠ not yet sourced: the PostgreSQL page covers partitioning only.

**Traps and failure modes**
- **Choosing a partition key that queries do not filter on** gains little. ⚠ our guidance.

**See it, go deeper**
- 📘 [PostgreSQL: table partitioning](https://www.postgresql.org/docs/current/ddl-partitioning.html) — overview and benefits · free · ~10 min

**Think it through** — a logs table of 5 billion rows needs the oldest month deleted nightly and the delete takes hours. What design helps?

**Quiz**

<details><summary>Q1 — One benefit of partitioning?</summary>

Faster queries when hot data sits in few partitions; easy bulk delete by dropping a partition.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Partition by month; dropping the oldest partition is instant compared with row deletes.
</details>

**Sources** · checked 2026-12-13
1. PostgreSQL — [Table partitioning](https://www.postgresql.org/docs/current/ddl-partitioning.html) · vendor docs (one product; concept applies widely)

---
← [Replication and consistency](replication-consistency.md) · → [Backups and recovery](backups-recovery.md)
