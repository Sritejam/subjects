# Locks and deadlocks

*Locks protect rows and tables during changes; two transactions waiting on each other form a deadlock that the database breaks by aborting one.*

```mermaid
flowchart LR
  T1["Txn 1<br/>holds row A, wants B"] -->|"waits"| T2["Txn 2<br/>holds row B, wants A"]
  T2 -->|"waits"| T1
```

- **There are table-level and row-level locks;** both are released at transaction end.<sup>1</sup>
- **Lock mode names containing "row" are still table-level,** a historical naming quirk.<sup>1</sup>
- **A deadlock: each transaction holds a lock the other wants.** Explicit locking raises the odds, but row locks can deadlock too.<sup>1</sup>
- **PostgreSQL detects deadlocks and aborts one transaction;** which one is hard to predict, so do not rely on it.<sup>1</sup>
- **Reduce them** by touching rows in a consistent order and keeping transactions short. ⚠ our guidance.

**Traps and failure modes**
- **Long transactions holding locks** while waiting on a user or API call. ⚠ our guidance.

**See it, go deeper**
- 📘 [PostgreSQL: explicit locking](https://www.postgresql.org/docs/current/explicit-locking.html) — the deadlock example · free · ~10 min

**Think it through** — a transfer job updates account A then B; another updates B then A. Intermittent "deadlock detected" errors appear. Fix?

**Quiz**

<details><summary>Q1 — What does the database do on a deadlock?</summary>

Aborts one of the transactions.<sup>1</sup>
</details>

<details><summary>Q2 — When are locks released?</summary>

At transaction end.<sup>1</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

Lock accounts in one fixed order (for example by id) in both jobs, and retry the aborted transaction.
</details>

**Sources** · checked 2026-12-13
1. PostgreSQL — [Explicit locking](https://www.postgresql.org/docs/current/explicit-locking.html) · vendor docs (one product; concept applies widely)

---
← [Isolation levels and anomalies](isolation-levels.md) · → [Replication and consistency](replication-consistency.md)
