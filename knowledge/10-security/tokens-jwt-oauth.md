# Tokens: JWT, OAuth access tokens, refresh tokens

*Signed, time-limited proofs instead of passwords on every call.*

```mermaid
flowchart LR
  C["client"] --> AS["authorization server"] --> T["token"] --> API["API"]
```

- **OAuth became the standard for API protection** and the basis for federated login using OpenID Connect.<sup>1</sup>
- **OpenID Connect is an identity layer on top of OAuth 2.0.**<sup>1</sup>
- **Proof-of-Possession tokens bind tokens cryptographically to clients,** for stronger security.<sup>1</sup>
- **JWT is defined in RFC 7519** (JSON Web Token).<sup>2</sup>

**Traps and failure modes**
- **Long-lived bearer tokens in browser storage.** ⚠ not read; check OAuth cheat sheet.

**See it, go deeper**
- 📘 [OAuth 2.0 cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/OAuth2_Cheat_Sheet.html) — cheat sheet · free · ~10 min
- 📘 [RFC 7519 JWT](https://www.rfc-editor.org/rfc/rfc7519) — cheat sheet · free · ~10 min

**Think it through** — an access token leaks. How do you limit damage?

**Quiz**

<details><summary>Q1 — What is OIDC?</summary>

An identity layer on OAuth 2.0.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Short lifetimes and sender-constrained (PoP) tokens.
</details>

**Sources** · checked 2026-12-13
1. OWASP — [OAuth 2.0 cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/OAuth2_Cheat_Sheet.html) · official / community standard (read 2026-12-13)
2. RFC Editor — [RFC 7519 JWT](https://www.rfc-editor.org/rfc/rfc7519) · official / community standard (read 2026-12-13)

---
← [Passwords, MFA and sessions](passwords-mfa-sessions.md) · → [Input validation and injection](input-validation-injection.md)
