# HTTP caching and CORS for APIs

*Cache-Control decides who may store a response and for how long; CORS decides whether a browser lets another website read it.*

```mermaid
flowchart LR
  B["Browser at site A"] -->|"preflight OPTIONS"| S["API at site B"] -->|"Access-Control-Allow-*"| B
```

- **Two kinds of cache:** a private cache is tied to one client (the browser) and may store personalised responses; a shared cache (proxy or managed) serves many users.<sup>1</sup>
- **Personalised responses must be marked private;** a cookie alone does not make a response private.<sup>1</sup>
- **CORS is an HTTP-header mechanism by which a server tells browsers which other origins may load its resources.** An origin is domain, scheme and port.<sup>2</sup>
- **The browser sends a preflight request first** to check that the actual method and headers are permitted.<sup>2</sup>
- **CORS protects browsers, not servers.** ⚠ our reading; non-browser clients are not blocked.

**Traps and failure modes**
- **A shared cache storing a personalised API response** leaks one user's data to another.<sup>1</sup>
- **Allowing every origin** on an API with cookies. ⚠ our guidance.

**See it, go deeper**
- 📘 [HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) — private vs shared · free · ~15 min
- 📘 [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) — preflight · free · ~15 min

**Think it through** — your front end at app.example.com gets blocked calling api.example.com. Which side fixes it?

**Quiz**

<details><summary>Q1 — What marks a response for browser-only caching?</summary>

The private directive.<sup>1</sup>
</details>

<details><summary>Q2 — What is an origin?</summary>

Domain, scheme and port.<sup>2</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

The API server must send CORS headers allowing the app origin.
</details>

**Sources** · checked 2026-12-13
1. MDN — [HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) · reference
2. MDN — [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) · reference

---
← [API styles: REST, gRPC, GraphQL, webhooks](api-styles.md) · → [Resource-oriented design and resource names](resource-oriented-design.md)
