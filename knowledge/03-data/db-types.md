# Database types: relational, document, key-value, wide-column, graph, search

*Pick the store by how you read and write the data, not by fashion; this note grounds only the relational and key-value ends from product docs and marks the rest.*

```mermaid
flowchart TB
  Q{"Main access pattern?"}
  Q -->|"joins, constraints, transactions"| R["Relational"]
  Q -->|"lookup by key, very fast"| K["Key-value / in-memory"]
  Q -->|"nested documents"| DOC["Document ⚠"]
  Q -->|"huge write volume by row key"| W["Wide-column ⚠"]
  Q -->|"relationships"| G["Graph ⚠"]
  Q -->|"text relevance"| S["Search ⚠"]
```

- **Relational stores data in tables queried with SQL.** The query command is SELECT; joins combine tables.<sup>1</sup>
- **A relational database can also hold JSON** (json and jsonb types), blurring the line with document stores.<sup>2</sup>
- **Redis is a key-value / in-memory store with rich data types:** strings, hashes, lists, sets, sorted sets, streams, JSON, geospatial, time series, vector sets and more.<sup>3</sup>
- **Document, wide-column, graph and search stores:** ⚠ not yet sourced here; cloud-specific options are in the GCP chapter (Firestore, Bigtable, and others).
- **Rule of thumb:** start relational when you need constraints, joins and transactions; add a key-value store for speed; add the others only for a measured need. ⚠ our guidance.

**Traps and failure modes**
- **One database for everything,** or **a different database for each feature:** both create pain; decide per access pattern. ⚠ our guidance.

**See it, go deeper**
- 📘 [PostgreSQL: queries overview](https://www.postgresql.org/docs/current/queries-overview.html) — what a query is · free · ~5 min
- 📘 [Redis data types](https://redis.io/docs/latest/develop/data-types/) — the type list · free · ~10 min

**Think it through** — a team stores shopping carts in a relational table and loads them on every page view. Cart reads are 95% of traffic and carts vanish after a week. What would you consider adding, and what do you keep relational?

**Quiz**

<details><summary>Q1 — Which language queries relational data?</summary>

SQL; SELECT retrieves.<sup>1</sup>
</details>

<details><summary>Q2 — Name three Redis data types.</summary>

Strings, hashes, lists, sets, sorted sets, streams (any).<sup>3</sup>
</details>

<details><summary>Q3 — Can a relational database store JSON?</summary>

Yes: json and jsonb in PostgreSQL.<sup>2</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

A key-value store (for example Redis) for fast cart reads with expiry; keep orders and payments in the relational database for transactions and constraints.
</details>

**Sources** · checked 2026-12-13
1. PostgreSQL — [Queries overview](https://www.postgresql.org/docs/current/queries-overview.html) · vendor docs (one product; concept applies widely)
2. PostgreSQL — [JSON types](https://www.postgresql.org/docs/current/datatype-json.html) · vendor docs (one product; concept applies widely)
3. Redis — [Redis data types](https://redis.io/docs/latest/develop/data-types/) · vendor docs

---
→ [Schemas, keys and constraints](schemas-keys-constraints.md)
