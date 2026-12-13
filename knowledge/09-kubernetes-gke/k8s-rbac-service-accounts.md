# RBAC and service accounts

*Who may call the API server, and which identity Pods use.*

```mermaid
flowchart LR
  S["subject"] --> B["binding"] --> R["role: verbs on resources"]
```

- **RBAC regulates access by roles** and uses the rbac.authorization.k8s.io API group.<sup>1</sup>
- **Policies can be configured dynamically through the Kubernetes API.**<sup>1</sup>
- **A ServiceAccount is a non-human account giving a distinct identity in the cluster;** Pods and other entities can use its credentials.<sup>2</sup>

**Traps and failure modes**
- **Binding cluster-admin broadly.** ⚠ our guidance.

**See it, go deeper**
- 📘 [RBAC](https://kubernetes.io/docs/reference/access-authn-authz/rbac/) — overview · free · ~10 min
- 📘 [Service accounts](https://kubernetes.io/docs/concepts/security/service-accounts/) — overview · free · ~10 min

**Think it through** — a CI job only needs to list Pods in one namespace. Grant?

**Quiz**

<details><summary>Q1 — What is a ServiceAccount?</summary>

A non-human identity in the cluster.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A namespaced Role with get/list on pods and a binding.
</details>

**Sources** · checked 2026-12-13
1. Kubernetes — [RBAC](https://kubernetes.io/docs/reference/access-authn-authz/rbac/) · official (read 2026-12-13)
2. Kubernetes — [Service accounts](https://kubernetes.io/docs/concepts/security/service-accounts/) · official (read 2026-12-13)

---
← [Persistent volumes, claims and storage classes](persistent-volumes.md) · → [Admission control and Pod Security Standards](admission-pod-security.md)
