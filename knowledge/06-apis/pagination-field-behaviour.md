# Pagination and field behaviour

*Collections grow without limit, so paginate from day one; and say for each field whether it is required, optional or output-only.*

```mermaid
sequenceDiagram
  Client->>API: list (page_size=50)
  API-->>Client: 50 items + next_page_token
  Client->>API: list (page_token)
```

- **Collections can be arbitrarily large and grow,** raising lookup time and response size.<sup>1</sup>
- **Paginate from the start:** adding pagination to an existing method later is a backwards-incompatible change.<sup>1</sup>
- **Callers pass a page token from the previous response to get the next page.** ⚠ token mechanics not captured from the text read.
- **Document field behaviour** (required, optional, immutable, output-only) with annotations so tools and client libraries can use it.<sup>2</sup>

**Traps and failure modes**
- **Returning "all results" at first** and paginating later breaks clients.<sup>1</sup>

**See it, go deeper**
- 📘 [AIP-158: pagination](https://google.aip.dev/158) — rules · free · ~10 min
- 📘 [AIP-203: field behavior](https://google.aip.dev/203) — annotations · free · ~5 min

**Think it through** — a list endpoint returns every order; at 2 million orders it times out. What would you change, and why is it a breaking change now?

**Quiz**

<details><summary>Q1 — Why paginate at the outset?</summary>

Adding it later is backwards-incompatible.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Add page size and token; existing clients expecting all rows break, which is why you paginate at the outset.
</details>

**Sources** · checked 2026-12-13
1. Google AIPs — [AIP-158: Pagination](https://google.aip.dev/158) · official (Google API Improvement Proposals)
2. Google AIPs — [AIP-203: Field behavior documentation](https://google.aip.dev/203) · official (Google API Improvement Proposals)

---
← [Standard and custom methods](standard-custom-methods.md) · → [Errors that clients can act on](errors-clients-can-act-on.md)
