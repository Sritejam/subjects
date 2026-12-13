# Packaging: Helm and Kustomize

*Reuse manifests with overlays (Kustomize) or packages (Helm).*

```mermaid
flowchart LR
  B["base manifests"] --> K["kustomize overlays"] --> A["kubectl apply -k"]
```

- **Kustomize customises manifests declaratively;** apply with kubectl apply -k.<sup>1</sup>
- **Helm packages applications as charts.** ⚠ Helm docs not yet read; add from helm.sh.

**Traps and failure modes**
- **Copy-pasting manifests per environment.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Kustomize](https://kubernetes.io/docs/tasks/manage-kubernetes-objects/kustomization/) — overview · free · ~10 min

**Think it through** — dev and prod differ only in replica counts. Approach?

**Quiz**

<details><summary>Q1 — Flag to apply kustomize?</summary>

-k.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Kustomize overlays on shared base manifests.
</details>

**Sources** · checked 2026-12-13
1. Kubernetes — [Kustomize](https://kubernetes.io/docs/tasks/manage-kubernetes-objects/kustomization/) · official (read 2026-12-13)

---
← [Extending Kubernetes: CRDs, operators, CNI/CSI/CRI](extending-kubernetes.md) · → [Highly available control plane](ha-control-plane.md)
