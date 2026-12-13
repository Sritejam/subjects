# Design principles: the well-architected pillars

*Every design trades five or six qualities against each other; the pillars are a checklist so you notice the trade you are making.*

```mermaid
flowchart LR
  W["Workload"] --- S["Security"] --- R["Reliability"] --- P["Performance"] --- C["Cost"] --- O["Operations"] --- Su["Sustainability"]
```

- **Google's framework helps you design and operate a topology that is secure, efficient, resilient, high-performing, cost-effective and sustainable.**<sup>1</sup>
- **A pillar is a non-functional focus area:** security, reliability, performance, cost, operations or sustainability.<sup>1</sup>
- **A perspective is a cross-pillar view** for one technology, domain or sector.<sup>1</sup>
- **Reliability = consistently performing intended functions** under defined conditions; practices include redundancy, fault-tolerant design, monitoring and automated recovery.<sup>2</sup>
- **Performance and cost trade off, but not always:** autoscaling gives predictable performance and removes idle resources.<sup>3</sup>
- **Optimisation is continuous,** not a one-time activity.<sup>3</sup>

**Traps and failure modes**
- **Optimising one pillar silently.** Name the pillar you are sacrificing. ⚠ our guidance.

**See it, go deeper**
- 📘 [Google Cloud Well-Architected Framework](https://docs.cloud.google.com/architecture/framework) — pillar overview · free · ~10 min

**Think it through** — a team doubles server count "for safety". Which pillars move, which way?

**Quiz**

<details><summary>Q1 — Name the six Google pillars.</summary>

Security, reliability, performance, cost, operations, sustainability.<sup>1</sup>
</details>

<details><summary>Q2 — What is a perspective?</summary>

A cross-pillar view for a technology, domain or sector.<sup>1</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

Reliability may rise; cost rises; operations load rises; sustainability may fall.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Well-Architected Framework](https://docs.cloud.google.com/architecture/framework) · official
2. Google Cloud — [Reliability pillar](https://docs.cloud.google.com/architecture/framework/reliability) · official
3. Google Cloud — [Performance optimization pillar](https://docs.cloud.google.com/architecture/framework/performance-optimization) · official

---
→ [Back-of-the-envelope estimation](back-of-envelope-estimation.md)
