# Embeddings and vector search

*Numbers that capture meaning, so similar text is close together.*

```mermaid
flowchart LR
  T["text"] --> E["embedding vector"] --> S["nearest neighbours"]
```

- **Embeddings are numerical representations of text that measure semantic similarity.**<sup>1</sup>
- **Uses include search, recommendations and anomaly detection.**<sup>1</sup>
- **When choosing a provider, consider dataset size and domain specificity,** since domain-specific data gives better in-domain embeddings.<sup>1</sup>
- **Inference performance (lookup speed, latency) also matters.**<sup>1</sup>

**Traps and failure modes**
- **Assuming embeddings replace keyword search.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Embeddings](https://platform.claude.com/docs/en/build-with-claude/embeddings) — official · free · ~10 min

**Think it through** — a help centre search misses synonyms. What helps?

**Quiz**

<details><summary>Q1 — What do embeddings measure?</summary>

Semantic similarity.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Embedding-based (semantic) search.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Embeddings](https://platform.claude.com/docs/en/build-with-claude/embeddings) · official (read 2026-12-13)

---
← [Next-token prediction, transformers and attention](next-token-prediction.md) · → [Sampling and non-determinism](sampling-determinism.md)
