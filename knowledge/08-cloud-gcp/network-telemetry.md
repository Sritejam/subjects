# Network telemetry: VPC Flow Logs, Packet Mirroring, Cloud IDS

*Samples, copies and inspections of network traffic.*

```mermaid
flowchart LR
  N["network"] --> F["flow logs: samples"]
  N --> P["packet mirroring: copies"] --> I["Cloud IDS: inspects"]
```

- **VPC Flow Logs sample packets** for monitoring, forensics, security analysis and cost optimisation.<sup>1</sup>
- **They can be enabled at organisation and project levels.**<sup>1</sup>
- **Packet Mirroring copies traffic for analysis;** Google recommends Network Security Integration Packet Mirroring for new deployments.<sup>2</sup>
- **Cloud IDS detects intrusions, malware and spyware** by mirroring traffic to a Google-managed peered network.<sup>3</sup>

**Traps and failure modes**
- **Mirroring everything** is costly and noisy; filter by protocol, range or direction.<sup>3</sup>

**See it, go deeper**
- 📘 [VPC Flow Logs](https://docs.cloud.google.com/vpc/docs/flow-logs) — overview · free · ~10 min
- 📘 [Packet Mirroring](https://docs.cloud.google.com/vpc/docs/packet-mirroring) — overview · free · ~10 min
- 📘 [Cloud IDS](https://docs.cloud.google.com/intrusion-detection-system/docs/overview) — overview · free · ~10 min

**Think it through** — which IP addresses talked to a compromised VM last night?

**Quiz**

<details><summary>Q1 — What does Cloud IDS use?</summary>

Mirrored traffic in a Google-managed peered network.<sup>3</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

VPC Flow Logs.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [VPC Flow Logs](https://docs.cloud.google.com/vpc/docs/flow-logs) · official (read 2026-12-13)
2. Google Cloud — [Packet Mirroring](https://docs.cloud.google.com/vpc/docs/packet-mirroring) · official (read 2026-12-13)
3. Google Cloud — [Cloud IDS](https://docs.cloud.google.com/intrusion-detection-system/docs/overview) · official (read 2026-12-13)

---
← [Ops Agent and Managed Service for Prometheus](ops-agent-prometheus.md) · → [Infrastructure as code on Google Cloud](iac-on-gcp.md)
