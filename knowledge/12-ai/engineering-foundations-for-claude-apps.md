# Software engineering foundations for Claude apps

*AI writes code; you still need the fundamentals.*

```mermaid
flowchart LR
  F["foundations"] --- A["APIs"] --- D["delivery"]
```

- **This row links the fundamentals chapters:** [Foundations](../01-foundations/README.md), [APIs](../06-apis/README.md), [Delivery](../07-delivery/README.md), [Security](../10-security/README.md).
- **Rate limits, retries, idempotency and secrets apply to Claude calls as to any API.** See [API retries](../06-apis/api-retries-timeouts.md).

**Traps and failure modes**
- **Skipping engineering basics because AI wrote the code.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Messages API](https://platform.claude.com/docs/en/build-with-claude/working-with-messages) — official · free · ~10 min

**Think it through** — why do API fundamentals matter if AI writes code?

**Quiz**

<details><summary>Q1 — Where are the fundamentals?</summary>

Chapters 01, 06, 07, 10.
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

You must design, review and operate the system.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Messages API](https://platform.claude.com/docs/en/build-with-claude/working-with-messages) · official (read 2026-12-13)

---
← [Designing across Claude surfaces](designing-across-surfaces.md) · → [Configuration management: CLAUDE.md, settings, prompt and model versions](config-management-claude.md)
