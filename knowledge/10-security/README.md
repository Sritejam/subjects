# Security

*How to decide who may do what, keep secrets secret and stop untrusted input doing harm.*

```mermaid
mindmap
  root((Security))
    Mindset
      Threat modelling
      Least privilege
      OWASP Top 10
    Identity
      AuthN vs AuthZ
      Passwords and MFA
      Tokens
    Application
      Injection
      XSS and CSRF
      SSRF
      LLM risks
    Data
      Secrets
      Encryption
    Pipeline
      CI/CD
      Supply chain
    Assurance
      Logging
      Compliance
```

**Visual tour** — use in this order; each line jumps to the note where the visual lives
- 🖼 [Threat modelling](threat-modelling.md): model, threats, responses
- 🖼 [AuthN vs AuthZ](authn-vs-authz.md): who you are vs what you may do
- 🖼 [Input validation](input-validation-injection.md): untrusted input to parameterised query
- 🖼 [Supply chain](software-supply-chain.md): dependencies, build, release

**Notes in this chapter**
1. [Threat modelling](threat-modelling.md)
2. [Least privilege and defence in depth](least-privilege-defence-in-depth.md)
3. [The OWASP Top 10 as a map](owasp-top-10.md)
4. [Authentication versus authorization](authn-vs-authz.md)
5. [Passwords, MFA and sessions](passwords-mfa-sessions.md)
6. [Tokens: JWT, OAuth access tokens, refresh tokens](tokens-jwt-oauth.md)
7. [Input validation and injection](input-validation-injection.md)
8. [Browser attacks: XSS and CSRF](xss-csrf.md)
9. [SSRF](ssrf.md)
10. [LLM application risks](llm-application-risks.md)
11. [Secrets management](secrets-management.md)
12. [Encryption at rest and in transit](encryption-at-rest-in-transit.md)
13. [CI/CD security](cicd-security.md)
14. [Software supply chain](software-supply-chain.md)
15. [Security logging and audit trails](security-logging.md)
16. [Compliance basics](compliance-basics.md)
