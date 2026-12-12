# Sources: Tokens and context windows

Record for [knowledge/12-ai/tokens-context-windows.md](../../knowledge/12-ai/tokens-context-windows.md). Not printed in the book.

**Read on 2026-12-12** (the live docs pages as Markdown, `https://platform.claude.com/docs/en/<path>.md`; the docs are not published as a GitHub repo, so no commit id)

| # | Source | Tier | Read from |
|---|---|---|---|
| 1 | [Glossary: Tokens, Context window, Pretraining](https://platform.claude.com/docs/en/about-claude/glossary) | official | `about-claude/glossary.md` |
| 2 | [Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows) | official | `build-with-claude/context-windows.md` |

**Coverage** (✔ main text, ⊕ expandable, ✗ left out and why)

- [1] ✔ token = subword/char/byte unit; chars per token vary by model and language · ✔ newer tokenizer ≈30% more tokens (Claude 4.7+) · ✔ use token counting for exact numbers · ⊕ next-word pretraining · ✗ fine-tuning, RAG, MCP entries (own notes)
- [2] ✔ window = everything the model can reference incl. its output · ✔ what counts (system, messages, tool results, images, docs, tool definitions, output, thinking) · ✔ cache fields all count · ✔ context rot · ✔ window sizes (1M vs 200k), 128k output · ✔ overflow behaviour (400 vs `model_context_window_exceeded`) · ⊕ thinking blocks kept vs stripped by model · ⊕ context awareness (Sonnet 4.5 / Haiku 4.5 only) · ⊕ compaction and context editing (beta) · ✗ thinking-with-tools diagrams (thinking note) · ✗ long-context pricing (cost note)

**Still needed**
- ⚠ Why LLMs predict one token at a time (next-token generation) is only touched by the glossary's pretraining entry; no dedicated official page read yet.
- ⚠ Exact tokenizer rules (which model uses which) beyond "4.7 and later use a newer tokenizer".
