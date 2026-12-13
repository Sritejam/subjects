# Isolation levels and anomalies

*How much concurrent transactions can see of each other: stricter levels prevent more oddities but cost more retries and waiting.*

```mermaid
flowchart LR
  A["Read committed<br/>(default)"] --> B["Repeatable read"] --> C["Serializable"]
```

- **MVCC: each statement sees a snapshot** of the data as of some moment, so reading never blocks writing and writing never blocks reading.<sup>1</sup>
- **Four phenomena:** dirty read (uncommitted data), nonrepeatable read (a re-read changed), phantom read (a re-run query returns a different row set), serialization anomaly (result fits no one-at-a-time order).<sup>2</sup>
- **Serializable guarantees the effect of running transactions one at a time in some order;** none of the phenomena can happen.<sup>2</sup>
- **Read Committed is PostgreSQL's default.**<sup>2</sup>
- **PostgreSQL's Repeatable Read does not allow phantom reads.**<sup>2</sup>

**Traps and failure modes**
- **Assuming serializable behaviour at the default level.** Check-then-write logic can race. ⚠ our guidance.

**See it, go deeper**
- 📘 [PostgreSQL: MVCC intro](https://www.postgresql.org/docs/current/mvcc-intro.html) — snapshots and no read/write blocking · free · ~5 min
- 📘 [Transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html) — the phenomena table · free · ~15 min

**Think it through** — two users book the last seat at the same moment, each checks "seats left > 0" then inserts. How can both succeed, and how do you stop it?

**Quiz**

<details><summary>Q1 — Default isolation level?</summary>

Read committed.<sup>2</sup>
</details>

<details><summary>Q2 — What is a phantom read?</summary>

A re-run query returns a different set of rows.<sup>2</sup>
</details>

<details><summary>Q3 — What does MVCC avoid?</summary>

Readers and writers blocking each other.<sup>1</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

At read committed both checks pass. Use a stricter level, a lock, or a constraint that makes the second insert fail.
</details>

**Sources** · checked 2026-12-13
1. PostgreSQL — [MVCC introduction](https://www.postgresql.org/docs/current/mvcc-intro.html) · vendor docs (one product; concept applies widely)
2. PostgreSQL — [Transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html) · vendor docs (one product; concept applies widely)

---
← [Transactions and ACID](transactions-acid.md) · → [Locks and deadlocks](locks-deadlocks.md)
