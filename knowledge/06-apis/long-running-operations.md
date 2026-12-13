# Long-running operations

*When work takes minutes, return a handle at once and let the caller check back, instead of holding a connection open.*

```mermaid
sequenceDiagram
  Client->>API: start export
  API-->>Client: operation id
  Client->>API: poll operation
  API-->>Client: done + result
```

- **Blocking on a slow task is a poor experience;** return a promise and let the caller check later.<sup>1</sup>
- **It is like a Future or Promise:** the user gets a token that tracks progress and retrieves the result.<sup>1</sup>
- **The operation resource holds status and the final result or error.** ⚠ fields not captured.
- **Pair it with idempotency** so a retried start does not launch two jobs. See [Idempotency](idempotency-request-ids.md).

**Traps and failure modes**
- **Timeouts on a request that should have been asynchronous.** ⚠ our guidance.

**See it, go deeper**
- 📘 [AIP-151: long-running operations](https://google.aip.dev/151) — pattern · free · ~10 min

**Think it through** — "export all data" takes 8 minutes and the gateway times out at 60 s. What API shape fixes it?

**Quiz**

<details><summary>Q1 — What does the caller get back immediately?</summary>

A token (operation) to track progress and fetch the result.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Start returns an operation id immediately; the client polls until done and gets a download link.
</details>

**Sources** · checked 2026-12-13
1. Google AIPs — [AIP-151: Long-running operations](https://google.aip.dev/151) · official (Google API Improvement Proposals)

---
← [Errors that clients can act on](errors-clients-can-act-on.md) · → [Versioning and backwards compatibility](versioning-compatibility.md)
