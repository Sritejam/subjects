# Transactions and ACID

*A transaction groups steps so they all happen or none do; the write-ahead log is how a crash does not lose or half-apply them.*

```mermaid
flowchart LR
  C["change"] --> L["1. write log record to disk"] --> D["2. later write data pages"]
  X["crash"] --> R["replay log (REDO)"]
```

- **Write-ahead logging is a standard method for data integrity:** changes to data files are written only after the log records describing them are safely stored.<sup>1</sup>
- **So a commit need not flush every data page;** after a crash the database replays the log (roll-forward, REDO).<sup>1</sup>
- **This is the durability part of ACID.** Atomicity (all or nothing), consistency (constraints hold), isolation (see next note), durability (committed survives a crash). ⚠ ACID letter definitions not read in this source.
- **The same log powers backups and replication** (point-in-time recovery, standbys).<sup>2</sup>

**Traps and failure modes**
- **Assuming a write is safe once the call returns** without knowing the durability setting. ⚠ our guidance.

**See it, go deeper**
- 📘 [PostgreSQL: WAL introduction](https://www.postgresql.org/docs/current/wal-intro.html) — the central concept · free · ~5 min

**Think it through** — the server loses power right after you got "commit OK". What lets the data survive?

**Quiz**

<details><summary>Q1 — What must be written before data files?</summary>

The WAL record of the change.<sup>1</sup>
</details>

<details><summary>Q2 — What is REDO?</summary>

Replaying the log after a crash (roll-forward).<sup>1</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

The commit's log record was flushed to permanent storage first; on restart the log is replayed.
</details>

**Sources** · checked 2026-12-13
1. PostgreSQL — [WAL introduction](https://www.postgresql.org/docs/current/wal-intro.html) · vendor docs (one product; concept applies widely)
2. PostgreSQL — [Continuous archiving](https://www.postgresql.org/docs/current/continuous-archiving.html) · vendor docs (one product; concept applies widely)

---
← [JSON in a relational database](json-in-relational.md) · → [Isolation levels and anomalies](isolation-levels.md)
