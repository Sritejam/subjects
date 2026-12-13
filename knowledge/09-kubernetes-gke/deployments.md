# Deployments, ReplicaSets, rolling updates and rollbacks

*Declare "3 copies of v2"; the controller moves reality there gradually.*

```mermaid
flowchart LR
  D["Deployment"] --> R1["ReplicaSet v1"]
  D --> R2["ReplicaSet v2"]
```

- **A Deployment manages a set of Pods for a workload** that is usually stateless.<sup>1</sup>
- **You describe a desired state and the Deployment controller changes actual state at a controlled rate.**<sup>1</sup>
- **Deployments create new ReplicaSets for new versions.**<sup>1</sup> Compare [Deployment strategies](../07-delivery/deployment-strategies.md).

**Traps and failure modes**
- **No readiness probe** lets a rolling update send traffic to unready Pods. ⚠ inferred; see [Health checks](health-probes.md).

**See it, go deeper**
- 📘 [Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/) — overview · free · ~10 min

**Think it through** — a bad version rolled out. What is the fastest safe move?

**Quiz**

<details><summary>Q1 — What manages versions?</summary>

ReplicaSets under a Deployment.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Roll back the Deployment to the previous ReplicaSet. ⚠ rollback detail not read in this page extract.
</details>

**Sources** · checked 2026-12-13
1. Kubernetes — [Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/) · official (read 2026-12-13)

---
← [Pods](pods.md) · → [StatefulSets, DaemonSets and Jobs](statefulsets-daemonsets-jobs.md)
