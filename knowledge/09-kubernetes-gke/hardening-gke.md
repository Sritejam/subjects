# Hardening a GKE cluster

*Layered protection from image to API server.*

```mermaid
flowchart LR
  I["image"] --> R["runtime"] --> N["network"] --> A["API server access"]
```

- **Protecting workloads spans many layers:** image contents, runtime, cluster network and API-server access.<sup>1</sup>
- **Apply least privilege to users and applications.**<sup>1</sup>
- **New GKE clusters implement many best practices by default.**<sup>2</sup>
- **Private clusters customise network access for the control plane and nodes.**<sup>3</sup>

**Traps and failure modes**
- **Trusting defaults forever.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Security overview](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/security-overview) — overview · free · ~10 min
- 📘 [Hardening](https://docs.cloud.google.com/kubernetes-engine/docs/how-to/hardening-your-cluster) — overview · free · ~10 min
- 📘 [Private clusters](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/private-cluster-concept) — overview · free · ~10 min

**Think it through** — the API server should not be reachable from the internet. Option?

**Quiz**

<details><summary>Q1 — Approach?</summary>

Layered.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A private cluster / restricted control-plane access.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Security overview](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/security-overview) · official (read 2026-12-13)
2. Google Cloud — [Hardening](https://docs.cloud.google.com/kubernetes-engine/docs/how-to/hardening-your-cluster) · official (read 2026-12-13)
3. Google Cloud — [Private clusters](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/private-cluster-concept) · official (read 2026-12-13)

---
← [Workload Identity Federation for GKE](gke-workload-identity.md) · → [Pulling images from Artifact Registry](artifact-registry-gke.md)
