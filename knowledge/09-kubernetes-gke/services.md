# Services: ClusterIP, NodePort, LoadBalancer

*A stable address in front of changing Pods.*

```mermaid
flowchart LR
  C["client"] --> S["Service"] --> P1["Pod"]
  S --> P2["Pod"]
```

- **A Service exposes an application running in Pods behind a single endpoint.**<sup>1</sup>
- **You need not change the app to use Kubernetes service discovery.**<sup>1</sup>
- **On GKE, a LoadBalancer Service configures a Google Cloud pass-through load balancer.**<sup>2</sup>

**Traps and failure modes**
- **Exposing every Service as LoadBalancer** creates cost and attack surface. ⚠ our guidance.

**See it, go deeper**
- 📘 [Service](https://kubernetes.io/docs/concepts/services-networking/service/) — overview · free · ~10 min
- 📘 [LoadBalancer Services](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/service-load-balancer) — overview · free · ~10 min

**Think it through** — Pods come and go. How do clients find them?

**Quiz**

<details><summary>Q1 — What does a LoadBalancer Service create on GKE?</summary>

A Google Cloud pass-through load balancer.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Via a Service's stable endpoint.
</details>

**Sources** · checked 2026-12-13
1. Kubernetes — [Service](https://kubernetes.io/docs/concepts/services-networking/service/) · official (read 2026-12-13)
2. Google Cloud — [LoadBalancer Services](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/service-load-balancer) · official (read 2026-12-13)

---
← [The Kubernetes network model](k8s-network-model.md) · → [Ingress and the Gateway API](ingress-gateway.md)
