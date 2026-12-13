# Observability

*How to see what a running system is doing: logs, metrics, traces, then SLOs and alerts.*

```mermaid
mindmap
  root((Observability))
    Signals
      Logs
      Metrics
      Traces
      OpenTelemetry
    Targets
      SLIs, SLOs
      Alerting
    When it breaks
      Troubleshooting
      Incidents
```

**Visual tour** — use in this order; each line jumps to the note where the visual lives
- 📘 OpenTelemetry observability primer — the three signals → [What observability is](three-signals.md)
- 📘 SRE: service level objectives — SLI vs SLO vs SLA → [SLIs, SLOs and error budgets](slis-slos-error-budgets.md)

**Notes in this chapter**
1. [What observability is: the three signals](three-signals.md)
2. [Logs: structure, levels, what not to log](logs.md)
3. [Metrics: the four golden signals](metrics-golden-signals.md)
4. [Traces and context propagation](traces-context.md)
5. [OpenTelemetry and the Collector](opentelemetry-collector.md)
6. [SLIs, SLOs and error budgets](slis-slos-error-budgets.md)
7. [Alerting on SLOs](alerting-on-slos.md)
8. [Troubleshooting with signals](troubleshooting-with-signals.md)
9. [Incidents and blameless postmortems](incidents-postmortems.md)
