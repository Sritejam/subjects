# Pods

*The smallest thing you can deploy: one or more tightly coupled containers.*

```mermaid
flowchart TD
  P["Pod"] --> C1["container"]
  P --> C2["sidecar"]
```

- **Pods are the smallest deployable units** in Kubernetes.<sup>1</sup>
- **A Pod is a group of one or more containers with shared storage and network.**<sup>1</sup>
- **Contents are always co-located and co-scheduled.**<sup>1</sup>

**Traps and failure modes**
- **Creating bare Pods in production** lose self-healing; use controllers. ⚠ our guidance.

**See it, go deeper**
- 📘 [Pods](https://kubernetes.io/docs/concepts/workloads/pods/) — overview · free · ~10 min

**Think it through** — two containers must share localhost. How?

**Quiz**

<details><summary>Q1 — Smallest deployable unit?</summary>

The Pod.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Put them in the same Pod.
</details>

**Sources** · checked 2026-12-13
1. Kubernetes — [Pods](https://kubernetes.io/docs/concepts/workloads/pods/) · official (read 2026-12-13)

---
← [Highly available control plane](ha-control-plane.md) · → [Deployments, ReplicaSets, rolling updates and rollbacks](deployments.md)
