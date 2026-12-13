# The Kubernetes network model

*Every Pod gets its own address and can reach every other Pod.*

```mermaid
flowchart LR
  A["container ↔ container: localhost in Pod"] --- B["Pod ↔ Pod"] --- C["Pod ↔ Service"] --- D["external ↔ Service"]
```

- **Four networking problems are addressed:** container-to-container (Pods, localhost) and others (Pod-to-Pod, Pod-to-Service, external-to-Service).<sup>1</sup>
- **Port coordination across developers is hard at scale,** so each Pod gets its own network identity. ⚠ paraphrase; see page.
- **GKE VPC-native clusters route Pod traffic using alias IP ranges in the VPC.**<sup>2</sup>

**Traps and failure modes**
- **Overlapping Pod ranges** with on-premises networks. ⚠ our guidance.

**See it, go deeper**
- 📘 [Cluster networking](https://kubernetes.io/docs/concepts/cluster-administration/networking/) — overview · free · ~10 min
- 📘 [VPC-native clusters](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/alias-ips) — overview · free · ~10 min

**Think it through** — why can Pods reach each other without port mapping?

**Quiz**

<details><summary>Q1 — Container-to-container inside a Pod?</summary>

localhost.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Each Pod has its own address in the cluster network.
</details>

**Sources** · checked 2026-12-13
1. Kubernetes — [Cluster networking](https://kubernetes.io/docs/concepts/cluster-administration/networking/) · official (read 2026-12-13)
2. Google Cloud — [VPC-native clusters](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/alias-ips) · official (read 2026-12-13)

---
← [Health checks: liveness, readiness and startup probes](health-probes.md) · → [Services: ClusterIP, NodePort, LoadBalancer](services.md)
