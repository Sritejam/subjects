# Tracker: Observability

Tracking lives here, not in the notes. The AI skills (`quiz`, `revise`, `course-progress`, `log-miss`) update this file; you can tick boxes here too. Status: `learning` = started · `review` = passed the quiz once · `mastered` = passed it on 3 spaced reviews. `—` = not started.

## Data

| Note | Status | Confidence | Last reviewed | Next review | Covered by | Depth |
|---|---|---|---|---|---|---|
| _no notes yet_ | | | | | | |

## Outline (planned notes)

The whole subject. Built 2026-12-13 from the [Google SRE books](https://sre.google/books/) and the [OpenTelemetry concepts](https://opentelemetry.io/docs/concepts/), merged with the old checklist. GCP's tools are in [08-cloud-gcp](08-cloud-gcp.md). Every source opened 2026-12-13.

### A · Signals

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| What observability is: the three signals | logs, metrics, traces; what each answers | [Observability primer](https://opentelemetry.io/docs/concepts/observability-primer/) · [Monitoring distributed systems (SRE)](https://sre.google/sre-book/monitoring-distributed-systems/) | — | Logs; Metrics; Traces | [✅ written](../knowledge/11-observability/three-signals.md) |
| Logs: structure, levels, what not to log | structured logs, correlation IDs, PII | [OTel logs](https://opentelemetry.io/docs/concepts/signals/logs/) · [OWASP logging cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) | — | Logs | [✅ written](../knowledge/11-observability/logs.md) |
| Metrics: the four golden signals | latency, traffic, errors, saturation; counters vs gauges vs histograms | [OTel metrics](https://opentelemetry.io/docs/concepts/signals/metrics/) · [Monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/) | — | Metrics | [✅ written](../knowledge/11-observability/metrics-golden-signals.md) |
| Traces and context propagation | spans, trace IDs across services, sampling | [OTel traces](https://opentelemetry.io/docs/concepts/signals/traces/) · [Context propagation](https://opentelemetry.io/docs/concepts/context-propagation/) · [Sampling](https://opentelemetry.io/docs/concepts/sampling/) | — | Traces | [✅ written](../knowledge/11-observability/traces-context.md) |
| OpenTelemetry and the Collector | one standard for instrumentation; vendor-neutral pipeline | [Collector](https://opentelemetry.io/docs/collector/) | — |  | [✅ written](../knowledge/11-observability/opentelemetry-collector.md) |

### B · Reliability targets

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| SLIs, SLOs and error budgets | choosing indicators, setting targets, spending the budget | [Service level objectives](https://sre.google/sre-book/service-level-objectives/) · [Embracing risk](https://sre.google/sre-book/embracing-risk/) | — | SLOs | [✅ written](../knowledge/11-observability/slis-slos-error-budgets.md) |
| Alerting on SLOs | burn-rate alerts; alert on symptoms, not causes | [Alerting on SLOs](https://sre.google/workbook/alerting-on-slos/) | — | Alerting | [✅ written](../knowledge/11-observability/alerting-on-slos.md) |

### C · When something breaks

| Planned note | Covers | Official source | Cert | Old checklist item(s) | Written |
|---|---|---|---|---|---|
| Troubleshooting with signals | from symptom to cause using metrics → traces → logs | [Effective troubleshooting](https://sre.google/sre-book/effective-troubleshooting/) | — | How to read them when something breaks | [✅ written](../knowledge/11-observability/troubleshooting-with-signals.md) |
| Incidents and blameless postmortems | roles, communication, learning | [Managing incidents](https://sre.google/sre-book/managing-incidents/) · [Postmortem culture](https://sre.google/sre-book/postmortem-culture/) | — |  | [✅ written](../knowledge/11-observability/incidents-postmortems.md) |
| Observability on Google Cloud | Cloud Monitoring/Logging/Trace → see [08-cloud-gcp](08-cloud-gcp.md) branch F | (in 08) | — |  | ⚠ covered by [Cloud Monitoring](../knowledge/08-cloud-gcp/cloud-monitoring.md), [Logging](../knowledge/08-cloud-gcp/cloud-logging.md) |

## Misses
_None logged._
