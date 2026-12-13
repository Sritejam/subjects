# Alerting on SLOs

*Alert when the error budget is burning fast enough to matter, not on every blip; page for symptoms users feel.*

```mermaid
flowchart LR
  S["SLI"] --> B["burn rate over windows"] --> A{"significant?"}
  A -->|"yes"| P["page"]
  A -->|"no"| T["ticket / ignore"]
```

- **The goal is to be notified of a significant event:** one that consumes a large fraction of the error budget.<sup>1</sup>
- **Evaluate any alerting strategy by attributes such as precision** (the share of detections that were significant).<sup>1</sup>
- **The workbook builds from simple to more complex alerting rules,** each with shortcomings; burn-rate and multi-window approaches follow. ⚠ the later techniques were not captured.
- **Alert categories:** a page means something is broken and someone must fix it now; lesser issues go to tickets or email.<sup>2</sup>

**Traps and failure modes**
- **Alerting on causes** (CPU 80%) instead of symptoms. ⚠ our guidance.

**See it, go deeper**
- 📘 [SRE workbook: alerting on SLOs](https://sre.google/workbook/alerting-on-slos/) — precision, recall, burn rate · free · ~30 min

**Think it through** — an alert fires 20 times a week and nobody acts. What are the symptoms of a bad alert, and the fix?

**Quiz**

<details><summary>Q1 — What should an SLO alert detect?</summary>

A significant event that burns a large part of the error budget.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Low precision: it triggers on insignificant events. Tie it to error-budget burn.
</details>

**Sources** · checked 2026-12-13
1. Google SRE workbook — [Alerting on SLOs](https://sre.google/workbook/alerting-on-slos/) · official (Google)
2. Google SRE book — [Monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/) · official (Google)

---
← [SLIs, SLOs and error budgets](slis-slos-error-budgets.md) · → [Troubleshooting with signals](troubleshooting-with-signals.md)
