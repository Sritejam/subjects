# Node pools and ComputeClasses

*Groups of identical nodes, and declarative profiles for the hardware you want.*

```mermaid
flowchart LR
  NP["node pool: same config"] --> N["nodes"]
  CC["ComputeClass profile"] --> NP
```

- **A node pool is a group of nodes in a Standard cluster that all share the same configuration.**<sup>1</sup>
- **A ComputeClass is a profile of node attributes GKE uses to provision nodes during autoscaling.**<sup>2</sup>
- **Platform admins define them declaratively so workloads land on suitable hardware.**<sup>2</sup>

**Traps and failure modes**
- **One giant node pool** for different workloads. ⚠ our guidance.

**See it, go deeper**
- 📘 [Node pools](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/node-pools) — overview · free · ~10 min
- 📘 [Custom ComputeClasses](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/about-custom-compute-classes) — overview · free · ~10 min

**Think it through** — ML jobs need GPU nodes, web needs cheap nodes. Approach?

**Quiz**

<details><summary>Q1 — What is a node pool?</summary>

Nodes sharing a configuration.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Separate node pools or ComputeClasses.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Node pools](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/node-pools) · official (read 2026-12-13)
2. Google Cloud — [Custom ComputeClasses](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/about-custom-compute-classes) · official (read 2026-12-13)

---
← [Autopilot vs Standard](autopilot-vs-standard.md) · → [Autoscaling Pods: HPA and VPA](autoscaling-hpa-vpa.md)
