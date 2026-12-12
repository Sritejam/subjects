# Replication and consistency

*Keep copies of data on several machines for safety and read speed, and accept that copies can briefly disagree.*

```mermaid
flowchart LR
    W[Writes] --> L[(Leader)]
    L -- sync or async copy --> F1[(Follower 1)]
    L -- sync or async copy --> F2[(Follower 2)]
    R[Reads] --> L
    R --> F1
    R --> F2
```

- **Replication = copies on several machines.** It protects against a machine dying and lets you spread reads. It does not protect against a bad write: that gets copied too, so you still need backups.
- **Leader–follower is the common setup.** All writes go to one leader, which streams changes to followers; reads can go anywhere. If the leader dies, a follower is promoted (failover).
- **Sync vs async is the core trade-off.** Synchronous replication waits for a follower before confirming a write: no data loss, slower writes. Asynchronous confirms at once: fast, but the last writes can be lost if the leader dies.
- **Replication lag causes stale reads.** With async followers, a user can write, then read from a follower that hasn't caught up and not see their own change. Fix with read-your-writes: send that user's reads to the leader for a short time.
- **Strong vs eventual consistency.** Strong: every read sees the latest write (slower, needs coordination). Eventual: replicas converge if writes stop (faster, more available).
- **CAP in one line:** during a network partition, a system must choose between answering (availability) and staying correct (consistency). Without a partition you trade latency for consistency instead.

**Traps and failure modes**
- **Split brain:** two nodes both think they're leader and accept writes. Prevented with consensus (e.g. Raft) and fencing.
- **Failover loses writes:** with async replication, promote a follower and the old leader's last writes vanish.
- **Observe:** replication lag (seconds behind leader), failover events, and "I saved but it's gone" user reports.

**See it, go deeper**
- 🧪 [System Design in Depth: Replication](https://in-depth.vedgupta.in/system-design/topic/replication/) — run its simulator and watch out-of-sync replicas converge · free · 10 min
- 🧪 [System Design in Depth: Consensus](https://in-depth.vedgupta.in/system-design/topic/consensus/) — run its simulator: one node crashes, messages are delayed, and the rest still agree · free · 10 min
- 🧪 [The Secret Lives of Data: Raft](https://thesecretlivesofdata.com/raft/) ⚠ unverified — animated leader election and log replication · free · 10 min
- 📘 *Designing Data-Intensive Applications*, ch. 5 — the replication chapter · book

**Quiz**

<details><summary>Q1 — A user updates their profile and immediately sees the old one. Why, and one fix?</summary>

Their read hit an async follower that lagged. Fix: read-your-writes (route their reads to the leader briefly).
</details>

<details><summary>Q2 — Does replication replace backups?</summary>

No. A bad write or delete is replicated too; backups let you go back in time.
</details>

---
← [Database types](db-types.md) · ← [Caching](caching.md)
