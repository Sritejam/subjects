# GKE access: IAM and RBAC together

*IAM governs Google Cloud resources; RBAC governs objects inside the cluster.*

```mermaid
flowchart LR
  I["IAM: cluster-level"] --- R["RBAC: in-cluster"]
```

- **IAM and Kubernetes RBAC differ in scope** and in GKE both are used to manage access.<sup>1</sup>
- **⚠ the page extract did not state which governs what; read before relying.**

**Traps and failure modes**
- **Assuming one covers the other.** ⚠ inferred.

**See it, go deeper**
- 📘 [Access control](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/access-control) — overview · free · ~10 min

**Think it through** — a user can create clusters but not read Pods. Which layers?

**Quiz**

<details><summary>Q1 — Two layers?</summary>

IAM and RBAC.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

IAM allows cluster management; RBAC withholds Pod access.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Access control](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/access-control) · official (read 2026-12-13)

---
← [Admission control and Pod Security Standards](admission-pod-security.md) · → [Workload Identity Federation for GKE](gke-workload-identity.md)
