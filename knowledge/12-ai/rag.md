# RAG: retrieval-augmented generation

*Fetch relevant text first, then ask the model to answer from it.*

```mermaid
flowchart LR
  Q["question"] --> R["retrieve (embeddings)"] --> P["prompt with passages"] --> A["answer + citations"]
```

- **RAG supplies your own documents to the model,** with search result blocks letting Claude attribute answers to them.<sup>1</sup>
- **Custom tools can return search results, enabling dynamic RAG.**<sup>1</sup>
- **Embeddings power the retrieval step** (see [Embeddings](embeddings-vector-search.md)).<sup>2</sup>

**Traps and failure modes**
- **Retrieval returning irrelevant chunks** poisons the answer. ⚠ our guidance.

**See it, go deeper**
- 📘 [Search results](https://platform.claude.com/docs/en/build-with-claude/search-results) — official · free · ~10 min
- 📘 [Embeddings](https://platform.claude.com/docs/en/build-with-claude/embeddings) — official · free · ~10 min

**Think it through** — the model invents policy details. How does RAG help?

**Quiz**

<details><summary>Q1 — What finds the passages?</summary>

Retrieval, often via embeddings.<sup>2</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

It answers from retrieved policy text instead of memory.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Search results](https://platform.claude.com/docs/en/build-with-claude/search-results) · official (read 2026-12-13)
2. Anthropic — [Embeddings](https://platform.claude.com/docs/en/build-with-claude/embeddings) · official (read 2026-12-13)

---
← [Grounding with citations and search results](citations-search-results.md) · → [Refusals, errors and fallback](refusals-fallback.md)
