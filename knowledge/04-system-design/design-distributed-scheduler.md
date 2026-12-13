# Designing a distributed scheduler (cron)

*Cron on many machines: avoid both missing a job and running it twice when a machine fails.*

```mermaid
flowchart LR
  S["schedule"] --> L["leader replica"] --> W["launch job"]
  L -.->|"state replicated"| F["follower replicas"]
```

- **Cron is a Unix utility that launches jobs at set times or intervals;** the chapter explains how to make it reliable across machine failures in a distributed environment.<sup>1</sup>
- **Google runs one distributed cron service** for most internal teams needing periodic jobs.<sup>1</sup>
- **State and leader agreement** use consensus (see [CAP and consensus](cap-consensus.md)).<sup>2</sup>
- **Choose a failure default:** skip a launch or risk a double launch, and make jobs idempotent. ⚠ our reading; the full trade-off text was not captured.

**Traps and failure modes**
- **Two schedulers both think they are leader.** See [Locks, leases and fencing](locks-leases-fencing.md).

**See it, go deeper**
- 📘 [SRE: distributed periodic scheduling with cron](https://sre.google/sre-book/distributed-periodic-scheduling/) — read the design discussion · free · ~25 min

**Think it through** — the leader scheduler crashes just as a billing job should launch. What do you want to happen?

**Quiz**

<details><summary>Q1 — What does cron do?</summary>

Launches jobs at user-defined times or intervals.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A new leader takes over and decides whether the job already launched (from replicated state), launching once.
</details>

**Sources** · checked 2026-12-13
1. Google SRE book — [Distributed periodic scheduling](https://sre.google/sre-book/distributed-periodic-scheduling/) · official (Google)
2. Google SRE book — [Managing critical state](https://sre.google/sre-book/managing-critical-state/) · official (Google)

---
← [Designing a key-value store](design-key-value-store.md)
