# GKE overview: what Google runs for you

*Managed Kubernetes: Google operates the control plane and lifecycle features.*

```mermaid
flowchart LR
  Y["you: workloads"] --> G["GKE: managed Kubernetes"] --> I["Google Cloud infrastructure"]
```

- **GKE is a managed implementation of Kubernetes,** which Google developed drawing on Borg.<sup>1</sup>
- **You deploy and operate containerised apps at scale on Google Cloud's infrastructure.**<sup>1</sup>
- **GKE includes automated cluster lifecycle management, pod and cluster autoscaling and cost visibility,** with a financially backed SLA: 99.95% for the control plane of Autopilot and regional Standard clusters.<sup>2</sup>
- **A free tier gives $74.40 monthly credit per billing account,** equal to one Autopilot or zonal Standard cluster.<sup>2</sup>

**Traps and failure modes**
- **Pricing figures change;** re-check the pricing page. ⚠

**See it, go deeper**
- 📘 [GKE overview](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/kubernetes-engine-overview) — overview · free · ~10 min
- 📘 [GKE pricing](https://docs.cloud.google.com/kubernetes-engine/pricing) — overview · free · ~10 min

**Think it through** — what does GKE take off your plate compared with self-managed Kubernetes?

**Quiz**

<details><summary>Q1 — What SLA applies to Autopilot control planes?</summary>

99.95%.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Control-plane operation and lifecycle automation.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [GKE overview](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/kubernetes-engine-overview) · official (read 2026-12-13)
2. Google Cloud — [GKE pricing](https://docs.cloud.google.com/kubernetes-engine/pricing) · official (read 2026-12-13)

---
← [Pulling images from Artifact Registry](artifact-registry-gke.md) · → [Autopilot vs Standard](autopilot-vs-standard.md)
