# Autoscaling Pods: HPA and VPA

*Add replicas for load (HPA) or resize each Pod (VPA).*

```mermaid
flowchart LR
  H["HPA: more Pods"] --- V["VPA: bigger Pods"]
```

- **Autoscaling lets workloads react to demand changes** more elastically.<sup>1</sup>
- **Horizontal Pod autoscaling adjusts replica count by CPU, memory, custom or external metrics,** and does not change node count.<sup>2</sup>
- **Vertical autoscaling analyses usage to recommend or adjust requests and limits,** reducing OOM errors and waste.<sup>3</sup>
- **For sudden spikes use horizontal scaling.**<sup>3</sup>

**Traps and failure modes**
- **HPA without requests set** cannot compute utilisation. ⚠ inferred.

**See it, go deeper**
- 📘 [Autoscaling workloads](https://kubernetes.io/docs/concepts/workloads/autoscaling/) — overview · free · ~10 min
- 📘 [HPA](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/horizontalpodautoscaler) — overview · free · ~10 min
- 📘 [VPA](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/verticalpodautoscaler) — overview · free · ~10 min

**Think it through** — traffic spikes unpredictably. Which scaler?

**Quiz**

<details><summary>Q1 — Does HPA add nodes?</summary>

No.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

HPA.
</details>

**Sources** · checked 2026-12-13
1. Kubernetes — [Autoscaling workloads](https://kubernetes.io/docs/concepts/workloads/autoscaling/) · official (read 2026-12-13)
2. Google Cloud — [HPA](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/horizontalpodautoscaler) · official (read 2026-12-13)
3. Google Cloud — [VPA](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/verticalpodautoscaler) · official (read 2026-12-13)

---
← [Node pools and ComputeClasses](node-pools-computeclasses.md) · → [Cluster autoscaling](cluster-autoscaling.md)
