# Authorization for APIs

*After knowing who is calling, check on every request what they may touch; missing object-level checks are the most common API hole.*

```mermaid
flowchart LR
  R["request + token"] --> A{"may this user<br/>access this object?"}
  A -->|"yes"| OK["serve"]
  A -->|"no / unknown"| D["deny"]
```

- **Enforce least privilege,** both horizontally and vertically: only the minimum privileges needed.<sup>1</sup>
- **Deny by default:** even when no rule matches, the app must not stay neutral.<sup>1</sup>
- **Write tests that the designed permissions are enforced.**<sup>1</sup>
- **APIs expose application logic and sensitive data,** including personal data, making them a target.<sup>2</sup>
- **Object-level checks:** verify the caller owns the id they request. ⚠ rank "#1 API risk" claim not captured from the page text.

**Traps and failure modes**
- **Checking login but not ownership** (change the id in the URL, read someone else's data). ⚠ our guidance.

**See it, go deeper**
- 📘 [Authorization cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) — recommendations · free · ~15 min
- 📘 [OWASP API Security project](https://owasp.org/www-project-api-security/) — top risks · free · ~15 min

**Think it through** — GET /invoices/1042 returns any invoice to any logged-in user. What is missing and where do you fix it?

**Quiz**

<details><summary>Q1 — What does deny-by-default mean?</summary>

No matching rule means no access.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

An authorisation check that the invoice belongs to the caller, enforced on the server for every request.
</details>

**Sources** · checked 2026-12-13
1. OWASP — [Authorization cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) · official guidance
2. OWASP — [API Security Project](https://owasp.org/www-project-api-security/) · official project

---
← [Authentication: API keys, OAuth 2.0, OIDC, JWT](api-authentication.md) · → [Input validation at the API edge](input-validation-api-edge.md)
