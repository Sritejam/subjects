# Service accounts: keys, impersonation, short-lived credentials

*An identity for software, not people.*

```mermaid
flowchart LR
  A["workload"] --> S["service account"] --> API["Google API"]
```

- **A service account is an account used by an application or compute workload, not a person,** identified by an email address.<sup>1</sup>
- **Applications authenticate as the service account to make authorised API calls.**<sup>1</sup>
- **Service accounts have no password and cannot sign in via a browser;** they belong to a project, unlike users who live in Cloud Identity or Workspace.<sup>2</sup>
- **Keys are powerful credentials and a risk if mismanaged;** federation avoids them (see [Federation](workload-workforce-federation.md)).<sup>3</sup>

**Traps and failure modes**
- **Downloaded service-account keys** can leak and do not expire by themselves. ⚠ expiry detail not read.

**See it, go deeper**
- 📘 [Service accounts](https://docs.cloud.google.com/iam/docs/service-account-overview) — overview · free · ~10 min
- 📘 [Best practices](https://docs.cloud.google.com/iam/docs/best-practices-service-accounts) — overview · free · ~10 min

**Think it through** — a workload runs in GKE and needs a bucket. Avoid keys how?

**Quiz**

<details><summary>Q1 — How do service accounts differ from users?</summary>

No password or browser sign-in; they are project resources.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Attach a service account (or federated identity) so credentials are short-lived and automatic.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Service accounts](https://docs.cloud.google.com/iam/docs/service-account-overview) · official (read 2026-12-13)
2. Google Cloud — [Best practices](https://docs.cloud.google.com/iam/docs/best-practices-service-accounts) · official (read 2026-12-13)

---
← [IAM conditions, deny policies and Privileged Access Manager](iam-conditions-deny-pam.md) · → [Workload and Workforce Identity Federation](workload-workforce-federation.md)
