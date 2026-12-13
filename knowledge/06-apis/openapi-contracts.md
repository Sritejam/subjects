# Describing an API: OpenAPI, schema-first vs code-first

*A machine-readable description of the API lets humans and tools agree on the contract before and after the code exists.*

```mermaid
flowchart LR
  D["OpenAPI description"] --> Doc["docs"]
  D --> Cl["generated clients"]
  D --> T["tests"]
```

- **The OpenAPI Specification is a language-agnostic standard interface description for HTTP APIs,** letting humans and computers understand a service without source code or traffic inspection.<sup>1</sup>
- **An OpenAPI Description feeds** documentation generators, code generators for servers and clients, and testing tools.<sup>1</sup>
- **Schema-first writes the description, then the code;** code-first generates the description from code. ⚠ trade-offs not in the page read.
- **Schema-first suits review and parallel work;** code-first suits quick internal APIs. ⚠ our guidance.

**Traps and failure modes**
- **A description that drifts from the real behaviour.** Test the contract in CI. ⚠ our guidance.

**See it, go deeper**
- 📘 [OpenAPI Specification](https://spec.openapis.org/oas/latest.html) — introduction · free · ~10 min

**Think it through** — the mobile and backend teams are blocked on each other. How can a contract help?

**Quiz**

<details><summary>Q1 — What can tools generate from an OpenAPI description?</summary>

Docs, clients, servers, tests.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Agree the OpenAPI description first; generate a mock server and clients so both teams work in parallel.
</details>

**Sources** · checked 2026-12-13
1. OpenAPI Initiative — [OpenAPI Specification](https://spec.openapis.org/oas/latest.html) · official specification

---
← [Versioning and backwards compatibility](versioning-compatibility.md) · → [Authentication: API keys, OAuth 2.0, OIDC, JWT](api-authentication.md)
