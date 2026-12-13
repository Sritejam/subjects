# APIs

*How to design, describe and protect an API so other people can use it safely.*

```mermaid
mindmap
  root((APIs))
    How APIs talk
      HTTP semantics
      API styles
      Caching, CORS
    Designing resources
      Resource names
      Methods
      Pagination
      Errors
      Long-running ops
    Evolving
      Versioning
      OpenAPI
    Protecting
      Authentication
      Authorization
      Validation
      Rate limits
    Reliable calls
      Idempotency
      Retries
```

**Visual tour** — use in this order; each line jumps to the note where the visual lives
- 📘 Google API design guide — resource-oriented design principles → [API styles](api-styles.md)
- 📘 MDN CORS — follow the preflight flow → [HTTP caching and CORS](http-caching-cors.md)

**Notes in this chapter**
1. [HTTP for API designers: methods, status codes, headers](http-for-api-designers.md)
2. [API styles: REST, gRPC, GraphQL, webhooks](api-styles.md)
3. [HTTP caching and CORS for APIs](http-caching-cors.md)
4. [Resource-oriented design and resource names](resource-oriented-design.md)
5. [Standard and custom methods](standard-custom-methods.md)
6. [Pagination and field behaviour](pagination-field-behaviour.md)
7. [Errors that clients can act on](errors-clients-can-act-on.md)
8. [Long-running operations](long-running-operations.md)
9. [Versioning and backwards compatibility](versioning-compatibility.md)
10. [Describing an API: OpenAPI, schema-first vs code-first](openapi-contracts.md)
11. [Authentication: API keys, OAuth 2.0, OIDC, JWT](api-authentication.md)
12. [Authorization for APIs](api-authorization.md)
13. [Input validation at the API edge](input-validation-api-edge.md)
14. [Rate limiting and quotas](api-rate-limiting-quotas.md)
15. [Idempotency and request IDs](idempotency-request-ids.md)
16. [Retries, timeouts and backoff](api-retries-timeouts.md)
