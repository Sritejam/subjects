# Batch processing

*Submit many requests together and collect results later, at lower cost.*

```mermaid
flowchart LR
  R["many requests"] --> B["Message Batches API"] --> A["results later"]
```

- **Batch processing submits multiple requests for asynchronous processing** instead of one-by-one immediate answers.<sup>1</sup>
- **Good fits: large volumes, no need for immediate responses, cost efficiency.**<sup>1</sup>
- **It is the Message Batches API for Messages requests.**<sup>1</sup>
- **Not eligible for zero data retention;** the page notes 29-day retention.<sup>1</sup>

**Traps and failure modes**
- **Using batches for interactive features.**<sup>1</sup>

**See it, go deeper**
- 📘 [Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing) — official · free · ~10 min

**Think it through** — nightly classification of 500k tickets. Which mode?

**Quiz**

<details><summary>Q1 — When use batches?</summary>

Large volume, no immediacy.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Batch processing.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing) · official (read 2026-12-13)

---
← [Prompt caching and cache breakpoints](prompt-caching.md) · → [Claude on cloud platforms](claude-on-cloud-platforms.md)
