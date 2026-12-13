# Data and databases

*How databases, indexes and caches behave, so you can tell when a query or schema will be slow or wrong at scale.*

```mermaid
mindmap
  root((Data))
    Choosing
      Database types
    Relational
      Schemas, joins
      Indexes, plans
      JSON
    Transactions
      ACID, WAL
      Isolation
      Locks
    Scale
      Replication
      Partitioning
      Backups
    In-memory
      Caching
      Redis beyond caching
```

**Visual tour** — use in this order; each line jumps to the note where the visual lives
- 📘 PostgreSQL EXPLAIN — read a plan tree → [Reading a query plan](reading-query-plans.md)
- 📘 Redis persistence — RDB vs AOF → [Redis beyond caching](redis-beyond-caching.md)

**Notes in this chapter**
1. [Database types: relational, document, key-value, wide-column, graph, search](db-types.md)
2. [Schemas, keys and constraints](schemas-keys-constraints.md)
3. [Joins and query shape](joins-query-shape.md)
4. [Indexes and B-trees](indexes-btrees.md)
5. [Reading a query plan](reading-query-plans.md)
6. [JSON in a relational database](json-in-relational.md)
7. [Transactions and ACID](transactions-acid.md)
8. [Isolation levels and anomalies](isolation-levels.md)
9. [Locks and deadlocks](locks-deadlocks.md)
10. [Replication and consistency](replication-consistency.md)
11. [Partitioning and sharding](partitioning-sharding.md)
12. [Backups and recovery](backups-recovery.md)
13. [Caching](caching.md)
14. [Redis beyond caching: persistence, pub/sub, streams](redis-beyond-caching.md)
