# A small Go HTTP service, end to end

*Routes, handlers and JSON: the shape of a typical API.*

```mermaid
flowchart LR
  R["request"] --> RT["router"] --> H["handler"] --> J["JSON response"]
```

- **The tutorial builds a RESTful API server with two endpoints** for a store selling vinyl records.<sup>1</sup>
- **Gin is used to route requests, read request details and marshal JSON.**<sup>1</sup>
- **It assumes basic familiarity with Go and its tooling.**<sup>1</sup>
- **Connect it to API design:** see [Resource-oriented design](../06-apis/resource-oriented-design.md).

**Traps and failure modes**
- **Skipping input validation.** See [Input validation](../06-apis/input-validation-api-edge.md).

**See it, go deeper**
- 📘 [Tutorial: web service](https://go.dev/doc/tutorial/web-service-gin) — official · free · ~10 min

**Think it through** — what three jobs does a framework like Gin do here?

**Quiz**

<details><summary>Q1 — How many endpoints?</summary>

Two.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Routing, request reading, JSON marshalling.
</details>

**Sources** · checked 2026-12-13
1. Go project — [Tutorial: web service](https://go.dev/doc/tutorial/web-service-gin) · official (read 2026-12-13)

---
← [Go tooling: modules, testing, vet, fmt](go-tooling.md)
