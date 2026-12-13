# Cluster DNS (CoreDNS)

*Services get names; Pods look them up.*

```mermaid
flowchart LR
  P["Pod"] -->|"my-svc"| D["cluster DNS"] --> IP["Service IP"]
```

- **Workloads discover Services via DNS names rather than IPs.**<sup>1</sup>
- **Kubernetes publishes Pod and Service info used to program DNS.**<sup>1</sup>
- **The kubelet configures Pods' DNS** so lookups by name work.<sup>1</sup>

**Traps and failure modes**
- **Hard-coding Service IPs.** ⚠ our guidance.

**See it, go deeper**
- 📘 [DNS for Services and Pods](https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/) — overview · free · ~10 min

**Think it through** — how does service A call service B?

**Quiz**

<details><summary>Q1 — Who configures Pod DNS?</summary>

The kubelet.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

By B's DNS name.
</details>

**Sources** · checked 2026-12-13
1. Kubernetes — [DNS for Services and Pods](https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/) · official (read 2026-12-13)

---
← [Ingress and the Gateway API](ingress-gateway.md) · → [Network policies](network-policies.md)
