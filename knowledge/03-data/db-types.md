# Database types

*Pick the database by how you'll read the data, not by what's popular.*

```mermaid
flowchart LR
    Q{How will you<br/>read it?} -->|joins, transactions,<br/>ad-hoc queries| R[Relational<br/>Postgres, Cloud SQL]
    Q -->|get/put by one key,<br/>very fast| K[Key-value<br/>Redis, Memorystore]
    Q -->|whole object,<br/>flexible fields| D[Document<br/>Firestore, MongoDB]
    Q -->|huge write volume,<br/>by row key + time| W[Wide-column<br/>Bigtable, Cassandra]
    Q -->|relationships<br/>are the query| G[Graph<br/>Neo4j]
```

- **Relational is the default.** Tables, SQL, joins and ACID transactions. Choose it unless you have a clear reason not to: most apps fit, and the tooling is the best.
- **Key-value is for speed on one key.** Get and put by key, usually in memory. Ideal for caches, sessions and counters; useless for "find all users in Paris".
- **Document stores keep an object together.** Each record is JSON-like with flexible fields. Good when you read the whole object at once; joins across documents are awkward.
- **Wide-column is for massive, predictable writes.** Rows by a designed row key, scaled across many machines. Time-series, IoT, analytics events. The row key design decides everything.
- **Graph is for "who is connected to whom".** Friends-of-friends, fraud rings, recommendations: queries that would be many self-joins in SQL.
- **Analytics is a separate world.** Warehouses like BigQuery scan columns across billions of rows for reports; they are not for app reads and writes.

**Traps and failure modes**
- **Picking NoSQL "for scale" too early:** you lose joins and transactions and rebuild them badly in code.
- **Key-value as a primary store:** in-memory stores can lose data on restart unless persistence is configured.
- **ACE trap:** match the Google product to the access pattern: Cloud SQL (relational), Spanner (relational, global scale), Firestore (document), Bigtable (wide-column), BigQuery (analytics).

**See it, go deeper**
- 🖼 [ByteByteGo: which type of database to use](https://bytebytego.com/guides/how-do-you-decide-which-type-of-database-to-use) — the one-picture decision chart; then [Understanding database types](https://bytebytego.com/guides/understanding-database-types) · free · 10 min
- 📘 *Designing Data-Intensive Applications*, ch. 2 — data models compared, when a quiz miss points here · book

**Quiz**

<details><summary>Q1 — An app needs orders, customers and payments with transactions. Which type?</summary>

Relational: joins plus ACID transactions.
</details>

<details><summary>Q2 — Millions of sensor readings per second, read by device and time range. Which type?</summary>

Wide-column (e.g. Bigtable), with a row key like device#timestamp.
</details>

---
→ [Caching](caching.md) · → [Replication and consistency](replication-consistency.md)
