# SSRF

*Tricking your server into calling places it should not.*

```mermaid
flowchart LR
  A["attacker URL"] --> S["your server fetches"] --> I["internal network"]
```

- **SSRF abuses an application to interact with internal or external networks or the machine itself.**<sup>1</sup>
- **Mishandling URLs enables it,** such as fetching a user-supplied avatar URL.<sup>1</sup>
- **The cheat sheet covers defence only.**<sup>1</sup>

**Traps and failure modes**
- **Fetching any user-supplied URL** without allow-listing. ⚠ our guidance.

**See it, go deeper**
- 📘 [SSRF prevention](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html) — cheat sheet · free · ~10 min

**Think it through** — users give a webhook URL. What attack surface appears?

**Quiz**

<details><summary>Q1 — What enables SSRF?</summary>

URL mishandling.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

The server may be tricked into internal requests.
</details>

**Sources** · checked 2026-12-13
1. OWASP — [SSRF prevention](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html) · official / community standard (read 2026-12-13)

---
← [Browser attacks: XSS and CSRF](xss-csrf.md) · → [LLM application risks](llm-application-risks.md)
