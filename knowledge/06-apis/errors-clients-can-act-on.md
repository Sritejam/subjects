# Errors that clients can act on

*A consistent, machine-readable error shape lets clients write one handler instead of guessing at free text.*

```mermaid
flowchart LR
  E["error"] --> C["code (what class)"] --> M["message"] --> D["details (what to do)"]
```

- **Standardised error responses let clients build centralised error handling** and avoid custom code per endpoint.<sup>1</sup>
- **Google APIs return a status message with canonical error codes** (the gRPC status code set).<sup>1</sup>
- **HTTP status codes alone cannot convey enough about errors;** RFC 9457 defines "problem details", a machine-readable error format for HTTP APIs.<sup>2</sup>
- **Make errors say what the caller can do:** which field, whether to retry. ⚠ our guidance.

**Traps and failure modes**
- **Leaking internals** (stack traces, SQL) in error messages. ⚠ our guidance.

**See it, go deeper**
- 📘 [AIP-193: errors](https://google.aip.dev/193) — rules · free · ~10 min
- 📘 [RFC 9457: problem details](https://www.rfc-editor.org/rfc/rfc9457) — abstract and intro · free · ~10 min

**Think it through** — clients parse your error text with regular expressions and break after each wording change. What do you provide instead?

**Quiz**

<details><summary>Q1 — What does RFC 9457 define?</summary>

Problem details: a machine-readable error format for HTTP APIs.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Stable machine-readable codes and fields (problem details), with the text for humans only.
</details>

**Sources** · checked 2026-12-13
1. Google AIPs — [AIP-193: Errors](https://google.aip.dev/193) · official (Google API Improvement Proposals)
2. IETF — [RFC 9457: Problem Details for HTTP APIs](https://www.rfc-editor.org/rfc/rfc9457) · official standard

---
← [Pagination and field behaviour](pagination-field-behaviour.md) · → [Long-running operations](long-running-operations.md)
