# The OWASP Top 10 as a map

*A standard awareness list of the ten most critical web application risks: use it as a map of where to look, not as proof you are secure.*

```mermaid
flowchart LR
  subgraph who["Who can do what"]
    A01["A01 Broken access control"]
    A07["A07 Authentication failures"]
  end
  subgraph input["Untrusted input and data"]
    A05["A05 Injection"]
    A04["A04 Cryptographic failures"]
    A08["A08 Software or data integrity failures"]
  end
  subgraph build["How it is built and run"]
    A06["A06 Insecure design"]
    A02["A02 Security misconfiguration"]
    A03["A03 Software supply chain failures"]
  end
  subgraph see["Seeing and surviving failure"]
    A09["A09 Logging and alerting failures"]
    A10["A10 Mishandling of exceptional conditions"]
  end
```

- **It is the reference standard for the most critical web application security risks,** and adopting it is described as an effective first step to a secure-code culture.<sup>1</sup>
- **The current release is the 2025 list;** earlier ones are 2021 and 2017.<sup>1</sup> The 2025 categories are below, each with where this book covers it.

| # | 2025 category | The failure in one line | Where here |
|---|---|---|---|
| A01 | Broken access control | users can act outside their intended permissions (other people's records, missing checks on POST/PUT/DELETE, tampered tokens, bad CORS)<sup>2</sup> | [Authn vs authz](authn-vs-authz.md) · [Least privilege](least-privilege-defence-in-depth.md) |
| A02 | Security misconfiguration | something is set up insecurely: defaults left on, needless features, verbose errors, missing security headers<sup>3</sup> | [Defence in depth](least-privilege-defence-in-depth.md) · no own note yet |
| A03 | Software supply chain failures | compromise in how software is built, distributed or updated: untracked or outdated dependencies, weak CI/CD, no separation of duties<sup>4</sup> | [Supply chain](software-supply-chain.md) · [CI/CD security](cicd-security.md) |
| A04 | Cryptographic failures | data not encrypted in transit or at rest, or weak algorithms, reused or leaked keys, MD5/SHA1<sup>5</sup> | [Encryption](encryption-at-rest-in-transit.md) · [Secrets](secrets-management.md) |
| A05 | Injection | untrusted input reaches an interpreter and runs as a command (SQL, OS command, LDAP...)<sup>6</sup> | [Injection](input-validation-injection.md) · [XSS and CSRF](xss-csrf.md) |
| A06 | Insecure design | missing or ineffective control *design*, as opposed to a coding bug; needs requirements, secure design and a secure lifecycle<sup>7</sup> | [Threat modelling](threat-modelling.md) |
| A07 | Authentication failures | the system accepts an invalid user: credential stuffing, weak or default passwords, missing MFA, session IDs exposed<sup>8</sup> | [Passwords, MFA, sessions](passwords-mfa-sessions.md) |
| A08 | Software or data integrity failures | untrusted code or data treated as trusted: unsigned updates, untrusted CDNs, unsigned serialized data<sup>9</sup> | [Supply chain](software-supply-chain.md) |
| A09 | Security logging and alerting failures | attacks go unseen or unanswered: events not logged, logs unprotected, no alerting or playbook<sup>10</sup> | [Security logging](security-logging.md) |
| A10 | Mishandling of exceptional conditions | the program fails to prevent, detect or respond to unusual situations, ending in crashes or exploitable states; fail closed<sup>11</sup> | no own note yet |

- **Prompt injection is listed apart.** A05 points to the separate OWASP LLM Top 10 for the LLM variant; see [LLM application risks](llm-application-risks.md).<sup>6</sup>
- **The OWASP Cheat Sheet Series** gives concise how-to guidance per topic, and this chapter uses it.<sup>12</sup>

**Traps and failure modes**
- **Treating it as a checklist that makes you secure.** It is an awareness document, not a certification.<sup>1</sup>
- **Confusing design with implementation.** Insecure design (A06) is a missing or weak control by design; a perfect implementation cannot fix it.<sup>7</sup>
- **Access checks in the client.** Access control only works in trusted server-side code or serverless APIs where the attacker cannot change the check.<sup>2</sup>

<details><summary>⊕ Edge case: 2021 to 2025 changes you may still see quoted</summary>

- Older material quotes the 2021 list (for example "Vulnerable and Outdated Components"). In 2025 that area became **Software supply chain failures (A03)**, and **Mishandling of exceptional conditions (A10)** is a new category.<sup>4,11</sup> ⚠ the full 2021-to-2025 mapping was not read; check the introduction page before relying on it.
</details>

**See it, go deeper**
- 📘 [OWASP Top 10 project](https://owasp.org/www-project-top-ten/) — official · free · ~10 min
- 📘 [Cheat Sheet Series](https://cheatsheetseries.owasp.org/) — official · free · ~10 min per sheet

**Think it through** — a team passes a scan for all ten categories and ships. A month later an attacker changes an order ID in a URL and reads someone else's order. Which category was missed, and why didn't a scan catch it?

**Quiz**

<details><summary>Q1 — Which release is current, and which 2025 category is about failures in handling errors?</summary>

The 2025 list; A10 Mishandling of exceptional conditions.<sup>1,11</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A01 Broken access control (an insecure direct object reference): the check is missing server-side, which scanners often miss because it depends on business rules. The Top 10 is awareness, not a guarantee.<sup>1,2</sup>
</details>

<details><summary>Q3 — Where must access control checks live?</summary>

In trusted server-side code or serverless APIs, never where the attacker can modify the check or its metadata.<sup>2</sup>
</details>

**Sources** · checked 2026-12-13 (read as Markdown source in the OWASP/Top10 GitHub repository, commit 3a31f35, 2026-09-24)
1. OWASP — [OWASP Top 10 project](https://owasp.org/www-project-top-ten/) · official / community standard (read 2026-12-13)
2. OWASP — [A01:2025 Broken Access Control](https://github.com/OWASP/Top10/blob/master/2025/docs/en/A01_2025-Broken_Access_Control.md) · official / community standard (read 2026-12-13)
3. OWASP — [A02:2025 Security Misconfiguration](https://github.com/OWASP/Top10/blob/master/2025/docs/en/A02_2025-Security_Misconfiguration.md) · official / community standard (read 2026-12-13)
4. OWASP — [A03:2025 Software Supply Chain Failures](https://github.com/OWASP/Top10/blob/master/2025/docs/en/A03_2025-Software_Supply_Chain_Failures.md) · official / community standard (read 2026-12-13)
5. OWASP — [A04:2025 Cryptographic Failures](https://github.com/OWASP/Top10/blob/master/2025/docs/en/A04_2025-Cryptographic_Failures.md) · official / community standard (read 2026-12-13)
6. OWASP — [A05:2025 Injection](https://github.com/OWASP/Top10/blob/master/2025/docs/en/A05_2025-Injection.md) · official / community standard (read 2026-12-13)
7. OWASP — [A06:2025 Insecure Design](https://github.com/OWASP/Top10/blob/master/2025/docs/en/A06_2025-Insecure_Design.md) · official / community standard (read 2026-12-13)
8. OWASP — [A07:2025 Authentication Failures](https://github.com/OWASP/Top10/blob/master/2025/docs/en/A07_2025-Authentication_Failures.md) · official / community standard (read 2026-12-13)
9. OWASP — [A08:2025 Software or Data Integrity Failures](https://github.com/OWASP/Top10/blob/master/2025/docs/en/A08_2025-Software_or_Data_Integrity_Failures.md) · official / community standard (read 2026-12-13)
10. OWASP — [A09:2025 Security Logging and Alerting Failures](https://github.com/OWASP/Top10/blob/master/2025/docs/en/A09_2025-Security_Logging_and_Alerting_Failures.md) · official / community standard (read 2026-12-13)
11. OWASP — [A10:2025 Mishandling of Exceptional Conditions](https://github.com/OWASP/Top10/blob/master/2025/docs/en/A10_2025-Mishandling_of_Exceptional_Conditions.md) · official / community standard (read 2026-12-13)
12. OWASP — [Cheat Sheet Series](https://cheatsheetseries.owasp.org/) · official / community standard (read 2026-12-13)

---
← [Least privilege and defence in depth](least-privilege-defence-in-depth.md) · → [Authentication versus authorization](authn-vs-authz.md)
