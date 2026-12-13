# Schemas, keys and constraints

*Constraints let the database reject bad data itself, so every app and every AI-written script is held to the same rules.*

```mermaid
erDiagram
  PRODUCTS ||--o{ ORDERS : "referenced by"
  PRODUCTS { int product_no PK }
  ORDERS { int order_id PK int product_no FK }
```

- **A check constraint is the most generic kind:** a condition on a row's values.<sup>1</sup>
- **Not-null forbids missing values in a column.**<sup>1</sup>
- **Unique makes values distinct across rows** for a column or group of columns.<sup>1</sup>
- **A primary key identifies a row;** useful documentation for people and client programs.<sup>1</sup>
- **A foreign key forces values to match a row in another table,** so you cannot create an order for a product that does not exist; a table can reference itself.<sup>1</sup>
- **Normalisation in plain words:** store each fact once and link by key. ⚠ not yet sourced.

**Traps and failure modes**
- **No constraints "for speed",** then silent bad data. ⚠ our guidance.

**See it, go deeper**
- 📘 [PostgreSQL: constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) — the five constraint kinds · free · ~15 min

**Think it through** — two services insert customers with the same email and support sees duplicates. Where do you enforce uniqueness?

**Quiz**

<details><summary>Q1 — What does a foreign key guarantee?</summary>

Values match a row in the referenced table.<sup>1</sup>
</details>

<details><summary>Q2 — Which constraint stops missing values?</summary>

Not-null.<sup>1</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

In the database with a unique constraint; application checks alone race.
</details>

**Sources** · checked 2026-12-13
1. PostgreSQL — [Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) · vendor docs (one product; concept applies widely)

---
← [Database types: relational, document, key-value, wide-column, graph, search](db-types.md) · → [Joins and query shape](joins-query-shape.md)
