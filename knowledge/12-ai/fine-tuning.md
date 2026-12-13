# Fine-tuning: when (not) to

*Try prompting, examples and retrieval first.*

```mermaid
flowchart LR
  P["prompt"] --> F["few-shot"] --> R["RAG"] --> T["fine-tune last"]
```

- **⚠ No official fine-tuning source has been read yet** (the tracker names an NVIDIA guide to find).
- **Cheaper levers come first:** prompting, [few-shot examples](few-shot-prompting.md) and [RAG](rag.md). ⚠ our guidance, to be sourced.

**Traps and failure modes**
- **Fine-tuning to add facts** that retrieval handles better. ⚠ our guidance.

**See it, go deeper**
- 📘 [Define success criteria](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests) — official · free · ~10 min

**Think it through** — the model lacks your product facts. Fine-tune or retrieve?

**Quiz**

<details><summary>Q1 — What decides?</summary>

Evals showing prompting and RAG are not enough.
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

Retrieve (RAG) first.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Define success criteria](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests) · official (read 2026-12-13)

---
← [Guardrails and responsible AI](guardrails-responsible-ai.md)
