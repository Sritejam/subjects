# Cloud Storage: classes, lifecycle and access

*Object storage with price tiers, automatic ageing and IAM-based access.*

```mermaid
flowchart LR
  O["object"] --> C["storage class"] --> L["lifecycle rule moves/deletes"]
```

- **Storage class is metadata on each object** affecting availability and price.<sup>1</sup>
- **Lifecycle rules, set on a bucket, can delete objects (TTL), keep noncurrent versions or downgrade storage class to cut cost.**<sup>2</sup>
- **Uniform bucket-level access (recommended) uses IAM alone;** fine-grained also allows ACLs.<sup>3</sup>
- **Uniform access enables IAM Conditions, managed folders and workforce federation** that ACLs do not.<sup>3</sup>

**Traps and failure modes**
- **Using ACLs by default** loses IAM-only features.<sup>3</sup>

**See it, go deeper**
- 📘 [Storage classes](https://docs.cloud.google.com/storage/docs/storage-classes) — overview · free · ~10 min
- 📘 [Lifecycle](https://docs.cloud.google.com/storage/docs/lifecycle) — overview · free · ~10 min
- 📘 [Access control](https://docs.cloud.google.com/storage/docs/access-control) — overview · free · ~10 min

**Think it through** — logs older than 90 days are rarely read. What reduces cost without code?

**Quiz**

<details><summary>Q1 — Recommended access model?</summary>

Uniform bucket-level access.<sup>3</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A lifecycle rule moving them to a cheaper class (or deleting them).
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Storage classes](https://docs.cloud.google.com/storage/docs/storage-classes) · official (read 2026-12-13)
2. Google Cloud — [Lifecycle](https://docs.cloud.google.com/storage/docs/lifecycle) · official (read 2026-12-13)
3. Google Cloud — [Access control](https://docs.cloud.google.com/storage/docs/access-control) · official (read 2026-12-13)

---
← [Choosing a database: Cloud SQL, AlloyDB, Spanner, Firestore, Bigtable, BigQuery](choosing-a-database-gcp.md) · → [Block storage: Persistent Disk and Hyperdisk](block-storage.md)
