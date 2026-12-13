# Observing clusters: logs, metrics, events

*Standard output is the base; GKE adds dashboards and metrics.*

```mermaid
flowchart LR
  P["Pod stdout/stderr"] --> L["logging agent"] --> B["central backend"]
```

- **The most adopted container logging method is writing to standard output and error.**<sup>1</sup>
- **Runtime-native logs are usually not enough for a complete solution.**<sup>1</sup>
- **GKE observability offers metrics and dashboards** to detect issues early.<sup>2</sup>

**Traps and failure modes**
- **Logs that die with the Pod.** ⚠ our reasoning.

**See it, go deeper**
- 📘 [Logging architecture](https://kubernetes.io/docs/concepts/cluster-administration/logging/) — overview · free · ~10 min
- 📘 [Observability for GKE](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/observability) — overview · free · ~10 min

**Think it through** — a crashed Pod's logs vanished. Fix?

**Quiz**

<details><summary>Q1 — Easiest logging method?</summary>

Write to stdout/stderr.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Ship logs to a central backend.
</details>

**Sources** · checked 2026-12-13
1. Kubernetes — [Logging architecture](https://kubernetes.io/docs/concepts/cluster-administration/logging/) · official (read 2026-12-13)
2. Google Cloud — [Observability for GKE](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/observability) · official (read 2026-12-13)

---
← [Upgrades: release channels, auto-upgrade, auto-repair](gke-upgrades.md) · → [Troubleshooting: Pods, nodes, networking](k8s-troubleshooting.md)
