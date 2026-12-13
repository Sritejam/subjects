# Logs: structure, levels, what not to log

*A log is a timestamped record; structure makes it searchable, and restraint keeps secrets and personal data out of it.*

```mermaid
flowchart LR
  E["event"] --> R["log record:<br/>time, level, message, fields, trace id"] --> S["central store"]
```

- **A log is a timestamped text record, structured (recommended) or unstructured, with optional metadata.**<sup>1</sup>
- **Logs have the longest history** of the signals; most languages have logging built in.<sup>1</sup>
- **Events are a special kind of log;** all events are logs, not all logs are events.<sup>1</sup>
- **Record security-relevant events** such as authentication successes and failures: failed attempts are early indicators of brute-force and credential-stuffing attacks.<sup>2</sup>
- **Never log data unless legally sanctioned;** exclude passwords, sensitive query parameters, URL credentials and sensitive form fields.<sup>2</sup>
- **Correlation ids** tie a request's logs together. ⚠ not captured; see context propagation in [Traces](traces-context.md).

**Traps and failure modes**
- **Logging whole request bodies** leaks tokens and personal data.<sup>2</sup>
- **Excluding "known" callers from audit logs** hides insider or compromised-partner activity.<sup>2</sup>

**See it, go deeper**
- 📘 [OpenTelemetry logs](https://opentelemetry.io/docs/concepts/signals/logs/) — structured vs unstructured · free · ~5 min
- 📘 [OWASP logging cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) — what to log and exclude · free · ~15 min

**Think it through** — an AI-written API logs the full login request on failure to "help debugging". What is wrong?

**Quiz**

<details><summary>Q1 — Recommended log format?</summary>

Structured.<sup>1</sup>
</details>

<details><summary>Q2 — Should passwords be logged?</summary>

Never.<sup>2</sup>
</details>

<details><summary>Q3 — What does the "Think it through" scenario conclude?</summary>

Passwords and tokens end up in logs. Log the event and user id only; redact sensitive fields.
</details>

**Sources** · checked 2026-12-13
1. OpenTelemetry — [Logs](https://opentelemetry.io/docs/concepts/signals/logs/) · official (CNCF project)
2. OWASP — [Logging cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) · official guidance

---
← [What observability is: the three signals](three-signals.md) · → [Metrics: the four golden signals](metrics-golden-signals.md)
