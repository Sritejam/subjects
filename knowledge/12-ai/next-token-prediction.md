# Next-token prediction, transformers and attention

*A model writes one token at a time, looking at everything in its context window.*

```mermaid
flowchart LR
  C["context so far"] --> M["model"] --> T["next token"] --> C
```

- **The context window is the text a model can look back on when generating,** like a working memory distinct from its training data.<sup>1</sup>
- **A larger window lets the model handle longer, more complex prompts.**<sup>1</sup>
- **⚠ Transformers and attention: the glossary pages read did not explain the mechanism; add a sourced visual explainer.**

**Traps and failure modes**
- **Treating the model as a database.** It generates likely text and can be confidently wrong. See [Reducing hallucinations](reducing-hallucinations.md).

**See it, go deeper**
- 📘 [Glossary](https://platform.claude.com/docs/en/about-claude/glossary) — official · free · ~10 min
- 📘 [Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows) — official · free · ~10 min

**Think it through** — why can a fluent answer be wrong?

**Quiz**

<details><summary>Q1 — What is the context window?</summary>

The model's working memory for a request.<sup>1</sup>
</details>

<details><summary>Q2 — What does the "Think it through" scenario conclude?</summary>

The model predicts plausible next tokens; plausibility is not verification.
</details>

**Sources** · checked 2026-12-13
1. Anthropic — [Glossary](https://platform.claude.com/docs/en/about-claude/glossary) · official (read 2026-12-13)
2. Anthropic — [Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows) · official (read 2026-12-13)

---
← [Tokens and context windows](tokens-context-windows.md) · → [Embeddings and vector search](embeddings-vector-search.md)
