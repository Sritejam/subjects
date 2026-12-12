# Data and databases

*How databases, indexes and caches behave, so you can tell when a query or schema will be slow or wrong at scale.*

```mermaid
mindmap
  root((Data))
    Choosing
      Relational
      Key-value
      Document
      Wide-column
      Graph
    Speed
      Indexes and B-trees
      Caching
    Scale
      Replication
      Consistency
```

**Visual tour** — use in this order
- 🧪 [DSA Animator SQL](https://dsaanimator.com/sql) — run WHERE, JOINs and window functions step by step · free
- 🧪 [PlanetScale: B-trees and indexes](https://planetscale.com/blog/btrees-and-database-indexes) — watch a B-tree insert and look up keys · free
- 🧪 [Indexing visualized](https://visualizejs.com/backend/database-indexing) — full scan vs index, and why writes slow down · free

**Notes in this chapter**
1. [Database types](db-types.md)
2. [Caching](caching.md)
3. [Replication and consistency](replication-consistency.md)
