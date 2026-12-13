# Tracker: Data and databases

Tracking lives here, not in the notes. The AI skills (`quiz`, `revise`, `course-progress`, `log-miss`) update this file; you can tick boxes here too. Status: `learning` = started · `review` = passed the quiz once · `mastered` = passed it on 3 spaced reviews. `—` = not started.

## Data

| Note | Status | Confidence | Last reviewed | Next review | Covered by | Depth |
|---|---|---|---|---|---|---|
| [Caching](../knowledge/03-data/caching.md) | — | — | — | — | — | — |
| [Database types](../knowledge/03-data/db-types.md) | — | — | — | — | — | — |
| [Replication and consistency](../knowledge/03-data/replication-consistency.md) | — | — | — | — | — | — |

## Outline (planned notes)

The whole subject. Built 2026-12-13 from the [PostgreSQL documentation](https://www.postgresql.org/docs/current/) (as the reference relational database) and the [Redis docs](https://redis.io/docs/latest/); Google Cloud's managed databases are in [08-cloud-gcp](08-cloud-gcp.md) branch C. Every source opened 2026-12-13.

### A · Choosing a database

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Database types: relational, document, key-value, wide-column, graph, search | what each is good and bad at | [Queries overview](https://www.postgresql.org/docs/current/queries-overview.html) · [Redis data types](https://redis.io/docs/latest/develop/data-types/) · GCP options in [08](08-cloud-gcp.md) | — | [✅ written](../knowledge/03-data/db-types.md) | ✅ [written](../knowledge/03-data/db-types.md) |

### B · Relational fundamentals

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Schemas, keys and constraints | primary/foreign keys, unique, check; normalisation in plain words | [Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) | — | — | [✅ written](../knowledge/03-data/schemas-keys-constraints.md) |
| Joins and query shape | how joins work; N+1 queries | [Joins](https://www.postgresql.org/docs/current/tutorial-join.html) | — | — | [✅ written](../knowledge/03-data/joins-query-shape.md) |
| Indexes and B-trees | what an index speeds up and slows down; index types | [Indexes](https://www.postgresql.org/docs/current/indexes.html) · [Index types](https://www.postgresql.org/docs/current/indexes-types.html) | — | — | [✅ written](../knowledge/03-data/indexes-btrees.md) |
| Reading a query plan | EXPLAIN: seq scan vs index scan, cost | [Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html) | — | — | [✅ written](../knowledge/03-data/reading-query-plans.md) |
| JSON in a relational database | when JSON columns help or hurt | [JSON types](https://www.postgresql.org/docs/current/datatype-json.html) | — | — | [✅ written](../knowledge/03-data/json-in-relational.md) |

### C · Transactions and concurrency

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Transactions and ACID | atomicity, durability via the write-ahead log | [WAL intro](https://www.postgresql.org/docs/current/wal-intro.html) | — | — | [✅ written](../knowledge/03-data/transactions-acid.md) |
| Isolation levels and anomalies | read committed, repeatable read, serializable; MVCC | [MVCC](https://www.postgresql.org/docs/current/mvcc.html) · [Isolation](https://www.postgresql.org/docs/current/transaction-iso.html) | — | — | [✅ written](../knowledge/03-data/isolation-levels.md) |
| Locks and deadlocks | row and table locks, how deadlocks happen | [Explicit locking](https://www.postgresql.org/docs/current/explicit-locking.html) | — | — | [✅ written](../knowledge/03-data/locks-deadlocks.md) |

### D · Scale and availability

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Replication and consistency | leader/follower, sync vs async, read-your-writes | [High availability](https://www.postgresql.org/docs/current/high-availability.html) | — | — | ✅ [written](../knowledge/03-data/replication-consistency.md) |
| Partitioning and sharding | splitting tables and data across nodes | [Partitioning](https://www.postgresql.org/docs/current/ddl-partitioning.html) | — | — | [✅ written](../knowledge/03-data/partitioning-sharding.md) |
| Backups and recovery | RPO/RTO, point-in-time recovery | [Backup and restore](https://www.postgresql.org/docs/current/backup.html) | — | — | [✅ written](../knowledge/03-data/backups-recovery.md) |

### E · Caching and in-memory data

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Caching | cache-aside, write-through, invalidation, stampedes | [Redis eviction](https://redis.io/docs/latest/develop/reference/eviction/) | — | — | ✅ [written](../knowledge/03-data/caching.md) |
| Redis beyond caching: persistence, pub/sub, streams | when Redis is a datastore | [Persistence](https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/) · [Pub/sub](https://redis.io/docs/latest/develop/pubsub/) · [Streams](https://redis.io/docs/latest/develop/data-types/streams/) | — | — | [✅ written](../knowledge/03-data/redis-beyond-caching.md) |

## Key points: Caching
- [ ] Expiry and eviction are different
- [ ] A cache holds copies, so it may drop them
- [ ] Caches are private or shared
- [ ] Hit ratio tells you if the cache works
- [ ] Cache-aside is the usual read pattern
- [ ] Cache-aside always misses first
- [ ] Prefetch fixes cold misses for reference data
- [ ] Write-through and write-behind mirror every write
- [ ] A full cache evicts by policy
- [ ] Stampede
- [ ] Cold start
- [ ] Leaking private data
- [ ] Writes fail with volatile policies
- [ ] Not prompt caching
- [ ] Lock so only one caller refills
- [ ] Collapse requests
- [ ] Serve stale while refreshing

## Key points: Database types
- [ ] Relational is the default
- [ ] Key-value is for speed on one key
- [ ] Document stores keep an object together
- [ ] Wide-column is for massive, predictable writes
- [ ] Graph is for "who is connected to whom"
- [ ] Analytics is a separate world
- [ ] Picking NoSQL "for scale" too early
- [ ] Key-value as a primary store
- [ ] ACE trap

## Key points: Replication and consistency
- [ ] Replication = copies on several machines
- [ ] Leader–follower is the common setup
- [ ] Sync vs async is the core trade-off
- [ ] Replication lag causes stale reads
- [ ] Strong vs eventual consistency
- [ ] CAP in one line
- [ ] Split brain
- [ ] Failover loses writes
- [ ] Observe

## Misses
_None logged._
