# Moving and backing up data

*Transfer into Cloud Storage; back up databases by schedule.*

```mermaid
flowchart LR
  S["source"] --> T["Storage Transfer"] --> C["Cloud Storage"]
```

- **Storage Transfer Service automates transfers** and avoids manual scripts.<sup>1</sup>
- **Choose Google-managed transfers for simplicity or self-hosted agents for control over network use.**<sup>1</sup>
- **It migrates data from other clouds, on-premises or HTTP(S) URLs into Cloud Storage.**<sup>1</sup>
- **Cloud SQL backups can be on demand or scheduled; they are incremental and encrypted by default.**<sup>2</sup> See [Backups](../03-data/backups-recovery.md).

**Traps and failure modes**
- **Backups never test-restored.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Storage Transfer](https://docs.cloud.google.com/storage-transfer/docs/overview) — overview · free · ~10 min
- 📘 [Cloud SQL backups](https://docs.cloud.google.com/sql/docs/mysql/backup-recovery/backups) — overview · free · ~10 min

**Think it through** — you must move 200 TB from another cloud into Cloud Storage. Tool?

**Quiz**

<details><summary>Q1 — Cloud SQL backups are what kind?</summary>

Incremental, scheduled or on demand.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Storage Transfer Service.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Storage Transfer](https://docs.cloud.google.com/storage-transfer/docs/overview) · official (read 2026-12-13)
2. Google Cloud — [Cloud SQL backups](https://docs.cloud.google.com/sql/docs/mysql/backup-recovery/backups) · official (read 2026-12-13)

---
← [Pub/Sub and Dataflow](pubsub-dataflow.md) · → [VPC networks, subnets and IP addresses](vpc-subnets-ips.md)
