# Billing: accounts, budgets, alerts and exports

*Costs accrue to a billing account; budgets warn you, exports let you analyse.*

```mermaid
flowchart LR
  U["usage in projects"] --> B["billing account"] --> BU["budget alerts"]
  B --> X["export to BigQuery"]
```

- **Cloud Billing is a set of tools to track spending, pay the bill and control and optimise costs.**<sup>1</sup>
- **A billing account accrues the costs of the projects linked to it;** how you organise resources affects cost reports.<sup>1</sup>
- **Budgets monitor charges; alert threshold rules trigger email notifications,** and alerts-only budgets track actual versus planned cost.<sup>2</sup>
- **Export to BigQuery sends detailed usage, cost and pricing data throughout the day;** enable it when creating the billing account.<sup>3</sup>

**Traps and failure modes**
- **A budget alert is not a cap.** Alerts-only budgets do not stop spend.<sup>2</sup>

**See it, go deeper**
- 📘 [Billing concepts](https://docs.cloud.google.com/billing/docs/concepts) — overview · free · ~10 min
- 📘 [Budgets](https://docs.cloud.google.com/billing/docs/how-to/budgets) — overview · free · ~10 min
- 📘 [Export to BigQuery](https://docs.cloud.google.com/billing/docs/how-to/export-data-bigquery) — overview · free · ~10 min

**Think it through** — a runaway job doubled the bill before anyone noticed. What two things help?

**Quiz**

<details><summary>Q1 — Does an alerts-only budget stop spending?</summary>

No.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Budget alerts with thresholds, and BigQuery export to analyse where cost came from.
</details>

**Sources** · checked 2026-12-13
1. Google Cloud — [Billing concepts](https://docs.cloud.google.com/billing/docs/concepts) · official (read 2026-12-13)
2. Google Cloud — [Budgets](https://docs.cloud.google.com/billing/docs/how-to/budgets) · official (read 2026-12-13)
3. Google Cloud — [Export to BigQuery](https://docs.cloud.google.com/billing/docs/how-to/export-data-bigquery) · official (read 2026-12-13)

---
← [Cloud Identity: users, groups, SSO, 2-step verification](cloud-identity.md) · → [APIs, quotas and the gcloud CLI](apis-quotas-gcloud.md)
