# Admission control and Pod Security Standards

*Gates that inspect requests before objects are stored.*

```mermaid
flowchart LR
  R["request"] --> A["authn/authz"] --> AD["admission"] --> E["stored"]
```

- **An admission controller intercepts API requests after authentication and authorisation but before persistence.**<sup>1</sup>
- **Several features require admission controllers to be enabled.**<sup>1</sup>
- **Pod Security Standards define three cumulative policy levels,** from permissive to restrictive; Privileged is unrestricted.<sup>2</sup>

**Traps and failure modes**
- **Leaving Privileged as the effective policy.**<sup>2</sup>

**See it, go deeper**
- 📘 [Admission controllers](https://kubernetes.io/docs/reference/access-authn-authz/admission-controllers/) — overview · free · ~10 min
- 📘 [Pod Security Standards](https://kubernetes.io/docs/concepts/security/pod-security-standards/) — overview · free · ~10 min

**Think it through** — block Pods that run as root cluster-wide. Which?

**Quiz**

<details><summary>Q1 — How many PSS levels?</summary>

Three.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Enforce a Pod Security Standard level via admission.
</details>

**Sources** · checked 2026-12-13
1. Kubernetes — [Admission controllers](https://kubernetes.io/docs/reference/access-authn-authz/admission-controllers/) · official (read 2026-12-13)
2. Kubernetes — [Pod Security Standards](https://kubernetes.io/docs/concepts/security/pod-security-standards/) · official (read 2026-12-13)

---
← [RBAC and service accounts](k8s-rbac-service-accounts.md) · → [GKE access: IAM and RBAC together](gke-iam-rbac.md)
