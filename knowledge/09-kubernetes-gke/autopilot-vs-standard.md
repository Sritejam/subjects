# Autopilot vs Standard

*Autopilot manages nodes for you; Standard gives you node control.*

```mermaid
flowchart LR
  A["Autopilot: GKE manages nodes"] --- S["Standard: you manage node pools"]
```

- **Autopilot is a managed mode of operation in GKE.**<sup>1</sup>
- **In Autopilot, GKE manages nodes and node pools** through auto-creation; you do not configure node pools.<sup>2</sup>
- **Standard lets you choose node pool options and manage them.**<sup>3</sup>
- **The modes page helps choose by requirements;** see also GKE overview and GKE and Cloud Run.<sup>4</sup>

**Traps and failure modes**
- **Choosing Standard without capacity to operate nodes.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Modes of operation](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/choose-cluster-mode) — overview · free · ~10 min
- 📘 [Autopilot](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/autopilot-overview) — overview · free · ~10 min
- 📘 [Node pools](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/node-pools) — overview · free · ~10 min

**Think it through** — a small team wants Kubernetes with minimum node management. Mode?

**Quiz**

<details><summary>Q1 — Who manages nodes in Autopilot?</summary>

GKE.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Autopilot.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Modes of operation](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/choose-cluster-mode) · official (read 2026-12-13)
2. Google Cloud — [Autopilot](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/autopilot-overview) · official (read 2026-12-13)
3. Google Cloud — [Node pools](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/node-pools) · official (read 2026-12-13)

---
← [GKE overview: what Google runs for you](gke-overview.md) · → [Node pools and ComputeClasses](node-pools-computeclasses.md)
