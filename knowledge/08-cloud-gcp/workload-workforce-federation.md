# Workload and Workforce Identity Federation

*Let outside identities in without copying them into Google.*

```mermaid
flowchart LR
  E["external IdP (OIDC/SAML)"] --> F["federation"] --> G["Google Cloud access"]
```

- **Workload Identity Federation grants on-premises or multicloud workloads access using federated identities instead of service account keys.**<sup>1</sup>
- **Tokens can come from any IdP supporting OIDC or SAML 2.0,** or X.509 client certificates.<sup>1</sup>
- **Workforce Identity Federation lets your people (employees, partners, contractors) use SSO from your external IdP.**<sup>2</sup>
- **It federates identities, so it does not store user accounts in Google Cloud.**<sup>2</sup>

**Traps and failure modes**
- **Using keys for pipelines outside Google** when federation exists.<sup>1</sup>

**See it, go deeper**
- 📘 [Workload Identity Federation](https://docs.cloud.google.com/iam/docs/workload-identity-federation) — overview · free · ~10 min
- 📘 [Workforce Identity Federation](https://docs.cloud.google.com/iam/docs/workforce-identity-federation) — overview · free · ~10 min

**Think it through** — a GitHub pipeline deploys to Google Cloud. Which federation?

**Quiz**

<details><summary>Q1 — Workload vs workforce?</summary>

Workload: software; workforce: people.<sup>1,2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Workload Identity Federation (same idea as [OIDC](../07-delivery/oidc-cloud.md)).
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Workload Identity Federation](https://docs.cloud.google.com/iam/docs/workload-identity-federation) · official (read 2026-12-13)
2. Google Cloud — [Workforce Identity Federation](https://docs.cloud.google.com/iam/docs/workforce-identity-federation) · official (read 2026-12-13)

---
← [Service accounts: keys, impersonation, short-lived credentials](service-accounts.md) · → [Cloud Identity: users, groups, SSO, 2-step verification](cloud-identity.md)
