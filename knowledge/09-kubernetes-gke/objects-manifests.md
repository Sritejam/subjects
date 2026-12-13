# Objects, manifests and desired state

*You describe the state you want in YAML; the cluster works to match it.*

```mermaid
flowchart LR
  M["manifest (YAML)"] --> A["API server"] --> S["stored desired state"] --> C["controllers reconcile"]
```

- **Kubernetes objects are persistent entities in the system.**<sup>1</sup>
- **They are represented in the Kubernetes API and can be written as YAML.**<sup>1</sup>
- **kubectl is the command-line tool to talk to a cluster;** it reads a kubeconfig file (default $HOME/.kube/config).<sup>2</sup>

**Traps and failure modes**
- **Editing live objects by hand** drifts from the manifests in Git. ⚠ our guidance.

**See it, go deeper**
- 📘 [Objects](https://kubernetes.io/docs/concepts/overview/working-with-objects/) — overview · free · ~10 min
- 📘 [kubectl](https://kubernetes.io/docs/reference/kubectl/) — overview · free · ~10 min

**Think it through** — why keep manifests in Git?

**Quiz**

<details><summary>Q1 — Which file does kubectl read to find clusters?</summary>

kubeconfig.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

They record the desired state so changes are reviewed and repeatable.
</details>

**Sources** · checked 2026-12-13
1. Kubernetes — [Objects](https://kubernetes.io/docs/concepts/overview/working-with-objects/) · official (read 2026-12-13)
2. Kubernetes — [kubectl](https://kubernetes.io/docs/reference/kubectl/) · official (read 2026-12-13)

---
← [Cluster architecture: control plane and nodes](cluster-architecture.md) · → [Extending Kubernetes: CRDs, operators, CNI/CSI/CRI](extending-kubernetes.md)
