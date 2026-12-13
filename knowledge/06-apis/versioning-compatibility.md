# Versioning and backwards compatibility

*An API is a contract: changes that break existing clients need a new major version; additive changes should not.*

```mermaid
flowchart LR
  V1["/v1"] -->|"breaking change"| V2["/v2"]
  V1 -->|"additive change"| V1b["/v1 (still)"]
```

- **APIs are contracts;** clients write code against them and expect it to keep working.<sup>1</sup>
- **Existing clients must not break on a new minor or patch release,** and old clients must work against newer servers with the same major version.<sup>1</sup>
- **Google APIs must carry a major version number,** as the first part of the REST URI path.<sup>2</sup>
- **An incompatible change means a new major version.**<sup>2</sup>
- **Which changes are breaking** (removing a field, changing a type, adding a required input) ⚠ list not captured from the page read.

**Traps and failure modes**
- **Changing meaning without changing shape** (a field now holds a different unit). ⚠ our guidance.

**See it, go deeper**
- 📘 [AIP-185: versioning](https://google.aip.dev/185) — rules · free · ~5 min
- 📘 [AIP-180: backwards compatibility](https://google.aip.dev/180) — what breaks · free · ~10 min

**Think it through** — you want to rename a field. How do you do it without breaking clients?

**Quiz**

<details><summary>Q1 — Where does the major version go in a REST path?</summary>

As the first path part (/v1/...).<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Add the new field, keep the old one working for a deprecation period, and remove it only in a new major version.
</details>

**Sources** · checked 2026-12-13
1. Google AIPs — [AIP-180: Backwards compatibility](https://google.aip.dev/180) · official (Google API Improvement Proposals)
2. Google AIPs — [AIP-185: API versioning](https://google.aip.dev/185) · official (Google API Improvement Proposals)

---
← [Long-running operations](long-running-operations.md) · → [Describing an API: OpenAPI, schema-first vs code-first](openapi-contracts.md)
