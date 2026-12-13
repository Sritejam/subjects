# Extending Kubernetes: CRDs, operators, CNI/CSI/CRI

*Add your own object types and let software manage them.*

```mermaid
flowchart LR
  C["custom resource"] --> O["operator (controller)"] --> W["manages the app"]
```

- **A custom resource extends the API** with a new endpoint storing objects of your own kind.<sup>1</sup>
- **Operators are software extensions that use custom resources to manage applications,** capturing a human operator's knowledge.<sup>2</sup>
- **Networking uses CNI plugins;** you must use one compatible with your cluster and the CNI spec.<sup>3</sup>

**Traps and failure modes**
- **Writing an operator for something a Deployment already does.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Custom resources](https://kubernetes.io/docs/concepts/extend-kubernetes/api-extension/custom-resources/) — overview · free · ~10 min
- 📘 [Operator pattern](https://kubernetes.io/docs/concepts/extend-kubernetes/operator/) — overview · free · ~10 min
- 📘 [Network plugins](https://kubernetes.io/docs/concepts/extend-kubernetes/compute-storage-net/network-plugins/) — overview · free · ~10 min

**Think it through** — a team wants "kubectl get databases". What mechanism?

**Quiz**

<details><summary>Q1 — What does an operator capture?</summary>

A human operator's knowledge as automation.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A custom resource with a controller (operator).
</details>

**Sources** · checked 2026-12-13
1. Kubernetes — [Custom resources](https://kubernetes.io/docs/concepts/extend-kubernetes/api-extension/custom-resources/) · official (read 2026-12-13)
2. Kubernetes — [Operator pattern](https://kubernetes.io/docs/concepts/extend-kubernetes/operator/) · official (read 2026-12-13)
3. Kubernetes — [Network plugins](https://kubernetes.io/docs/concepts/extend-kubernetes/compute-storage-net/network-plugins/) · official (read 2026-12-13)

---
← [Objects, manifests and desired state](objects-manifests.md) · → [Packaging: Helm and Kustomize](helm-kustomize.md)
