# Event-driven apps: Cloud Run functions, Eventarc, Pub/Sub triggers

*Things happen, events are routed, small functions react.*

```mermaid
flowchart LR
  S["event source"] --> E["Eventarc / Pub/Sub"] --> F["function / Cloud Run"]
```

- **Eventarc lets you build event-driven architectures without managing the infrastructure.**<sup>1</sup>
- **It routes messages asynchronously from sources to targets,** managing delivery, security, observability and error handling.<sup>1</sup>
- **Pub/Sub is an asynchronous messaging service that decouples producers from processors.**<sup>2</sup>
- **Cloud Run functions are the functions product;** the older Cloud Functions v2 API remains for compatibility.<sup>3</sup>

**Traps and failure modes**
- **Assuming exactly-once processing.** ⚠ delivery semantics not read; design handlers to be idempotent (see [Idempotency](../06-apis/idempotency-request-ids.md)).

**See it, go deeper**
- 📘 [Eventarc](https://docs.cloud.google.com/eventarc/docs/overview) — overview · free · ~10 min
- 📘 [Pub/Sub](https://docs.cloud.google.com/pubsub/docs/overview) — overview · free · ~10 min
- 📘 [Functions](https://docs.cloud.google.com/functions/docs/concepts/overview) — overview · free · ~10 min

**Think it through** — an image uploaded to storage must trigger thumbnails. Which pattern?

**Quiz**

<details><summary>Q1 — What does Pub/Sub decouple?</summary>

Message producers from processors.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

An event routed by Eventarc to a function or Cloud Run service.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Eventarc](https://docs.cloud.google.com/eventarc/docs/overview) · official (read 2026-12-13)
2. Google Cloud — [Pub/Sub](https://docs.cloud.google.com/pubsub/docs/overview) · official (read 2026-12-13)
3. Google Cloud — [Functions](https://docs.cloud.google.com/functions/docs/concepts/overview) · official (read 2026-12-13)

---
← [Cloud Run: services, revisions, traffic splitting, scaling](cloud-run.md) · → [Choosing a database: Cloud SQL, AlloyDB, Spanner, Firestore, Bigtable, BigQuery](choosing-a-database-gcp.md)
