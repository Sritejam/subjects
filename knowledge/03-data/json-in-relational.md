# JSON in a relational database

*Store flexible documents in a column without a second database; the price is weaker constraints and awkward queries.*

```mermaid
flowchart LR
  J["json: exact text copy"] --- B["jsonb: binary, indexable"]
```

- **PostgreSQL has two JSON types: json and jsonb.**<sup>1</sup>
- **json keeps the exact input text** (white space, key order) and re-parses on every use.<sup>1</sup>
- **jsonb is stored decomposed in binary:** slightly slower to write, significantly faster to process, and it supports indexing.<sup>1</sup>
- **jsonb does not keep white space, key order or duplicate keys.**<sup>1</sup>
- **When it helps:** attributes that vary per row. When it hurts: data you filter, join or constrain heavily belongs in real columns. ⚠ our guidance.

**Traps and failure modes**
- **Everything in one JSON blob** loses constraints and join speed. ⚠ our guidance.

**See it, go deeper**
- 📘 [PostgreSQL: JSON types](https://www.postgresql.org/docs/current/datatype-json.html) — json vs jsonb · free · ~10 min

**Think it through** — product attributes differ per category (shoes: size, TVs: panel type). Columns or JSON?

**Quiz**

<details><summary>Q1 — Which type is indexable?</summary>

jsonb.<sup>1</sup>
</details>

<details><summary>Q2 — Which preserves key order?</summary>

json.<sup>1</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

Shared fields as columns; the varying attributes as jsonb with an index if you filter on them.
</details>

**Sources** · checked 2026-12-13
1. PostgreSQL — [JSON types](https://www.postgresql.org/docs/current/datatype-json.html) · vendor docs (one product; concept applies widely)

---
← [Reading a query plan](reading-query-plans.md) · → [Transactions and ACID](transactions-acid.md)
