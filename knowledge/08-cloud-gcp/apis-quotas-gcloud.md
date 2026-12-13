# APIs, quotas and the gcloud CLI

*Quotas cap usage; gcloud and Cloud Shell are the command-line door.*

```mermaid
flowchart LR
  C["gcloud / Cloud Shell"] --> A["Google Cloud APIs"] --> Q["quotas"]
```

- **Quotas maintain fairness and reduce spikes by restricting how much of a resource a project can use.**<sup>1</sup>
- **They can limit API calls, concurrent load balancers or the number of projects.**<sup>1</sup>
- **The Google Cloud CLI creates and manages resources from the command line or scripts.**<sup>2</sup>
- **Cloud Shell comes with the CLI pre-installed and authenticated.**<sup>3</sup>

**Traps and failure modes**
- **Hitting quotas at launch time**: request increases early. ⚠ our guidance.

**See it, go deeper**
- 📘 [Quotas](https://docs.cloud.google.com/docs/quotas/overview) — overview · free · ~10 min
- 📘 [gcloud CLI](https://docs.cloud.google.com/sdk/gcloud) — overview · free · ~10 min
- 📘 [Cloud Shell](https://docs.cloud.google.com/shell/docs) — overview · free · ~10 min

**Think it through** — a deploy fails with a "quota exceeded" error on launch day. What did planning miss?

**Quiz**

<details><summary>Q1 — What does a quota restrict?</summary>

How much of a resource a project can use.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Checking and raising project quotas ahead of time.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Quotas](https://docs.cloud.google.com/docs/quotas/overview) · official (read 2026-12-13)
2. Google Cloud — [gcloud CLI](https://docs.cloud.google.com/sdk/gcloud) · official (read 2026-12-13)
3. Google Cloud — [Cloud Shell](https://docs.cloud.google.com/shell/docs) · official (read 2026-12-13)

---
← [Billing: accounts, budgets, alerts and exports](billing-budgets.md) · → [Choosing compute: Compute Engine, GKE, Cloud Run, Cloud Run functions](choosing-compute.md)
