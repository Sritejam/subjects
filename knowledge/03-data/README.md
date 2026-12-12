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

**Visual tour** — use in this order; each line jumps to the note where the visual lives
- 🖼 ByteByteGo database visuals — "which database to use" → [Database types](db-types.md)
- 🧪 Paperdraw — add a cache, then kill it and watch the database → [Caching](caching.md)
- 🧪 System Design in Depth — replication, then consensus simulators → [Replication and consistency](replication-consistency.md)

*Coming with future notes:* DSA Animator SQL (SQL) · PlanetScale B-trees and Indexing visualized (Indexes and B-trees)

**Notes in this chapter**
1. [Database types](db-types.md)
2. [Caching](caching.md)
3. [Replication and consistency](replication-consistency.md)
