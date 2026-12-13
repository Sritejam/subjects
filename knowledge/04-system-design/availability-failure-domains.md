# Availability and failure domains

*Availability is how often the system works; you raise it by removing single points of failure at every level and measuring what users actually see.*

```mermaid
flowchart TB
  R["Region"] --> Z1["Zone A"]
  R --> Z2["Zone B"]
  Z1 --> I1["instances"]
  Z2 --> I2["instances"]
```

- **Availability is a measure of resilience.** AWS's paper defines it, shows how to measure it empirically and how to design highly available distributed systems.<sup>1</sup>
- **Availability can be derived from MTBF and MTTR (time between failures, time to repair),** but for distributed systems any forward-looking figure is a prediction.<sup>1</sup>
- **Software failures count as much as hardware.** Rule 2: give software availability equal focus.<sup>1</sup>
- **Reliability practices:** redundancy, fault-tolerant design, monitoring, automated recovery; resilience means withstanding and recovering from failures while keeping performance.<sup>2</sup>
- **A failure domain is whatever fails together** (an instance, a zone, a region). ⚠ definition not read in these pages; see the GCP chapter for zones and regions.

**Traps and failure modes**
- **Counting redundancy that shares a dependency.** Two servers behind one database are one failure domain. ⚠ our guidance.

**See it, go deeper**
- 📘 [Availability and beyond (AWS)](https://docs.aws.amazon.com/whitepapers/latest/availability-and-beyond-improving-resilience/availability-and-beyond-improving-resilience.html) — read the rules · free · ~20 min

**Think it through** — your service runs 3 app servers in one zone behind one database. What fails together, and what is the cheapest improvement?

**Quiz**

<details><summary>Q1 — What do MTBF and MTTR feed?</summary>

An availability calculation.<sup>1</sup>
</details>

<details><summary>Q2 — Software versus hardware focus?</summary>

Equal focus.<sup>1</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

Zone outage or the database takes everything down. Spread app servers across zones and give the database a standby in another zone.
</details>

**Sources** · checked 2026-12-13
1. AWS — [Availability and beyond](https://docs.aws.amazon.com/whitepapers/latest/availability-and-beyond-improving-resilience/availability-and-beyond-improving-resilience.html) · official
2. Google Cloud — [Reliability pillar](https://docs.cloud.google.com/architecture/framework/reliability) · official

---
← [Back-of-the-envelope estimation](back-of-envelope-estimation.md) · → [State: stateless vs stateful services, sessions vs tokens](state-stateless-sessions.md)
