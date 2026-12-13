# API styles: REST, gRPC, GraphQL, webhooks

*Pick the style by who calls and how: resources over HTTP for the public, gRPC between your own services, GraphQL when clients need flexible shapes, webhooks to push events.*

```mermaid
flowchart TB
  Q{"Who calls what?"}
  Q -->|"public, resource CRUD"| R["REST/HTTP+JSON"]
  Q -->|"internal, fast, typed"| G["gRPC"]
  Q -->|"client picks fields"| GQ["GraphQL"]
  Q -->|"server tells client"| W["Webhook ⚠"]
```

- **Google's API design guide covers both REST and RPC APIs,** with a focus on gRPC; it has been used inside Google since 2014.<sup>1</sup>
- **gRPC lets a client call a method on a remote server as if it were local,** defined by a service with typed methods; it can use protocol buffers as both the interface language and the message format.<sup>2</sup>
- **GraphQL gives flexible, versionless APIs powered by a strong type system:** a schema defines types and clients ask for exactly the data they need through queries, mutations and subscriptions.<sup>3</sup>
- **REST-style design** uses resources and standard methods; see [Resource-oriented design](resource-oriented-design.md).
- **Webhooks are server-to-client HTTP callbacks for events.** ⚠ not yet sourced.

**Traps and failure modes**
- **GraphQL queries without limits** can ask for enormous nested data. ⚠ our guidance.
- **Webhooks without retries or signatures.** ⚠ our guidance.

**See it, go deeper**
- 📘 [API design guide](https://docs.cloud.google.com/apis/design) — introduction · free · ~10 min
- 📘 [Introduction to gRPC](https://grpc.io/docs/what-is-grpc/introduction/) — overview · free · ~10 min
- 📘 [Learn GraphQL](https://graphql.org/learn/) — lessons 1–3 · free · ~20 min

**Think it through** — a mobile app makes 6 calls per screen to a REST backend and wastes bandwidth. Which style could help, and what does it cost you?

**Quiz**

<details><summary>Q1 — gRPC message format?</summary>

Protocol buffers (commonly).<sup>2</sup>
</details>

<details><summary>Q2 — What does a GraphQL schema define?</summary>

Types and the shape of data.<sup>3</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

GraphQL lets the app fetch just what it needs in one request, at the cost of a more complex server and need for query limits.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [API design guide](https://docs.cloud.google.com/apis/design) · official
2. gRPC — [Introduction to gRPC](https://grpc.io/docs/what-is-grpc/introduction/) · official
3. GraphQL Foundation — [Learn GraphQL](https://graphql.org/learn/) · official

---
← [HTTP for API designers: methods, status codes, headers](http-for-api-designers.md) · → [HTTP caching and CORS for APIs](http-caching-cors.md)
