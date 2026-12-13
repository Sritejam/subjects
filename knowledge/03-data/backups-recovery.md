# Backups and recovery

*Three ways to back up a database; continuous archiving lets you rewind to a chosen moment, at the cost of more moving parts.*

```mermaid
flowchart LR
  B["base backup"] --> W["+ archived WAL files"] --> R["replay to chosen time"]
```

- **Three approaches:** SQL dump, file-system-level backup, and continuous archiving.<sup>1</sup>
- **Continuous archiving combines a file-system backup with the archived WAL** and replays the log to bring the system to a current or chosen state.<sup>2</sup>
- **Inconsistencies inside the backup are fixed by log replay,** like crash recovery.<sup>2</sup>
- **Keep archiving and you get continuous backup;** you need not replay all the way to the end (point-in-time recovery).<sup>2</sup>
- **RPO and RTO:** how much data you can lose and how long you can be down. ⚠ terms not in the source read.

**Traps and failure modes**
- **Never restoring a backup to test it.** ⚠ our guidance.
- **Replicas are not backups:** a bad delete replicates.

**See it, go deeper**
- 📘 [Backup and restore](https://www.postgresql.org/docs/current/backup.html) — the three approaches · free · ~5 min
- 📘 [Continuous archiving and PITR](https://www.postgresql.org/docs/current/continuous-archiving.html) — base backup plus WAL · free · ~15 min

**Think it through** — a developer drops a table at 14:03. Last night's dump is 14 hours old. What would have let you recover to 14:02?

**Quiz**

<details><summary>Q1 — Name the three backup approaches.</summary>

SQL dump, file-system-level, continuous archiving.<sup>1</sup>
</details>

<details><summary>Q2 — What does PITR need?</summary>

A base backup plus the archived WAL.<sup>2</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

Continuous archiving: base backup plus archived WAL, replayed up to 14:02.
</details>

**Sources** · checked 2026-12-13
1. PostgreSQL — [Backup and restore](https://www.postgresql.org/docs/current/backup.html) · vendor docs (one product; concept applies widely)
2. PostgreSQL — [Continuous archiving and PITR](https://www.postgresql.org/docs/current/continuous-archiving.html) · vendor docs (one product; concept applies widely)

---
← [Partitioning and sharding](partitioning-sharding.md) · → [Caching](caching.md)
