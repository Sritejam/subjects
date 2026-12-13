# Pulling images from Artifact Registry

*Images come from a registry the cluster can authenticate to.*

```mermaid
flowchart LR
  R["Artifact Registry"] --> N["node pulls image"]
```

- **GKE can pull images from Artifact Registry;** some versions are preconfigured for Docker repositories there.<sup>1</sup>
- **Self-hosted or third-party Kubernetes needs configured authentication to Google Cloud first.**<sup>1</sup>

**Traps and failure modes**
- **Using public base images unscanned.** See [Supply chain](../08-cloud-gcp/supply-chain-gcp.md).

**See it, go deeper**
- 📘 [Artifact Registry with GKE](https://docs.cloud.google.com/artifact-registry/docs/integrate-gke) — overview · free · ~10 min

**Think it through** — a cluster outside Google needs images from Artifact Registry. First step?

**Quiz**

<details><summary>Q1 — Preconfigured?</summary>

Some GKE versions.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Configure authentication to Google Cloud.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Artifact Registry with GKE](https://docs.cloud.google.com/artifact-registry/docs/integrate-gke) · official (read 2026-12-13)

---
← [Hardening a GKE cluster](hardening-gke.md) · → [GKE overview: what Google runs for you](gke-overview.md)
