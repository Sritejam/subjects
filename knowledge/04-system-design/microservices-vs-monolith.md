# Microservices vs monolith

*Microservices split a system into small services owned by small teams; you gain independent deploys and pay in network failures and operations.*

```mermaid
flowchart LR
  M["Monolith<br/>one deploy"] -->|"split by capability"| S["Services<br/>own data, own deploy"]
```

- **Microservices are small, loosely coupled services that talk through well-defined APIs,** run by autonomous teams.<sup>1</sup>
- **Claimed benefits:** faster deployment, innovation, maintainability, scalability and resilience.<sup>1</sup>
- **Costs** (network calls fail, data consistency across services, more to operate) are covered in the next notes: [Sagas](distributed-transactions-sagas.md), [Retries](retries-backoff-circuit-breakers.md), [Cascading failures](cascading-failures.md).
- **Start with a monolith unless team size or scaling demands a split.** ⚠ our guidance, not in the page read.

**Traps and failure modes**
- **A distributed monolith:** services that must deploy together. ⚠ our guidance.

**See it, go deeper**
- 📘 [Implementing microservices on AWS](https://docs.aws.amazon.com/whitepapers/latest/microservices-on-aws/microservices-on-aws.html) — introduction · free · ~15 min

**Think it through** — a 5-person team proposes 12 microservices for a new product. What questions do you ask?

**Quiz**

<details><summary>Q1 — Key trait of microservices?</summary>

Small, loosely coupled, API-connected services owned by autonomous teams.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Who owns each, how do they deploy and fail, where is the shared data? Likely start modular and split later.
</details>

**Sources** · checked 2026-12-13
1. AWS — [Implementing Microservices on AWS](https://docs.aws.amazon.com/whitepapers/latest/microservices-on-aws/microservices-on-aws.html) · official

---
← [Queues and pub/sub](queues-pubsub.md) · → [Replication and consistency: the system view](consistency-system-view.md)
