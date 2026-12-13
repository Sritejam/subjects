# Cloud Audit Logs

*Who did what, where, and when.*

```mermaid
flowchart LR
  A["admin / data access"] --> L["audit log"]
```

- **Google Cloud services write audit logs recording administrative activities and resource access.**<sup>1</sup>
- **They answer "who did what, where, and when?"**<sup>1</sup>
- **Security, audit and compliance teams use them to spot misuse.**<sup>1</sup>

**Traps and failure modes**
- **Not routing audit logs to long-term storage.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Audit Logs](https://docs.cloud.google.com/logging/docs/audit) — overview · free · ~10 min

**Think it through** — an unknown user deleted a bucket. Where to look?

**Quiz**

<details><summary>Q1 — What question do they answer?</summary>

Who did what, where, when.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Cloud Audit Logs.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Audit Logs](https://docs.cloud.google.com/logging/docs/audit) · official (read 2026-12-13)

---
← [Cloud Logging: router, sinks, buckets, Log Analytics](cloud-logging.md) · → [Ops Agent and Managed Service for Prometheus](ops-agent-prometheus.md)
