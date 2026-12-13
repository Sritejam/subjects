# Authentication: API keys, OAuth 2.0, OIDC, JWT

*Say who is calling: a key identifies an app, OAuth 2.0 delegates limited access with tokens, and a JWT is one compact way to carry signed claims.*

```mermaid
sequenceDiagram
  Client->>AuthServer: authenticate + consent
  AuthServer-->>Client: access token
  Client->>ResourceServer: request + token
```

- **OAuth 2.0 is an authorisation framework** letting a client obtain limited access to a resource on behalf of its owner. ⚠ one-line summary of the RFC title and structure read.<sup>1</sup>
- **Roles:** the authorization server issues access tokens after authenticating the owner and obtaining consent; the resource server accepts them.<sup>3</sup>
- **An access token replaces other credentials with a single token** the resource server understands.<sup>3</sup>
- **Bearer tokens are simple and widely used;** proof-of-possession tokens bind a token to a client for stronger security.<sup>3</sup>
- **A JWT is a compact, URL-safe way to represent claims,** carried as signed (JWS) or encrypted (JWE) content.<sup>2</sup>
- **OIDC adds identity on top of OAuth 2.0.** ⚠ not sourced here.

**Traps and failure modes**
- **Treating a JWT as encrypted.** A signed JWT is readable. ⚠ our reading of JWS vs JWE.<sup>2</sup>
- **Long-lived tokens in logs or URLs.** See [Logs](../11-observability/logs.md).

**See it, go deeper**
- 📘 [OAuth 2.0 cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/OAuth2_Cheat_Sheet.html) — roles and token types · free · ~15 min

**Think it through** — a partner needs read access to a customer's data without ever seeing the customer's password. What flow?

**Quiz**

<details><summary>Q1 — Who issues access tokens?</summary>

The authorization server.<sup>3</sup>
</details>

<details><summary>Q2 — What is a JWT?</summary>

A compact, URL-safe representation of claims.<sup>2</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

OAuth 2.0: the customer consents at the authorization server and the partner receives a scoped, expiring access token.
</details>

**Sources** · checked 2026-12-13
1. IETF — [RFC 6749: The OAuth 2.0 Authorization Framework](https://www.rfc-editor.org/rfc/rfc6749) · official standard
2. IETF — [RFC 7519: JSON Web Token (JWT)](https://www.rfc-editor.org/rfc/rfc7519) · official standard
3. OWASP — [OAuth 2.0 cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/OAuth2_Cheat_Sheet.html) · official guidance

---
← [Describing an API: OpenAPI, schema-first vs code-first](openapi-contracts.md) · → [Authorization for APIs](api-authorization.md)
