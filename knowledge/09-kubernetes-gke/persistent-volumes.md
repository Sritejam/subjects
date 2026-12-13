# Persistent volumes, claims and storage classes

*Storage that outlives Pods.*

```mermaid
flowchart LR
  P["Pod"] --> C["claim"] --> V["volume"] --> S["storage class"]
```

- **Managing storage is a distinct problem from managing compute.**<sup>1</sup>
- **The PersistentVolume subsystem abstracts how storage is provided from how it is consumed.**<sup>1</sup>
- **A StorageClass describes the classes of storage on offer,** such as quality levels or backup policies.<sup>2</sup>

**Traps and failure modes**
- **Using Pod-local storage for data you must keep.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Persistent volumes](https://kubernetes.io/docs/concepts/storage/persistent-volumes/) — overview · free · ~10 min
- 📘 [Storage classes](https://kubernetes.io/docs/concepts/storage/storage-classes/) — overview · free · ~10 min

**Think it through** — a Pod restarts on another node and needs its data. What?

**Quiz**

<details><summary>Q1 — What is a StorageClass?</summary>

A description of a class of storage.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A PersistentVolumeClaim bound to durable storage.
</details>

**Sources** · checked 2026-12-13
1. Kubernetes — [Persistent volumes](https://kubernetes.io/docs/concepts/storage/persistent-volumes/) · official (read 2026-12-13)
2. Kubernetes — [Storage classes](https://kubernetes.io/docs/concepts/storage/storage-classes/) · official (read 2026-12-13)

---
← [Network policies](network-policies.md) · → [RBAC and service accounts](k8s-rbac-service-accounts.md)
