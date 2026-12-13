# Indexes and B-trees

*An index is a second, sorted structure that finds rows without reading the whole table; it speeds reads and taxes writes.*

```mermaid
flowchart LR
  Q["WHERE id = 42"] --> I["Index (B-tree)"] --> R["row location"] --> T["table"]
```

- **Like a book's index,** a database index lets the system jump to matching rows instead of scanning everything.<sup>1</sup>
- **You must anticipate which columns will be searched** and create indexes for them; the database then keeps them up to date.<sup>1</sup>
- **Indexes cost something:** they add overhead to every insert, update and delete.<sup>1</sup>
- **B-tree is the default type** and handles equality and range queries (<, <=, =, >=, >) on sortable data, including BETWEEN, IN and prefix patterns such as LIKE 'foo%' (not '%bar').<sup>2</sup>
- **Other types exist:** Hash, GiST, SP-GiST, GIN, BRIN (and the bloom extension) for special cases.<sup>2</sup>
- **Why B-trees:** see [Trees and balanced search trees](../02-dsa/trees-bst-avl.md) for the balanced-tree idea; ⚠ node-size reasoning not sourced.

**Traps and failure modes**
- **Index everything.** Each extra index slows writes and uses space.<sup>1</sup>
- **Leading wildcard searches** cannot use a B-tree.<sup>2</sup>

**See it, go deeper**
- 📘 [PostgreSQL: indexes](https://www.postgresql.org/docs/current/indexes-intro.html) — intro and the book analogy · free · ~10 min
- 📘 [Index types](https://www.postgresql.org/docs/current/indexes-types.html) — which operators use which type · free · ~10 min

**Think it through** — a search "email LIKE '%@acme.com'" is slow despite an index on email. Why?

**Quiz**

<details><summary>Q1 — Default index type?</summary>

B-tree.<sup>2</sup>
</details>

<details><summary>Q2 — Cost of an index?</summary>

Overhead on data changes.<sup>1</sup>
</details>

<details><summary>Q3 — Does LIKE '%bar' use a B-tree?</summary>

No.<sup>2</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

The pattern starts with a wildcard, so a B-tree cannot be used; reverse the stored value or use a different approach.
</details>

**Sources** · checked 2026-12-13
1. PostgreSQL — [Indexes introduction](https://www.postgresql.org/docs/current/indexes-intro.html) · vendor docs (one product; concept applies widely)
2. PostgreSQL — [Index types](https://www.postgresql.org/docs/current/indexes-types.html) · vendor docs (one product; concept applies widely)

---
← [Joins and query shape](joins-query-shape.md) · → [Reading a query plan](reading-query-plans.md)
