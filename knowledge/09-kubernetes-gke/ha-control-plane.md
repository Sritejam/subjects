# Highly available control plane

*Replicate the control plane so one failure does not stop management.*

```mermaid
flowchart LR
  Z1["zone a"] --- Z2["zone b"] --- Z3["zone c"]
```

- **Regional GKE clusters replicate the control plane across zones,** so a zone failure does not affect it.<sup>1</sup>
- **kubeadm documents HA topologies with trade-offs** for self-managed clusters.<sup>2</sup>

**Traps and failure modes**
- **Zonal clusters** have one control-plane zone. ⚠ inferred.

**See it, go deeper**
- 📘 [Regional clusters](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/regional-clusters) — overview · free · ~10 min
- 📘 [HA with kubeadm](https://kubernetes.io/docs/setup/production-environment/tools/kubeadm/high-availability/) — overview · free · ~10 min

**Think it through** — which GKE choice survives a zone outage?

**Quiz**

<details><summary>Q1 — What does regional replicate?</summary>

The control plane across zones.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A regional cluster.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Regional clusters](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/regional-clusters) · official (read 2026-12-13)
2. Kubernetes — [HA with kubeadm](https://kubernetes.io/docs/setup/production-environment/tools/kubeadm/high-availability/) · official (read 2026-12-13)

---
← [Packaging: Helm and Kustomize](helm-kustomize.md) · → [Pods](pods.md)
