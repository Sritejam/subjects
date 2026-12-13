# Securing AI workloads

*Outbound control for agents and models.*

```mermaid
flowchart LR
  A["AI agent"] --> P["Secure Web Proxy"] --> W["web / tools"]
```

- **Secure Web Proxy can govern outbound traffic of AI agents** as a mandatory checkpoint.<sup>1</sup>
- **With Agent Gateway it enforces central policy for agent access to tools, endpoints and models.**<sup>1</sup>
- **Other Google AI security pages: ⚠ official page still to find.**

**Traps and failure modes**
- **Agents with unrestricted egress.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Secure Web Proxy](https://docs.cloud.google.com/secure-web-proxy/docs/overview) — overview · free · ~10 min

**Think it through** — an agent can browse arbitrary sites. What limits it?

**Quiz**

<details><summary>Q1 — Who sits as checkpoint?</summary>

Secure Web Proxy.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

An egress proxy with policy.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Secure Web Proxy](https://docs.cloud.google.com/secure-web-proxy/docs/overview) · official (read 2026-12-13)

---
← [Security Command Center and posture management](security-command-center.md) · → [Compliance: shared responsibility, Assured Workloads, Access Transparency](compliance-shared-responsibility.md)
