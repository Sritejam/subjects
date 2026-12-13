# Locks, leases and fencing

*A distributed lock that expires can be held by two clients at once if the first one stalls; safety needs more than a timer.*

```mermaid
sequenceDiagram
  Client1->>Lock: acquire (expires in 10s)
  Note over Client1: pauses 15s
  Client2->>Lock: acquire (after expiry)
  Client1->>Storage: write (stale!)
```

- **Redis documents Redlock as a more canonical distributed-lock algorithm** than the simple single-instance approach, because many libraries use weaker approaches.<sup>1</sup>
- **Locks expire (a TTL) so a crashed holder does not block forever.** ⚠ liveness/safety wording not captured.
- **A lease is a lock with an expiry;** a fencing token (increasing number) lets storage reject stale writers. ⚠ fencing not in the page read.
- **For leader election and critical locks Google advises proven consensus systems.**<sup>2</sup>

**Traps and failure modes**
- **Assuming the lock is still held after a long pause.** ⚠ our reasoning; the safety discussion was not read.

**See it, go deeper**
- 📘 [Distributed locks with Redis](https://redis.io/docs/latest/develop/clients/patterns/distributed-locks/) — Redlock · free · ~15 min

**Think it through** — a job holds a 30-second lock but a garbage-collection pause lasts 40 seconds. What can go wrong?

**Quiz**

<details><summary>Q1 — Why do locks have an expiry?</summary>

So a crashed holder cannot block forever. ⚠ reasoning.
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

The lock expires; a second worker starts; both write. A fencing token makes storage reject the first worker's stale write.
</details>

**Sources** · checked 2026-12-13
1. Redis — [Distributed locks with Redis](https://redis.io/docs/latest/develop/clients/patterns/distributed-locks/) · vendor docs
2. Google SRE book — [Managing critical state](https://sre.google/sre-book/managing-critical-state/) · official (Google)

---
← [Distributed transactions: sagas and the outbox](distributed-transactions-sagas.md) · → [Rate limiting and load shedding](rate-limiting-load-shedding.md)
