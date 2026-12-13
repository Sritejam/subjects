# Block storage: Persistent Disk and Hyperdisk

*Disks for VMs, durable or temporary.*

```mermaid
flowchart LR
  VM["VM"] --> D["boot disk"]
  VM --> V["data disk"]
```

- **Disks, volumes and block storage are synonyms** across docs and tooling.<sup>1</sup>
- **Block storage serves boot and data volumes for VMs, containers and bare-metal instances.**<sup>1</sup>
- **Two kinds: temporary and durable block storage.**<sup>1</sup>

**Traps and failure modes**
- **Treating temporary storage as durable** loses data when the instance stops. ⚠ inferred; confirm.

**See it, go deeper**
- 📘 [Disks](https://docs.cloud.google.com/compute/docs/disks) — overview · free · ~10 min

**Think it through** — a database VM needs data that survives VM deletion. Which kind?

**Quiz**

<details><summary>Q1 — Two kinds of disk?</summary>

Temporary and durable.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Durable block storage.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Disks](https://docs.cloud.google.com/compute/docs/disks) · official (read 2026-12-13)

---
← [Cloud Storage: classes, lifecycle and access](cloud-storage.md) · → [BigQuery basics](bigquery-basics.md)
