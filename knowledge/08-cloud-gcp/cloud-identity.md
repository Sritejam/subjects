# Cloud Identity: users, groups, SSO, 2-step verification

*The directory of people and groups that IAM then grants access to.*

```mermaid
flowchart LR
  U["users + groups"] --> I["Cloud Identity"] --> IAM["IAM grants"]
```

- **Cloud Identity is an Identity-as-a-Service solution that centrally manages users and groups.**<sup>1</sup>
- **It can federate with other IdPs such as Active Directory and Microsoft Entra ID.**<sup>1</sup>
- **Personal accounts used by developers are outside organisational control;** adopting Cloud Identity lets you manage access and compliance across the domain.<sup>1</sup>

**Traps and failure modes**
- **Granting roles to individuals** instead of groups is hard to audit. ⚠ our guidance.

**See it, go deeper**
- 📘 [Cloud Identity](https://docs.cloud.google.com/identity/docs/overview) — overview · free · ~10 min

**Think it through** — staff use personal Gmail accounts on company projects. Fix?

**Quiz**

<details><summary>Q1 — What does Cloud Identity manage?</summary>

Users and groups centrally.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Move them to managed Cloud Identity accounts.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Cloud Identity](https://docs.cloud.google.com/identity/docs/overview) · official (read 2026-12-13)

---
← [Workload and Workforce Identity Federation](workload-workforce-federation.md) · → [Billing: accounts, budgets, alerts and exports](billing-budgets.md)
