# IAM: principals, roles and policies

*Who (principal) can do what (role) on which resource.*

```mermaid
flowchart LR
  P["principal"] --> R["role = set of permissions"] --> X["resource"]
```

- **IAM controls who can do what on which resources.**<sup>1</sup>
- **Every action requires permissions;** IAM checks them first.<sup>1</sup>
- **Granting involves a principal, a role and a resource.**<sup>1</sup>
- **A role is a collection of permissions,** granted to users, groups or service accounts.<sup>2</sup>
- **Three role types: basic (broad), predefined (granular, Google-managed), custom (your own list).**<sup>2</sup>

**Traps and failure modes**
- **Using basic roles (Owner, Editor, Viewer)** grants far more than needed. ⚠ our guidance; page says they are broad.

**See it, go deeper**
- 📘 [IAM overview](https://docs.cloud.google.com/iam/docs/overview) — overview · free · ~10 min
- 📘 [Roles](https://docs.cloud.google.com/iam/docs/roles-overview) — overview · free · ~10 min

**Think it through** — a CI job needs to upload to one bucket. Which role type?

**Quiz**

<details><summary>Q1 — Three parts of a grant?</summary>

Principal, role, resource.<sup>1</sup>
</details>

<details><summary>Q2 — Role types?</summary>

Basic, predefined, custom.<sup>2</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

A narrow predefined role (or custom) on that bucket, not a basic role.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [IAM overview](https://docs.cloud.google.com/iam/docs/overview) · official (read 2026-12-13)
2. Google Cloud — [Roles](https://docs.cloud.google.com/iam/docs/roles-overview) · official (read 2026-12-13)

---
← [Organization policies](organization-policies.md) · → [IAM conditions, deny policies and Privileged Access Manager](iam-conditions-deny-pam.md)
