# Reading a query plan

*EXPLAIN shows the plan the database chose and what it expects each step to cost; it tells you whether your index is used.*

```mermaid
flowchart TB
  T["top node: total cost"] --> J["join / sort / aggregate"] --> S["scan nodes: read rows"]
```

- **A plan is a tree.** Scan nodes at the bottom return raw rows; joins, aggregation and sorting sit above.<sup>1</sup>
- **EXPLAIN prints one line per node with cost estimates;** the top line shows the estimated total cost the planner tries to minimise.<sup>1</sup>
- **Estimates are not exact:** statistics are random samples and costs depend on the platform.<sup>1</sup>
- **EXPLAIN ANALYZE** also runs the query to compare estimates with reality. ⚠ detail not captured from page text.
- **What to look for:** sequential scan on a big table where you expected an index scan. ⚠ our guidance.

**Traps and failure modes**
- **Trusting estimates blindly** when statistics are stale.<sup>1</sup>

**See it, go deeper**
- 📘 [Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html) — the first examples · free · ~15 min

**Think it through** — a query got slow after a table grew tenfold. How do you find out why?

**Quiz**

<details><summary>Q1 — What is at the bottom of a plan tree?</summary>

Scan nodes.<sup>1</sup>
</details>

<details><summary>Q2 — What number does the planner minimise?</summary>

Estimated total cost.<sup>1</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

Run EXPLAIN (and ANALYZE) to see whether it scans the whole table and whether an index would help.
</details>

**Sources** · checked 2026-12-13
1. PostgreSQL — [Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html) · vendor docs (one product; concept applies widely)

---
← [Indexes and B-trees](indexes-btrees.md) · → [JSON in a relational database](json-in-relational.md)
