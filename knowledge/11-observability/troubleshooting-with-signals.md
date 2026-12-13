# Troubleshooting with signals

*Debugging is hypothesis testing: observe, guess a cause, test it against telemetry, repeat.*

```mermaid
flowchart LR
  O["symptom"] --> H["hypothesis"] --> T["test with metrics, traces, logs"] --> R{"cause found?"}
  R -->|"no"| H
  R -->|"yes"| F["fix + postmortem"]
```

- **Troubleshooting is the hypothetico-deductive method:** from observations and theory, hypothesise causes and test them.<sup>1</sup>
- **Look at telemetry and logs to learn the current state.**<sup>1</sup>
- **Test by comparing against expectations, or actively "treat" the system:** change it in a controlled way and observe.<sup>1</sup>
- **Repeat until the root cause is identified,** then take corrective action and write a postmortem.<sup>1</sup>
- **Fixing the proximate cause need not wait for root-causing.**<sup>1</sup>
- **Practical order:** metrics show where, traces show which hop, logs show why. ⚠ our guidance.

**Traps and failure modes**
- **Changing several things at once,** so you cannot tell what worked. ⚠ our guidance.

**See it, go deeper**
- 📘 [SRE: effective troubleshooting](https://sre.google/sre-book/effective-troubleshooting/) — the process · free · ~20 min

**Think it through** — error rate jumps after a deploy. List what you check first and why.

**Quiz**

<details><summary>Q1 — What method does the book describe?</summary>

Hypothetico-deductive.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Compare error metrics to deploy time; find failing requests in traces; read their logs; roll back if it matches.
</details>

**Sources** · checked 2026-12-13
1. Google SRE book — [Effective troubleshooting](https://sre.google/sre-book/effective-troubleshooting/) · official (Google)

---
← [Alerting on SLOs](alerting-on-slos.md) · → [Incidents and blameless postmortems](incidents-postmortems.md)
