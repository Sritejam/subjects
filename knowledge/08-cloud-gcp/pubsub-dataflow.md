# Pub/Sub and Dataflow

*Pub/Sub moves messages; Dataflow transforms streams and batches.*

```mermaid
flowchart LR
  P["publisher"] --> T["topic"] --> S["subscriber"]
  T --> DF["Dataflow"] --> BQ["BigQuery"]
```

- **Pub/Sub is an asynchronous, scalable messaging service** with topics, publishers and subscribers.<sup>1</sup>
- **Dataflow provides unified stream and batch data processing at scale.**<sup>2</sup>
- **Pipelines read from sources, transform data and write to a destination;** typical uses are data movement and ETL into BigQuery.<sup>2</sup>

**Traps and failure modes**
- **Treating Pub/Sub as storage.** ⚠ our guidance; retention not read.

**See it, go deeper**
- 📘 [Pub/Sub](https://docs.cloud.google.com/pubsub/docs/overview) — overview · free · ~10 min
- 📘 [Dataflow](https://docs.cloud.google.com/dataflow/docs/overview) — overview · free · ~10 min

**Think it through** — clickstream events must be cleaned and loaded into BigQuery continuously. Which pair?

**Quiz**

<details><summary>Q1 — What is Dataflow for?</summary>

Stream and batch processing pipelines.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Pub/Sub for ingestion and Dataflow for the transformation.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Pub/Sub](https://docs.cloud.google.com/pubsub/docs/overview) · official (read 2026-12-13)
2. Google Cloud — [Dataflow](https://docs.cloud.google.com/dataflow/docs/overview) · official (read 2026-12-13)

---
← [BigQuery basics](bigquery-basics.md) · → [Moving and backing up data](moving-backing-up-data.md)
