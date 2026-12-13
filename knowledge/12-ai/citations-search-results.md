# Grounding with citations and search results

*Make answers point to the passage that supports them.*

```mermaid
flowchart LR
  D["documents"] --> C["Claude"] --> A["answer + citations"]
```

- **Citations return the exact passages that support each claim,** so answers can be verified.<sup>1</sup>
- **All active models support citations.**<sup>1</sup>
- **Search result blocks let Claude cite your own content the same way as web search results,** each carrying your source and title.<sup>2</sup>
- **They fit RAG applications where answers must be attributed to your documents.**<sup>2</sup>

**Traps and failure modes**
- **Citations without checking the cited passage exists.** ⚠ our guidance.

**See it, go deeper**
- 📘 [Citations](https://platform.claude.com/docs/en/build-with-claude/citations) — official · free · ~10 min
- 📘 [Search results](https://platform.claude.com/docs/en/build-with-claude/search-results) — official · free · ~10 min

**Think it through** — users distrust the chatbot. What feature helps?

**Quiz**

<details><summary>Q1 — What do citations return?</summary>

The supporting passages.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Citations showing supporting passages.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Citations](https://platform.claude.com/docs/en/build-with-claude/citations) · official (read 2026-12-13)
2. Anthropic — [Search results](https://platform.claude.com/docs/en/build-with-claude/search-results) · official (read 2026-12-13)

---
← [Files, PDFs and images](files-pdfs-images.md) · → [RAG: retrieval-augmented generation](rag.md)
