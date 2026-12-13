# Cluster architecture: control plane and nodes

*The control plane decides; worker nodes run the Pods.*

```mermaid
flowchart LR
  CP["control plane: API server, scheduler, controllers"] --> N1["node"]
  CP --> N2["node"]
```

- **A cluster is a control plane plus worker machines called nodes** that run containerised applications.<sup>1</sup>
- **Nodes host the Pods that make up the workload;** the control plane manages the nodes and Pods.<sup>1</sup>
- **kube-apiserver is the core component that exposes the Kubernetes HTTP API.**<sup>2</sup>

**Traps and failure modes**
- **Running everything on the control plane nodes** mixes management and workload. ⚠ our guidance.

**See it, go deeper**
- 📘 [Cluster architecture](https://kubernetes.io/docs/concepts/architecture/) — overview · free · ~10 min
- 📘 [Components](https://kubernetes.io/docs/concepts/overview/components/) — overview · free · ~10 min

**Think it through** — what do you talk to when you run kubectl?

**Quiz**

<details><summary>Q1 — What runs Pods?</summary>

Worker nodes.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

The API server on the control plane.
</details>

**Sources** · checked 2026-12-13
1. Kubernetes — [Cluster architecture](https://kubernetes.io/docs/concepts/architecture/) · official (read 2026-12-13)
2. Kubernetes — [Components](https://kubernetes.io/docs/concepts/overview/components/) · official (read 2026-12-13)

---
→ [Objects, manifests and desired state](objects-manifests.md)
