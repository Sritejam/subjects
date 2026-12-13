# Input validation and injection

*Validate what comes in; keep data and commands separate.*

```mermaid
flowchart LR
  U["untrusted input"] --> V["validate"] --> Q["parameterised query"]
```

- **Validation reduces malformed data, invalid operations and resource exhaustion.**<sup>1</sup>
- **Validate syntax (type, format) and semantics (does it make sense).**<sup>1</sup>
- **Validation is not enough:** use parameterised queries for SQL and output encoding for XSS.<sup>1</sup>
- **Check authorization separately:** a valid ID does not mean access.<sup>1</sup>
- **Injection happens when untrusted data is sent to an interpreter.**<sup>2</sup>

**Traps and failure modes**
- **Relying on blocklists.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Input validation](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html) — cheat sheet · free · ~10 min
- 📘 [Injection prevention](https://cheatsheetseries.owasp.org/cheatsheets/Injection_Prevention_Cheat_Sheet.html) — cheat sheet · free · ~10 min

**Think it through** — a search box is concatenated into SQL. What is the fix?

**Quiz**

<details><summary>Q1 — Two kinds of validation?</summary>

Syntactic and semantic.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Parameterised queries.
</details>

**Sources** · checked 2026-12-13
1. OWASP — [Input validation](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html) · official / community standard (read 2026-12-13)
2. OWASP — [Injection prevention](https://cheatsheetseries.owasp.org/cheatsheets/Injection_Prevention_Cheat_Sheet.html) · official / community standard (read 2026-12-13)

---
← [Tokens: JWT, OAuth access tokens, refresh tokens](tokens-jwt-oauth.md) · → [Browser attacks: XSS and CSRF](xss-csrf.md)
