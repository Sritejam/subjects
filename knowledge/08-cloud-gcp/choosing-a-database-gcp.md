# Choosing a database: Cloud SQL, AlloyDB, Spanner, Firestore, Bigtable, BigQuery

*Match the data shape and scale to the right managed engine.*

```mermaid
flowchart TD
  Q{"workload?"} --> R["relational: Cloud SQL / AlloyDB / Spanner"]
  Q --> D["documents: Firestore"]
  Q --> W["wide-column: Bigtable"]
  Q --> A["analytics: BigQuery"]
```

- **Cloud SQL is managed MySQL, PostgreSQL and SQL Server.**<sup>1</sup>
- **AlloyDB is a managed, PostgreSQL-compatible database for demanding applications.**<sup>2</sup>
- **Spanner instances have an edition and an instance configuration that sets geographic placement and replication.**<sup>3</sup>
- **Firestore is a managed document database with multi-region replication and ACID transactions.**<sup>4</sup>
- **Bigtable is a sparse table scaling to billions of rows, ideal for large single-keyed data at low latency.**<sup>5</sup>
- **BigQuery is a serverless analytics platform using SQL and Python.**<sup>6</sup> See [DB types](../03-data/db-types.md).

**Traps and failure modes**
- **Using an analytics store as an app database** or the reverse. ⚠ our guidance.

**See it, go deeper**
- 📘 [Cloud SQL](https://docs.cloud.google.com/sql/docs/introduction) — overview · free · ~10 min
- 📘 [AlloyDB](https://docs.cloud.google.com/alloydb/docs/overview) — overview · free · ~10 min
- 📘 [Spanner instances](https://docs.cloud.google.com/spanner/docs/instances) — overview · free · ~10 min
- 📘 [Firestore](https://docs.cloud.google.com/firestore/native/docs/overview) — overview · free · ~10 min
- 📘 [Bigtable](https://docs.cloud.google.com/bigtable/docs/overview) — overview · free · ~10 min
- 📘 [BigQuery](https://docs.cloud.google.com/bigquery/docs/introduction) — overview · free · ~10 min

**Think it through** — telemetry arrives at 1M writes/sec keyed by device. Which store?

**Quiz**

<details><summary>Q1 — Which is for analytics?</summary>

BigQuery.<sup>6</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Bigtable.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Cloud SQL](https://docs.cloud.google.com/sql/docs/introduction) · official (read 2026-12-13)
2. Google Cloud — [AlloyDB](https://docs.cloud.google.com/alloydb/docs/overview) · official (read 2026-12-13)
3. Google Cloud — [Spanner instances](https://docs.cloud.google.com/spanner/docs/instances) · official (read 2026-12-13)
4. Google Cloud — [Firestore](https://docs.cloud.google.com/firestore/native/docs/overview) · official (read 2026-12-13)
5. Google Cloud — [Bigtable](https://docs.cloud.google.com/bigtable/docs/overview) · official (read 2026-12-13)
6. Google Cloud — [BigQuery](https://docs.cloud.google.com/bigquery/docs/introduction) · official (read 2026-12-13)

---
← [Event-driven apps: Cloud Run functions, Eventarc, Pub/Sub triggers](event-driven-gcp.md) · → [Cloud Storage: classes, lifecycle and access](cloud-storage.md)
