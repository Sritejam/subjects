# Troubleshooting: Pods, nodes, networking

*Start with the app, then the cluster.*

```mermaid
flowchart LR
  A["app debugging"] --> C["cluster debugging"]
```

- **The official guide has sections for debugging your application and your cluster,** for users and operators respectively.<sup>1</sup>
- **⚠ individual troubleshooting steps (Pending, CrashLoopBackOff, DNS) not yet read.**

**Traps and failure modes**
- **Jumping to the cluster before checking the app.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Monitoring, logging, debugging](https://kubernetes.io/docs/tasks/debug/) — overview · free · ~10 min

**Think it through** — a Pod is stuck. Which two layers do you check first?

**Quiz**

<details><summary>Q1 — Two audiences?</summary>

Users and cluster operators.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Application first, then cluster/node. ⚠ guidance.
</details>

**Sources** · checked 2026-12-13
1. Kubernetes — [Monitoring, logging, debugging](https://kubernetes.io/docs/tasks/debug/) · official (read 2026-12-13)

---
← [Observing clusters: logs, metrics, events](observing-clusters.md)
