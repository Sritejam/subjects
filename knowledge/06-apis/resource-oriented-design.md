# Resource-oriented design and resource names

*Model the API as nouns (resources) with names that never change, and a small set of verbs over them.*

```mermaid
flowchart TB
  P["publishers/123"] --> B["publishers/123/books/456"]
```

- **A small set of standard methods gives the semantics for most operations;** custom methods exist where they do not fit.<sup>1</sup>
- **Interactions are stateless:** each is independent and both sides have clear roles.<sup>1</sup>
- **Resource-oriented design borrows from REST** but defines its own patterns.<sup>1</sup>
- **Each resource has a unique name** that users should store as its canonical identifier, unique within the API.<sup>2</sup>
- **Names use "/" to separate segments;** non-terminal segments must not contain "/".<sup>2</sup>

**Traps and failure modes**
- **Verbs in resource names** (/getBook). Use nouns plus standard methods. ⚠ our summary of the guide.

**See it, go deeper**
- 📘 [AIP-121: resource-oriented design](https://google.aip.dev/121) — principles · free · ~10 min
- 📘 [AIP-122: resource names](https://google.aip.dev/122) — naming rules · free · ~10 min

**Think it through** — an API has /createOrder, /cancelOrder, /getOrderStatus. How would you restructure it?

**Quiz**

<details><summary>Q1 — Resource names must be unique where?</summary>

Within the API.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A resource: orders/{id} with create, get, and (if needed) a custom cancel method.
</details>

**Sources** · checked 2026-12-13
1. Google AIPs — [AIP-121: Resource-oriented design](https://google.aip.dev/121) · official (Google API Improvement Proposals)
2. Google AIPs — [AIP-122: Resource names](https://google.aip.dev/122) · official (Google API Improvement Proposals)

---
← [HTTP caching and CORS for APIs](http-caching-cors.md) · → [Standard and custom methods](standard-custom-methods.md)
