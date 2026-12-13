# Replication and consistency: the system view

*Strong consistency means everyone sees one order of events; achieving it across the world needs clever clocks or accepting latency.*

```mermaid
flowchart LR
  T["TrueTime: clock with bounded uncertainty"] --> TS["monotonic timestamps"] --> EC["external consistency"]
```

- **Spanner uses TrueTime to give external consistency** for transactions in a globally distributed database.<sup>1</sup>
- **TrueTime is a highly available distributed clock** that reports time with a small, bounded uncertainty.<sup>1</sup>
- **External consistency means the serial order of transactions matches the order in which they commit.**<sup>1</sup>
- **Multiple immutable versions (MVCC) let reads not block writes.**<sup>1</sup>
- **Single-leader replication and its sync/async trade-off** are in [Replication and consistency](../03-data/replication-consistency.md).
- **Eventual consistency:** replicas converge later. ⚠ not sourced here.

**Traps and failure modes**
- **Assuming a global database is as fast as a local one.** ⚠ our guidance.

**See it, go deeper**
- 📘 [TrueTime and external consistency](https://docs.cloud.google.com/spanner/docs/true-time-external-consistency) — comparison of consistency models · free · ~15 min

**Think it through** — two users in different continents update the same record at nearly the same time. What does external consistency promise about the order?

**Quiz**

<details><summary>Q1 — What does TrueTime expose?</summary>

Current time with bounded uncertainty.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Transactions are ordered by commit time as observed, so the later commit appears later to everyone.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [TrueTime and external consistency](https://docs.cloud.google.com/spanner/docs/true-time-external-consistency) · official

---
← [Microservices vs monolith](microservices-vs-monolith.md) · → [CAP and consensus](cap-consensus.md)
