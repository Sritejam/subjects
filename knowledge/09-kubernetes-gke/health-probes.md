# Health checks: liveness, readiness and startup probes

*Tell Kubernetes when to restart and when to send traffic.*

```mermaid
flowchart LR
  K["kubelet probe"] --> R{"result"} --> X["restart"]
  R --> Y["stop traffic"]
```

- **A probe is a diagnostic the kubelet runs periodically on a container.**<sup>1</sup>
- **It executes code in the container or makes a network request.**<sup>1</sup>
- **Kubernetes can restart unhealthy containers or stop sending traffic to those not ready.**<sup>1</sup>

**Traps and failure modes**
- **Liveness probes that depend on a downstream service** can cause restart storms. ⚠ our reasoning.

**See it, go deeper**
- 📘 [Probes](https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/) — overview · free · ~10 min

**Think it through** — a slow-starting app is killed repeatedly. Which probe helps?

**Quiz**

<details><summary>Q1 — Who runs probes?</summary>

The kubelet.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A startup probe. ⚠ role detail from page not fully read.
</details>

**Sources** · checked 2026-12-13
1. Kubernetes — [Probes](https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/) · official (read 2026-12-13)

---
← [Requests, limits and scheduling](requests-limits-scheduling.md) · → [The Kubernetes network model](k8s-network-model.md)
