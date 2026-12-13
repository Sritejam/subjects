# Ingress and the Gateway API

*Route HTTP traffic by host and path; Gateway is the newer, role-oriented model.*

```mermaid
flowchart LR
  U["user"] --> G["Gateway / Ingress"] --> S1["Service A"]
  G --> S2["Service B"]
```

- **Ingress manages external HTTP(S) access to Services,** mapping traffic by rules; it can give load balancing, TLS termination and name-based hosting.<sup>1</sup>
- **Gateway API is a family of API kinds for advanced traffic routing,** role-oriented and protocol-aware.<sup>2</sup>
- **It separates roles such as cluster operator and developer.**<sup>2</sup>
- **GKE implements it with the GKE Gateway controller.**<sup>3</sup>

**Traps and failure modes**
- **Starting new designs on Ingress** when Gateway fits. ⚠ our reading.

**See it, go deeper**
- 📘 [Ingress](https://kubernetes.io/docs/concepts/services-networking/ingress/) — overview · free · ~10 min
- 📘 [Gateway API](https://kubernetes.io/docs/concepts/services-networking/gateway/) — overview · free · ~10 min
- 📘 [Gateway on GKE](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/gateway-api) — overview · free · ~10 min

**Think it through** — platform team owns the load balancer, app teams own routes. Which API?

**Quiz**

<details><summary>Q1 — Is Ingress stable?</summary>

Yes, since v1.19.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Gateway API.
</details>

**Sources** · checked 2026-12-13
1. Kubernetes — [Ingress](https://kubernetes.io/docs/concepts/services-networking/ingress/) · official (read 2026-12-13)
2. Kubernetes — [Gateway API](https://kubernetes.io/docs/concepts/services-networking/gateway/) · official (read 2026-12-13)
3. Google Cloud — [Gateway on GKE](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/gateway-api) · official (read 2026-12-13)

---
← [Services: ClusterIP, NodePort, LoadBalancer](services.md) · → [Cluster DNS (CoreDNS)](cluster-dns.md)
