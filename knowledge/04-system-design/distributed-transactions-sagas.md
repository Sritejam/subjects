# Distributed transactions: sagas and the outbox

*When one business action spans several services you cannot lock them all; a saga runs local steps and undoes earlier ones with compensating steps on failure.*

```mermaid
flowchart LR
  A["Create order"] --> B["Reserve stock"] --> C["Charge card"]
  C -.->|"fails"| B2["Release stock"] -.-> A2["Cancel order"]
```

- **A distributed transaction calls multiple services before completing.** Relational databases keep ACID with two-phase commit (prepare, then commit; a refusal in prepare rolls back).<sup>1</sup>
- **Sagas replace 2PC across services:** a sequence of local transactions with compensating transactions on failure.<sup>1,2</sup>
- **Orchestration: a central coordinator tells each service what to do.** ⚠ detail partly captured.<sup>1</sup>
- **Choreography: services react to each other's events,** loosely coupled, no single point of failure, but harder to manage as services grow; compensations and retries add complexity.<sup>2</sup>
- **Use choreography for few participants and simple flows.**<sup>2</sup>
- **Outbox:** write the event to your own database in the same local transaction, then publish it. ⚠ not sourced here.

**Traps and failure modes**
- **Compensation that is not safe to repeat.** Make steps idempotent. See [Retries](retries-backoff-circuit-breakers.md).<sup>3</sup>

**See it, go deeper**
- 📘 [Saga orchestration](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/saga-orchestration.html) — pattern page · free · ~10 min
- 📘 [Saga choreography](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/saga-choreography.html) — when to use · free · ~10 min

**Think it through** — booking a trip reserves a flight, hotel and car in three services. The car fails. What happens to the flight and hotel?

**Quiz**

<details><summary>Q1 — Why not 2PC across services?</summary>

It couples services and locks resources; sagas use local steps plus compensation. ⚠ reasoning.
</details>

<details><summary>Q2 — When choose choreography?</summary>

Few participants, simple flow.<sup>2</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

Compensating steps cancel the hotel and flight reservations.
</details>

**Sources** · checked 2026-12-13
1. AWS — [Saga orchestration pattern](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/saga-orchestration.html) · official
2. AWS — [Saga choreography pattern](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/saga-choreography.html) · official
3. AWS — [Retry with backoff](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/retry-backoff.html) · official

---
← [Sharding and consistent hashing](sharding-consistent-hashing.md) · → [Locks, leases and fencing](locks-leases-fencing.md)
