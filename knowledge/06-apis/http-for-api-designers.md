# HTTP for API designers: methods, status codes, headers

*Clients, caches and proxies rely on what each method and status class means, so an API that follows the semantics works with the whole web.*

```mermaid
flowchart LR
  M["Method:<br/>GET POST PUT DELETE"] --> S["Server"] --> R["Status class:<br/>2xx 3xx 4xx 5xx"]
```

- **Each request method has its own semantics;** some are safe, idempotent or cacheable.<sup>1</sup>
- **GET only retrieves data and should not carry a body;** HEAD is GET without the response body.<sup>1</sup>
- **POST submits an entity and often causes state change or side effects.**<sup>1</sup>
- **PUT replaces the target resource's current representations; DELETE removes it.**<sup>1</sup>
- **Status codes come in five classes:** 1xx informational, 2xx success, 3xx redirection, 4xx client error, 5xx server error (defined by RFC 9110).<sup>2</sup>
- **Use 4xx when the caller must change something, 5xx when the server failed.** ⚠ our guidance; see [Errors](errors-clients-can-act-on.md).

**Traps and failure modes**
- **Using GET for actions that change data** (caches and crawlers will repeat them). ⚠ our guidance following the safe-method semantics.<sup>1</sup>
- **Always returning 200** with an error in the body breaks monitoring and clients.

**See it, go deeper**
- 📘 [HTTP request methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods) — safe / idempotent / cacheable · free · ~10 min
- 📘 [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status) — the five classes · free · ~10 min

**Think it through** — an endpoint "GET /deleteUser?id=7" works, but a link-preview bot deleted users. What rule was broken?

**Quiz**

<details><summary>Q1 — Which class is a client error?</summary>

4xx.<sup>2</sup>
</details>

<details><summary>Q2 — What does PUT do?</summary>

Replaces the resource representation.<sup>1</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

GET must be safe (retrieve only). Use DELETE (or POST) for the change.
</details>

**Sources** · checked 2026-12-13
1. MDN — [HTTP request methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods) · reference
2. MDN — [HTTP response status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status) · reference

---
→ [API styles: REST, gRPC, GraphQL, webhooks](api-styles.md)
