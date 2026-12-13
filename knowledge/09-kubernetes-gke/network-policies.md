# Network policies

*Firewall rules between Pods.*

```mermaid
flowchart LR
  A["Pod A"] -->|"allowed"| B["Pod B"]
  C["Pod C"] -.->|"denied"| B
```

- **NetworkPolicies control traffic at IP/port level** for TCP, UDP and SCTP, per application.<sup>1</sup>
- **They apply to connections with a Pod on one or both ends.**<sup>1</sup>
- **Your cluster must use a network plugin that enforces them.**<sup>1</sup>
- **GKE offers network policy enforcement, including FQDN-based egress policies.**<sup>2</sup>

**Traps and failure modes**
- **Writing policies on a cluster that does not enforce them.**<sup>1</sup>

**See it, go deeper**
- 📘 [Network policies](https://kubernetes.io/docs/concepts/services-networking/network-policies/) — overview · free · ~10 min
- 📘 [On GKE](https://docs.cloud.google.com/kubernetes-engine/docs/how-to/network-policy) — overview · free · ~10 min

**Think it through** — only the API Pod may call the DB Pod. Mechanism?

**Quiz**

<details><summary>Q1 — What must the cluster have?</summary>

A plugin that enforces NetworkPolicy.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A NetworkPolicy selecting the DB Pod.
</details>

**Sources** · checked 2026-12-13
1. Kubernetes — [Network policies](https://kubernetes.io/docs/concepts/services-networking/network-policies/) · official (read 2026-12-13)
2. Google Cloud — [On GKE](https://docs.cloud.google.com/kubernetes-engine/docs/how-to/network-policy) · official (read 2026-12-13)

---
← [Cluster DNS (CoreDNS)](cluster-dns.md) · → [Persistent volumes, claims and storage classes](persistent-volumes.md)
