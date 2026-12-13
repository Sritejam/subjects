# Input validation at the API edge

*Reject malformed or oversized input at the door with a schema and allow-lists, before it reaches your logic.*

```mermaid
flowchart LR
  I["input"] --> S["size and parse limits"] --> V["schema + allow-list"] --> B["business logic"]
```

- **Validate syntax (type and format) and semantics (does it make sense here).**<sup>1</sup>
- **Apply request size limits before parsing,** and parser limits such as maximum nesting depth.<sup>1</sup>
- **Use a maintained parser, handle failures, then validate the parsed values** before use or storage.<sup>1</sup>
- **Use schema validators for structured data.**<sup>1</sup>
- **Allow-lists beat block-lists:** blocking apostrophes rejects real names without making a query safe.<sup>1</sup>

**Traps and failure modes**
- **Validating then decoding again downstream,** which can bypass the check.<sup>1</sup>

**See it, go deeper**
- 📘 [Input validation cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html) — strategies · free · ~15 min

**Think it through** — a JSON endpoint crashes the server when sent a deeply nested payload. Which control was missing?

**Quiz**

<details><summary>Q1 — Allow-list or block-list?</summary>

Allow-list.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Request size and parser nesting limits before parsing.
</details>

**Sources** · checked 2026-12-13
1. OWASP — [Input validation cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html) · official guidance

---
← [Authorization for APIs](api-authorization.md) · → [Rate limiting and quotas](api-rate-limiting-quotas.md)
