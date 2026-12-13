# Replication and consistency

*Copies of the data on other servers give failover and read capacity; synchronous copies are safe but slow, asynchronous copies are fast but can lose or lag.*

```mermaid
flowchart LR
  P["Primary<br/>read/write"] -->|"WAL changes"| S1["Standby 1"]
  P --> S2["Standby 2<br/>(read-only if hot)"]
```

- **Servers that modify data are primary (read/write); servers that follow are standby (secondary).**<sup>1</sup>
- **A warm standby cannot be queried until promoted; a hot standby serves read-only queries.**<sup>1</sup>
- **Synchronous: a transaction is not committed until all servers have committed it.** Failover loses nothing and all servers answer consistently.<sup>1</sup>
- **Asynchronous: some delay between commit and propagation.** A switch to a backup can lose transactions, and replicas may return slightly stale results.<sup>1</sup>
- **Why async exists:** a fully synchronous setup over a slow network can cut performance by more than half.<sup>1</sup>
- **Read-your-writes:** with async replicas, read a user's own fresh data from the primary. ⚠ not yet sourced as a rule.

**Traps and failure modes**
- **Reading from a lagging replica right after a write.** ⚠ inferred from the async delay.<sup>1</sup>
- **Calling replication a backup.** A bad delete replicates too (see Backups).

**See it, go deeper**
- 📘 [PostgreSQL: high availability](https://www.postgresql.org/docs/current/high-availability.html) — terminology and sync vs async · free · ~10 min

**Think it through** — after a user changes their profile, the next page shows the old one half the time. Where is it reading from, and what do you change?

**Quiz**

<details><summary>Q1 — Hot vs warm standby?</summary>

Hot serves read-only queries; warm cannot be connected to until promoted.<sup>1</sup>
</details>

<details><summary>Q2 — Risk of asynchronous replication?</summary>

Lost transactions on failover and stale reads.<sup>1</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

A lagging asynchronous replica. Route reads right after a write to the primary, or accept staleness elsewhere.
</details>

**Sources** · checked 2026-12-13
1. PostgreSQL — [High availability, load balancing and replication](https://www.postgresql.org/docs/current/high-availability.html) · vendor docs (one product; concept applies widely)

---
← [Locks and deadlocks](locks-deadlocks.md) · → [Partitioning and sharding](partitioning-sharding.md)
