# Cluster autoscaling

*Add nodes when Pods cannot be scheduled; remove idle ones.*

```mermaid
flowchart LR
  U["unschedulable Pods"] --> A["cluster autoscaler"] --> N["new node"]
```

- **The cluster autoscaler resizes Standard node pools to match demand.**<sup>1</sup>
- **It adds nodes when unschedulable Pods need capacity and removes underutilised nodes** to cut cost.<sup>1</sup>
- **In Autopilot, GKE auto-creates and scales node pools.**<sup>1</sup>

**Traps and failure modes**
- **HPA scaling out with no node capacity** leaves Pods pending until nodes arrive. ⚠ our reasoning.

**See it, go deeper**
- 📘 [Cluster autoscaler](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/cluster-autoscaler) — overview · free · ~10 min

**Think it through** — new Pods stay Pending. What scales the cluster?

**Quiz**

<details><summary>Q1 — What triggers scale-up?</summary>

Unschedulable Pods.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

The cluster autoscaler adds nodes.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Cluster autoscaler](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/cluster-autoscaler) · official (read 2026-12-13)

---
← [Autoscaling Pods: HPA and VPA](autoscaling-hpa-vpa.md) · → [Upgrades: release channels, auto-upgrade, auto-repair](gke-upgrades.md)
