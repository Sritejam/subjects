# Cloud Run: services, revisions, traffic splitting, scaling

*Deploy a container; each deploy is a revision you can roll out gradually.*

```mermaid
flowchart LR
  R1["revision 1: 90%"] --- R2["revision 2: 10%"]
```

- **Cloud Run runs code, functions or containers on fully managed infrastructure.**<sup>1</sup>
- **You choose which revisions receive traffic and in what percentages.**<sup>2</sup>
- **This enables rollback, gradual rollout and traffic splitting.**<sup>2</sup>
- **Requests already being processed finish when traffic changes.**<sup>2</sup>

**Traps and failure modes**
- **Sending 100% to a new revision at once** gives up the canary option (see [Deployment strategies](../07-delivery/deployment-strategies.md)). ⚠ our guidance.

**See it, go deeper**
- 📘 [What is Cloud Run](https://docs.cloud.google.com/run/docs/overview/what-is-cloud-run) — overview · free · ~10 min
- 📘 [Rollouts and traffic](https://docs.cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration) — overview · free · ~10 min

**Think it through** — a new revision looks risky. How do you test on real traffic?

**Quiz**

<details><summary>Q1 — What can traffic splitting do?</summary>

Rollback, gradual rollout, split between revisions.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Route a small percentage to it and roll back if it misbehaves.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [What is Cloud Run](https://docs.cloud.google.com/run/docs/overview/what-is-cloud-run) · official (read 2026-12-13)
2. Google Cloud — [Rollouts and traffic](https://docs.cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration) · official (read 2026-12-13)

---
← [Snapshots, images and VM Manager](snapshots-images-vm-manager.md) · → [Event-driven apps: Cloud Run functions, Eventarc, Pub/Sub triggers](event-driven-gcp.md)
