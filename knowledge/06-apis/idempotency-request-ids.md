# Idempotency and request IDs

*Make a repeated request harmless: let the client send a unique request id so a retry after a timeout does not charge twice.*

```mermaid
sequenceDiagram
  Client->>API: create payment (request id R)
  Note over Client,API: timeout
  Client->>API: retry (same R)
  API-->>Client: same result, no second charge
```

- **A customer-provided request id can de-duplicate parallel requests, make retries safe and support auditing.**<sup>1</sup>
- **Its most important purpose is idempotency:** the same request can be issued more than once without extra effect.<sup>1</sup>
- **After a network failure the client retries and the server detects the duplicate** and processes it once.<sup>1</sup>
- **Idempotent in HTTP terms:** repeating the call has the same effect as one call; PUT and DELETE are idempotent, POST is not by default. ⚠ per-method detail not captured from the text read.<sup>2</sup>

**Traps and failure modes**
- **Retrying POST without an id** creates duplicates.

**See it, go deeper**
- 📘 [AIP-155: request identification](https://google.aip.dev/155) — rules · free · ~5 min
- 📘 [Idempotent (MDN glossary)](https://developer.mozilla.org/en-US/docs/Glossary/Idempotent) — definition · free · ~3 min

**Think it through** — a mobile app times out on "pay" and the user taps again. How do you avoid a double charge?

**Quiz**

<details><summary>Q1 — Main purpose of request ids?</summary>

Idempotency guarantees.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

The app sends the same request id on retry; the server returns the stored first result.
</details>

**Sources** · checked 2026-12-13
1. Google AIPs — [AIP-155: Request identification](https://google.aip.dev/155) · official (Google API Improvement Proposals)
2. MDN — [Idempotent](https://developer.mozilla.org/en-US/docs/Glossary/Idempotent) · reference

---
← [Rate limiting and quotas](api-rate-limiting-quotas.md) · → [Retries, timeouts and backoff](api-retries-timeouts.md)
