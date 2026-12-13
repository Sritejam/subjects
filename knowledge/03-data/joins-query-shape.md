# Joins and query shape

*A join combines rows from several tables; many round-trips for related rows (the N+1 pattern) is the usual performance trap.*

```mermaid
flowchart LR
  W["weather rows"] -->|"city = name"| J["JOIN"]
  C["cities rows"] --> J --> O["combined rows"]
```

- **A join query accesses multiple tables, or the same table several times, at once.**<sup>1</sup>
- **Rows with no match are dropped by a plain (inner) join,** which is often not what you want.<sup>1</sup>
- **Write the explicit JOIN … ON form** introduced in SQL-92; the older comma-and-WHERE form gives identical results but is harder to read.<sup>1</sup>
- **List output columns explicitly** instead of asking for everything.<sup>1</sup>
- **N+1:** one query for a list, then one more per row. ⚠ not yet sourced; fix by one join or batched query.

**Traps and failure modes**
- **Loops that issue a query per item** (typical in AI-written ORM code). ⚠ not yet sourced.

**See it, go deeper**
- 📘 [PostgreSQL tutorial: joins](https://www.postgresql.org/docs/current/tutorial-join.html) — the weather and cities example · free · ~10 min

**Think it through** — a page lists 100 orders and shows the customer name; the log shows 101 queries. What is happening and what do you ask for?

**Quiz**

<details><summary>Q1 — What does an inner join do with unmatched rows?</summary>

Drops them.<sup>1</sup>
</details>

<details><summary>Q2 — Why prefer JOIN … ON?</summary>

Same result, clearer to read.<sup>1</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

N+1: one query for orders plus one per order for the customer. Ask for a single joined query.
</details>

**Sources** · checked 2026-12-13
1. PostgreSQL — [Joins tutorial](https://www.postgresql.org/docs/current/tutorial-join.html) · vendor docs (one product; concept applies widely)

---
← [Schemas, keys and constraints](schemas-keys-constraints.md) · → [Indexes and B-trees](indexes-btrees.md)
