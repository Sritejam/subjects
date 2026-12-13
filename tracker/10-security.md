# Tracker: Security

Tracking lives here, not in the notes. The AI skills (`quiz`, `revise`, `course-progress`, `log-miss`) update this file; you can tick boxes here too. Status: `learning` = started · `review` = passed the quiz once · `mastered` = passed it on 3 spaced reviews. `—` = not started.

## Data

| Note | Status | Confidence | Last reviewed | Next review | Covered by | Depth |
|---|---|---|---|---|---|---|
| _no notes yet_ | | | | | | |

## Outline (planned notes)

The whole subject: general principles. Built 2026-12-13 from the [OWASP Top 10](https://owasp.org/www-project-top-ten/) and [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/), merged with the old checklists. Google Cloud's security services (PCSE) are in [08-cloud-gcp](08-cloud-gcp.md) branch E; pipeline specifics in [07-delivery](07-delivery.md). Every source opened 2026-12-13.

### A · Principles

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Threat modelling | what can go wrong, for whom; STRIDE-style thinking | [Threat modeling cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html) | — |  | [✅ written](../knowledge/10-security/threat-modelling.md) |
| Least privilege and defence in depth | small blast radius, layered controls | [Authorization cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) | — | Least privilege | [✅ written](../knowledge/10-security/least-privilege-defence-in-depth.md) |
| The OWASP Top 10 as a map | the common web risks and where each is covered | [OWASP Top 10 project](https://owasp.org/www-project-top-ten/) | — |  | [✅ written](../knowledge/10-security/owasp-top-10.md) |

### B · Identity

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Authentication versus authorization | who you are vs what you may do | [Authentication cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) · [Authorization cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) | — | Authentication versus authorization | [✅ written](../knowledge/10-security/authn-vs-authz.md) |
| Passwords, MFA and sessions | hashing, MFA, session lifetime | [Password storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) · [MFA](https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html) · [Session management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) | — |  | [✅ written](../knowledge/10-security/passwords-mfa-sessions.md) |
| Tokens: JWT, OAuth access tokens, refresh tokens | what a token proves, expiry, revocation; sessions vs tokens | [RFC 7519 JWT](https://www.rfc-editor.org/rfc/rfc7519) · [OAuth 2.0 cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/OAuth2_Cheat_Sheet.html) | — | Tokens | [✅ written](../knowledge/10-security/tokens-jwt-oauth.md) |

### C · Untrusted input

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Input validation and injection | SQL/command injection, allow-lists, parameterisation | [Input validation](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html) · [Injection prevention](https://cheatsheetseries.owasp.org/cheatsheets/Injection_Prevention_Cheat_Sheet.html) | — | Input validation and injection | [✅ written](../knowledge/10-security/input-validation-injection.md) |
| Browser attacks: XSS and CSRF | output encoding, same-site cookies, tokens | [XSS prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html) · [CSRF prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) | — |  | [✅ written](../knowledge/10-security/xss-csrf.md) |
| SSRF | servers tricked into calling internal addresses | [SSRF prevention](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html) | — |  | [✅ written](../knowledge/10-security/ssrf.md) |
| LLM application risks | prompt injection, data leakage, excessive agency → links to [AI](12-ai.md) branch I | [OWASP Top 10 for LLM applications](https://owasp.org/www-project-top-10-for-large-language-model-applications/) | — |  | [✅ written](../knowledge/10-security/llm-application-risks.md) |

### D · Data protection

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Secrets management | no secrets in code; vaults, rotation, short-lived credentials | [Secrets management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) | — | Handling secrets | [✅ written](../knowledge/10-security/secrets-management.md) |
| Encryption at rest and in transit | TLS, key management, what encryption does not protect; GCP specifics in [08](08-cloud-gcp.md) | [Cryptographic storage](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html) · [TLS](https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html) | — | Encryption and key management (Cloud KMS, Cloud External Key Manager) → 08; Sensitive data discovery and protection → 08 | [✅ written](../knowledge/10-security/encryption-at-rest-in-transit.md) |

### E · Pipelines and supply chain

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| CI/CD security | pipeline as attack surface; tokens, pinning, injection (GitHub specifics in [07](07-delivery.md) branch D) | [CI/CD security](https://cheatsheetseries.owasp.org/cheatsheets/CI_CD_Security_Cheat_Sheet.html) | — | Pin actions; Avoid script injection; Give tokens least-privilege permissions | [✅ written](../knowledge/10-security/cicd-security.md) |
| Software supply chain | dependencies, SBOMs, provenance | [Software supply chain security](https://cheatsheetseries.owasp.org/cheatsheets/Software_Supply_Chain_Security_Cheat_Sheet.html) | — |  | [✅ written](../knowledge/10-security/software-supply-chain.md) |

### F · Detect and respond

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Security logging and audit trails | what to log for security; protecting logs (GCP: Audit Logs, sinks, SCC in [08](08-cloud-gcp.md)) | [Logging cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) | — | Cloud Audit Logs → 08; Log sinks → 08; Security Command Center → 08 | [✅ written](../knowledge/10-security/security-logging.md) |
| Compliance basics | shared responsibility, mapping requirements to controls (GCP in [08](08-cloud-gcp.md)) | [Shared responsibility (Google Cloud)](https://docs.cloud.google.com/architecture/framework/security/shared-responsibility-shared-fate) | — | Mapping compliance requirements → 08 | [✅ written](../knowledge/10-security/compliance-basics.md) |

## Misses
_None logged._
