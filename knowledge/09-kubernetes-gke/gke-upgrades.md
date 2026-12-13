# Upgrades: release channels, auto-upgrade, auto-repair

*GKE keeps versions current; you choose how fast.*

```mermaid
flowchart LR
  RC["release channel"] --> U["auto-upgrade"] --> H["auto-repair"]
```

- **Release channels let you balance feature availability against stability.**<sup>1</sup>
- **GKE upgrades all clusters over time,** even outside channels; control timing with maintenance windows and exclusions.<sup>1</sup>
- **Enrolling in a channel is recommended** for finer control via exclusions.<sup>1</sup>
- **Node auto-upgrade keeps nodes at the control plane version;** on by default, and cannot be turned off in Autopilot.<sup>2</sup>
- **Auto-repair checks node health periodically and repairs nodes that keep failing.**<sup>3</sup>

**Traps and failure modes**
- **Disabling upgrades** leaves known vulnerabilities. ⚠ our guidance.

**See it, go deeper**
- 📘 [Release channels](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/release-channels) — overview · free · ~10 min
- 📘 [Node auto-upgrades](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/node-auto-upgrades) — overview · free · ~10 min
- 📘 [Node auto-repair](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/node-auto-repair) — overview · free · ~10 min

**Think it through** — avoid upgrades during a sales event. Tool?

**Quiz**

<details><summary>Q1 — Auto-upgrade in Autopilot?</summary>

Always on.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A maintenance exclusion.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Release channels](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/release-channels) · official (read 2026-12-13)
2. Google Cloud — [Node auto-upgrades](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/node-auto-upgrades) · official (read 2026-12-13)
3. Google Cloud — [Node auto-repair](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/node-auto-repair) · official (read 2026-12-13)

---
← [Cluster autoscaling](cluster-autoscaling.md) · → [Observing clusters: logs, metrics, events](observing-clusters.md)
