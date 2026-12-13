# HTTP: requests, responses, versions

*A simple request-and-answer protocol that every web API builds on; versions changed how fast it moves data, not what it means.*

```mermaid
sequenceDiagram
  Client->>Server: request (method, path, headers)
  Server-->>Client: response (status, headers, body)
```

- **HTTP is a client-server protocol;** the client (user-agent) always starts, and the server answers.<sup>1</sup>
- **Messages are requests and responses,** sent over TCP or TLS-encrypted TCP at the application layer.<sup>1</sup>
- **Proxies sit between them** as gateways or caches.<sup>1</sup>
- **HTTP/0.9 was one line; 1.0 added versions, status codes and headers.**<sup>2</sup>
- **HTTP/1.1 reuses a TCP connection** for many requests; browsers open about six parallel connections as a workaround.<sup>2</sup>
- **HTTP/2 is binary and multiplexed;** semantics (RFC 9110) and caching (RFC 9111) apply to all versions, with HTTP/3 in RFC 9114.<sup>2</sup>

**Traps and failure modes**
- **Assuming the server can push to the browser.** The browser always initiates.<sup>1</sup>

**See it, go deeper**
- 📘 [HTTP overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview) — components of HTTP systems · free · ~10 min
- 📘 [Evolution of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Evolution_of_HTTP) — 0.9 → 3 timeline · free · ~10 min

**Think it through** — a page makes 80 small requests and feels slow over HTTP/1.1. What does moving to HTTP/2 change?

**Quiz**

<details><summary>Q1 — Who starts an HTTP exchange?</summary>

The client.<sup>1</sup>
</details>

<details><summary>Q2 — What did HTTP/1.1 add for speed?</summary>

Connection reuse.<sup>2</sup>
</details>

<details><summary>Q3 — Which RFC defines HTTP semantics?</summary>

RFC 9110.<sup>2</sup>
</details>

<details><summary>Q4 — What does the "Think it through" scenario conclude?</summary>

Multiplexing sends many requests over one connection, avoiding the six-connection limit.
</details>

**Sources** · checked 2026-12-13
1. MDN — [HTTP overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview) · reference
2. MDN — [Evolution of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Evolution_of_HTTP) · reference

---
← [DNS](dns.md) · → [How Git stores history: snapshots, commits, objects](git-storage.md)
