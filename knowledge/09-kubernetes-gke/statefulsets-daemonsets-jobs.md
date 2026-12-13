# StatefulSets, DaemonSets and Jobs

*Three workload shapes besides stateless Deployments.*

```mermaid
flowchart LR
  S["StatefulSet: stable identity"] --- D["DaemonSet: one per node"] --- J["Job: run to completion"]
```

- **A StatefulSet runs Pods with sticky identity,** for apps needing persistent storage or stable network identity.<sup>1</sup>
- **It provides ordering and uniqueness guarantees.**<sup>1</sup>
- **A DaemonSet runs node-local Pods** such as storage, log or monitoring daemons on every node.<sup>2</sup>
- **A Job runs Pods until a set number succeed,** then stops.<sup>3</sup>

**Traps and failure modes**
- **Running a database as a plain Deployment.** ⚠ our guidance.

**See it, go deeper**
- 📘 [StatefulSets](https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/) — overview · free · ~10 min
- 📘 [DaemonSet](https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/) — overview · free · ~10 min
- 📘 [Jobs](https://kubernetes.io/docs/concepts/workloads/controllers/job/) — overview · free · ~10 min

**Think it through** — a log collector must run on every node. Which?

**Quiz**

<details><summary>Q1 — A Job ends when?</summary>

The required number of Pods succeed.<sup>3</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A DaemonSet.
</details>

**Sources** · checked 2026-12-13
1. Kubernetes — [StatefulSets](https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/) · official (read 2026-12-13)
2. Kubernetes — [DaemonSet](https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/) · official (read 2026-12-13)
3. Kubernetes — [Jobs](https://kubernetes.io/docs/concepts/workloads/controllers/job/) · official (read 2026-12-13)

---
← [Deployments, ReplicaSets, rolling updates and rollbacks](deployments.md) · → [ConfigMaps and Secrets](configmaps-secrets.md)
