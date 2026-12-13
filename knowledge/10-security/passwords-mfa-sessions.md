# Passwords, MFA and sessions

*Store passwords so a stolen database is useless; add factors; protect the session.*

```mermaid
flowchart LR
  P["password hash"] --> M["second factor"] --> S["session"]
```

- **Passwords must be protected even if the application or database is compromised,** with strong slow hashing such as Argon2id, bcrypt or PBKDF2.<sup>1</sup>
- **Each password needs a unique salt** to defeat precomputed tables.<sup>1</sup>
- **Fast hashes like SHA-256 are unsuitable** because they allow rapid guessing.<sup>1</sup>
- **MFA factors should be independent;** the most common account compromise is weak, reused or stolen passwords.<sup>2</sup>
- **Sessions keep state across requests,** including after authentication.<sup>3</sup>

**Traps and failure modes**
- **Rolling your own password storage.** ⚠ our guidance; frameworks provide it.<sup>1</sup>

**See it, go deeper**
- 📘 [Password storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) — cheat sheet · free · ~10 min
- 📘 [MFA](https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html) — cheat sheet · free · ~10 min
- 📘 [Session management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) — cheat sheet · free · ~10 min

**Think it through** — why is SHA-256 a bad way to store passwords?

**Quiz**

<details><summary>Q1 — Why salt?</summary>

To prevent precomputed lookup tables.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

It is fast, so attackers can guess quickly; use a slow password hash.
</details>

**Sources** · checked 2026-12-13
1. OWASP — [Password storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) · official / community standard (read 2026-12-13)
2. OWASP — [MFA](https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html) · official / community standard (read 2026-12-13)
3. OWASP — [Session management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) · official / community standard (read 2026-12-13)

---
← [Authentication versus authorization](authn-vs-authz.md) · → [Tokens: JWT, OAuth access tokens, refresh tokens](tokens-jwt-oauth.md)
