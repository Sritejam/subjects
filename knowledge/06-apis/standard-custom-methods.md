# Standard and custom methods

*Get, list, create, update and delete cover most needs and behave predictably; add a custom verb only for actions that do not fit.*

```mermaid
flowchart LR
  S["Standard: Get List Create Update Delete"] --- C["Custom: e.g. :cancel"]
```

- **APIs must provide a Get method for resources;** it returns data from a single resource.<sup>1</sup>
- **Get follows the REST habit of a GET to the resource's URI.**<sup>1</sup>
- **Custom methods express arbitrary actions that are difficult to model with standard ones,** keeping the API's vocabulary close to user intent.<sup>2</sup>
- **Use a custom method only when standard methods cannot easily express it;** prefer standard ones for consistent semantics.<sup>2</sup>

**Traps and failure modes**
- **A custom method for everything** destroys predictability.<sup>2</sup>

**See it, go deeper**
- 📘 [AIP-131: Get](https://google.aip.dev/131) — standard method · free · ~5 min
- 📘 [AIP-136: custom methods](https://google.aip.dev/136) — when to use · free · ~5 min

**Think it through** — "archive a book" could be an Update setting archived=true, or a custom method. Which and why?

**Quiz**

<details><summary>Q1 — When are custom methods right?</summary>

When the action cannot be easily expressed with standard methods.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

If archiving is just a field change use Update; use a custom method if it triggers a process that the standard methods cannot express.
</details>

**Sources** · checked 2026-12-13
1. Google AIPs — [AIP-131: Standard methods: Get](https://google.aip.dev/131) · official (Google API Improvement Proposals)
2. Google AIPs — [AIP-136: Custom methods](https://google.aip.dev/136) · official (Google API Improvement Proposals)

---
← [Resource-oriented design and resource names](resource-oriented-design.md) · → [Pagination and field behaviour](pagination-field-behaviour.md)
