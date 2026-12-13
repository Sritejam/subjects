# BigQuery basics

*A serverless warehouse: load data, run SQL, pay for what you query.*

```mermaid
flowchart LR
  D["data"] --> B["BigQuery"] --> S["SQL / Python"]
```

- **BigQuery is a fully managed data platform with serverless architecture,** no infrastructure to manage.<sup>1</sup>
- **Use cases include analytics, machine learning with SQL or Python, and BI and ad hoc analysis.**<sup>1</sup>
- **Billing data can be exported into BigQuery** (see [Billing](billing-budgets.md)).<sup>2</sup>

**Traps and failure modes**
- **Using it as a transactional database.** ⚠ our guidance.

**See it, go deeper**
- 📘 [BigQuery intro](https://docs.cloud.google.com/bigquery/docs/introduction) — overview · free · ~10 min
- 📘 [Billing export](https://docs.cloud.google.com/billing/docs/how-to/export-data-bigquery) — overview · free · ~10 min

**Think it through** — analysts query terabytes weekly and nobody wants to run servers. Which service?

**Quiz**

<details><summary>Q1 — What kind of architecture?</summary>

Serverless.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

BigQuery.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [BigQuery intro](https://docs.cloud.google.com/bigquery/docs/introduction) · official (read 2026-12-13)
2. Google Cloud — [Billing export](https://docs.cloud.google.com/billing/docs/how-to/export-data-bigquery) · official (read 2026-12-13)

---
← [Block storage: Persistent Disk and Hyperdisk](block-storage.md) · → [Pub/Sub and Dataflow](pubsub-dataflow.md)
