# Rate limiting and quotas

*Cap how much each caller can use so one client cannot starve the rest; tell them how long to wait.*

```mermaid
flowchart LR
  C["client"] --> G["gateway: counters"] -->|"under limit"| A["API"]
  G -->|"over limit"| X["429 + Retry-After"]
```

- **429 Too Many Requests means the user sent too many requests in a given time ("rate limiting").**<sup>1</sup>
- **The response may include a Retry-After header** saying how long to wait.<sup>1</sup>
- **Quotas** can cap request counts per period (rate quotas) and created resources (resource quotas); an API platform can enforce them. See [System design: rate limiting](../04-system-design/rate-limiting-load-shedding.md).
- **What Apigee is:** a Google Cloud API management platform. ⚠ page not captured.

**Traps and failure modes**
- **Limits per IP only** (many users share one). ⚠ our guidance.

**See it, go deeper**
- 📘 [RFC 6585](https://www.rfc-editor.org/rfc/rfc6585) — section on 429 · free · ~5 min

**Think it through** — a partner's bug hammers your API at 5,000 requests per second. What do you return and what should they do?

**Quiz**

<details><summary>Q1 — Which status code is rate limiting?</summary>

429.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

429 with Retry-After; the client waits and retries with backoff.
</details>

**Sources** · checked 2026-12-13
1. IETF — [RFC 6585: Additional HTTP Status Codes](https://www.rfc-editor.org/rfc/rfc6585) · official standard

---
← [Input validation at the API edge](input-validation-api-edge.md) · → [Idempotency and request IDs](idempotency-request-ids.md)
