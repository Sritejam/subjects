# Tracker: Data and databases

Tracking lives here, not in the notes. The AI skills (`quiz`, `revise`, `course-progress`, `log-miss`) update this file; you can tick boxes here too. Status: `learning` = started · `review` = passed the quiz once · `mastered` = passed it on 3 spaced reviews. `—` = not started.

## Data

| Note | Status | Confidence | Last reviewed | Next review | Covered by | Depth |
|---|---|---|---|---|---|---|
| [Caching](../knowledge/03-data/caching.md) | — | — | — | — | — | — |
| [Database types](../knowledge/03-data/db-types.md) | — | — | — | — | — | — |
| [Replication and consistency](../knowledge/03-data/replication-consistency.md) | — | — | — | — | — | — |

## Planned notes

Carried over from the old checklists in `archive/` (one row per top-level item). Each becomes a note, is merged into one, or is dropped when it overlaps ([one concept, one home](../PLAN.md)). `Covered by` is filled when a note exists.

| Planned note | Old checklist | Covered by |
|---|---|---|
| Relational | `archive/03-data-and-databases/01-database-types.md` | [Database types](../knowledge/03-data/db-types.md) |
| Key-value | `archive/03-data-and-databases/01-database-types.md` | [Database types](../knowledge/03-data/db-types.md) |
| Document | `archive/03-data-and-databases/01-database-types.md` | [Database types](../knowledge/03-data/db-types.md) |
| Wide-column | `archive/03-data-and-databases/01-database-types.md` | [Database types](../knowledge/03-data/db-types.md) |
| Graph | `archive/03-data-and-databases/01-database-types.md` | [Database types](../knowledge/03-data/db-types.md) |
| WHERE | `archive/03-data-and-databases/02-sql.md` | — |
| JOINs | `archive/03-data-and-databases/02-sql.md` | — |
| GROUP BY | `archive/03-data-and-databases/02-sql.md` | — |
| Window functions | `archive/03-data-and-databases/02-sql.md` | — |
| Why an index turns a full scan into a few page reads | `archive/03-data-and-databases/03-indexes-btrees.md` | — |
| How composite indexes match query order | `archive/03-data-and-databases/03-indexes-btrees.md` | — |
| Why every extra index slows writes | `archive/03-data-and-databases/03-indexes-btrees.md` | — |
| What to cache | `archive/03-data-and-databases/04-caches.md` | [Caching](../knowledge/03-data/caching.md) |
| When entries go stale | `archive/03-data-and-databases/04-caches.md` | [Caching](../knowledge/03-data/caching.md) |
| Replication | `archive/03-data-and-databases/05-replication-consistency.md` | [Replication and consistency](../knowledge/03-data/replication-consistency.md) |
| Consistency | `archive/03-data-and-databases/05-replication-consistency.md` | [Replication and consistency](../knowledge/03-data/replication-consistency.md) |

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
