# CAP and consensus

*When the network splits you cannot have both perfect consistency and full availability; consensus protocols pick consistency and elect leaders safely.*

```mermaid
flowchart TB
  P["network partition"] --> C["stay consistent: some nodes refuse"]
  P --> A["stay available: nodes may disagree"]
```

- **Distributed consensus is agreement among processes connected by an unreliable network.**<sup>1</sup>
- **Use it for a consistent view of state:** which process is the leader, critical shared state, distributed locking.<sup>1</sup>
- **Google recommends formally proven, thoroughly tested consensus systems** whenever you see leader election, critical shared state or locking.<sup>1</sup>
- **Distributing geographically is straightforward;** keeping a consistent view of state is the hard part.<sup>1</sup>
- **CAP, plainly:** during a partition choose consistency or availability. ⚠ the chapter title mentions CAP but the statement was not captured from the text read.

**Traps and failure modes**
- **Writing your own leader election.** Use a proven system.<sup>1</sup>

**See it, go deeper**
- 📘 [SRE: managing critical state](https://sre.google/sre-book/managing-critical-state/) — consensus and CAP · free · ~25 min

**Think it through** — two data centres lose the link between them. Should each keep accepting writes?

**Quiz**

<details><summary>Q1 — When should you use consensus?</summary>

Leader election, critical shared state, distributed locking.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

If both do, they diverge (available, inconsistent). If one side stops, it stays consistent but unavailable.
</details>

**Sources** · checked 2026-12-13
1. Google SRE book — [Managing critical state](https://sre.google/sre-book/managing-critical-state/) · official (Google)

---
← [Replication and consistency: the system view](consistency-system-view.md) · → [Sharding and consistent hashing](sharding-consistent-hashing.md)
