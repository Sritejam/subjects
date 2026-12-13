# Browser attacks: XSS and CSRF

*XSS runs attacker code in your page; CSRF makes the victim's browser send unwanted requests.*

```mermaid
flowchart LR
  X["XSS: inject script"] --- C["CSRF: forged request"]
```

- **XSS has widened to injection of almost any content** and can lead to impersonation, data theft and loading external content.<sup>1</sup>
- **No single technique solves XSS;** use a combination of defences.<sup>1</sup>
- **CSRF makes the victim's browser perform actions the user is allowed to do,** because the site cannot tell forged from real authenticated requests.<sup>2</sup>
- **XSS can defeat all CSRF mitigations.**<sup>2</sup>

**Traps and failure modes**
- **Fixing CSRF but leaving XSS.**<sup>2</sup>

**See it, go deeper**
- 📘 [XSS prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html) — cheat sheet · free · ~10 min
- 📘 [CSRF prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) — cheat sheet · free · ~10 min

**Think it through** — which attack gets the browser to send a transfer request without the user knowing?

**Quiz**

<details><summary>Q1 — Does one technique stop XSS?</summary>

No.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

CSRF.
</details>

**Sources** · checked 2026-12-13
1. OWASP — [XSS prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html) · official / community standard (read 2026-12-13)
2. OWASP — [CSRF prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) · official / community standard (read 2026-12-13)

---
← [Input validation and injection](input-validation-injection.md) · → [SSRF](ssrf.md)
