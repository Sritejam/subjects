# Organization policies

*Guardrails that say what is allowed at all, whatever someone's IAM role.*

```mermaid
flowchart LR
  A["admin sets constraint"] --> H["org / folder / project"] --> R["resources must comply"]
```

- **Organization Policy gives centralised, programmatic control over your organization's resources.**<sup>1</sup>
- **Administrators configure constraints across the resource hierarchy.**<sup>1</sup>
- **They define guardrails so teams stay within compliance** and can move quickly without breaking it.<sup>1</sup>
- **Examples: limit resource sharing by domain and restrict use of service accounts.**<sup>1</sup>
- **Contrast with IAM:** IAM says who may act; organization policy says what is allowed to exist. ⚠ our reading.

**Traps and failure modes**
- **Confusing the two:** an Owner role does not override a constraint. ⚠ inferred; confirm in the page.

**See it, go deeper**
- 📘 [Organization Policy overview](https://docs.cloud.google.com/organization-policy/overview) — overview · free · ~10 min

**Think it through** — security wants no service-account keys created anywhere. IAM or org policy?

**Quiz**

<details><summary>Q1 — Organization policy controls what?</summary>

Constraints on how resources can be used.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Organization policy constraint at the organization level.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Organization Policy overview](https://docs.cloud.google.com/organization-policy/overview) · official (read 2026-12-13)

---
← [Resource hierarchy: organisation, folders, projects](resource-hierarchy.md) · → [IAM: principals, roles and policies](iam-principals-roles.md)
