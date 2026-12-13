# IAM conditions, deny policies and Privileged Access Manager

*Narrow grants by context, block by rule, and elevate only when needed.*

```mermaid
flowchart LR
  D["deny policies checked first"] --> A["allow policy + condition"] --> G["access"]
```

- **IAM Conditions provide conditional, attribute-based access control.**<sup>1</sup>
- **You cannot use conditions with basic roles or with allUsers / allAuthenticatedUsers.**<sup>1</sup>
- **Deny policies set guardrails: certain principals cannot use certain permissions regardless of roles granted.**<sup>2</sup>
- **IAM always checks deny policies before allow policies;** attach them to a project, folder or organization.<sup>2</sup>
- **Privileged Access Manager gives just-in-time temporary elevation:** entitlements with requesters, optional approvers, and audit logs afterwards.<sup>3</sup>

**Traps and failure modes**
- **Standing admin rights** remain exposed; prefer time-boxed grants. ⚠ our guidance.

**See it, go deeper**
- 📘 [Conditions](https://docs.cloud.google.com/iam/docs/conditions-overview) — overview · free · ~10 min
- 📘 [Deny policies](https://docs.cloud.google.com/iam/docs/deny-overview) — overview · free · ~10 min
- 📘 [Privileged Access Manager](https://docs.cloud.google.com/iam/docs/pam-overview) — overview · free · ~10 min

**Think it through** — on-call engineers need production admin for one hour during incidents. Mechanism?

**Quiz**

<details><summary>Q1 — Which is checked first, deny or allow?</summary>

Deny.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

A PAM entitlement with approval and a time limit.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Conditions](https://docs.cloud.google.com/iam/docs/conditions-overview) · official (read 2026-12-13)
2. Google Cloud — [Deny policies](https://docs.cloud.google.com/iam/docs/deny-overview) · official (read 2026-12-13)
3. Google Cloud — [Privileged Access Manager](https://docs.cloud.google.com/iam/docs/pam-overview) · official (read 2026-12-13)

---
← [IAM: principals, roles and policies](iam-principals-roles.md) · → [Service accounts: keys, impersonation, short-lived credentials](service-accounts.md)
