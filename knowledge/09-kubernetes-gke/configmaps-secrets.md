# ConfigMaps and Secrets

*Keep configuration out of images.*

```mermaid
flowchart LR
  C["ConfigMap / Secret"] --> P["Pod: env, args, files"]
```

- **A ConfigMap stores non-confidential data** and decouples environment-specific config from images.<sup>1</sup>
- **Pods consume ConfigMaps as env vars, command-line args or files.**<sup>1</sup>
- **A Secret holds small amounts of sensitive data,** so you do not put it in code or images.<sup>2</sup>
- **Confidential data goes in a Secret, not a ConfigMap.**<sup>1</sup>

**Traps and failure modes**
- **Assuming Secrets are encrypted by default.** ⚠ not read; verify.

**See it, go deeper**
- 📘 [ConfigMaps](https://kubernetes.io/docs/concepts/configuration/configmap/) — overview · free · ~10 min
- 📘 [Secrets](https://kubernetes.io/docs/concepts/configuration/secret/) — overview · free · ~10 min

**Think it through** — where does a DB password go?

**Quiz**

<details><summary>Q1 — ConfigMap data type?</summary>

Non-confidential.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A Secret (better: an external secret manager).
</details>

**Sources** · checked 2026-12-13
1. Kubernetes — [ConfigMaps](https://kubernetes.io/docs/concepts/configuration/configmap/) · official (read 2026-12-13)
2. Kubernetes — [Secrets](https://kubernetes.io/docs/concepts/configuration/secret/) · official (read 2026-12-13)

---
← [StatefulSets, DaemonSets and Jobs](statefulsets-daemonsets-jobs.md) · → [Requests, limits and scheduling](requests-limits-scheduling.md)
