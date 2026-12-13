# Software supply chain: Artifact Analysis and Binary Authorization

*Scan what you built; deploy only what you trust.*

```mermaid
flowchart LR
  B["build"] --> A["Artifact Analysis scan"] --> BA["Binary Authorization"] --> D["deploy"]
```

- **Artifact Analysis provides software composition analysis and metadata storage;** scanning matches files against known vulnerabilities.<sup>1</sup>
- **It is built into Artifact Registry and GKE.**<sup>1</sup>
- **Binary Authorization enforces deploy-time controls so only trusted images deploy,** requiring signatures and policy compliance.<sup>2</sup>
- **Continuous validation monitors running Pods against policy** and writes log entries on violations.<sup>2</sup>

**Traps and failure modes**
- **Scanning without enforcement** lets known-bad images run. ⚠ our reading.

**See it, go deeper**
- 📘 [Artifact Analysis](https://docs.cloud.google.com/artifact-analysis/docs/artifact-analysis) — overview · free · ~10 min
- 📘 [Binary Authorization](https://docs.cloud.google.com/binary-authorization/docs/overview) — overview · free · ~10 min

**Think it through** — how do you stop unsigned images reaching production?

**Quiz**

<details><summary>Q1 — What does Artifact Analysis do?</summary>

Scan and store metadata.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Binary Authorization requiring signed attestations.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Artifact Analysis](https://docs.cloud.google.com/artifact-analysis/docs/artifact-analysis) · official (read 2026-12-13)
2. Google Cloud — [Binary Authorization](https://docs.cloud.google.com/binary-authorization/docs/overview) · official (read 2026-12-13)

---
← [Confidential Computing](confidential-computing.md) · → [Security Command Center and posture management](security-command-center.md)
