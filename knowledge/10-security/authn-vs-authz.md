# Authentication versus authorization

*Authentication proves identity; authorization decides what that identity may do.*

```mermaid
flowchart LR
  W["who are you?"] --> A["authentication"] --> P["what may you do?"] --> Z["authorization"]
```

- **Digital identity is the unique representation of a subject in an online transaction.**<sup>1</sup>
- **Authorization is distinct from authentication.**<sup>2</sup>
- **An authenticated user is often not authorised for every action;** unauthenticated users may still be authorised for public resources.<sup>2</sup>
- **Session management lets a server keep state for a user across requests.**<sup>1</sup>

**Traps and failure modes**
- **Checking only that someone is logged in** and not what they may touch.<sup>2</sup>

**See it, go deeper**
- 📘 [Authentication cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) — cheat sheet · free · ~10 min
- 📘 [Authorization cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) — cheat sheet · free · ~10 min

**Think it through** — a logged-in user changes an ID in the URL and sees another's data. Which check was missing?

**Quiz**

<details><summary>Q1 — Which one answers "what may you do"?</summary>

Authorization.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Authorization on the object.
</details>

**Sources** · checked 2026-12-13
1. OWASP — [Authentication cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) · official / community standard (read 2026-12-13)
2. OWASP — [Authorization cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) · official / community standard (read 2026-12-13)

---
← [The OWASP Top 10 as a map](owasp-top-10.md) · → [Passwords, MFA and sessions](passwords-mfa-sessions.md)
