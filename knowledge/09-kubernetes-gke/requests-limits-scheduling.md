# Requests, limits and scheduling

*Requests reserve; limits cap; the scheduler places Pods by requests.*

```mermaid
flowchart LR
  R["requests"] --> S["scheduler picks node"] --> L["limits enforced by kubelet"]
```

- **The scheduler uses resource requests to decide which node to place a Pod on.**<sup>1</sup>
- **The kubelet enforces limits** so a container cannot use more than its limit.<sup>1</sup>
- **By default the scheduler spreads Pods sensibly;** constraints like node selectors are for special cases such as needing an SSD.<sup>2</sup>
- **Taints mark nodes to repel Pods; tolerations allow scheduling but do not guarantee it.**<sup>3</sup>

**Traps and failure modes**
- **No requests** leaves the scheduler blind. ⚠ inferred.

**See it, go deeper**
- 📘 [Resources](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/) — overview · free · ~10 min
- 📘 [Assigning Pods](https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/) — overview · free · ~10 min
- 📘 [Taints](https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/) — overview · free · ~10 min

**Think it through** — a GPU node should accept only GPU jobs. Which tools?

**Quiz**

<details><summary>Q1 — Who enforces limits?</summary>

The kubelet.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A taint on the node and a toleration on those Pods.
</details>

**Sources** · checked 2026-12-13
1. Kubernetes — [Resources](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/) · official (read 2026-12-13)
2. Kubernetes — [Assigning Pods](https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/) · official (read 2026-12-13)
3. Kubernetes — [Taints](https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/) · official (read 2026-12-13)

---
← [ConfigMaps and Secrets](configmaps-secrets.md) · → [Health checks: liveness, readiness and startup probes](health-probes.md)
