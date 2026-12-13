# Tracker: APIs

Tracking lives here, not in the notes. The AI skills (`quiz`, `revise`, `course-progress`, `log-miss`) update this file; you can tick boxes here too. Status: `learning` = started · `review` = passed the quiz once · `mastered` = passed it on 3 spaced reviews. `—` = not started.

## Data

| Note | Status | Confidence | Last reviewed | Next review | Covered by | Depth |
|---|---|---|---|---|---|---|
| _no notes yet_ | | | | | | |

## Outline (planned notes)

The whole subject. Built 2026-12-13 from [Google's API Improvement Proposals](https://google.aip.dev) and [API design guide](https://docs.cloud.google.com/apis/design), MDN, the IETF RFCs and the OWASP cheat sheets, merged with the old checklist. Every source opened 2026-12-13. ⚠ = host not allowed yet.

### A · How APIs talk

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| HTTP for API designers: methods, status codes, headers | semantics that clients and proxies rely on | [HTTP overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview) · [Methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods) · [Status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status) · [RFC 9110 HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110) | — | HTTP basics: methods, status codes, headers | — |
| API styles: REST, gRPC, GraphQL, webhooks | what each is good at; choosing one | [API design guide](https://docs.cloud.google.com/apis/design) · ⚠ grpc.io, graphql.org (hosts not allowed yet) | — | REST; gRPC and Protocol Buffers; GraphQL; Webhooks and event-driven APIs | — |
| HTTP caching and CORS for APIs | Cache-Control, ETags; why browsers block cross-origin calls | [HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) · [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) | — |  | — |

### B · Designing resources

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Resource-oriented design and resource names | nouns not verbs, hierarchy, stable names | [AIP-121](https://google.aip.dev/121) · [AIP-122](https://google.aip.dev/122) | — | Resource-oriented design (AIP-121); Resource names | — |
| Standard and custom methods | Get/List/Create/Update/Delete and when a custom verb is right | [AIP-131](https://google.aip.dev/131) · [AIP-136](https://google.aip.dev/136) | — | Standard methods (AIP-130 to AIP-135); Custom methods (AIP-136) | — |
| Pagination and field behaviour | page tokens, required/optional/output-only fields | [AIP-158](https://google.aip.dev/158) · [AIP-203](https://google.aip.dev/203) | — | Pagination | — |
| Errors that clients can act on | error model, problem details | [AIP-193](https://google.aip.dev/193) · [RFC 9457 Problem Details](https://www.rfc-editor.org/rfc/rfc9457) | — | Errors (AIP-193) | — |
| Long-running operations | returning a handle instead of blocking | [AIP-151](https://google.aip.dev/151) | — | Long-running operations | — |

### C · Evolving an API

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Versioning and backwards compatibility | what breaks clients; version strategies | [AIP-185](https://google.aip.dev/185) · [AIP-180](https://google.aip.dev/180) | — | Versioning (AIP-185); Compatibility (breaking vs non-breaking changes) | — |
| Describing an API: OpenAPI, schema-first vs code-first | contracts, generated clients, reviews | [OpenAPI Specification](https://spec.openapis.org/oas/latest.html) | — | OpenAPI specification; Schema-first vs code-first | — |

### D · Protecting an API

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Authentication: API keys, OAuth 2.0, OIDC, JWT | which proves what; token lifetimes | [RFC 6749 OAuth 2.0](https://www.rfc-editor.org/rfc/rfc6749) · [RFC 7519 JWT](https://www.rfc-editor.org/rfc/rfc7519) · [OAuth 2.0 cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/OAuth2_Cheat_Sheet.html) | — | Authentication: API keys, OAuth 2.0, OIDC, JWT | — |
| Authorization for APIs | object-level checks, the #1 API risk | [Authorization cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) · [OWASP API Security project](https://owasp.org/www-project-api-security/) | — | Authorization | — |
| Input validation at the API edge | schemas, allow-lists, size limits | [Input validation cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html) | — | Input validation | — |
| Rate limiting and quotas | protecting capacity and fairness; 429 | [RFC 6585 (429 Too Many Requests)](https://www.rfc-editor.org/rfc/rfc6585) · [What is Apigee](https://docs.cloud.google.com/apigee/docs/api-platform/get-started/what-apigee) | — | Rate limiting and quotas | — |

### E · Reliable calls

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Idempotency and request IDs | safe retries; idempotency keys | [Idempotent](https://developer.mozilla.org/en-US/docs/Glossary/Idempotent) · [AIP-155](https://google.aip.dev/155) | — | Idempotency | — |
| Retries, timeouts and backoff | when to retry, budgets, jitter; links to System design | [Handling overload (SRE book)](https://sre.google/sre-book/handling-overload/) | — | Retries and timeouts | — |

## Misses
_None logged._
