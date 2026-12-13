# Encryption at rest and in transit

*Protect stored data with proper key handling, and traffic with TLS.*

```mermaid
flowchart LR
  C["client"] -->|"TLS"| S["server"] --> D["encrypted storage"]
```

- **TLS provides confidentiality, integrity and server authentication.**<sup>1</sup>
- **The client's identity is not verified unless client certificates are used.**<sup>1</sup>
- **Do not store passwords with reversible encryption;** use password hashing.<sup>2</sup>
- **Start from a threat model** and consider dedicated key management, which adds complexity.<sup>2</sup>

**Traps and failure modes**
- **Assuming TLS authenticates the client.**<sup>1</sup>

**See it, go deeper**
- 📘 [Cryptographic storage](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html) — cheat sheet · free · ~10 min
- 📘 [TLS](https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html) — cheat sheet · free · ~10 min

**Think it through** — what does TLS not tell the server by default?

**Quiz**

<details><summary>Q1 — Three TLS guarantees?</summary>

Confidentiality, integrity, authentication of the server.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Who the client is.
</details>

**Sources** · checked 2026-12-13
1. OWASP — [Cryptographic storage](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html) · official / community standard (read 2026-12-13)
2. OWASP — [TLS](https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html) · official / community standard (read 2026-12-13)

---
← [Secrets management](secrets-management.md) · → [CI/CD security](cicd-security.md)
