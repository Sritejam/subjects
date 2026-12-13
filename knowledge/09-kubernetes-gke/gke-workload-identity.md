# Workload Identity Federation for GKE

*Let Pods use Google APIs without keys.*

```mermaid
flowchart LR
  P["Pod (K8s service account)"] --> W["federation"] --> G["Google API"]
```

- **It is the recommended way for GKE workloads to access Google Cloud services.**<sup>1</sup>
- **You grant IAM roles to Kubernetes entities.**<sup>1</sup>
- **Avoids downloaded service-account keys** (see [Service accounts](../08-cloud-gcp/service-accounts.md)). ⚠ inferred.

**Traps and failure modes**
- **Mounting key files into Pods.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Workload Identity Federation for GKE](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/workload-identity) — overview · free · ~10 min

**Think it through** — a Pod writes to a bucket. What credential?

**Quiz**

<details><summary>Q1 — Recommended method?</summary>

Workload Identity Federation for GKE.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A federated Kubernetes identity with an IAM role.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Workload Identity Federation for GKE](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/workload-identity) · official (read 2026-12-13)

---
← [GKE access: IAM and RBAC together](gke-iam-rbac.md) · → [Hardening a GKE cluster](hardening-gke.md)
